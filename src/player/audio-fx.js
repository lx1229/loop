(() => {
  if (window.LoopAudioFx) return;

  const BAND_FREQS = [32, 64, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
  const BAND_LABELS = ["32", "64", "125", "250", "500", "1k", "2k", "4k", "8k", "16k"];

  // 5 段视图与 10 段底层频点的映射（每段平滑联动相邻一对频点）
  const FIVE_BAND_GROUPS = [
    { label: "60Hz", indices: [0, 1] },
    { label: "250Hz", indices: [2, 3] },
    { label: "1kHz", indices: [4, 5] },
    { label: "4kHz", indices: [6, 7] },
    { label: "16kHz", indices: [8, 9] },
  ];

  const PRESETS = [
    { id: "flat", name: "原声", bands: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
    { id: "bass", name: "低音增强", bands: [6, 5.5, 4, 2, 0, 0, 0, 1, 1.5, 1] },
    { id: "vocal", name: "人声突出", bands: [-2, -1.5, -1, 1, 3, 4.5, 4, 2.5, 1, 0] },
    { id: "hifi", name: "Hi-Fi 清亮", bands: [3.5, 2.5, 1, 0, -0.5, 0.5, 2, 3.5, 4, 3.5] },
    { id: "soft", name: "深夜柔和", bands: [-2, -1, 0, 1, 1.5, 1, -1, -2.5, -3.5, -4] },
    { id: "rock", name: "现场摇滚", bands: [4.5, 3.5, 1.5, -1, -1.5, 1, 3, 4, 4.5, 3.5] },
    { id: "electronic", name: "电子律动", bands: [5, 4, 2, 0, -1, 1.5, 2.5, 3.5, 4.5, 4] },
  ];

  const REVERB_PRESETS = {
    off: { duration: 0, decay: 1, wet: 0 },
    studio: { duration: 0.65, decay: 2.8, wet: 0.16 },
    live: { duration: 1.35, decay: 2.3, wet: 0.22 },
    hall: { duration: 2.3, decay: 2.0, wet: 0.28 },
  };

  function makeTubeCurve(amount = 2.4) {
    const n = 2048;
    const curve = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / n - 1;
      // 轻度非对称软饱和，产生温暖的偶次谐波与清亮空气感
      curve[i] = Math.tanh(x * amount + 0.12 * x * x) / Math.tanh(amount);
    }
    return curve;
  }

  function createImpulseResponse(ctx, durationSec, decay) {
    const rate = ctx.sampleRate || 48000;
    const length = Math.max(1, Math.floor(rate * durationSec));
    const buffer = ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < length; i++) {
        const t = i / length;
        const env = Math.pow(1 - t, decay);
        const white = Math.random() * 2 - 1;
        // 一阶低通模拟真实房间的空气高频吸收，避免金属刺耳感
        lp = lp * 0.58 + white * 0.42;
        data[i] = lp * env;
      }
    }
    return buffer;
  }

  function createAudioFxEngine(audioEl) {
    let ctx = null;
    let source = null;
    let eqFilters = [];
    let sideGainNode = null;
    let warmthShelf = null;
    let exciterWetGain = null;
    let reverbConvolver = null;
    let reverbWetGain = null;
    let reverbDryGain = null;
    let currentReverbMode = "off";
    const irCache = {};
    let compressor = null;
    let makeupGain = null;
    let limiter = null;
    let fadeGain = null;
    let analyser = null;
    let initialized = false;
    let isFadingOut = false;
    let currentConfig = {
      enabled: true,
      preset: "flat",
      bandCount: 10,
      bands: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      compressor: "normal",
      stereoWidth: 0,
      exciter: 0,
      reverb: "off",
      smoothFade: true,
    };

    function init() {
      if (initialized || !audioEl) return initialized;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;

      try {
        ctx = new AudioCtx();
        source = ctx.createMediaElementSource(audioEl);

        // 1. 10 段均衡器链
        eqFilters = BAND_FREQS.map((freq, idx) => {
          const f = ctx.createBiquadFilter();
          if (idx === 0) f.type = "lowshelf";
          else if (idx === BAND_FREQS.length - 1) f.type = "highshelf";
          else f.type = "peaking";
          f.frequency.value = freq;
          f.Q.value = idx === 0 || idx === BAND_FREQS.length - 1 ? 0.7 : 1.4;
          f.gain.value = 0;
          return f;
        });

        let tail = source;
        for (const f of eqFilters) {
          tail.connect(f);
          tail = f;
        }

        // 2. Mid-Side 立体声场扩展矩阵
        // Mid  = 0.5 * (L + R)
        // Side = 0.5 * (L - R) * sideGain
        // OutL = Mid + Side, OutR = Mid - Side
        // 当 sideGain === 1.0 时为精确直通（零相位失真）
        const splitter = ctx.createChannelSplitter(2);
        const merger = ctx.createChannelMerger(2);

        const midL = ctx.createGain();
        const midR = ctx.createGain();
        midL.gain.value = 0.5;
        midR.gain.value = 0.5;
        const midSum = ctx.createGain();
        midSum.gain.value = 1;

        const sideL = ctx.createGain();
        const sideR = ctx.createGain();
        sideL.gain.value = 0.5;
        sideR.gain.value = -0.5;
        sideGainNode = ctx.createGain();
        sideGainNode.gain.value = 1.0;

        const sideNeg = ctx.createGain();
        sideNeg.gain.value = -1;

        const outL = ctx.createGain();
        const outR = ctx.createGain();

        tail.connect(splitter);
        splitter.connect(midL, 0);
        splitter.connect(midR, 1);
        midL.connect(midSum);
        midR.connect(midSum);

        splitter.connect(sideL, 0);
        splitter.connect(sideR, 1);
        sideL.connect(sideGainNode);
        sideR.connect(sideGainNode);

        midSum.connect(outL);
        sideGainNode.connect(outL);

        midSum.connect(outR);
        sideGainNode.connect(sideNeg);
        sideNeg.connect(outR);

        outL.connect(merger, 0, 0);
        outR.connect(merger, 0, 1);

        // 2.5 电子管温暖 / 高频激励（并行谐波支路 + 低中频温暖润色）
        warmthShelf = ctx.createBiquadFilter();
        warmthShelf.type = "lowshelf";
        warmthShelf.frequency.value = 165;
        warmthShelf.gain.value = 0;

        const exciterHp = ctx.createBiquadFilter();
        exciterHp.type = "highpass";
        exciterHp.frequency.value = 3200;
        exciterHp.Q.value = 0.7;

        const exciterShaper = ctx.createWaveShaper();
        exciterShaper.curve = makeTubeCurve(2.4);
        exciterShaper.oversample = "2x";

        exciterWetGain = ctx.createGain();
        exciterWetGain.gain.value = 0;

        const exciterSum = ctx.createGain();
        exciterSum.gain.value = 1.0;

        merger.connect(warmthShelf);
        warmthShelf.connect(exciterSum);
        merger.connect(exciterHp);
        exciterHp.connect(exciterShaper);
        exciterShaper.connect(exciterWetGain);
        exciterWetGain.connect(exciterSum);

        // 2.8 空间混响（并行干湿混合 ConvolverNode）
        reverbDryGain = ctx.createGain();
        reverbDryGain.gain.value = 1.0;
        reverbConvolver = ctx.createConvolver();
        reverbWetGain = ctx.createGain();
        reverbWetGain.gain.value = 0;
        const reverbSum = ctx.createGain();
        reverbSum.gain.value = 1.0;

        exciterSum.connect(reverbDryGain);
        reverbDryGain.connect(reverbSum);
        exciterSum.connect(reverbConvolver);
        reverbConvolver.connect(reverbWetGain);
        reverbWetGain.connect(reverbSum);

        // 3. 防爆音 / 动态音量均衡（DynamicsCompressorNode + 补偿增益）
        compressor = ctx.createDynamicsCompressor();
        makeupGain = ctx.createGain();
        makeupGain.gain.value = 1.0;

        // 4. 末级安全软限幅器（防止大增益 EQ 造成数字削波）
        limiter = ctx.createDynamicsCompressor();
        limiter.threshold.value = -1.5;
        limiter.knee.value = 3;
        limiter.ratio.value = 16;
        limiter.attack.value = 0.002;
        limiter.release.value = 0.08;

        // 5. 平滑淡入淡出输出增益节点 + 实时频谱分析节点
        fadeGain = ctx.createGain();
        fadeGain.gain.value = 1.0;

        analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.72;
        analyser.minDecibels = -92;
        analyser.maxDecibels = -26;

        reverbSum.connect(compressor);
        compressor.connect(makeupGain);
        makeupGain.connect(limiter);
        limiter.connect(fadeGain);
        fadeGain.connect(analyser);
        analyser.connect(ctx.destination);

        initialized = true;
        applyConfig(currentConfig);
        return true;
      } catch (err) {
        console.warn("[LOOP] Web Audio init skipped:", err);
        return false;
      }
    }

    function resume() {
      if (!initialized) init();
      if (ctx && ctx.state !== "running" && ctx.state !== "closed") {
        ctx.resume().catch(() => {});
      }
    }

    function applyConfig(cfg) {
      if (!cfg || typeof cfg !== "object") return;
      currentConfig = {
        ...currentConfig,
        ...cfg,
        bands: Array.isArray(cfg.bands) && cfg.bands.length === 10
          ? [...cfg.bands]
          : currentConfig.bands,
      };
      if (!initialized || !ctx) return;

      const now = ctx.currentTime;
      const active = Boolean(currentConfig.enabled);

      // 1. EQ
      for (let i = 0; i < eqFilters.length; i++) {
        const targetDb = active ? Number(currentConfig.bands[i]) || 0 : 0;
        eqFilters[i].gain.setTargetAtTime(targetDb, now, 0.02);
      }

      // 2. Stereo Widener (0% -> 1.0x, 100% -> 2.1x side gain)
      const widthNorm = active
        ? Math.max(0, Math.min(100, Number(currentConfig.stereoWidth) || 0)) / 100
        : 0;
      const targetSide = 1.0 + widthNorm * 1.1;
      sideGainNode.gain.setTargetAtTime(targetSide, now, 0.025);

      // 2.5 Tube Warmth / High-Frequency Exciter
      const excNorm = active
        ? Math.max(0, Math.min(100, Number(currentConfig.exciter) || 0)) / 100
        : 0;
      if (warmthShelf) warmthShelf.gain.setTargetAtTime(excNorm * 2.2, now, 0.03);
      if (exciterWetGain) exciterWetGain.gain.setTargetAtTime(excNorm * 0.24, now, 0.03);

      // 2.8 Acoustic Space Reverb
      const revMode = active && REVERB_PRESETS[currentConfig.reverb] ? currentConfig.reverb : "off";
      const revCfg = REVERB_PRESETS[revMode];
      if (revMode !== "off" && revMode !== currentReverbMode && reverbConvolver) {
        if (!irCache[revMode]) {
          irCache[revMode] = createImpulseResponse(ctx, revCfg.duration, revCfg.decay);
        }
        reverbConvolver.buffer = irCache[revMode];
        currentReverbMode = revMode;
      } else if (revMode === "off") {
        currentReverbMode = "off";
      }
      if (reverbWetGain) reverbWetGain.gain.setTargetAtTime(revCfg.wet, now, 0.04);
      if (reverbDryGain) reverbDryGain.gain.setTargetAtTime(1 - revCfg.wet * 0.25, now, 0.04);

      // 3. Compressor / Loudness Normalization
      const compMode = active ? currentConfig.compressor : "off";
      if (compMode === "night") {
        compressor.threshold.setTargetAtTime(-28, now, 0.03);
        compressor.knee.setTargetAtTime(30, now, 0.03);
        compressor.ratio.setTargetAtTime(8, now, 0.03);
        compressor.attack.setTargetAtTime(0.005, now, 0.03);
        compressor.release.setTargetAtTime(0.18, now, 0.03);
        makeupGain.gain.setTargetAtTime(1.36, now, 0.03);
      } else if (compMode === "normal") {
        compressor.threshold.setTargetAtTime(-18, now, 0.03);
        compressor.knee.setTargetAtTime(24, now, 0.03);
        compressor.ratio.setTargetAtTime(4, now, 0.03);
        compressor.attack.setTargetAtTime(0.008, now, 0.03);
        compressor.release.setTargetAtTime(0.22, now, 0.03);
        makeupGain.gain.setTargetAtTime(1.16, now, 0.03);
      } else {
        compressor.threshold.setTargetAtTime(0, now, 0.03);
        compressor.knee.setTargetAtTime(0, now, 0.03);
        compressor.ratio.setTargetAtTime(1, now, 0.03);
        makeupGain.gain.setTargetAtTime(1.0, now, 0.03);
      }
    }

    function fadeIn(durationSec = 0.28) {
      isFadingOut = false;
      resume();
      if (!initialized || !ctx || !fadeGain) return;
      const now = ctx.currentTime;
      fadeGain.gain.cancelScheduledValues(now);
      if (!currentConfig.enabled || !currentConfig.smoothFade || ctx.state !== "running") {
        fadeGain.gain.setValueAtTime(1.0, now);
        return;
      }
      fadeGain.gain.setValueAtTime(0.001, now);
      fadeGain.gain.exponentialRampToValueAtTime(1.0, now + Math.max(0.05, durationSec));
    }

    function fadeOut(durationSec = 0.18) {
      if (
        !initialized ||
        !ctx ||
        !fadeGain ||
        ctx.state !== "running" ||
        !currentConfig.enabled ||
        !currentConfig.smoothFade
      ) {
        isFadingOut = false;
        return Promise.resolve();
      }
      isFadingOut = true;
      const now = ctx.currentTime;
      const cur = Math.max(0.001, fadeGain.gain.value);
      const dur = Math.max(0.05, durationSec);
      fadeGain.gain.cancelScheduledValues(now);
      fadeGain.gain.setValueAtTime(cur, now);
      fadeGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      return new Promise((resolve) =>
        setTimeout(() => {
          isFadingOut = false;
          resolve();
        }, Math.round(dur * 1000))
      );
    }

    function resetFadeImmediate() {
      isFadingOut = false;
      if (!initialized || !ctx || !fadeGain) return;
      const now = ctx.currentTime;
      fadeGain.gain.cancelScheduledValues(now);
      fadeGain.gain.setValueAtTime(1.0, now);
    }

    function ensureAudible() {
      resume();
      if (!initialized || !ctx || !fadeGain || isFadingOut) return;
      if (fadeGain.gain.value < 0.05) {
        const now = ctx.currentTime;
        fadeGain.gain.cancelScheduledValues(now);
        fadeGain.gain.setValueAtTime(1.0, now);
      }
    }

    function getFrequencyData(outArray) {
      if (!initialized || !analyser || !outArray) return false;
      analyser.getByteFrequencyData(outArray);
      return true;
    }

    function getBinCount() {
      return analyser ? analyser.frequencyBinCount : 64;
    }

    return {
      init,
      resume,
      applyConfig,
      fadeIn,
      fadeOut,
      resetFadeImmediate,
      ensureAudible,
      getFrequencyData,
      getBinCount,
    };
  }

  window.LoopAudioFx = {
    BAND_FREQS,
    BAND_LABELS,
    FIVE_BAND_GROUPS,
    PRESETS,
    createAudioFxEngine,
  };
})();
