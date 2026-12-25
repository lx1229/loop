(() => {
  const S = window.BiliMusicStorage;
  if (!S) return;

  const ICONS = {
    play: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="7 4 20 12 7 20 7 4"/></svg>',
    pause: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>',
    loading: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 2a10 10 0 0 1 10 10"/></svg>',
    playSm: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    loop: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
    order: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>',
    single: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/><text x="10" y="15" font-size="8" fill="currentColor" stroke="none" font-weight="700">1</text></svg>',
    shuffle: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',
    volHigh: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
    volLow: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>',
    volMute: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',
    sun: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    fsEnter: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
    fsExit: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
    dl: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    edit: '<svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
    plus: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    up: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>',
    down: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
    top: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="5" x2="19" y2="5"/><polyline points="17 14 12 9 7 14"/><line x1="12" y1="9" x2="12" y2="20"/></svg>',
    trash: '<svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>',
  };

  const PLAY_MODES = [
    { key: "loop", label: "列表循环", icon: ICONS.loop },
    { key: "order", label: "顺序播放", icon: ICONS.order },
    { key: "single", label: "单曲循环", icon: ICONS.single },
    { key: "shuffle", label: "随机播放", icon: ICONS.shuffle },
  ];

  const audio = document.getElementById("audioEngine");
  const FX = window.LoopAudioFx;
  const fxEngine = FX ? FX.createAudioFxEngine(audio) : null;
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c]));

  const fmt = (n) =>
    Number.isFinite(n) && n >= 0
      ? `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(Math.floor(n % 60)).padStart(2, "0")}`
      : "00:00";

  const fmtTotalDuration = (sec) => {
    if (!Number.isFinite(sec) || sec <= 0) return "";
    const mins = Math.round(sec / 60);
    if (mins < 60) return `${mins} 分钟`;
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return m > 0 ? `${h} 小时 ${m} 分钟` : `${h} 小时`;
  };

  const fmtPlayCount = (n) => {
    if (!Number.isFinite(n) || n <= 0) return "";
    if (n >= 10000) return `${(n / 10000).toFixed(1)}万播放`;
    return `${n}播放`;
  };

  const fmtRelativeSyncTime = (ts) => {
    if (!Number.isFinite(ts) || ts <= 0) return "尚未同步";
    const diff = Date.now() - ts;
    if (diff < 60 * 1000) return "刚刚同步";
    const mins = Math.floor(diff / (60 * 1000));
    if (mins < 60) return `${mins} 分钟前同步`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours} 小时前同步`;
    const days = Math.floor(hours / 24);
    return `${days} 天前同步`;
  };

  const syncingCollectionIds = new Set();
  let syncingAllCollections = false;

  const TAB_INSTANCE_ID = `player_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  let saveSeq = 0;
  let saveTimer = null;

  let store = S.createDefaultStore();
  let searchQuery = "";
  let draggedTrackIndex = null;
  let modalState = null;
  let lastProgressSaveAt = 0;
  let mutedVolumeBackup = 0.7;
  let activeDrawerTab = "queue"; // queue | settings
  let drawerOpen = false;
  let immersionOpen = false;

  // LRC 歌词引擎状态（预留后期外部歌词源接入点 window.BiliMusicLyricsProvider）
  let lyricsState = {
    trackId: null,
    lines: [], // [{ time: number, text: string }]
    activeIndex: -1,
  };

  let lrcSearchState = {
    loading: false,
    items: [],
    sourceStatus: {},
    selectedUid: null,
    previewLyric: "",
    previewLoading: false,
    error: "",
    reqToken: 0,
  };

  /**
   * 清理 B 站视频标题中的噪声前缀/后缀，提取更干净的默认搜索词
   */
  function extractCleanSongQuery(track) {
    let raw = S.getDisplayTitle(track || {});
    // 若标题包含《歌名》，优先提取书名号内容
    const bookMatch = raw.match(/《([^》]{1,40})》/);
    if (bookMatch) {
      raw = bookMatch[1];
    } else {
      raw = raw
        .replace(/【[^】]*】/g, " ")
        .replace(/\[[^\]]*\]/g, " ")
        .replace(/\(P\d+\)/gi, " ")
        .replace(/(official\s*mv|mv|4k|hi-res|无损|纯享|完整版|高清|歌词版|动态歌词|官方)/gi, " ")
        .replace(/\s+/g, " ")
        .trim();
    }
    // 尝试拆分 "歌手 - 歌名" 或 "歌名 - 歌手"
    const dashParts = raw.split(/\s*[-—–]\s*/).filter(Boolean);
    if (dashParts.length === 2) {
      return { trackName: dashParts[0].trim(), artistName: dashParts[1].trim() };
    }
    return { trackName: raw.slice(0, 50), artistName: "" };
  }

  const STREAM_URL_MAX_AGE_MS = 90 * 60 * 1000;
  const STALL_TIMEOUT_MS = 7000;
  const WATCHDOG_INTERVAL_MS = 2000;
  let stallWatchdogTimer = null;
  let playActionSeq = 0;

  let playback = {
    trackId: null,
    playlistId: null,
    queueIds: null,
    queueItems: null,
    queueLabel: "",
    urls: [],
    urlIndex: 0,
    refreshCount: 0,
    streamFetchedAt: 0,
    qualityLabel: "",
    loading: false,
    buffering: false,
    recovering: false,
    loadToken: 0,
    pendingSeek: 0,
    silentSeek: false,
    autoPlayOnLoad: false,
    lastProgressTime: 0,
    lastProgressWallAt: 0,
    smoothSinceAt: 0,
  };

  let importState = { collections: [], selectedIdx: 0, loading: false, error: "" };
  let searchState = {
    keyword: "",
    tids: 0,
    page: 1,
    numPages: 1,
    total: 0,
    items: [],
    loading: false,
    error: "",
    reqToken: 0,
  };

  function callBgApi(type, payload, timeoutMs = 18000) {
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        reject(new Error("后台响应超时，请稍后重试"));
      }, timeoutMs);

      const finish = (fn, arg) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        fn(arg);
      };

      try {
        chrome.runtime.sendMessage({ type, payload }, (res) => {
          if (chrome.runtime.lastError) {
            finish(reject, new Error(chrome.runtime.lastError.message));
            return;
          }
          if (!res?.ok) {
            finish(reject, new Error(res?.error || "请求失败"));
            return;
          }
          finish(resolve, res.data);
        });
      } catch (err) {
        finish(reject, err);
      }
    });
  }

  function scheduleSave(immediate = false) {
    if (saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
    const writerTag = `${TAB_INSTANCE_ID}_${++saveSeq}`;
    if (immediate) {
      S.saveStore(store, writerTag);
      return;
    }
    saveTimer = setTimeout(() => {
      saveTimer = null;
      S.saveStore(store, writerTag);
    }, 250);
  }

  function toast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 2300);
  }

  function activePlaylist() {
    return S.getPlaylist(store, store.memory.activePlaylistId);
  }

  function playingPlaylist() {
    return S.getPlaylist(
      store,
      playback.playlistId || store.memory.lastPlaylistId || store.memory.activePlaylistId
    );
  }

  function getTargetCustomPlaylistId() {
    return S.getDefaultCustomPlaylistId(store, store.memory.targetPlaylistId);
  }

  function getPlaybackQueue() {
    if (Array.isArray(playback.queueItems) && playback.queueItems.length > 0) {
      return {
        isVirtual: true,
        playlistId: playback.playlistId,
        label: playback.queueLabel || "搜索结果",
        tracks: playback.queueItems,
      };
    }
    if (Array.isArray(playback.queueIds) && playback.queueIds.length > 0) {
      const tracks = playback.queueIds.map((id) => store.tracks[id]).filter(Boolean);
      if (tracks.length > 0) {
        return {
          isVirtual: true,
          playlistId: playback.playlistId,
          label: playback.queueLabel || "当前列表",
          tracks,
        };
      }
    }
    const pl = playingPlaylist();
    const tracks = (pl?.trackIds || []).map((id) => store.tracks[id]).filter(Boolean);
    return {
      isVirtual: false,
      playlistId: pl?.id || null,
      label: pl ? pl.name : "当前播放队列",
      tracks,
    };
  }

  function currentTrack() {
    return playback.trackId ? store.tracks[playback.trackId] : null;
  }

  function getPlayModeInfo() {
    return PLAY_MODES.find((m) => m.key === store.memory.playMode) || PLAY_MODES[0];
  }

  // ==================== LRC 歌词解析与同步引擎 ====================

  function parseLrc(lrcText) {
    if (!lrcText || typeof lrcText !== "string") return [];
    const lines = [];
    const timeTagRegex = /\[(\d{1,3}):(\d{1,2})(?:\.(\d{1,3}))?\]/g;
    for (const rawLine of lrcText.split(/\r?\n/)) {
      const text = rawLine.replace(timeTagRegex, "").trim();
      if (!text) continue;
      let match;
      let matchedAny = false;
      timeTagRegex.lastIndex = 0;
      while ((match = timeTagRegex.exec(rawLine)) !== null) {
        matchedAny = true;
        const mins = Number(match[1]);
        const secs = Number(match[2]);
        const msStr = match[3] || "0";
        const frac = Number(msStr.padEnd(3, "0")) / 1000;
        lines.push({ time: mins * 60 + secs + frac, text });
      }
      if (!matchedAny && !rawLine.startsWith("[")) {
        lines.push({ time: -1, text });
      }
    }
    return lines.sort((a, b) => a.time - b.time);
  }

  async function loadLyricsForTrack(track) {
    if (!track) {
      lyricsState = { trackId: null, lines: [], activeIndex: -1 };
      renderLyricsDom();
      return;
    }

    let rawLrc = track.lyrics || "";
    // 预留后期外部在线歌词源接口：window.BiliMusicLyricsProvider.fetch(track)
    if (!rawLrc && typeof window.BiliMusicLyricsProvider?.fetch === "function") {
      try {
        rawLrc = (await window.BiliMusicLyricsProvider.fetch(track)) || "";
      } catch {}
    }

    lyricsState = {
      trackId: track.id,
      lines: parseLrc(rawLrc),
      activeIndex: -1,
    };
    renderLyricsDom();
    syncLyricsHighlight(audio.currentTime || 0, true);
  }

  function renderLyricsDom() {
    const listEl = $("#lyricsList");
    if (!listEl) return;
    if (!lyricsState.lines.length) {
      listEl.innerHTML = `<div class="lyrics-empty">
        <div>暂无歌词 · 沉浸聆听中</div>
        <small>支持并行检索 LRCLIB、网易云、QQ 音乐同步歌词，并可自由修改搜索关键词</small>
        <div style="margin-top:16px">
          <button class="imm-text-btn accent" id="immEmptySearchLrcBtn">🔍 一键在线获取歌词</button>
        </div>
        <div class="lyrics-poetic">「 愿这人间，终有共鸣 」</div>
      </div>`;
      return;
    }
    listEl.innerHTML = lyricsState.lines
      .map(
        (line, idx) =>
          `<div class="lyric-line" data-lyric-idx="${idx}" data-lyric-time="${line.time}">${esc(line.text)}</div>`
      )
      .join("");
  }

  function syncLyricsHighlight(currentTime, forceScroll = false) {
    if (!lyricsState.lines.length) return;
    const offset = currentTrack()?.lyricOffset || 0;
    const effectiveTime = currentTime + offset;
    let nextIdx = -1;
    for (let i = 0; i < lyricsState.lines.length; i++) {
      const t = lyricsState.lines[i].time;
      if (t >= 0 && effectiveTime >= t - 0.15) {
        nextIdx = i;
      } else if (t > effectiveTime) {
        break;
      }
    }
    if (nextIdx === lyricsState.activeIndex && !forceScroll) return;
    lyricsState.activeIndex = nextIdx;

    const listEl = $("#lyricsList");
    if (!listEl) return;
    listEl.querySelectorAll(".lyric-line").forEach((el, idx) => {
      el.classList.toggle("active", idx === nextIdx);
    });

    if (immersionOpen && nextIdx >= 0) {
      const activeEl = listEl.querySelector(`.lyric-line[data-lyric-idx="${nextIdx}"]`);
      if (activeEl) {
        activeEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }

  const LYRIC_FONTS = {
    serif: '"Songti SC", "Noto Serif SC", "STSong", Georgia, serif',
    sans: '-apple-system, BlinkMacSystemFont, "PingFang SC", Inter, sans-serif',
    kai: '"Kaiti SC", "STKaiti", "KaiTi", "FangSong", serif',
    round: '"Yuanti SC", "Hiragino Maru Gothic ProN", "PingFang SC", sans-serif',
  };

  function applyLyricStyle() {
    const col = document.querySelector(".immersion-lyrics-col");
    if (!col) return;
    const st = store.memory.lyricStyle || { fontSize: 18, fontFamily: "serif", color: "#fff4d6" };
    const baseSize = Number(st.fontSize) || 18;
    const activeSize = Math.min(40, baseSize + 6);
    const fontCss = LYRIC_FONTS[st.fontFamily] || LYRIC_FONTS.serif;
    const color = st.color || "#fff4d6";

    col.style.setProperty("--lrc-size", `${baseSize}px`);
    col.style.setProperty("--lrc-active-size", `${activeSize}px`);
    col.style.setProperty("--lrc-font", fontCss);
    col.style.setProperty("--lrc-color", color);
    // 白天模式下如果选的是极浅色（暖白/纯白/浅酸绿），自动映射为高可读深色，避免白底看不清
    const paleColors = new Set(["#fff4d6", "#ffffff", "#d8ff58"]);
    const lightColor = paleColors.has(color.toLowerCase()) ? "#1f1912" : color;
    col.style.setProperty("--lrc-color-light", lightColor);

    const rangeEl = $("#lrcSizeRange");
    const valEl = $("#lrcSizeVal");
    if (rangeEl) rangeEl.value = String(baseSize);
    if (valEl) valEl.textContent = `${baseSize}px`;

    document.querySelectorAll("[data-lrc-font]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lrcFont === st.fontFamily);
    });
    document.querySelectorAll("[data-lrc-color]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lrcColor.toLowerCase() === color.toLowerCase());
    });
    const customEl = $("#lrcCustomColor");
    if (customEl) customEl.value = color;

    updateLyricTimingUI();
  }

  function updateLyricTimingUI() {
    const offset = currentTrack()?.lyricOffset || 0;
    const offEl = $("#lrcOffsetVal");
    if (offEl) {
      if (Math.abs(offset) < 0.05) offEl.textContent = "同步 0.0s";
      else if (offset > 0) offEl.textContent = `提前 ${offset.toFixed(1)}s`;
      else offEl.textContent = `延后 ${Math.abs(offset).toFixed(1)}s`;
    }
    const rate = audio.playbackRate || 1;
    const rateText = `${rate.toFixed(1)}x`;
    const rateEl = $("#rateVal");
    if (rateEl) {
      rateEl.textContent = rateText;
    }
    const barRateEl = $("#barRateReset");
    if (barRateEl) {
      barRateEl.textContent = rateText;
      barRateEl.classList.toggle("active", Math.abs(rate - 1) >= 0.05);
    }
  }

  function adjustLyricOffset(delta) {
    const t = currentTrack();
    if (!t) return toast("请先播放一首歌曲");
    const next = Math.max(-30, Math.min(30, Math.round(((t.lyricOffset || 0) + delta) * 10) / 10));
    S.setTrackLyricOffset(store, t.id, next);
    scheduleSave(true);
    updateLyricTimingUI();
    syncLyricsHighlight(audio.currentTime || 0, true);
  }

  function adjustPlaybackRate(nextRate) {
    const clamped = Math.max(0.5, Math.min(2.0, Math.round(nextRate * 10) / 10));
    audio.playbackRate = clamped;
    audio.defaultPlaybackRate = clamped;
    updateLyricTimingUI();
    toast(`播放倍速：${clamped.toFixed(1)}x`);
  }

  function setImmersion(open) {
    immersionOpen = Boolean(open);
    $("#appRoot").classList.toggle("immersion-open", immersionOpen);
    $("#immersionView").setAttribute("aria-hidden", String(!immersionOpen));
    $("#lyricToggleBtn").classList.toggle("active", immersionOpen);
    if (immersionOpen) {
      setDrawer(false);
      applyLyricStyle();
      syncLyricsHighlight(audio.currentTime || 0, true);
    } else {
      $("#lyricStylePopover")?.classList.remove("open");
    }
  }

  function getAudioFx() {
    if (!store.memory.audioFx || typeof store.memory.audioFx !== "object") {
      store.memory.audioFx = {
        enabled: true,
        preset: "flat",
        bandCount: 10,
        bands: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        compressor: "normal",
        stereoWidth: 0,
        exciter: 0,
        reverb: "off",
        smoothFade: true,
        spectrum: true,
      };
    }
    if (store.memory.audioFx.exciter === undefined) store.memory.audioFx.exciter = 0;
    if (!store.memory.audioFx.reverb) store.memory.audioFx.reverb = "off";
    if (store.memory.audioFx.spectrum === undefined) {
      store.memory.audioFx.spectrum = true;
    }
    return store.memory.audioFx;
  }

  // ==================== 极简真实频谱条（AnalyserNode） ====================
  let spectrumRafId = 0;
  let spectrumBins = null;
  let spectrumHeights = [];
  let spectrumPeaks = [];

  function syncSpectrumVisibility() {
    const canvas = $("#barSpectrum");
    if (!canvas) return;
    const fx = getAudioFx();
    const show = Boolean(fx.spectrum);
    canvas.classList.toggle("hidden", !show);
    if (!show) {
      if (spectrumRafId) {
        cancelAnimationFrame(spectrumRafId);
        spectrumRafId = 0;
      }
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    } else if (!audio.paused && !spectrumRafId) {
      startSpectrumLoop();
    }
  }

  function startSpectrumLoop() {
    const canvas = $("#barSpectrum");
    if (!canvas || !fxEngine) return;
    if (!getAudioFx().spectrum) return;
    if (spectrumRafId) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const binCount = fxEngine.getBinCount();
    if (!spectrumBins || spectrumBins.length !== binCount) {
      spectrumBins = new Uint8Array(binCount);
    }

    const draw = () => {
      if (!getAudioFx().spectrum) {
        spectrumRafId = 0;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || 42;
      const targetW = Math.floor(w * dpr);
      const targetH = Math.floor(h * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const isPlaying = !audio.paused && !playback.loading && !playback.buffering;
      const hasData = isPlaying && fxEngine.getFrequencyData(spectrumBins);

      // 宽幅居中频谱柱（每根宽 4px，间距 3px，带缓慢回落的峰值帽）
      const barW = 4;
      const gap = 3;
      const step = barW + gap;
      const maxSpan = Math.min(w - 32, 920);
      const halfCount = Math.max(16, Math.floor(maxSpan / 2 / step));
      const totalBars = halfCount * 2;
      if (spectrumHeights.length !== totalBars) {
        spectrumHeights = new Array(totalBars).fill(0);
        spectrumPeaks = new Array(totalBars).fill(0);
      }

      const startX = (w - (totalBars * step - gap)) / 2;
      const isLight = store.memory.theme === "light";
      let maxEnergy = 0;

      // 从中心向两侧对称映射低频 -> 高频，提升中高段灵敏度让律动更鲜明
      const usableBins = Math.min(72, spectrumBins.length - 2);
      for (let k = 0; k < halfCount; k++) {
        const frac = k / halfCount;
        const binIdx = Math.min(
          spectrumBins.length - 1,
          1 + Math.floor(Math.pow(frac, 1.15) * usableBins)
        );
        const raw = hasData ? spectrumBins[binIdx] / 255 : 0;
        const freqBoost = 1 + frac * 0.28;
        const shaped = Math.min(1, Math.pow(raw, 0.85) * freqBoost);
        const target = shaped * (h - 5);

        const leftIdx = halfCount - 1 - k;
        const rightIdx = halfCount + k;
        const nextH =
          spectrumHeights[leftIdx] +
          (target - spectrumHeights[leftIdx]) * (target > spectrumHeights[leftIdx] ? 0.55 : 0.2);
        spectrumHeights[leftIdx] = nextH;
        spectrumHeights[rightIdx] = nextH;

        if (nextH >= spectrumPeaks[leftIdx]) {
          spectrumPeaks[leftIdx] = nextH;
        } else {
          spectrumPeaks[leftIdx] = Math.max(0, spectrumPeaks[leftIdx] - 0.55);
        }
        spectrumPeaks[rightIdx] = spectrumPeaks[leftIdx];

        if (spectrumPeaks[leftIdx] > maxEnergy) maxEnergy = spectrumPeaks[leftIdx];
      }

      const grad = ctx.createLinearGradient(0, h, 0, 0);
      let peakColor = "#d8ff58";
      let glowColor = "rgba(216, 255, 88, 0.45)";
      if (immersionOpen) {
        if (isLight) {
          grad.addColorStop(0, "rgba(186, 134, 42, 0.32)");
          grad.addColorStop(1, "rgba(156, 102, 14, 0.96)");
          peakColor = "#9c660e";
          glowColor = "rgba(186, 134, 42, 0.35)";
        } else {
          grad.addColorStop(0, "rgba(232, 184, 109, 0.28)");
          grad.addColorStop(0.6, "rgba(243, 202, 122, 0.78)");
          grad.addColorStop(1, "rgba(255, 236, 185, 0.98)");
          peakColor = "#fff0c4";
          glowColor = "rgba(243, 202, 122, 0.52)";
        }
      } else if (isLight) {
        grad.addColorStop(0, "rgba(104, 152, 24, 0.32)");
        grad.addColorStop(1, "rgba(76, 126, 8, 0.95)");
        peakColor = "#4c7e08";
        glowColor = "rgba(104, 152, 24, 0.32)";
      } else {
        grad.addColorStop(0, "rgba(164, 224, 52, 0.28)");
        grad.addColorStop(0.6, "rgba(196, 248, 72, 0.8)");
        grad.addColorStop(1, "rgba(226, 255, 118, 0.98)");
        peakColor = "#e6ff8a";
        glowColor = "rgba(216, 255, 88, 0.48)";
      }

      ctx.shadowBlur = 7;
      ctx.shadowColor = glowColor;
      ctx.fillStyle = grad;
      for (let i = 0; i < totalBars; i++) {
        const bh = spectrumHeights[i];
        if (bh < 0.8) continue;
        const x = startX + i * step;
        const y = h - bh;
        ctx.beginPath();
        ctx.roundRect(x, y, barW, bh, [2, 2, 0, 0]);
        ctx.fill();
      }

      // 顶部缓降峰值小帽
      ctx.shadowBlur = 0;
      ctx.fillStyle = peakColor;
      for (let i = 0; i < totalBars; i++) {
        const pk = spectrumPeaks[i];
        if (pk < 3) continue;
        const x = startX + i * step;
        const py = Math.max(0, h - pk - 2.5);
        ctx.fillRect(x, py, barW, 2);
      }

      if (!isPlaying && maxEnergy < 0.5) {
        ctx.clearRect(0, 0, w, h);
        spectrumRafId = 0;
        return;
      }

      spectrumRafId = requestAnimationFrame(draw);
    };

    spectrumRafId = requestAnimationFrame(draw);
  }

  function applyAudioFx() {
    const fx = getAudioFx();
    fxEngine?.applyConfig(fx);
    const hasEnhancement =
      fx.enabled &&
      (fx.preset !== "flat" ||
        fx.bands.some((v) => Math.abs(v) > 0.05) ||
        fx.compressor !== "off" ||
        fx.stereoWidth > 0 ||
        fx.exciter > 0 ||
        fx.reverb !== "off");
    const barBtn = $("#barFxToggle");
    if (barBtn) {
      barBtn.classList.toggle("active", Boolean(hasEnhancement));
    }
  }

  function renderFxPanel() {
    if (!FX) return;
    const fx = getAudioFx();

    const masterBtn = $("#toggleFxEnabled");
    if (masterBtn) {
      masterBtn.classList.toggle("on", fx.enabled);
      masterBtn.setAttribute("aria-checked", String(fx.enabled));
    }
    $("#fxBody")?.classList.toggle("disabled", !fx.enabled);

    // 5段 / 10段 切换
    document.querySelectorAll("[data-fx-bands]").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.fxBands) === fx.bandCount);
    });

    // 预设按钮
    const presetList = $("#fxPresetList");
    if (presetList) {
      const chips = FX.PRESETS.map(
        (p) =>
          `<button class="fx-pill ${fx.preset === p.id ? "active" : ""}" data-fx-preset="${esc(p.id)}">${esc(p.name)}</button>`
      );
      if (fx.preset === "custom") {
        chips.push('<button class="fx-pill active" data-fx-preset="custom">自定义</button>');
      }
      presetList.innerHTML = chips.join("");
    }

    // EQ 竖向滑块（5 段 / 10 段）
    const eqGrid = $("#fxEqGrid");
    if (eqGrid) {
      const isFive = fx.bandCount === 5;
      eqGrid.classList.toggle("bands-5", isFive);
      if (isFive) {
        eqGrid.innerHTML = FX.FIVE_BAND_GROUPS.map((g, gIdx) => {
          const avg =
            Math.round(
              (((Number(fx.bands[g.indices[0]]) || 0) + (Number(fx.bands[g.indices[1]]) || 0)) / 2) *
                2
            ) / 2;
          const dbText = avg > 0 ? `+${avg}` : String(avg);
          return `<div class="fx-band">
            <span class="fx-band-db" data-fx-db="5:${gIdx}">${esc(dbText)}</span>
            <div class="fx-band-slider-wrap">
              <input class="fx-band-slider" type="range" min="-12" max="12" step="0.5" value="${avg}" data-fx-slider-5="${gIdx}">
            </div>
            <span class="fx-band-freq">${esc(g.label)}</span>
          </div>`;
        }).join("");
      } else {
        eqGrid.innerHTML = FX.BAND_LABELS.map((label, idx) => {
          const val = Number(fx.bands[idx]) || 0;
          const dbText = val > 0 ? `+${val}` : String(val);
          return `<div class="fx-band">
            <span class="fx-band-db" data-fx-db="10:${idx}">${esc(dbText)}</span>
            <div class="fx-band-slider-wrap">
              <input class="fx-band-slider" type="range" min="-12" max="12" step="0.5" value="${val}" data-fx-slider-10="${idx}">
            </div>
            <span class="fx-band-freq">${esc(label)}</span>
          </div>`;
        }).join("");
      }
    }

    // 防爆音 / 音量均衡
    document.querySelectorAll("[data-fx-comp]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.fxComp === fx.compressor);
    });
    const compHint = $("#fxCompHint");
    if (compHint) {
      compHint.textContent =
        fx.compressor === "night"
          ? "强压缩 · 深夜小音量清晰"
          : fx.compressor === "normal"
            ? "自动拉平不同视频音量差"
            : "原样动态范围";
    }

    // 立体声场扩展
    const stereoRange = $("#fxStereoRange");
    const stereoVal = $("#fxStereoVal");
    if (stereoRange) stereoRange.value = String(fx.stereoWidth);
    if (stereoVal) stereoVal.textContent = `${fx.stereoWidth}%`;

    // 电子管温暖 / 高频激励
    const excRange = $("#fxExciterRange");
    const excVal = $("#fxExciterVal");
    if (excRange) excRange.value = String(fx.exciter);
    if (excVal) excVal.textContent = `${fx.exciter}%`;

    // 声学空间混响
    document.querySelectorAll("[data-fx-reverb]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.fxReverb === fx.reverb);
    });
    const revHint = $("#fxReverbHint");
    if (revHint) {
      const revLabels = { off: "纯干声直通", studio: "紧致自然 · 适合人声", live: "温暖现场氛围", hall: "宽广空间沉浸" };
      revHint.textContent = revLabels[fx.reverb] || "纯干声直通";
    }

    // 平滑淡入淡出
    const fadeBtn = $("#toggleSmoothFade");
    if (fadeBtn) {
      fadeBtn.classList.toggle("on", fx.smoothFade);
      fadeBtn.setAttribute("aria-checked", String(fx.smoothFade));
    }

    // 实时频谱条
    const specBtn = $("#toggleSpectrum");
    if (specBtn) {
      specBtn.classList.toggle("on", fx.spectrum);
      specBtn.setAttribute("aria-checked", String(fx.spectrum));
    }

    applyAudioFx();
    syncSpectrumVisibility();
  }

  function setDrawer(open) {
    drawerOpen = Boolean(open);
    $("#rightDrawer").classList.toggle("open", drawerOpen);
    $("#drawerBackdrop").classList.toggle("open", drawerOpen);
    $("#barDrawerToggle").classList.toggle("active", drawerOpen && activeDrawerTab === "queue");
  }

  function renderDrawerTabs() {
    document.querySelectorAll(".drawer-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.drawer === activeDrawerTab);
    });
    $("#drawerQueue").style.display = activeDrawerTab === "queue" ? "block" : "none";
    $("#drawerFx").style.display = activeDrawerTab === "fx" ? "block" : "none";
    $("#drawerSettings").style.display = activeDrawerTab === "settings" ? "block" : "none";
    $("#barDrawerToggle")?.classList.toggle("active", drawerOpen && activeDrawerTab === "queue");
  }

  // ==================== 音频引擎 ====================

  function isStreamExpired() {
    return playback.streamFetchedAt > 0 && Date.now() - playback.streamFetchedAt > STREAM_URL_MAX_AGE_MS;
  }

  function stopPlaybackWatchdog() {
    if (stallWatchdogTimer) {
      clearInterval(stallWatchdogTimer);
      stallWatchdogTimer = null;
    }
  }

  function startPlaybackWatchdog() {
    stopPlaybackWatchdog();
    playback.lastProgressTime = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    playback.lastProgressWallAt = Date.now();
    stallWatchdogTimer = setInterval(() => {
      if (!playback.trackId || !playback.autoPlayOnLoad) {
        stopPlaybackWatchdog();
        return;
      }
      if (playback.loading || playback.recovering) return;
      if (audio.paused && !playback.buffering) {
        stopPlaybackWatchdog();
        return;
      }

      const nowTs = Date.now();
      const curTime = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
      if (Math.abs(curTime - playback.lastProgressTime) > 0.05) {
        playback.lastProgressTime = curTime;
        playback.lastProgressWallAt = nowTs;
        if (playback.buffering) {
          playback.buffering = false;
          updatePlayerBar();
          updatePlayingVisuals();
        }
        return;
      }

      if (nowTs - playback.lastProgressWallAt >= STALL_TIMEOUT_MS) {
        recoverPlayback("stalled");
      }
    }, WATCHDOG_INTERVAL_MS);
  }

  function safePlayAudio({ fadeIn = true, token = playback.loadToken } = {}) {
    if (token !== playback.loadToken) return Promise.resolve(false);
    if (fadeIn) {
      fxEngine?.fadeIn(0.24);
    } else {
      fxEngine?.resetFadeImmediate();
      fxEngine?.resume();
    }
    playback.lastProgressWallAt = Date.now();
    startPlaybackWatchdog();

    return audio
      .play()
      .then(() => {
        if (token !== playback.loadToken) return false;
        fxEngine?.ensureAudible();
        return true;
      })
      .catch((err) => {
        if (token !== playback.loadToken) return false;
        if (err?.name === "AbortError") return false;
        if (err?.name === "NotAllowedError") {
          fxEngine?.resetFadeImmediate();
          playback.autoPlayOnLoad = false;
          playback.buffering = false;
          stopPlaybackWatchdog();
          updatePlayerBar();
          updatePlayingVisuals();
          toast("浏览器拦截了自动播放，请点击播放按钮");
          return false;
        }
        recoverPlayback("play_error");
        return false;
      });
  }

  async function loadAndPlayTrack(
    track,
    { playlistId = null, autoPlay = true, restoreProgress = true, queueIds = null, queueItems = null, queueLabel = "" } = {}
  ) {
    if (!track) return;
    persistCurrentProgress(true);
    stopPlaybackWatchdog();
    playActionSeq += 1;

    const savedTrack = S.upsertTrack(store, track);
    const token = ++playback.loadToken;
    const savedPos = store.memory.positions[savedTrack.id];
    const shouldSeek =
      restoreProgress &&
      store.memory.autoRestoreProgress &&
      savedPos &&
      Number.isFinite(savedPos.time) &&
      savedPos.time > 5 &&
      (!savedPos.duration || savedPos.time < savedPos.duration - 5);

    playback = {
      trackId: savedTrack.id,
      playlistId: playlistId || store.memory.activePlaylistId,
      queueIds: Array.isArray(queueIds) && queueIds.length ? [...queueIds] : null,
      queueItems: Array.isArray(queueItems) && queueItems.length ? [...queueItems] : null,
      queueLabel: queueLabel || "",
      urls: [],
      urlIndex: 0,
      refreshCount: 0,
      streamFetchedAt: 0,
      qualityLabel: "解析中",
      loading: true,
      buffering: autoPlay,
      recovering: false,
      loadToken: token,
      pendingSeek: shouldSeek ? savedPos.time : 0,
      silentSeek: false,
      autoPlayOnLoad: autoPlay,
      lastProgressTime: shouldSeek ? savedPos.time : 0,
      lastProgressWallAt: Date.now(),
      smoothSinceAt: 0,
    };

    store.memory.lastTrackId = savedTrack.id;
    store.memory.lastPlaylistId = playback.playlistId;
    if (!shouldSeek) {
      S.savePosition(store, savedTrack.id, 0, savedTrack.duration || 0);
      $("#elapsed").textContent = "00:00";
      $("#bar").style.width = "0%";
    }
    if (autoPlay) S.recordPlay(store, savedTrack, playback.playlistId);
    scheduleSave();

    updateNowPlayingUI();
    updatePlayerBar();
    loadLyricsForTrack(savedTrack);
    renderQueue();
    if (store.memory.activeTab !== "search") renderList();

    try {
      const info = await callBgApi("BILIMUSIC_API_GET_AUDIO", {
        bvid: savedTrack.bvid,
        p: savedTrack.p || 1,
        url: savedTrack.url,
        preferQuality: store.memory.preferQuality || "auto",
      });
      if (token !== playback.loadToken) return;

      if (info.cover && !savedTrack.cover) savedTrack.cover = info.cover;
      if (info.duration && !savedTrack.duration) savedTrack.duration = info.duration;
      if (info.author && savedTrack.author === "Bilibili 创作者") savedTrack.author = info.author;
      const hasHiRes = Boolean(
        info.hasHiRes ||
          Number(info.qualityId) === 30251 ||
          (Array.isArray(info.qualities) && info.qualities.some((q) => q.id === 30251))
      );
      const hiResChanged = hasHiRes !== Boolean(savedTrack.isHiRes);
      savedTrack.isHiRes = hasHiRes;
      scheduleSave();

      playback.urls = info.urls || [];
      playback.qualities = Array.isArray(info.qualities) ? info.qualities : [];
      playback.qualityId = Number(info.qualityId) || 0;
      playback.hasHiRes = hasHiRes;
      playback.hiResPlayable = Boolean(info.hiResPlayable);
      playback.urlIndex = 0;
      playback.streamFetchedAt = Date.now();
      playback.qualityLabel = info.qualityLabel || "DASH";
      playback.loading = false;
      if (hiResChanged) {
        if (store.memory.activeTab !== "search") renderList();
        renderQueue();
      }

      if (!playback.urls.length) throw new Error("未获取到音频流");

      if (!audio.paused) {
        await fxEngine?.fadeOut(0.14);
        if (token !== playback.loadToken) return;
      }

      const wantPlay = playback.autoPlayOnLoad;
      playback.buffering = wantPlay;
      audio.src = playback.urls[0];
      audio.load();
      updateNowPlayingUI();
      updatePlayerBar();
      updateMediaSession(savedTrack);

      if (wantPlay) {
        safePlayAudio({ fadeIn: true, token });
      } else {
        fxEngine?.resetFadeImmediate();
      }
    } catch (err) {
      if (token !== playback.loadToken) return;
      playback.loading = false;
      playback.buffering = false;
      playback.qualityLabel = "失败";
      stopPlaybackWatchdog();
      updateNowPlayingUI();
      updatePlayerBar();
      toast(`播放失败：${err?.message || "无法获取音频流"}`);
    }
  }

  async function recoverPlayback(reason = "error") {
    if (!playback.trackId || playback.loading || playback.recovering) return;
    if (!audio.src && reason === "error") return;

    const token = playback.loadToken;
    playback.recovering = true;
    playback.buffering = playback.autoPlayOnLoad;
    updatePlayerBar();
    updatePlayingVisuals();

    const resumeAt =
      Number.isFinite(audio.currentTime) && audio.currentTime > 1
        ? audio.currentTime
        : playback.pendingSeek;

    // 1. 优先尝试当前音频流列表中的下一个备用 CDN 节点（若流尚未过期）
    if (!isStreamExpired() && playback.urlIndex + 1 < playback.urls.length) {
      playback.urlIndex += 1;
      playback.pendingSeek = resumeAt;
      playback.silentSeek = true;
      playback.lastProgressWallAt = Date.now();
      if (reason === "stalled") {
        toast("音频缓冲卡顿，正在切换备用线路…");
      }
      audio.src = playback.urls[playback.urlIndex];
      audio.load();
      playback.recovering = false;
      if (playback.autoPlayOnLoad) {
        safePlayAudio({ fadeIn: false, token });
      }
      return;
    }

    // 2. 所有备用节点失效或直链过期时，重新向 B 站拉取全新签名的音频流（最多自动重试 2 次）
    if (playback.refreshCount < 2) {
      playback.refreshCount += 1;
      const track = currentTrack();
      if (track) {
        toast(reason === "stalled" ? "音频连接超时，正在重新拉取音频流…" : "音频流波动，正在重新拉取…");
        try {
          const info = await callBgApi("BILIMUSIC_API_GET_AUDIO", {
            bvid: track.bvid,
            p: track.p || 1,
            url: track.url,
            preferQuality: store.memory.preferQuality || "auto",
          });
          if (token !== playback.loadToken) return;
          playback.urls = info.urls || [];
          playback.qualities = Array.isArray(info.qualities) ? info.qualities : playback.qualities;
          playback.qualityId = Number(info.qualityId) || playback.qualityId;
          playback.qualityLabel = info.qualityLabel || playback.qualityLabel;
          playback.urlIndex = 0;
          playback.streamFetchedAt = Date.now();
          playback.pendingSeek = resumeAt;
          playback.silentSeek = true;
          playback.lastProgressWallAt = Date.now();
          if (playback.urls.length) {
            audio.src = playback.urls[0];
            audio.load();
            playback.recovering = false;
            updateNowPlayingUI();
            if (playback.autoPlayOnLoad) {
              safePlayAudio({ fadeIn: true, token });
            }
            return;
          }
        } catch {}
      }
    }

    if (token !== playback.loadToken) return;
    playback.recovering = false;
    playback.buffering = false;
    playback.autoPlayOnLoad = false;
    stopPlaybackWatchdog();
    fxEngine?.resetFadeImmediate();
    toast("音频加载失败，可能该视频受限或网络异常");
    updatePlayerBar();
    updatePlayingVisuals();
  }

  function handleAudioError() {
    recoverPlayback("error");
  }

  function updateMediaSession(track) {
    if (!("mediaSession" in navigator) || !track) return;
    const q = getPlaybackQueue();
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: S.getDisplayTitle(track),
        artist: track.author || "Bilibili",
        album: q.label || "LOOP",
        artwork: track.cover ? [{ src: track.cover, sizes: "512x512", type: "image/jpeg" }] : [],
      });
      navigator.mediaSession.setActionHandler("play", () => togglePlay(true));
      navigator.mediaSession.setActionHandler("pause", () => togglePlay(false));
      navigator.mediaSession.setActionHandler("previoustrack", () => jumpTrack(-1));
      navigator.mediaSession.setActionHandler("nexttrack", () => jumpTrack(1));
      navigator.mediaSession.setActionHandler("seekto", (details) => {
        if (Number.isFinite(details.seekTime) && Number.isFinite(audio.duration)) {
          audio.currentTime = Math.min(audio.duration, Math.max(0, details.seekTime));
          persistCurrentProgress(true);
        }
      });
    } catch {}
  }

  function togglePlay(forcePlay = null) {
    const track = currentTrack();
    if (!track) {
      const pl = activePlaylist();
      if (pl && pl.trackIds.length > 0) {
        const first = store.tracks[pl.trackIds[0]];
        if (first) loadAndPlayTrack(first, { playlistId: pl.id, autoPlay: true });
      } else {
        toast("歌单为空，先搜索 B 站歌曲或导入合集吧");
      }
      return;
    }

    const actionSeq = ++playActionSeq;

    // 正在拉取音频流时，仅同步用户播放/暂停意图，避免误播放旧流
    if (playback.loading) {
      const wantPlay = forcePlay !== null ? forcePlay : !playback.autoPlayOnLoad;
      playback.autoPlayOnLoad = wantPlay;
      playback.buffering = wantPlay;
      updatePlayerBar();
      return;
    }

    const shouldPlay = forcePlay !== null ? forcePlay : (audio.paused && !playback.buffering);
    if (shouldPlay) {
      // 无可用流、已出错或签名直链已超过有效期时，自动重新拉取最新音频流
      if (
        !audio.src ||
        audio.error ||
        isStreamExpired() ||
        (audio.readyState === 0 && audio.networkState === HTMLMediaElement.NETWORK_NO_SOURCE)
      ) {
        loadAndPlayTrack(track, {
          playlistId: playback.playlistId,
          autoPlay: true,
          restoreProgress: true,
        });
        return;
      }

      playback.autoPlayOnLoad = true;
      playback.buffering = audio.readyState < 3;
      safePlayAudio({ fadeIn: true });
    } else {
      playback.autoPlayOnLoad = false;
      playback.buffering = false;
      stopPlaybackWatchdog();
      if (fxEngine && getAudioFx().enabled && getAudioFx().smoothFade && !audio.paused) {
        fxEngine.fadeOut(0.15).then(() => {
          if (actionSeq === playActionSeq && !playback.autoPlayOnLoad) {
            audio.pause();
            fxEngine.resetFadeImmediate();
            updatePlayerBar();
            updatePlayingVisuals();
          }
        });
      } else {
        audio.pause();
        fxEngine?.resetFadeImmediate();
      }
    }
    updatePlayerBar();
    updatePlayingVisuals();
  }

  function jumpTrack(step) {
    const q = getPlaybackQueue();
    const tracks = q.tracks;
    if (!tracks.length) return toast("当前播放列表为空");

    const getTid = (t) => t?.id || (t?.url ? S.parseBiliUrl(t.url).id : "");
    const curIdx = tracks.findIndex((t) => getTid(t) === playback.trackId);
    const mode = store.memory.playMode;
    let nextTrack = null;

    if (mode === "shuffle") {
      if (tracks.length === 1) nextTrack = tracks[0];
      else {
        const candidates = tracks.filter((t) => getTid(t) !== playback.trackId);
        nextTrack = candidates[Math.floor(Math.random() * candidates.length)] || tracks[0];
      }
    } else if (curIdx === -1) {
      nextTrack = step > 0 ? tracks[0] : tracks[tracks.length - 1];
    } else {
      const targetIdx = curIdx + step;
      if (targetIdx >= 0 && targetIdx < tracks.length) nextTrack = tracks[targetIdx];
      else if (mode === "loop" || mode === "single") {
        nextTrack = tracks[(targetIdx + tracks.length) % tracks.length];
      } else {
        return toast(step > 0 ? "已经是列表最后一首" : "已经是列表第一首");
      }
    }

    if (nextTrack) {
      loadAndPlayTrack(nextTrack, {
        playlistId: q.playlistId,
        autoPlay: true,
        restoreProgress: false,
        queueIds: playback.queueIds,
        queueItems: playback.queueItems,
        queueLabel: playback.queueLabel,
      });
    }
  }

  function persistCurrentProgress(force = false) {
    if (!playback.trackId || !Number.isFinite(audio.currentTime)) return;
    const nowTs = Date.now();
    if (!force && nowTs - lastProgressSaveAt < 3000) return;
    lastProgressSaveAt = nowTs;
    S.savePosition(store, playback.trackId, audio.currentTime, audio.duration);
    scheduleSave(force);
    renderMemoryBox();
  }

  audio.addEventListener("loadedmetadata", () => {
    if (
      playback.pendingSeek > 0 &&
      Number.isFinite(audio.duration) &&
      playback.pendingSeek < audio.duration - 2
    ) {
      audio.currentTime = playback.pendingSeek;
      if (playback.autoPlayOnLoad && !playback.silentSeek) {
        toast(`已恢复上次进度 ${fmt(playback.pendingSeek)}`);
      }
      playback.pendingSeek = 0;
      playback.silentSeek = false;
    }
    updatePlayerBar();
  });

  audio.addEventListener("waiting", () => {
    if (!audio.paused && playback.autoPlayOnLoad) {
      playback.buffering = true;
      playback.smoothSinceAt = 0;
      startPlaybackWatchdog();
      updatePlayerBar();
      updatePlayingVisuals();
    }
  });

  audio.addEventListener("stalled", () => {
    if (!audio.paused && playback.autoPlayOnLoad) {
      playback.buffering = true;
      playback.smoothSinceAt = 0;
      startPlaybackWatchdog();
      updatePlayerBar();
      updatePlayingVisuals();
    }
  });

  audio.addEventListener("canplay", () => {
    if (playback.buffering && !playback.loading && !playback.recovering) {
      playback.buffering = false;
      playback.lastProgressWallAt = Date.now();
      updatePlayerBar();
      updatePlayingVisuals();
    }
  });

  audio.addEventListener("playing", () => {
    playback.buffering = false;
    playback.lastProgressTime = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    playback.lastProgressWallAt = Date.now();
    if (!playback.smoothSinceAt) playback.smoothSinceAt = Date.now();
    fxEngine?.ensureAudible();
    startPlaybackWatchdog();
    startSpectrumLoop();
    updateNowPlayingUI();
    updatePlayerBar();
    updatePlayingVisuals();
  });

  audio.addEventListener("timeupdate", () => {
    const cur = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    if (Math.abs(cur - playback.lastProgressTime) > 0.05) {
      const nowTs = Date.now();
      playback.lastProgressTime = cur;
      playback.lastProgressWallAt = nowTs;
      if (playback.buffering) {
        playback.buffering = false;
        updatePlayingVisuals();
      }
      if (!playback.smoothSinceAt) {
        playback.smoothSinceAt = nowTs;
      } else if (playback.refreshCount > 0 && nowTs - playback.smoothSinceAt > 15000) {
        // 连续稳定播放超过 15 秒后重置自动重试计数，避免长时间听歌后期无法自愈
        playback.refreshCount = 0;
      }
    }
    persistCurrentProgress(false);
    updatePlayerBar();
    syncLyricsHighlight(cur, false);
  });

  audio.addEventListener("play", () => {
    fxEngine?.resume();
    startPlaybackWatchdog();
    startSpectrumLoop();
    updateNowPlayingUI();
    updatePlayerBar();
    updatePlayingVisuals();
  });

  audio.addEventListener("pause", () => {
    playback.buffering = false;
    playback.smoothSinceAt = 0;
    stopPlaybackWatchdog();
    persistCurrentProgress(true);
    updateNowPlayingUI();
    updatePlayerBar();
    updatePlayingVisuals();
  });

  audio.addEventListener("ended", () => {
    stopPlaybackWatchdog();
    playback.buffering = false;
    if (playback.trackId) {
      S.savePosition(store, playback.trackId, 0, audio.duration || 0);
      scheduleSave(true);
    }
    if (store.memory.playMode === "single") {
      const t = currentTrack();
      if (t && isStreamExpired()) {
        loadAndPlayTrack(t, {
          playlistId: playback.playlistId,
          autoPlay: true,
          restoreProgress: false,
        });
      } else {
        audio.currentTime = 0;
        safePlayAudio({ fadeIn: false });
      }
      return;
    }
    if (store.memory.autoPlayNext) jumpTrack(1);
  });

  audio.addEventListener("error", handleAudioError);

  window.addEventListener("online", () => {
    if (playback.trackId && playback.autoPlayOnLoad && (playback.buffering || audio.error)) {
      playback.refreshCount = 0;
      recoverPlayback("online");
    }
  });

  // ==================== UI 渲染 ====================

  function updatePlayingVisuals() {
    const isPlaying = !audio.paused && !playback.loading && !playback.buffering;
    document.querySelectorAll(".eq-bars").forEach((el) => {
      el.classList.toggle("paused", !isPlaying);
    });
    $("#turntable").classList.toggle("playing", isPlaying);
    $("#immersionView").classList.toggle("is-playing", isPlaying);
  }

  function updateNowPlayingUI() {
    const t = currentTrack();
    const q = getPlaybackQueue();
    const title = t ? S.getDisplayTitle(t) : "尚未播放";
    const author = t ? t.author : "LOOP Music";

    document.title = t ? `${audio.paused ? "" : "▶ "}${title} · LOOP` : "LOOP · 独立音乐播放器";
    $("#miniTitle").textContent = title;
    $("#miniAuthor").textContent = author;

    // 沉浸页顶栏信息同步
    $("#immPlaylistName").textContent = q.label || "私人致享";

    const qText = playback.qualityLabel || "192k AAC";
    const qBadge = $("#qualityBadge");
    if (qBadge) {
      qBadge.textContent = qText;
      qBadge.classList.toggle("hires", playback.qualityId === 30251 || /hi-res/i.test(qText));
      qBadge.title =
        Array.isArray(playback.qualities) && playback.qualities.length > 1
          ? `当前音质：${qText}（点击切换其他音质档位）`
          : `当前音质：${qText}`;
    }
    $("#immQualityPill").textContent = qText;

    ["mini", "immCover"].forEach((id) => {
      const el = $("#" + id);
      if (el) {
        if (t?.cover) el.src = t.cover;
        else el.removeAttribute("src");
      }
    });

    $("#openSourceBtn").style.display = t?.url ? "inline-flex" : "none";
    $("#heroImportBtn").style.display = t?.bvid ? "inline-flex" : "none";
    const barHeart = $("#barAddToPl");
    if (barHeart) {
      barHeart.style.display = t ? "grid" : "none";
      const inPlIds = t ? S.getTrackCustomPlaylistIds(store, t.id) : [];
      const isCollected = inPlIds.length > 0;
      barHeart.classList.toggle("is-collected", isCollected);
      if (isCollected) {
        const names = inPlIds
          .map((id) => S.getPlaylist(store, id)?.name)
          .filter(Boolean)
          .join("、");
        barHeart.title = `已收藏在：${names}（点击管理所属歌单）`;
      } else {
        barHeart.title = "收藏到自建歌单";
      }
    }
    $("#barDownloadBtn").style.display = t?.bvid ? "grid" : "none";
    $("#barOpenSource").style.display = t?.url ? "grid" : "none";

    updatePlayingVisuals();
    renderMemoryBox();
    updateLyricTimingUI();
    if (store.memory.activeTab === "home") renderHome();
  }

  function applyTheme(theme) {
    const next = theme === "light" ? "light" : "dark";
    store.memory.theme = next;
    document.documentElement.setAttribute("data-theme", next);
    const btn = $("#themeToggleBtn");
    if (btn) {
      btn.innerHTML = next === "dark" ? ICONS.sun : ICONS.moon;
      btn.title = next === "dark" ? "切换到白天模式" : "切换到黑夜模式";
    }
    const immBtn = $("#immThemeToggleBtn");
    if (immBtn) {
      immBtn.innerHTML = next === "dark" ? ICONS.sun : ICONS.moon;
      immBtn.title = next === "dark" ? "切换到白天模式" : "切换到黑夜模式";
    }
    const drawerBtn = $("#drawerThemeBtn");
    if (drawerBtn) {
      drawerBtn.textContent = next === "dark" ? "☀ 白天模式" : "🌙 黑夜模式";
    }
  }

  function getGreetingText() {
    const h = new Date().getHours();
    if (h < 6) return "夜深了，听点轻松的吧";
    if (h < 12) return "早上好，准备听点什么？";
    if (h < 18) return "下午好，准备听点什么？";
    return "晚上好，准备听点什么？";
  }

  function renderHome() {
    $("#homeGreeting").textContent = getGreetingText();

    // 1. 焦点继续播放卡片
    const allLibIds = S.getAllLibraryTrackIds(store);
    const heroTrack =
      currentTrack() ||
      (store.memory.lastTrackId && store.tracks[store.memory.lastTrackId]) ||
      (allLibIds[0] && store.tracks[allLibIds[0]]) ||
      null;

    if (heroTrack) {
      $("#homeHeroBadge").textContent = currentTrack() && !audio.paused ? "正在播放" : "继续播放";
      $("#homeHeroTitle").textContent = S.getDisplayTitle(heroTrack);
      const durStr = heroTrack.duration ? ` · ${fmt(heroTrack.duration)}` : "";
      $("#homeHeroSub").textContent = `来自 ${heroTrack.author}${durStr}`;
      $("#homeHeroPlayLabel").textContent = currentTrack()?.id === heroTrack.id && !audio.paused ? "暂停播放" : "继续播放";
      $("#homeHeroBg").style.backgroundImage = heroTrack.cover ? `url("${heroTrack.cover}")` : "none";
    } else {
      $("#homeHeroBadge").textContent = "LOOP 音乐空间";
      $("#homeHeroTitle").textContent = "开始你的 B 站音乐之旅";
      $("#homeHeroSub").textContent = "在顶部搜索歌曲，或点击「导入合集」一键整理歌单";
      $("#homeHeroPlayLabel").textContent = "去搜索音乐";
      $("#homeHeroBg").style.backgroundImage = "none";
    }

    // 2. 右侧：最近添加（仅从已收藏曲库按 addedAt 倒序取前 4 首，排除未收藏的搜索试听）
    const recentTracks = allLibIds
      .map((id) => store.tracks[id])
      .filter(Boolean)
      .sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0))
      .slice(0, 4);
    const recentEl = $("#homeRecentList");
    const defaultCustomId = getTargetCustomPlaylistId();
    if (!recentTracks.length) {
      recentEl.innerHTML = '<div class="empty" style="padding:26px 16px;margin-top:0">暂无收藏曲目，搜索 B 站或导入合集即可添加。</div>';
    } else {
      recentEl.innerHTML = recentTracks
        .map(
          (t) => `<div class="recent-row ${t.id === playback.trackId ? "current" : ""}" data-play-id="${esc(t.id)}" data-play-pl="${esc(defaultCustomId)}" data-play-context="home_recent">
            <img class="recent-thumb" src="${esc(t.cover)}" referrerpolicy="no-referrer" alt="" loading="lazy">
            <div class="recent-text">
              <b>${esc(S.getDisplayTitle(t))}</b>
              <small>${esc(t.author)}</small>
            </div>
            <span class="recent-dur">${t.duration ? fmt(t.duration) : "--:--"}</span>
            <button class="icon-btn" data-add-other="${esc(t.id)}" title="管理所属歌单">＋</button>
          </div>`
        )
        .join("");
    }

    // 3. 下方：自建歌单与收藏合集两排卡片网格
    const buildCardHtml = (pl, isCol) => {
      const tracks = pl.trackIds.map((id) => store.tracks[id]).filter(Boolean);
      const covers = [];
      for (const t of tracks) {
        if (t.cover && !covers.includes(t.cover)) {
          covers.push(t.cover);
          if (covers.length === 4) break;
        }
      }
      const coverInner =
        covers.length >= 4
          ? covers.map((c) => `<img src="${esc(c)}" referrerpolicy="no-referrer" alt="">`).join("")
          : covers.length >= 1
            ? `<img src="${esc(covers[0])}" referrerpolicy="no-referrer" alt="">`
            : '<span style="font-size:32px;opacity:.35">♫</span>';

      const newCount = isCol ? Number(pl.sync?.lastAddedCount) || 0 : 0;
      const badgeHtml = isCol
        ? newCount > 0
          ? `<span class="pl-card-badge new">+${newCount} 更新</span>`
          : `<span class="pl-card-badge">${esc(pl.source?.label || "合集")}</span>`
        : "";
      const subText = isCol
        ? `${pl.trackIds.length} 首 · ${fmtRelativeSyncTime(pl.sync?.lastSyncedAt)}`
        : `${pl.trackIds.length} 首 · 自建歌单`;

      return `<div class="pl-card" data-playlist="${esc(pl.id)}">
        <div class="pl-card-cover ${covers.length >= 4 ? "collage" : ""}">
          ${coverInner}
          ${badgeHtml}
          ${
            tracks.length
              ? `<button class="pl-card-play" data-pl-play="${esc(pl.id)}" title="播放列表">${ICONS.playSm}</button>`
              : ""
          }
        </div>
        <div class="pl-card-body">
          <b>${esc(pl.name)}</b>
          <small>${esc(subText)}</small>
        </div>
      </div>`;
    };

    const customPls = S.getCustomPlaylists(store);
    const collections = S.getCollections(store);

    const gridEl = $("#homePlaylistGrid");
    if (gridEl) {
      const addCard = `<div class="pl-card pl-card-add" id="homeNewPlCard">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        <span>新建自建歌单</span>
      </div>`;
      gridEl.innerHTML = customPls.map((pl) => buildCardHtml(pl, false)).join("") + addCard;
    }

    const colGridEl = $("#homeCollectionGrid");
    if (colGridEl) {
      const addColCard = `<div class="pl-card pl-card-add" id="homeAddColCard">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        <span>订阅 B 站合集</span>
      </div>`;
      colGridEl.innerHTML = collections.map((pl) => buildCardHtml(pl, true)).join("") + addColCard;
    }
  }

  function updatePlayerBar() {
    const isBusy = playback.loading || playback.buffering || playback.recovering;
    const isPlaying = !audio.paused && !isBusy;
    $("#play").innerHTML = isBusy
      ? ICONS.loading
      : isPlaying
        ? ICONS.pause
        : ICONS.play;

    const dur = Number.isFinite(audio.duration) ? audio.duration : (currentTrack()?.duration || 0);
    const cur = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    $("#elapsed").textContent = fmt(cur);
    $("#duration").textContent = fmt(dur);
    $("#bar").style.width = `${dur > 0 ? Math.min(100, (100 * cur) / dur) : 0}%`;

    const volEl = $("#volume");
    if (document.activeElement !== volEl) volEl.value = String(audio.volume);
    $("#muteBtn").innerHTML =
      audio.volume === 0 ? ICONS.volMute : audio.volume < 0.5 ? ICONS.volLow : ICONS.volHigh;
  }

  function updateModeButton() {
    const btn = $("#modeBtn");
    if (!btn) return;
    const info = getPlayModeInfo();
    btn.innerHTML = info.icon;
    btn.title = `播放模式：${info.label}（点击切换）`;
    btn.classList.toggle("active", info.key === "shuffle" || info.key === "single");
  }

  function renderSidebar() {
    const customPls = S.getCustomPlaylists(store);
    const collections = S.getCollections(store);
    const libIds = S.getAllLibraryTrackIds(store);
    $("#libCount").textContent = String(libIds.length);
    $("#histCount").textContent = String(store.history.length);
    $("#plTotalCount").textContent = `(${customPls.length})`;
    const colCountEl = $("#colTotalCount");
    if (colCountEl) colCountEl.textContent = `(${collections.length})`;

    document.querySelectorAll(".nav-item[data-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === store.memory.activeTab);
    });

    const renderNavItem = (pl, isCol) => {
      const active =
        store.memory.activeTab === "playlist" && store.memory.activePlaylistId === pl.id;
      const firstTrack = pl.trackIds.map((id) => store.tracks[id]).find((t) => t?.cover);
      const dotHtml = firstTrack?.cover
        ? `<img src="${esc(firstTrack.cover)}" referrerpolicy="no-referrer" alt="">`
        : "♫";
      let statusHtml = "";
      if (isCol) {
        const newCount = Number(pl.sync?.lastAddedCount) || 0;
        if (syncingCollectionIds.has(pl.id) || pl.sync?.lastStatus === "syncing") {
          statusHtml = '<span class="col-new-badge" style="opacity:.7">↻</span>';
        } else if (pl.sync?.lastStatus === "error") {
          statusHtml = `<span class="col-err-dot" title="同步失败：${esc(pl.sync?.lastError || "请稍后重试")}"></span>`;
        } else if (newCount > 0) {
          statusHtml = `<span class="col-new-badge" title="新增 ${newCount} 首">+${newCount}</span>`;
        }
      }
      const subText = isCol
        ? `${pl.trackIds.length} 首${pl.sync?.autoSync === false ? " · 手动" : " · 自动"}`
        : `${pl.trackIds.length} 首`;
      return `<button class="nav-item pl-nav-item ${active ? "active" : ""}" data-playlist="${esc(pl.id)}">
        <span class="pl-mini-dot">${dotHtml}</span>
        <span class="pl-nav-text">
          <b>${esc(pl.name)}</b>
          <small>${esc(subText)}</small>
        </span>
        ${statusHtml}
      </button>`;
    };

    $("#playlistNav").innerHTML = customPls.map((pl) => renderNavItem(pl, false)).join("");

    const colNav = $("#collectionNav");
    if (colNav) {
      colNav.innerHTML = collections.length
        ? collections.map((pl) => renderNavItem(pl, true)).join("")
        : '<div class="sidebar-empty-hint">暂无收藏合集，点击右上角 ＋ 订阅 B 站长期更新的音乐合集。</div>';
    }

    const syncAllBtn = $("#syncAllCollectionsBtn");
    if (syncAllBtn) {
      syncAllBtn.classList.toggle("sync-spin", syncingAllCollections);
      syncAllBtn.disabled = syncingAllCollections;
    }

    const sel = $("#targetPlaylist");
    if (sel) {
      const selectedId = getTargetCustomPlaylistId();
      sel.innerHTML = customPls
        .map(
          (pl) =>
            `<option value="${esc(pl.id)}" ${pl.id === selectedId ? "selected" : ""}>默认加入：${esc(pl.name)}</option>`
        )
        .join("");
    }
  }

  function renderMemoryBox() {
    const winModeBtn = $("#toggleWindowMode");
    const prefQSel = $("#preferQualitySelect");
    const autoNextBtn = $("#toggleAutoNext");
    const autoRestoreBtn = $("#toggleAutoRestore");
    if (winModeBtn) {
      const isPopup = store.memory.windowMode !== "tab";
      winModeBtn.classList.toggle("on", isPopup);
      winModeBtn.setAttribute("aria-checked", String(isPopup));
    }
    if (prefQSel) {
      prefQSel.value = store.memory.preferQuality || "auto";
    }
    if (autoNextBtn) {
      autoNextBtn.classList.toggle("on", store.memory.autoPlayNext);
      autoNextBtn.setAttribute("aria-checked", String(store.memory.autoPlayNext));
    }
    if (autoRestoreBtn) {
      autoRestoreBtn.classList.toggle("on", store.memory.autoRestoreProgress);
      autoRestoreBtn.setAttribute("aria-checked", String(store.memory.autoRestoreProgress));
    }
    const pos = playback.trackId && store.memory.positions[playback.trackId];
    $("#savedPosText").textContent = pos && pos.time > 0 ? fmt(pos.time) : "--:--";

    const ss = store.memory.syncSettings || { enabled: true, intervalMinutes: 60 };
    const syncSwitch = $("#toggleGlobalAutoSync");
    if (syncSwitch) {
      const enabled = ss.enabled !== false;
      syncSwitch.classList.toggle("on", enabled);
      syncSwitch.setAttribute("aria-checked", String(enabled));
    }
    const syncIntSel = $("#syncIntervalSelect");
    if (syncIntSel) {
      syncIntSel.value = String(ss.intervalMinutes !== undefined ? ss.intervalMinutes : 60);
    }
    const syncNowBtn = $("#settingsSyncNowBtn");
    if (syncNowBtn) {
      syncNowBtn.disabled = syncingAllCollections;
      syncNowBtn.textContent = syncingAllCollections ? "↻ 正在同步全部合集…" : "↻ 立即同步全部收藏合集";
    }
  }

  function renderQueue() {
    const q = getPlaybackQueue();
    const tracks = q.tracks;
    $("#queueTitle").textContent = q.isVirtual ? `当前队列 · ${q.label}` : `来自歌单 · ${q.label}`;
    $("#qcount").textContent = String(tracks.length);
    $("#queue").innerHTML = tracks.length
      ? tracks
          .slice(0, 60)
          .map((t, idx) => {
            const tid = t.id || (t.url ? S.parseBiliUrl(t.url).id : "");
            const attr = q.isVirtual
              ? `data-queue-idx="${idx}"`
              : `data-play-id="${esc(tid)}" data-play-pl="${esc(q.playlistId || "")}"`;
            return `<div class="queue-item ${tid === playback.trackId ? "current" : ""}" ${attr}>
              <img class="q-thumb" src="${esc(t.cover)}" referrerpolicy="no-referrer" alt="" loading="lazy">
              <div class="q-text">
                <b>${esc(S.getDisplayTitle(t))}${t.isHiRes ? ' <span class="hires-badge-xs">Hi-Res</span>' : ""}</b>
                <small>${esc(t.author)}${t.duration ? " · " + fmt(t.duration) : ""}</small>
              </div>
            </div>`;
          })
          .join("")
      : '<div class="muted" style="padding:12px 0">播放队列为空</div>';
  }

  function renderBannerCover(tracks) {
    const coverEl = $("#bannerCover");
    if (!coverEl) return;
    const covers = [];
    for (const t of tracks) {
      if (t.cover && !covers.includes(t.cover)) {
        covers.push(t.cover);
        if (covers.length === 4) break;
      }
    }
    coverEl.classList.toggle("collage", covers.length >= 4);
    if (covers.length >= 4) {
      coverEl.innerHTML = covers
        .map((src) => `<img src="${esc(src)}" referrerpolicy="no-referrer" alt="">`)
        .join("");
    } else if (covers.length >= 1) {
      coverEl.innerHTML = `<img src="${esc(covers[0])}" referrerpolicy="no-referrer" alt="">`;
    } else {
      coverEl.innerHTML = '<span class="banner-cover-empty">♫</span>';
    }
  }

  function renderList() {
    const tab = store.memory.activeTab;
    const homeSection = $("#homeSection");
    const searchPanel = $("#searchPanel");
    const listSection = $("#listSection");

    if (tab === "home") {
      homeSection.style.display = "block";
      searchPanel.style.display = "none";
      listSection.style.display = "none";
      renderHome();
      return;
    }

    if (tab === "search") {
      homeSection.style.display = "none";
      searchPanel.style.display = "block";
      listSection.style.display = "none";
      renderSearchPanel();
      return;
    }

    homeSection.style.display = "none";
    searchPanel.style.display = "none";
    listSection.style.display = "block";

    const pl = activePlaylist();
    const isCol = tab === "playlist" && S.isCollection(pl);
    let tracks = [];
    let bannerType = "自建歌单";
    let heading = "我的歌单";
    let isEditablePlaylist = false;

    if (tab === "playlist" && pl) {
      tracks = pl.trackIds.map((id) => store.tracks[id]).filter(Boolean);
      heading = pl.name;
      if (isCol) {
        const autoLabel = pl.sync?.autoSync !== false ? "自动同步" : "手动同步";
        bannerType = `${pl.source?.label || "收藏合集"} · ${autoLabel}`;
        isEditablePlaylist = false;
      } else {
        isEditablePlaylist = !searchQuery;
      }
    } else if (tab === "library") {
      tracks = S.getAllLibraryTrackIds(store).map((id) => store.tracks[id]).filter(Boolean);
      bannerType = "全部曲库";
      heading = "全部曲库";
    } else if (tab === "history") {
      tracks = store.history.map((id) => store.tracks[id]).filter(Boolean);
      bannerType = "最近播放";
      heading = "最近播放";
    }

    const totalSec = tracks.reduce((sum, t) => sum + (Number(t.duration) || 0), 0);
    const durText = fmtTotalDuration(totalSec);
    $("#bannerType").textContent = bannerType;
    $("#heading").textContent = heading;
    if (isCol) {
      const ownerPart = pl.source?.ownerName ? `${pl.source.ownerName} · ` : "";
      const syncPart =
        pl.sync?.lastStatus === "error"
          ? `同步失败：${pl.sync?.lastError || "请稍后重试"}`
          : fmtRelativeSyncTime(pl.sync?.lastSyncedAt);
      $("#bannerMeta").textContent = durText
        ? `${ownerPart}${tracks.length} 首歌曲 · 约 ${durText} · 严格跟随 B 站顺序 · ${syncPart}`
        : `${ownerPart}${tracks.length} 首歌曲 · 严格跟随 B 站顺序 · ${syncPart}`;
    } else {
      $("#bannerMeta").textContent = durText
        ? `${tracks.length} 首歌曲 · 总时长约 ${durText} · 支持拖拽调序与自动记忆进度`
        : `${tracks.length} 首歌曲 · 支持拖拽调序与自动记忆进度`;
    }
    renderBannerCover(tracks);

    const showPlControls = tab === "playlist" && Boolean(pl);
    const syncBtn = $("#syncCollectionBtn");
    if (syncBtn) {
      syncBtn.style.display = isCol ? "inline-flex" : "none";
      const busy = isCol && syncingCollectionIds.has(pl.id);
      syncBtn.disabled = busy;
      syncBtn.textContent = busy ? "↻ 同步中…" : "↻ 立即同步";
    }
    const autoSyncBtn = $("#toggleColAutoSyncBtn");
    if (autoSyncBtn) {
      autoSyncBtn.style.display = isCol ? "inline-flex" : "none";
      autoSyncBtn.textContent = pl?.sync?.autoSync !== false ? "自动同步：开" : "自动同步：关";
    }
    const openColSrcBtn = $("#openCollectionSourceBtn");
    if (openColSrcBtn) {
      openColSrcBtn.style.display = isCol && pl?.source?.url ? "inline-flex" : "none";
    }
    $("#renamePlaylistBtn").style.display = showPlControls ? "inline-flex" : "none";
    const delBtn = $("#deletePlaylistBtn");
    if (delBtn) {
      delBtn.textContent = isCol ? "取消收藏" : "删除歌单";
      delBtn.style.display =
        showPlControls && (isCol || S.getCustomPlaylists(store).length > 1)
          ? "inline-flex"
          : "none";
    }
    $("#playAllBtn").style.display = tracks.length > 0 ? "inline-flex" : "none";
    $("#shuffleAllBtn").style.display = tracks.length > 1 ? "inline-flex" : "none";

    const filtered = searchQuery
      ? tracks.filter((t) => {
          const hay = `${S.getDisplayTitle(t)} ${t.title} ${t.author}`.toLowerCase();
          return hay.includes(searchQuery);
        })
      : tracks;

    const listEl = $("#list");
    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty">${
        searchQuery
          ? "没有匹配的曲目，换个关键词试试。"
          : "歌单还是空的。可在顶部搜索 B 站歌曲，或点击右上角「导入合集 / 收藏夹」一键添加。"
      }</div>`;
      return;
    }

    const playPlId = tab === "playlist" && pl ? pl.id : getTargetCustomPlaylistId();
    const playContext = tab === "library" || tab === "history" ? tab : "";

    listEl.innerHTML = filtered
      .map((t, i) => {
        const displayTitle = S.getDisplayTitle(t);
        const isCurrent = t.id === playback.trackId;
        const pos = store.memory.positions[t.id];

        const badges = [];
        if (t.isHiRes) badges.push('<span class="mem-badge hires-badge">Hi-Res</span>');
        if (t.p > 1) badges.push(`<span class="mem-badge">P${t.p}</span>`);
        if (t.lyrics) badges.push(`<span class="mem-badge">词</span>`);
        if (pos && pos.time > 5) badges.push(`<span class="mem-badge">记忆 ${fmt(pos.time)}</span>`);

        const idxHtml = isCurrent
          ? `<span class="eq-bars ${audio.paused ? "paused" : ""}"><i></i><i></i><i></i></span>`
          : `<span class="idx-num">${String(i + 1).padStart(2, "0")}</span><span class="play-hover">${ICONS.playSm}</span>`;

        const removeBtn =
          (tab === "playlist" && !isCol) || tab === "history"
            ? `<button class="del" data-remove="${esc(t.id)}" title="从列表移除">${ICONS.trash}</button>`
            : "";
        const ctxAttr = playContext ? `data-play-context="${esc(playContext)}"` : "";

        return `<div class="track ${isCurrent ? "current" : ""}" data-index="${i}" ${isEditablePlaylist ? 'draggable="true"' : ""}>
          <span class="drag" title="${isEditablePlaylist ? "拖拽排序" : ""}">${isEditablePlaylist ? "⋮⋮" : ""}</span>
          <div class="track-idx" data-play-id="${esc(t.id)}" data-play-pl="${esc(playPlId)}" ${ctxAttr}>${idxHtml}</div>
          <div class="track-main" data-play-id="${esc(t.id)}" data-play-pl="${esc(playPlId)}" ${ctxAttr}>
            <img class="track-thumb" src="${esc(t.cover)}" referrerpolicy="no-referrer" alt="" loading="lazy">
            <div class="track-text">
              <span class="t-title">${esc(displayTitle)}</span>
              <div class="t-sub-row">
                ${badges.join("")}
                <span class="t-sub-artist">${esc(t.author)}</span>
              </div>
            </div>
          </div>
          <div class="track-artist">${esc(t.author)}</div>
          <div class="track-dur">${t.duration ? fmt(t.duration) : "--:--"}</div>
          <div class="track-acts">
            <button class="dl" data-download-track="${esc(t.id)}" title="下载音频 (.m4a)">${ICONS.dl}</button>
            <button data-add-other="${esc(t.id)}" title="管理所属自建歌单">${ICONS.plus}</button>
            <button data-rename-track="${esc(t.id)}" title="重命名歌曲">${ICONS.edit}</button>
            ${removeBtn}
          </div>
        </div>`;
      })
      .join("");
  }

  function renderSearchPanel() {
    const zoneBtn = $("#toggleSearchZone");
    if (zoneBtn) {
      zoneBtn.textContent = searchState.tids === 3 ? "🎵 音乐区" : "🌐 全站";
    }

    const hist = store.memory.searchHistory || [];
    $("#searchHistoryChips").innerHTML = hist.length
      ? `<span class="muted">最近搜索：</span>` +
        hist
          .map((kw) => `<button class="chip" data-search-chip="${esc(kw)}">${esc(kw)}</button>`)
          .join("") +
        `<button class="btn xs ghost" id="clearSearchHistory">清空</button>`
      : "";

    const resEl = $("#searchResults");
    if (searchState.loading) {
      resEl.innerHTML = '<div class="empty">正在搜索 B 站…</div>';
      return;
    }
    if (searchState.error) {
      const webUrl = `https://search.bilibili.com/all?keyword=${encodeURIComponent(searchState.keyword)}`;
      resEl.innerHTML = `<div class="empty">
        <div>${esc(searchState.error)}</div>
        <div style="margin-top:12px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
          <button class="btn sm primary" id="retrySearchBtn">↻ 重试搜索</button>
          <button class="btn sm ghost" data-open-ext="${esc(webUrl)}">↗ 在 B 站搜索页打开</button>
        </div>
      </div>`;
      return;
    }
    if (!searchState.keyword) {
      resEl.innerHTML =
        '<div class="empty">输入歌名、歌手、翻唱、OST 或纯音乐关键词，直接在本页试听纯音频或加入本地歌单。</div>';
      return;
    }
    if (!searchState.items.length) {
      resEl.innerHTML = '<div class="empty">没有找到相关结果，试试切换「全站」或换个关键词。</div>';
      return;
    }

    const targetPl = S.getPlaylist(store, getTargetCustomPlaylistId());
    const targetPlName = targetPl?.name || "默认歌单";

    resEl.innerHTML =
      searchState.items
        .map((item, idx) => {
          const durText = item.duration ? fmt(item.duration) : "--:--";
          const playText = fmtPlayCount(item.play);
          const parsedSearch = S.parseBiliUrl(item.url);
          const isKnownHiRes = Boolean(store.tracks[parsedSearch.id]?.isHiRes);
          const inPlIds = S.getTrackCustomPlaylistIds(store, parsedSearch.id);
          const inCustomPl = inPlIds.length > 0;
          const inPlNames = inPlIds
            .map((id) => S.getPlaylist(store, id)?.name)
            .filter(Boolean)
            .join("、");
          const collectLabel = inCustomPl
            ? inPlIds.length > 1
              ? `✓ 已收藏 (${inPlIds.length})`
              : "✓ 已收藏"
            : "＋ 歌单";
          const collectTitle = inCustomPl
            ? `已收藏在：${inPlNames}（点击管理所属歌单）`
            : `一键收藏到「${targetPlName}」`;
          return `<div class="s-item">
            <div class="s-thumb-wrap" data-search-play="${idx}">
              <img class="s-thumb" src="${esc(item.cover)}" referrerpolicy="no-referrer" alt="" loading="lazy">
              ${item.duration ? `<span class="s-dur-badge mono">${esc(durText)}</span>` : ""}
              <div class="s-thumb-play">${ICONS.play}</div>
            </div>
            <div class="s-info" data-search-play="${idx}">
              <b title="${esc(item.title)}">${esc(item.title)}</b>
              <div class="s-meta-row">
                ${isKnownHiRes ? '<span class="hires-badge-xs">Hi-Res</span>' : ""}
                <span class="s-meta-up" title="UP主：${esc(item.author)}"><span class="s-up-tag">UP</span><span class="s-up-name">${esc(item.author)}</span></span>
                <span class="s-meta-pill s-meta-dur" title="时长"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg><span class="mono">${esc(durText)}</span></span>
                ${playText ? `<span class="s-meta-pill s-meta-play" title="播放量"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg><span>${esc(playText)}</span></span>` : ""}
              </div>
            </div>
            <div class="s-acts">
              <button class="btn sm ghost ${inCustomPl ? "is-collected" : ""}" data-search-add="${idx}" title="${esc(collectTitle)}">${collectLabel}</button>
              <button class="btn sm ghost" data-search-import="${esc(item.bvid)}" title="解析分P或合集">⬇ 合集</button>
            </div>
          </div>`;
        })
        .join("") +
      `<div class="pager">
        <button class="btn sm ghost" id="searchPrevPage" ${searchState.page <= 1 ? "disabled style='opacity:.4'" : ""}>上一页</button>
        <span class="muted">第 ${searchState.page} / ${Math.max(1, searchState.numPages)} 页</span>
        <button class="btn sm ghost" id="searchNextPage" ${searchState.page >= searchState.numPages ? "disabled style='opacity:.4'" : ""}>下一页</button>
      </div>`;
  }

  function renderAll() {
    applyTheme(store.memory.theme);
    applyLyricStyle();
    renderSidebar();
    renderList();
    renderQueue();
    renderFxPanel();
    renderMemoryBox();
    renderDrawerTabs();
    updateModeButton();
    updateNowPlayingUI();
    updatePlayerBar();
  }

  // ==================== 搜索、合集导入与 LRC 弹窗 ====================

  function handleGlobalSearchSubmit(rawInput) {
    const q = String(rawInput || "").trim();
    if (!q) {
      $("#globalSearchInput")?.focus();
      return toast("请输入搜索关键词、BV 号或 B 站链接");
    }

    // 1. 识别合集 / 收藏夹 / 稍后再看 / 短链 → 直接打开合集导入弹窗并自动解析
    const isCollectionLink =
      /space\.bilibili\.com\/\d+\/(lists|favlist)/i.test(q) ||
      /bilibili\.com\/(medialist|watchlater)/i.test(q) ||
      /b23\.tv\//i.test(q) ||
      (/[?&](fid|season_id|series_id)=/i.test(q) && /bilibili\.com/i.test(q));
    if (isCollectionLink) {
      openImportModal(q, true);
      return;
    }

    // 2. 识别完整 B 站视频链接 → 自动提取 BV/av 号搜索，避免整段 URL 搜不到结果
    let keyword = q;
    if (/^https?:\/\/(www\.|m\.)?bilibili\.com\/video\//i.test(q)) {
      const parsed = S.parseBiliUrl(q);
      if (parsed.bvid) {
        keyword = parsed.bvid;
        const inp = $("#globalSearchInput");
        if (inp) inp.value = keyword;
      }
    }

    store.memory.activeTab = "search";
    renderSidebar();
    renderList();
    runBiliSearch(keyword, 1);
  }

  async function runBiliSearch(keyword, page = 1, bypassCache = false) {
    const q = String(keyword || "").trim();
    if (!q) return toast("请输入搜索关键词");

    const token = ++searchState.reqToken;
    searchState.keyword = q;
    searchState.page = page;
    searchState.loading = true;
    searchState.error = "";
    S.recordSearch(store, q);
    scheduleSave();
    renderSearchPanel();

    try {
      const data = await callBgApi("BILIMUSIC_API_SEARCH", {
        keyword: q,
        page,
        tids: searchState.tids,
        bypassCache,
      });
      if (token !== searchState.reqToken) return;
      searchState.items = Array.isArray(data?.items) ? data.items : [];
      searchState.page = Number(data?.page) || page;
      searchState.numPages = Number(data?.numPages) || 1;
      searchState.total = Number(data?.total) || searchState.items.length;
      searchState.loading = false;
    } catch (err) {
      if (token !== searchState.reqToken) return;
      searchState.items = [];
      searchState.loading = false;
      searchState.error = err?.message || "搜索失败，请先在浏览器登录 B 站后重试";
    }
    renderSearchPanel();
  }

  function openLrcSearchModal() {
    const t = currentTrack();
    if (!t) return toast("请先播放一首歌曲");

    const guessed = extractCleanSongQuery(t);
    $("#lrcQueryTrack").value = guessed.trackName;
    $("#lrcQueryArtist").value = guessed.artistName;

    const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : (t.duration || 0);
    $("#lrcTargetDurHint").textContent = dur > 0 ? `当前歌曲时长：${fmt(dur)}` : "";

    lrcSearchState = {
      loading: false,
      items: [],
      sourceStatus: {},
      selectedUid: null,
      previewLyric: "",
      previewLoading: false,
      error: "",
      reqToken: lrcSearchState.reqToken,
    };

    $("#lyricSearchModalBackdrop").classList.add("open");
    renderLrcSearchModal();
    if (guessed.trackName) {
      runLrcSearch();
    } else {
      setTimeout(() => $("#lrcQueryTrack").focus(), 30);
    }
  }

  function closeLrcSearchModal() {
    $("#lyricSearchModalBackdrop").classList.remove("open");
  }

  async function runLrcSearch() {
    const trackName = $("#lrcQueryTrack").value.trim();
    const artistName = $("#lrcQueryArtist").value.trim();
    if (!trackName && !artistName) return toast("请输入歌曲名或关键词");

    const t = currentTrack();
    const targetDuration =
      Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : (t?.duration || 0);

    const token = ++lrcSearchState.reqToken;
    lrcSearchState.loading = true;
    lrcSearchState.error = "";
    lrcSearchState.items = [];
    lrcSearchState.selectedUid = null;
    lrcSearchState.previewLyric = "";
    renderLrcSearchModal();

    try {
      const data = await callBgApi("BILIMUSIC_API_LYRIC_SEARCH", {
        trackName,
        artistName,
        targetDuration,
      });
      if (token !== lrcSearchState.reqToken) return;
      lrcSearchState.loading = false;
      lrcSearchState.items = Array.isArray(data?.items) ? data.items : [];
      lrcSearchState.sourceStatus = data?.sourceStatus || {};
      renderLrcSearchModal();

      // 自动选中并预览排名第一条候选
      if (lrcSearchState.items.length > 0) {
        selectLrcCandidate(lrcSearchState.items[0].uid);
      }
    } catch (err) {
      if (token !== lrcSearchState.reqToken) return;
      lrcSearchState.loading = false;
      lrcSearchState.error = err?.message || "歌词检索失败";
      renderLrcSearchModal();
    }
  }

  async function selectLrcCandidate(uid) {
    const cand = lrcSearchState.items.find((x) => x.uid === uid);
    if (!cand) return;

    lrcSearchState.selectedUid = uid;
    lrcSearchState.previewLyric = "";
    lrcSearchState.previewLoading = true;
    renderLrcSearchModal();

    try {
      const detail = await callBgApi("BILIMUSIC_API_LYRIC_GET", {
        source: cand.source,
        id: cand.id,
        lyric: cand.lyric || "",
      });
      if (lrcSearchState.selectedUid !== uid) return;
      lrcSearchState.previewLoading = false;
      lrcSearchState.previewLyric = detail?.lyric || "";
    } catch (err) {
      if (lrcSearchState.selectedUid !== uid) return;
      lrcSearchState.previewLoading = false;
      lrcSearchState.previewLyric = "";
      $("#lrcPreviewBox").textContent = `获取失败：${err?.message || "该条目暂无可用歌词"}`;
    }
    renderLrcSearchModal();
  }

  function renderLrcSearchModal() {
    const statusEl = $("#lrcSearchStatus");
    const listEl = $("#lrcCandidateList");
    const previewTitle = $("#lrcPreviewTitle");
    const previewMeta = $("#lrcPreviewMeta");
    const previewBox = $("#lrcPreviewBox");
    const applyBtn = $("#lrcApplyBtn");

    const t = currentTrack();
    const targetDur =
      Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : (t?.duration || 0);

    if (lrcSearchState.loading) {
      statusEl.textContent = "正在并行检索 LRCLIB、网易云、QQ 音乐…";
      listEl.innerHTML = '<div class="muted" style="padding:24px;text-align:center">正在搜索候选歌词…</div>';
      previewBox.textContent = "等待候选结果…";
      applyBtn.disabled = true;
      applyBtn.style.opacity = ".45";
      return;
    }

    if (lrcSearchState.error) {
      statusEl.textContent = `检索出错：${lrcSearchState.error}`;
      listEl.innerHTML = `<div class="muted" style="padding:20px;text-align:center">${esc(lrcSearchState.error)}</div>`;
      applyBtn.disabled = true;
      applyBtn.style.opacity = ".45";
      return;
    }

    const st = lrcSearchState.sourceStatus;
    if (Object.keys(st).length) {
      const fmtSt = (name, val) => (val >= 0 ? `${name} ${val}条` : `${name} 不可用`);
      statusEl.textContent = `共找到 ${lrcSearchState.items.length} 条候选（${fmtSt("LRCLIB", st.lrclib)} · ${fmtSt("网易云", st.netease)} · ${fmtSt("QQ音乐", st.qq)}）`;
    }

    if (!lrcSearchState.items.length) {
      listEl.innerHTML =
        '<div class="muted" style="padding:24px;text-align:center">未找到匹配歌词，请尝试简化或修改上方的歌曲名 / 歌手关键词后重新搜索。</div>';
    } else {
      listEl.innerHTML = lrcSearchState.items
        .map((c) => {
          const durMatch =
            targetDur > 0 && c.duration > 0 && Math.abs(c.duration - targetDur) <= 2;
          const active = c.uid === lrcSearchState.selectedUid;
          return `<div class="lrc-cand ${active ? "active" : ""}" data-lrc-cand="${esc(c.uid)}">
            <div class="lrc-cand-top">
              <span class="lrc-cand-title">${esc(c.title)}</span>
              <span class="lrc-src-tag">${esc(c.sourceLabel)}</span>
              ${durMatch ? '<span class="lrc-src-tag match">时长匹配</span>' : ""}
              ${c.hasSynced === true ? '<span class="lrc-src-tag match">同步</span>' : ""}
            </div>
            <div class="lrc-cand-sub">
              <span>${esc([c.artist, c.album].filter(Boolean).join(" · "))}</span>
              <span class="mono">${c.duration ? fmt(c.duration) : "--:--"}</span>
            </div>
          </div>`;
        })
        .join("");
    }

    const selected = lrcSearchState.items.find((x) => x.uid === lrcSearchState.selectedUid);
    if (!selected) {
      previewTitle.textContent = "歌词预览";
      previewMeta.textContent = "";
      previewBox.textContent = "在左侧选择一条候选结果即可预览 LRC 歌词内容";
      applyBtn.disabled = true;
      applyBtn.style.opacity = ".45";
    } else {
      previewTitle.textContent = `${selected.title} - ${selected.artist}`;
      previewMeta.textContent = `${selected.sourceLabel}${selected.duration ? " · " + fmt(selected.duration) : ""}`;
      if (lrcSearchState.previewLoading) {
        previewBox.textContent = "正在加载歌词内容…";
        applyBtn.disabled = true;
        applyBtn.style.opacity = ".45";
      } else if (lrcSearchState.previewLyric) {
        previewBox.textContent = lrcSearchState.previewLyric;
        applyBtn.disabled = false;
        applyBtn.style.opacity = "1";
      } else {
        applyBtn.disabled = true;
        applyBtn.style.opacity = ".45";
      }
    }
  }

  function applySelectedLyric() {
    const t = currentTrack();
    if (!t || !lrcSearchState.previewLyric) return;
    S.setTrackLyrics(store, t.id, lrcSearchState.previewLyric);
    scheduleSave(true);
    loadLyricsForTrack(t);
    if (store.memory.activeTab !== "search" && store.memory.activeTab !== "home") renderList();
    closeLrcSearchModal();
    toast("已应用并保存同步歌词");
  }

  function openLrcModal() {
    const t = currentTrack();
    if (!t) return toast("请先播放一首歌曲");
    $("#lrcTextarea").value = t.lyrics || "";
    $("#lrcModalBackdrop").classList.add("open");
    setTimeout(() => $("#lrcTextarea").focus(), 30);
  }

  function closeLrcModal() {
    $("#lrcModalBackdrop").classList.remove("open");
  }

  function confirmLrcModal() {
    const t = currentTrack();
    if (!t) return closeLrcModal();
    const text = $("#lrcTextarea").value;
    S.setTrackLyrics(store, t.id, text);
    scheduleSave(true);
    loadLyricsForTrack(t);
    if (store.memory.activeTab !== "search") renderList();
    closeLrcModal();
    toast(text.trim() ? "已保存 LRC 歌词" : "已清空该曲目歌词");
  }

  let myFavFoldersState = { user: null, mode: "favs", items: [], activeKey: "" };

  function renderMyFavFoldersBox(loadingText = "") {
    const box = $("#myFavFoldersBox");
    if (!box) return;
    if (loadingText) {
      box.style.display = "flex";
      box.innerHTML = `<div class="my-fav-head">${esc(loadingText)}</div>`;
      return;
    }
    if (!myFavFoldersState.items.length) {
      box.style.display = "none";
      box.innerHTML = "";
      return;
    }
    const uname = myFavFoldersState.user?.uname || "当前账号";
    const isSeasons = myFavFoldersState.mode === "seasons";
    const headText = isSeasons
      ? `已登录：${uname} · 点击任意已收藏的合集即可预览并订阅自动同步`
      : `已登录：${uname} · 点击任意收藏夹即可拉取预览（支持私密收藏夹）`;
    box.style.display = "flex";
    box.innerHTML =
      `<div class="my-fav-head">${esc(headText)}</div>` +
      myFavFoldersState.items
        .map((f) => {
          const itemKey = f.sourceKey || `fav:${f.id}`;
          const alreadySub = Boolean(S.findCollectionBySourceKey(store, itemKey));
          const tagHtml = isSeasons
            ? `<span class="my-fav-priv">${f.isSeason ? "合集" : "收藏夹"}</span>`
            : f.isPrivate
              ? '<span class="my-fav-priv">私密</span>'
              : "";
          const subTag = alreadySub ? '<span class="lrc-src-tag match">已订阅</span>' : "";
          const subMeta = isSeasons && f.ownerName ? `${f.ownerName} · ` : "";
          return `<button class="my-fav-item ${itemKey === myFavFoldersState.activeKey ? "active" : ""}" data-fav-item-key="${esc(itemKey)}" data-fav-item-type="${esc(f.type || "fav")}" data-fav-item-id="${esc(f.id)}" data-fav-item-mid="${esc(f.mid || "")}">
            <span class="my-fav-name">${esc(f.title)}</span>
            <span class="my-fav-meta">
              ${subTag}
              ${tagHtml}
              <span>${esc(subMeta)}${f.count} 个</span>
            </span>
          </button>`;
        })
        .join("");
  }

  function openImportModal(prefillUrl = "", autoParse = false) {
    const backdrop = $("#importModalBackdrop");
    const input = $("#importUrlInput");
    input.value = prefillUrl;
    const newPlInput = $("#importNewPlName");
    if (newPlInput) newPlInput.dataset.colIdentity = "";
    importState = { collections: [], selectedIdx: 0, loading: false, error: "" };
    myFavFoldersState = { user: null, mode: "favs", items: [], activeKey: "" };
    renderMyFavFoldersBox("");
    const customPls = S.getCustomPlaylists(store);
    const activePl = activePlaylist();
    const fallbackCustom = activePl && !S.isCollection(activePl) ? activePl : customPls[0];
    $("#importCurrentPlName").textContent = fallbackCustom ? fallbackCustom.name : "默认歌单";
    const colRadio = document.querySelector('input[name="importMode"][value="collection"]');
    if (colRadio) colRadio.checked = true;
    backdrop.classList.add("open");
    renderImportModal();
    if (autoParse && prefillUrl) parseImportUrl();
    else setTimeout(() => input.focus(), 30);
  }

  async function syncWatchLaterImport() {
    myFavFoldersState = { user: null, mode: "favs", items: [], activeKey: "" };
    renderMyFavFoldersBox("");
    importState = { collections: [], selectedIdx: 0, loading: true, error: "" };
    renderImportModal();
    try {
      const data = await callBgApi("BILIMUSIC_API_WATCH_LATER", {});
      const list = Array.isArray(data?.collections) ? data.collections : [];
      if (!list.length || !list[0].tracks?.length) {
        importState = { collections: [], selectedIdx: 0, loading: false, error: "你的「稍后再看」列表为空" };
      } else {
        importState = { collections: list, selectedIdx: 0, loading: false, error: "" };
      }
    } catch (err) {
      importState = {
        collections: [],
        selectedIdx: 0,
        loading: false,
        error: err?.message || "读取稍后再看失败，请确认已在 Chrome 登录 B 站",
      };
    }
    renderImportModal();
  }

  async function loadMyCollectedSeasons() {
    renderMyFavFoldersBox("正在读取当前登录 B 站账号收藏的合集…");
    try {
      const data = await callBgApi("BILIMUSIC_API_MY_COLLECTED_SEASONS", {});
      const items = Array.isArray(data?.items) ? data.items : [];
      if (!items.length) {
        renderMyFavFoldersBox("当前账号下没有找到已收藏的合集");
        return;
      }
      myFavFoldersState = { user: data?.user || null, mode: "seasons", items, activeKey: "" };
      renderMyFavFoldersBox("");
    } catch (err) {
      myFavFoldersState = { user: null, mode: "seasons", items: [], activeKey: "" };
      renderMyFavFoldersBox("");
      importState = {
        collections: [],
        selectedIdx: 0,
        loading: false,
        error: err?.message || "读取收藏合集失败，请先在 Chrome 登录 B 站",
      };
      renderImportModal();
    }
  }

  async function loadMyFavFolders() {
    renderMyFavFoldersBox("正在读取当前登录 B 站账号创建的收藏夹…");
    try {
      const data = await callBgApi("BILIMUSIC_API_MY_FAV_FOLDERS", {});
      const folders = Array.isArray(data?.folders) ? data.folders : [];
      if (!folders.length) {
        renderMyFavFoldersBox("当前账号下没有找到收藏夹");
        return;
      }
      myFavFoldersState = {
        user: data?.user || null,
        mode: "favs",
        items: folders.map((f) => ({ ...f, type: "fav", sourceKey: `fav:${f.id}` })),
        activeKey: "",
      };
      renderMyFavFoldersBox("");
    } catch (err) {
      myFavFoldersState = { user: null, mode: "favs", items: [], activeKey: "" };
      renderMyFavFoldersBox("");
      importState = {
        collections: [],
        selectedIdx: 0,
        loading: false,
        error: err?.message || "读取个人收藏夹失败，请先在 Chrome 登录 B 站",
      };
      renderImportModal();
    }
  }

  async function selectMyCollectedItem({ key, type, id, mid }) {
    if (!id) return;
    myFavFoldersState.activeKey = key || `${type}:${id}`;
    renderMyFavFoldersBox("");
    importState = { collections: [], selectedIdx: 0, loading: true, error: "" };
    renderImportModal();
    try {
      const data =
        type === "season"
          ? await callBgApi("BILIMUSIC_API_FETCH_SEASON", { mid, seasonId: id })
          : await callBgApi("BILIMUSIC_API_FAV_LIST", { fid: id });
      const list = Array.isArray(data?.collections) ? data.collections : [];
      if (!list.length || !list[0].tracks?.length) {
        importState = { collections: [], selectedIdx: 0, loading: false, error: "该合集内没有可导入的有效视频" };
      } else {
        importState = { collections: list, selectedIdx: 0, loading: false, error: "" };
      }
    } catch (err) {
      importState = {
        collections: [],
        selectedIdx: 0,
        loading: false,
        error: err?.message || "拉取合集内容失败",
      };
    }
    renderImportModal();
  }

  function closeImportModal() {
    $("#importModalBackdrop").classList.remove("open");
  }

  async function parseImportUrl() {
    const input = $("#importUrlInput").value.trim();
    if (!input) return toast("请先粘贴 B 站链接或 BV 号");

    myFavFoldersState = { user: null, mode: "favs", items: [], activeKey: "" };
    renderMyFavFoldersBox("");
    importState = { collections: [], selectedIdx: 0, loading: true, error: "" };
    renderImportModal();
    try {
      const data = await callBgApi("BILIMUSIC_API_RESOLVE_COLLECTION", { input });
      const list = Array.isArray(data?.collections) ? data.collections : [];
      if (!list.length || !list[0].tracks?.length) {
        importState = { collections: [], selectedIdx: 0, loading: false, error: "未解析到可导入的曲目" };
      } else {
        importState = { collections: list, selectedIdx: 0, loading: false, error: "" };
      }
    } catch (err) {
      importState = {
        collections: [],
        selectedIdx: 0,
        loading: false,
        error: err?.message || "解析失败，请确认链接有效且为公开内容",
      };
    }
    renderImportModal();
  }

  function renderImportModal() {
    const statusEl = $("#importStatus");
    const tabsEl = $("#importTabs");
    const previewEl = $("#importPreview");
    const targetBox = $("#importTargetBox");
    const newPlRow = $("#importNewPlRow");
    const newPlInput = $("#importNewPlName");
    const confirmBtn = $("#importConfirm");

    if (importState.loading) {
      statusEl.textContent = "正在解析 B 站合集信息…";
      tabsEl.innerHTML = "";
      previewEl.style.display = "none";
      targetBox.style.display = "none";
      if (newPlRow) newPlRow.style.display = "none";
      confirmBtn.disabled = true;
      confirmBtn.style.opacity = ".45";
      return;
    }
    if (importState.error) {
      statusEl.textContent = `解析失败：${importState.error}`;
      tabsEl.innerHTML = "";
      previewEl.style.display = "none";
      targetBox.style.display = "none";
      if (newPlRow) newPlRow.style.display = "none";
      confirmBtn.disabled = true;
      confirmBtn.style.opacity = ".45";
      return;
    }
    if (!importState.collections.length) {
      statusEl.textContent = "支持多P视频、UP主视频合集、公开/私密收藏夹、稍后再看";
      tabsEl.innerHTML = "";
      previewEl.style.display = "none";
      targetBox.style.display = "none";
      if (newPlRow) newPlRow.style.display = "none";
      confirmBtn.disabled = true;
      confirmBtn.style.opacity = ".45";
      return;
    }

    const col = importState.collections[importState.selectedIdx] || importState.collections[0];
    statusEl.textContent = `已识别【${col.label}】「${col.name}」，共 ${col.tracks.length} 首曲目`;

    tabsEl.innerHTML =
      importState.collections.length > 1
        ? importState.collections
            .map(
              (c, idx) =>
                `<button class="btn sm ${idx === importState.selectedIdx ? "primary" : "ghost"}" data-import-tab="${idx}">${esc(c.label)} (${c.tracks.length})</button>`
            )
            .join("")
        : "";

    previewEl.style.display = "block";
    previewEl.innerHTML =
      col.tracks
        .slice(0, 60)
        .map(
          (t, idx) => `<div class="import-preview-item">
            <span class="t">${String(idx + 1).padStart(2, "0")}. ${esc(t.title)}</span>
            <span class="muted">${t.duration ? fmt(t.duration) : ""}</span>
          </div>`
        )
        .join("") +
      (col.tracks.length > 60
        ? `<div class="muted" style="text-align:center;padding-top:6px">…还有 ${col.tracks.length - 60} 首</div>`
        : "");

    targetBox.style.display = "flex";
    const canSubscribe = Boolean(col.source?.key);
    const colRadio = document.querySelector('input[name="importMode"][value="collection"]');
    const colLabel = colRadio?.closest("label");
    if (colLabel) colLabel.style.display = canSubscribe ? "flex" : "none";
    if (!canSubscribe && colRadio?.checked) {
      const newRadio = document.querySelector('input[name="importMode"][value="new"]');
      if (newRadio) newRadio.checked = true;
    }

    const mode = document.querySelector('input[name="importMode"]:checked')?.value || (canSubscribe ? "collection" : "new");
    const alreadySub = canSubscribe ? S.findCollectionBySourceKey(store, col.source.key) : null;
    const colIdentity = col.source?.key || `${col.type}:${col.name}`;
    if (newPlInput && newPlInput.dataset.colIdentity !== colIdentity) {
      newPlInput.value = String(alreadySub ? alreadySub.name : (col.name || "")).trim().slice(0, 40);
      newPlInput.dataset.colIdentity = colIdentity;
    }
    if (newPlRow) {
      newPlRow.style.display = mode === "new" || mode === "collection" ? "flex" : "none";
    }
    confirmBtn.disabled = false;
    confirmBtn.style.opacity = "1";
    if (mode === "collection") {
      confirmBtn.textContent = alreadySub
        ? `同步更新合集 (${col.tracks.length}首)`
        : `收藏并自动同步 (${col.tracks.length}首)`;
    } else {
      confirmBtn.textContent = `确认导入 (${col.tracks.length}首)`;
    }
  }

  function confirmCollectionImport() {
    const col = importState.collections[importState.selectedIdx];
    if (!col || !col.tracks?.length) return;
    const mode = document.querySelector('input[name="importMode"]:checked')?.value || "collection";
    const customName = $("#importNewPlName")?.value.trim();

    if (mode === "collection" && col.source?.key) {
      const existing = S.findCollectionBySourceKey(store, col.source.key);
      const desiredName = String(customName || col.name || "订阅合集").trim().slice(0, 40);
      const targetCol = existing || S.createCollection(store, desiredName, col.source, { autoSync: true });
      if (!targetCol) return;
      if (existing && customName && customName !== existing.name) {
        existing.name = desiredName;
      }
      const { addedCount, skippedCount } = S.syncCollectionTracks(store, targetCol.id, col.tracks, {
        accumulateBadge: false,
        markSynced: true,
      });
      store.memory.activeTab = "playlist";
      store.memory.activePlaylistId = targetCol.id;
      scheduleSave(true);
      closeImportModal();
      renderAll();
      toast(
        existing
          ? `已同步合集「${targetCol.name}」：新增 ${addedCount} 首（共 ${targetCol.trackIds.length} 首）`
          : `已收藏合集「${targetCol.name}」（${addedCount} 首），已开启自动同步`
      );
      return;
    }

    const customPls = S.getCustomPlaylists(store);
    const curPl = activePlaylist();
    let targetPl = curPl && !S.isCollection(curPl) ? curPl : customPls[0];
    let reusedExisting = false;
    if (mode === "new") {
      const desiredName = String(customName || col.name || "导入的歌单").trim().slice(0, 40);
      const existingPl = customPls.find((p) => p.name === desiredName);
      if (existingPl) {
        targetPl = existingPl;
        reusedExisting = true;
      } else {
        targetPl = S.createPlaylist(store, desiredName) || targetPl;
      }
    }
    if (!targetPl) return;
    const { addedCount, skippedCount } = S.addTracksBatchToPlaylist(store, targetPl.id, col.tracks);
    store.memory.activeTab = "playlist";
    store.memory.activePlaylistId = targetPl.id;
    scheduleSave(true);
    closeImportModal();
    renderAll();
    const actionLabel = reusedExisting ? "同步" : "导入";
    toast(
      skippedCount > 0
        ? `已${actionLabel} ${addedCount} 首到自建歌单「${targetPl.name}」（跳过 ${skippedCount} 首重复）`
        : `已${actionLabel} ${addedCount} 首到自建歌单「${targetPl.name}」`
    );
  }

  async function syncSingleCollection(playlistId, { silent = false } = {}) {
    const pl = store.playlists.find((p) => p.id === playlistId);
    if (!pl || !S.isCollection(pl)) return;
    if (syncingCollectionIds.has(pl.id)) return;

    syncingCollectionIds.add(pl.id);
    renderSidebar();
    if (store.memory.activeTab === "playlist" && store.memory.activePlaylistId === pl.id) {
      renderList();
    }

    try {
      const remoteCol = await callBgApi("BILIMUSIC_API_SYNC_COLLECTION", { source: pl.source }, 30000);
      const remoteTracks = Array.isArray(remoteCol?.tracks) ? remoteCol.tracks : [];
      if (!remoteTracks.length) throw new Error("远端合集未返回有效曲目");

      if (remoteCol.source) {
        pl.source = { ...pl.source, ...remoteCol.source };
      }
      const { addedCount } = S.syncCollectionTracks(store, pl.id, remoteTracks, {
        accumulateBadge: false,
        markSynced: true,
      });
      scheduleSave(true);
      if (!silent) {
        toast(
          addedCount > 0
            ? `「${pl.name}」已更新：新增 ${addedCount} 首（共 ${pl.trackIds.length} 首）`
            : `「${pl.name}」已是最新（共 ${pl.trackIds.length} 首）`
        );
      }
    } catch (err) {
      pl.sync = {
        ...(pl.sync || {}),
        lastStatus: "error",
        lastError: err?.message || "同步失败",
      };
      scheduleSave(true);
      if (!silent) {
        toast(`同步失败：${err?.message || "请稍后重试"}`);
      }
    } finally {
      syncingCollectionIds.delete(pl.id);
      renderSidebar();
      renderQueue();
      if (store.memory.activeTab !== "search") renderList();
    }
  }

  async function syncAllCollections({ force = true, silent = false } = {}) {
    if (syncingAllCollections) return;
    const collections = S.getCollections(store);
    if (!collections.length) {
      if (!silent) toast("还没有收藏合集，先订阅一个 B 站合集吧");
      return;
    }

    syncingAllCollections = true;
    renderSidebar();
    renderMemoryBox();
    if (!silent) toast(`正在同步 ${collections.length} 个收藏合集…`);

    try {
      const res = await callBgApi(
        "BILIMUSIC_API_RUN_BG_SYNC",
        { force },
        Math.max(30000, collections.length * 15000)
      );
      store = await S.loadStore();
      if (!silent) {
        if (res?.skipped) {
          toast("当前正在同步或已关闭自动同步");
        } else if (res?.errorCount > 0) {
          toast(`同步完成：新增 ${res.totalAdded || 0} 首，${res.errorCount} 个合集失败`);
        } else if ((res?.totalAdded || 0) > 0) {
          toast(`同步完成：共新增 ${res.totalAdded} 首歌曲`);
        } else {
          toast("所有收藏合集均已是最新");
        }
      }
    } catch (err) {
      if (!silent) toast(`批量同步失败：${err?.message || "请稍后重试"}`);
    } finally {
      syncingAllCollections = false;
      renderAll();
    }
  }

  // ==================== 通用弹窗 & 备份 ====================

  function renderModalChecklist() {
    const listEl = $("#modalChecklist");
    if (!listEl || !modalState || modalState.mode !== "checklist") return;
    const customPls = S.getCustomPlaylists(store);
    const selectedSet = modalState.selectedIds || new Set();
    listEl.innerHTML = customPls
      .map((pl) => {
        const checked = selectedSet.has(pl.id);
        return `<label class="modal-check-item ${checked ? "checked" : ""}" data-check-pl="${esc(pl.id)}">
          <span class="modal-check-left">
            <input type="checkbox" value="${esc(pl.id)}" ${checked ? "checked" : ""}>
            <span class="modal-check-name">${esc(pl.name)}</span>
          </span>
          <span class="modal-check-count">${pl.trackIds.length} 首</span>
        </label>`;
      })
      .join("");
  }

  function openPlaylistChecklistModal(trackOrItem) {
    if (!trackOrItem) return;
    const parsed = trackOrItem.id ? { id: trackOrItem.id } : S.parseBiliUrl(trackOrItem.url);
    const tid = parsed.id;
    const existing = store.tracks[tid];
    const titleText = existing ? S.getDisplayTitle(existing) : (trackOrItem.title || "该曲目");
    const inIds = S.getTrackCustomPlaylistIds(store, tid);
    const selectedIds = new Set(inIds);
    // 若尚未在任何自建歌单中，默认预勾选当前目标自建歌单，方便一键确认
    if (selectedIds.size === 0) {
      const defId = getTargetCustomPlaylistId();
      if (defId) selectedIds.add(defId);
    }
    openModal({
      type: "manage_track_playlists",
      mode: "checklist",
      trackId: tid,
      item: existing || trackOrItem,
      initialIds: new Set(inIds),
      selectedIds,
      title: `管理所属自建歌单 · ${String(titleText).slice(0, 20)}`,
    });
  }

  function openModal(config) {
    modalState = config;
    const backdrop = $("#modalBackdrop");
    const inputEl = $("#modalInput");
    const selectEl = $("#modalSelect");
    const checkEl = $("#modalChecklist");
    const quickNewEl = $("#modalQuickNew");
    const quickNewInp = $("#modalQuickNewInput");
    $("#modalTitle").textContent = config.title;

    if (config.mode === "checklist") {
      inputEl.style.display = "none";
      selectEl.style.display = "none";
      if (checkEl) checkEl.style.display = "flex";
      if (quickNewEl) quickNewEl.style.display = "flex";
      if (quickNewInp) quickNewInp.value = "";
      renderModalChecklist();
    } else if (config.mode === "select") {
      inputEl.style.display = "none";
      if (checkEl) checkEl.style.display = "none";
      if (quickNewEl) quickNewEl.style.display = "none";
      selectEl.style.display = "block";
      selectEl.innerHTML = config.options
        .map(
          (opt) =>
            `<option value="${esc(opt.value)}" ${opt.value === config.value ? "selected" : ""}>${esc(opt.label)}</option>`
        )
        .join("");
    } else {
      selectEl.style.display = "none";
      if (checkEl) checkEl.style.display = "none";
      if (quickNewEl) quickNewEl.style.display = "none";
      inputEl.style.display = "block";
      inputEl.value = config.value || "";
      inputEl.placeholder = config.placeholder || "";
    }
    backdrop.classList.add("open");
    setTimeout(() => {
      if (config.mode === "select") selectEl.focus();
      else if (config.mode === "checklist") quickNewInp?.blur();
      else {
        inputEl.focus();
        inputEl.select();
      }
    }, 30);
  }

  function createQuickPlaylistInChecklist() {
    if (!modalState || modalState.mode !== "checklist") return;
    const inp = $("#modalQuickNewInput");
    const name = inp?.value.trim() || "";
    if (!name) {
      inp?.focus();
      return toast("请输入新歌单名称");
    }
    const pl = S.createPlaylist(store, name);
    if (!pl) return;
    modalState.selectedIds.add(pl.id);
    store.memory.targetPlaylistId = pl.id;
    scheduleSave(true);
    if (inp) inp.value = "";
    renderSidebar();
    renderModalChecklist();
    toast(`已新建歌单「${pl.name}」并勾选`);
  }

  function closeModal() {
    modalState = null;
    $("#modalBackdrop").classList.remove("open");
  }

  function confirmModal() {
    if (!modalState) return;
    const val = modalState.mode === "select" ? $("#modalSelect").value : $("#modalInput").value.trim();

    if (modalState.type === "manage_track_playlists") {
      const selectedIds = modalState.selectedIds || new Set();
      const customPls = S.getCustomPlaylists(store);
      const addedNames = [];
      const removedNames = [];
      let trackId = modalState.trackId;

      if (selectedIds.size > 0 && !store.tracks[trackId] && modalState.item) {
        const saved = S.upsertTrack(store, modalState.item);
        trackId = saved.id;
      }

      for (const pl of customPls) {
        const hasNow = pl.trackIds.includes(trackId);
        const want = selectedIds.has(pl.id);
        if (want && !hasNow) {
          const ok = store.tracks[trackId]
            ? S.addExistingTrackToPlaylist(store, pl.id, trackId)
            : S.addTrackToPlaylist(store, pl.id, modalState.item).added;
          if (ok) addedNames.push(pl.name);
        } else if (!want && hasNow) {
          if (S.removeTrackFromPlaylist(store, pl.id, trackId)) {
            removedNames.push(pl.name);
          }
        }
      }

      if (addedNames.length === 1) {
        const targetPl = customPls.find((p) => p.name === addedNames[0]);
        if (targetPl) store.memory.targetPlaylistId = targetPl.id;
      }

      if (addedNames.length || removedNames.length) {
        scheduleSave(true);
        renderAll();
        if (addedNames.length && !removedNames.length) {
          toast(`已加入歌单「${addedNames.join("、")}」`);
        } else if (!addedNames.length && removedNames.length) {
          toast(`已从「${removedNames.join("、")}」移除`);
        } else {
          toast(`已更新所属歌单（当前共 ${selectedIds.size} 个）`);
        }
      } else {
        toast("所属歌单未变化");
      }
      closeModal();
      return;
    } else if (modalState.type === "create_pl") {
      if (!val) return toast("请输入歌单名称");
      const pl = S.createPlaylist(store, val);
      if (pl) {
        store.memory.activeTab = "playlist";
        store.memory.activePlaylistId = pl.id;
        scheduleSave(true);
        renderAll();
        toast(`已创建歌单「${pl.name}」`);
      }
    } else if (modalState.type === "rename_pl") {
      if (!val) return toast("请输入新名称");
      if (S.renamePlaylist(store, modalState.playlistId, val)) {
        scheduleSave(true);
        renderAll();
        toast("歌单名称已更新");
      }
    } else if (modalState.type === "rename_track") {
      if (S.renameTrack(store, modalState.trackId, val)) {
        scheduleSave(true);
        renderAll();
        toast(val ? "已自定义歌曲名称" : "已恢复默认标题");
      }
    } else if (modalState.type === "add_to_pl") {
      const added = S.addExistingTrackToPlaylist(store, val, modalState.trackId);
      const pl = S.getPlaylist(store, val);
      if (added) {
        scheduleSave(true);
        renderAll();
        toast(`已加入歌单「${pl.name}」`);
      } else {
        toast(`歌曲已在「${pl.name}」中`);
      }
    } else if (modalState.type === "add_search_to_pl") {
      const { added, playlist } = S.addTrackToPlaylist(store, val, modalState.item);
      if (playlist) {
        const sel = $("#targetPlaylist");
        if (sel) sel.value = playlist.id;
        if (added) {
          scheduleSave(true);
          renderSidebar();
          renderQueue();
          if (store.memory.activeTab === "search") renderSearchPanel();
          toast(`已加入自建歌单「${playlist.name}」`);
        } else {
          toast(`歌曲已在「${playlist.name}」中`);
        }
      }
    } else if (modalState.type === "switch_quality") {
      if (val === "hires_locked") {
        toast("该视频支持 Hi-Res 无损，但需在 Chrome 登录 B 站大会员账号才能拉取 FLAC 流");
        closeModal();
        return;
      }
      const targetId = Number(val);
      const q = (playback.qualities || []).find((item) => item.id === targetId);
      if (q && q.urls?.length) {
        const wasPlaying = !audio.paused;
        const resumeTime = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
        const fallbackUrls = (playback.qualities || [])
          .filter((item) => item.id !== q.id)
          .flatMap((item) => item.urls || []);
        playback.urls = [...q.urls, ...fallbackUrls];
        playback.urlIndex = 0;
        playback.qualityId = q.id;
        playback.qualityLabel = q.label;
        playback.pendingSeek = resumeTime;
        playback.silentSeek = true;
        audio.src = playback.urls[0];
        audio.load();
        updateNowPlayingUI();
        if (wasPlaying) {
          playback.autoPlayOnLoad = true;
          playback.buffering = true;
          updatePlayerBar();
          safePlayAudio({ fadeIn: true });
        }
        toast(`已切换音质：${q.label}`);
      }
    }
    closeModal();
  }

  const downloadingTracks = new Set();

  function sanitizeFilename(name) {
    return String(name || "audio")
      .replace(/[\\/:*?"<>|]/g, "_")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 90);
  }

  async function downloadTrackAudio(track) {
    if (!track) return;
    if (downloadingTracks.has(track.id)) {
      toast("该曲目正在下载中…");
      return;
    }
    downloadingTracks.add(track.id);
    const title = S.getDisplayTitle(track);
    toast(`正在获取「${title}」音频流…`);

    try {
      const info = await callBgApi("BILIMUSIC_API_GET_AUDIO", {
        bvid: track.bvid,
        p: track.p || 1,
        url: track.url,
      });
      const urls = Array.isArray(info?.urls) ? info.urls : [];
      if (!urls.length) throw new Error("未获取到可下载的音频流");

      const mimeType = info?.mimeType || "audio/mp4";
      const ext = info?.ext || "m4a";
      let blob = null;
      let lastErr = null;
      for (const u of urls) {
        try {
          const res = await fetch(u);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const buf = await res.arrayBuffer();
          blob = new Blob([buf], { type: mimeType });
          break;
        } catch (err) {
          lastErr = err;
        }
      }
      if (!blob) throw lastErr || new Error("下载音频流失败");

      const authorPart = track.author && track.author !== "Bilibili 创作者" ? ` - ${track.author}` : "";
      const filename = `${sanitizeFilename(title + authorPart)}.${ext}`;
      const objUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = objUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(objUrl), 4000);
      toast(`已开始下载：${filename}`);
    } catch (err) {
      toast(`下载失败：${err?.message || "无法获取音频流"}`);
    } finally {
      downloadingTracks.delete(track.id);
    }
  }

  function exportBackup() {
    const json = S.exportStoreJson(store);
    const blob = new Blob([json], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `loop-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast("已导出本地歌单备份");
  }

  async function handleImportFile(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const text = await file.text();
      const imported = S.parseImportJson(text);
      store = S.mergeStores(store, imported);
      scheduleSave(true);
      renderAll();
      const customCount = S.getCustomPlaylists(store).length;
      const colCount = S.getCollections(store).length;
      toast(
        colCount > 0
          ? `导入成功，当前共 ${customCount} 个自建歌单、${colCount} 个收藏合集`
          : `导入成功，当前共 ${customCount} 个自建歌单`
      );
    } catch (err) {
      toast(`导入失败：${err?.message || "JSON 格式错误"}`);
    }
  }

  // ==================== 事件绑定 ====================

  document.addEventListener("click", (e) => {
    const clickable = e.target.closest(
      "button, #miniDiscBtn, #homeNewPlCard, #homeAddColCard, #immQualityPill, [data-tab], [data-playlist], [data-pl-play], [data-drawer], [data-play-id], [data-queue-idx], [data-search-play], [data-search-add], [data-search-import], [data-search-chip], [data-import-tab], [data-open-ext], [data-lyric-time], [data-lrc-cand], [data-lrc-font], [data-lrc-color], [data-fx-preset], [data-fx-bands], [data-fx-comp], [data-fx-reverb], [data-download-track], [data-rename-track], [data-add-other], [data-remove]"
    );
    const id = e.target.id || clickable?.id || "";

    // 点击浮层外部时收起歌词样式浮层
    const stylePop = $("#lyricStylePopover");
    if (
      stylePop?.classList.contains("open") &&
      !e.target.closest("#lyricStylePopover") &&
      id !== "immStyleBtn"
    ) {
      stylePop.classList.remove("open");
    }

    if (id === "immStyleBtn") {
      stylePop?.classList.toggle("open");
      return;
    }
    if (id === "lrcStyleResetBtn") {
      store.memory.lyricStyle = { fontSize: 18, fontFamily: "serif", color: "#fff4d6" };
      const t = currentTrack();
      if (t) S.setTrackLyricOffset(store, t.id, 0);
      audio.playbackRate = 1.0;
      applyLyricStyle();
      syncLyricsHighlight(audio.currentTime || 0, true);
      scheduleSave(true);
      toast("已重置默认歌词与播放设置");
      return;
    }
    if (id === "lrcOffsetAheadBtn") return adjustLyricOffset(0.5);
    if (id === "lrcOffsetDelayBtn") return adjustLyricOffset(-0.5);
    if (id === "lrcOffsetResetBtn") {
      const t = currentTrack();
      if (t) {
        S.setTrackLyricOffset(store, t.id, 0);
        scheduleSave(true);
        updateLyricTimingUI();
        syncLyricsHighlight(audio.currentTime || 0, true);
        toast("歌词时间轴已归零");
      }
      return;
    }
    if (id === "rateSlowBtn" || id === "barRateSlow") return adjustPlaybackRate((audio.playbackRate || 1) - 0.1);
    if (id === "rateFastBtn" || id === "barRateFast") return adjustPlaybackRate((audio.playbackRate || 1) + 0.1);
    if (id === "rateResetBtn" || id === "barRateReset") return adjustPlaybackRate(1.0);

    const lrcFontBtn = e.target.closest("[data-lrc-font]");
    if (lrcFontBtn) {
      store.memory.lyricStyle.fontFamily = lrcFontBtn.dataset.lrcFont;
      applyLyricStyle();
      scheduleSave(true);
      return;
    }

    const lrcColorBtn = e.target.closest("[data-lrc-color]");
    if (lrcColorBtn) {
      store.memory.lyricStyle.color = lrcColorBtn.dataset.lrcColor;
      applyLyricStyle();
      scheduleSave(true);
      return;
    }

    if (id === "globalSearchBtn") {
      return handleGlobalSearchSubmit($("#globalSearchInput").value);
    }
    if (id === "globalSearchClear") {
      $("#globalSearchInput").value = "";
      $("#globalSearchClear").style.display = "none";
      $("#globalSearchInput").focus();
      return;
    }

    if (e.target.id === "modalBackdrop" || id === "modalCancel") return closeModal();
    if (id === "modalConfirm") return confirmModal();
    if (id === "modalQuickNewBtn") return createQuickPlaylistInChecklist();
    if (e.target.id === "lrcModalBackdrop" || id === "lrcCancel") return closeLrcModal();
    if (id === "lrcConfirm") return confirmLrcModal();
    if (e.target.id === "lyricSearchModalBackdrop" || id === "lrcSearchCancel") return closeLrcSearchModal();
    if (id === "lrcSearchRunBtn") return runLrcSearch();
    if (id === "lrcApplyBtn") return applySelectedLyric();
    if (e.target.id === "importModalBackdrop" || id === "importCancel") return closeImportModal();
    if (e.target.id === "drawerBackdrop" || id === "closeDrawerBtn") return setDrawer(false);

    if (id === "immSearchLrcBtn" || id === "immEmptySearchLrcBtn") return openLrcSearchModal();

    const lrcCand = e.target.closest("[data-lrc-cand]");
    if (lrcCand) return selectLrcCandidate(lrcCand.dataset.lrcCand);

    if (id === "themeToggleBtn" || id === "drawerThemeBtn" || id === "immThemeToggleBtn") {
      const next = store.memory.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      scheduleSave(true);
      toast(next === "dark" ? "已切换为黑夜模式" : "已切换为白天模式");
      return;
    }
    if (id === "sideQueueBtn") {
      activeDrawerTab = "queue";
      renderDrawerTabs();
      return setDrawer(true);
    }
    if (id === "sideSettingsBtn") {
      activeDrawerTab = "settings";
      renderDrawerTabs();
      return setDrawer(true);
    }
    if (id === "miniDiscBtn" || id === "lyricToggleBtn" || id === "topImmersionBtn") {
      return setImmersion(!immersionOpen);
    }
    if (id === "barFullscreenBtn") {
      toggleBrowserFullscreen();
      return;
    }
    if (id === "closeImmersionBtn") return setImmersion(false);
    if (id === "immImportLrcBtn") return openLrcModal();
    if (id === "homeImportLink" || id === "sideImportColBtn" || id === "homeAddColCard") {
      return openImportModal("", false);
    }
    if (id === "homeNewPlLink" || id === "homeNewPlCard") {
      openModal({ type: "create_pl", title: "新建自建歌单", placeholder: "例如：深夜学习 / 日语精选" });
      return;
    }
    if (id === "syncAllCollectionsBtn" || id === "homeSyncAllLink" || id === "settingsSyncNowBtn") {
      return syncAllCollections({ force: true, silent: false });
    }
    if (id === "syncCollectionBtn") {
      const pl = activePlaylist();
      if (pl && S.isCollection(pl)) return syncSingleCollection(pl.id, { silent: false });
      return;
    }
    if (id === "toggleColAutoSyncBtn") {
      const pl = activePlaylist();
      if (pl && S.isCollection(pl)) {
        const next = pl.sync?.autoSync === false;
        pl.sync = { ...(pl.sync || {}), autoSync: next };
        scheduleSave(true);
        renderSidebar();
        renderList();
        toast(next ? `已开启「${pl.name}」自动同步` : `已关闭「${pl.name}」自动同步`);
      }
      return;
    }
    if (id === "openCollectionSourceBtn") {
      const pl = activePlaylist();
      if (pl?.source?.url) chrome.tabs.create({ url: pl.source.url });
      return;
    }
    if (id === "toggleGlobalAutoSync") {
      store.memory.syncSettings = store.memory.syncSettings || { enabled: true, intervalMinutes: 60 };
      store.memory.syncSettings.enabled = store.memory.syncSettings.enabled === false;
      scheduleSave(true);
      renderMemoryBox();
      callBgApi("BILIMUSIC_API_RESCHEDULE_SYNC_ALARM", {}).catch(() => {});
      toast(
        store.memory.syncSettings.enabled
          ? "已开启收藏合集后台自动同步"
          : "已关闭收藏合集后台自动同步"
      );
      return;
    }
    if (id === "homeHeroPlayBtn") {
      const cur = currentTrack();
      if (cur) return togglePlay();
      const allIds = S.getAllLibraryTrackIds(store);
      const targetId = store.memory.lastTrackId || allIds[0];
      if (targetId && store.tracks[targetId]) {
        return loadAndPlayTrack(store.tracks[targetId], {
          playlistId: store.memory.lastPlaylistId || store.memory.activePlaylistId,
          autoPlay: true,
          restoreProgress: true,
        });
      }
      store.memory.activeTab = "search";
      renderSidebar();
      renderList();
      $("#globalSearchInput").focus();
      return;
    }

    const plPlayBtn = e.target.closest("[data-pl-play]");
    if (plPlayBtn) {
      const pl = S.getPlaylist(store, plPlayBtn.dataset.plPlay);
      if (pl && pl.trackIds.length > 0 && store.tracks[pl.trackIds[0]]) {
        loadAndPlayTrack(store.tracks[pl.trackIds[0]], {
          playlistId: pl.id,
          autoPlay: true,
          restoreProgress: false,
        });
      }
      return;
    }

    if (id === "parseImportBtn") return parseImportUrl();
    if (id === "syncWatchLaterBtn") return syncWatchLaterImport();
    if (id === "loadMySeasonsBtn") return loadMyCollectedSeasons();
    if (id === "loadMyFavsBtn") return loadMyFavFolders();
    const favItemBtn = e.target.closest("[data-fav-item-id]");
    if (favItemBtn) {
      return selectMyCollectedItem({
        key: favItemBtn.dataset.favItemKey,
        type: favItemBtn.dataset.favItemType,
        id: favItemBtn.dataset.favItemId,
        mid: favItemBtn.dataset.favItemMid,
      });
    }
    if (id === "importConfirm") return confirmCollectionImport();
    if (id === "topImportBtn") return openImportModal("", false);
    if (id === "heroImportBtn") {
      const t = currentTrack();
      if (t?.url) openImportModal(t.url, true);
      return;
    }
    if (id === "openSourceBtn" || id === "barOpenSource") {
      const t = currentTrack();
      if (t?.url) chrome.tabs.create({ url: t.url });
      return;
    }
    if (id === "barDownloadBtn") {
      const t = currentTrack();
      if (t) downloadTrackAudio(t);
      return;
    }
    if (id === "barAddToPl") {
      const t = currentTrack();
      if (t) openPlaylistChecklistModal(t);
      return;
    }
    if (id === "qualityBadge" || id === "immQualityPill") {
      const qs = Array.isArray(playback.qualities) ? playback.qualities : [];
      if (!qs.length) return toast("当前暂无可切换的音质档位");
      if (qs.length === 1 && !playback.hasHiRes) return toast(`当前曲目仅提供：${qs[0].label}`);
      const options = qs.map((q) => ({
        value: String(q.id),
        label: `${q.label}${q.bandwidth ? ` (${Math.round(q.bandwidth / 1000)}kbps)` : ""}${q.id === playback.qualityId ? " · 当前" : ""}`,
      }));
      if (playback.hasHiRes && !playback.hiResPlayable) {
        options.unshift({
          value: "hires_locked",
          label: "Hi-Res 无损（需 B 站大会员账号）",
        });
      }
      openModal({
        type: "switch_quality",
        mode: "select",
        value: String(playback.qualityId || qs[0].id),
        title: "切换当前曲目音质",
        options,
      });
      return;
    }
    if (id === "barFxToggle") {
      fxEngine?.resume();
      if (!drawerOpen || activeDrawerTab !== "fx") {
        activeDrawerTab = "fx";
        renderDrawerTabs();
        renderFxPanel();
        return setDrawer(true);
      }
      return setDrawer(false);
    }
    if (id === "toggleFxEnabled") {
      fxEngine?.resume();
      const fx = getAudioFx();
      fx.enabled = !fx.enabled;
      scheduleSave(true);
      renderFxPanel();
      toast(fx.enabled ? "已开启声音增强引擎" : "已关闭声音增强（原声直通）");
      return;
    }
    if (id === "fxResetBtn") {
      fxEngine?.resume();
      store.memory.audioFx = {
        enabled: true,
        preset: "flat",
        bandCount: getAudioFx().bandCount,
        bands: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        compressor: "normal",
        stereoWidth: 0,
        exciter: 0,
        reverb: "off",
        smoothFade: true,
        spectrum: true,
      };
      scheduleSave(true);
      renderFxPanel();
      toast("已恢复默认音效设置");
      return;
    }
    if (id === "toggleSmoothFade") {
      fxEngine?.resume();
      const fx = getAudioFx();
      fx.smoothFade = !fx.smoothFade;
      scheduleSave(true);
      renderFxPanel();
      toast(fx.smoothFade ? "已开启平滑淡入淡出" : "已关闭平滑淡入淡出");
      return;
    }
    if (id === "toggleSpectrum") {
      const fx = getAudioFx();
      fx.spectrum = !fx.spectrum;
      scheduleSave(true);
      renderFxPanel();
      toast(fx.spectrum ? "已开启底栏实时频谱条" : "已关闭底栏实时频谱条");
      return;
    }

    const fxPresetBtn = e.target.closest("[data-fx-preset]");
    if (fxPresetBtn && FX) {
      fxEngine?.resume();
      const pid = fxPresetBtn.dataset.fxPreset;
      const found = FX.PRESETS.find((p) => p.id === pid);
      if (found) {
        const fx = getAudioFx();
        fx.preset = found.id;
        fx.bands = [...found.bands];
        scheduleSave(true);
        renderFxPanel();
        toast(`均衡器预设：${found.name}`);
      }
      return;
    }

    const fxBandsBtn = e.target.closest("[data-fx-bands]");
    if (fxBandsBtn) {
      const fx = getAudioFx();
      fx.bandCount = Number(fxBandsBtn.dataset.fxBands) === 5 ? 5 : 10;
      scheduleSave(true);
      renderFxPanel();
      return;
    }

    const fxCompBtn = e.target.closest("[data-fx-comp]");
    if (fxCompBtn) {
      fxEngine?.resume();
      const fx = getAudioFx();
      fx.compressor = fxCompBtn.dataset.fxComp;
      scheduleSave(true);
      renderFxPanel();
      const labels = { off: "已关闭动态均衡", normal: "防爆音：标准均衡", night: "防爆音：深夜护耳" };
      toast(labels[fx.compressor] || "已更新动态均衡");
      return;
    }

    const fxRevBtn = e.target.closest("[data-fx-reverb]");
    if (fxRevBtn) {
      fxEngine?.resume();
      const fx = getAudioFx();
      fx.reverb = fxRevBtn.dataset.fxReverb;
      scheduleSave(true);
      renderFxPanel();
      const labels = { off: "空间混响：关闭", studio: "空间混响：录音棚", live: "空间混响：Live", hall: "空间混响：音乐厅" };
      toast(labels[fx.reverb] || "已更新空间混响");
      return;
    }

    if (id === "barDrawerToggle" || id === "immPlaylistName") {
      if (!drawerOpen) {
        activeDrawerTab = "queue";
        renderDrawerTabs();
        renderQueue();
        return setDrawer(true);
      }
      if (id === "immPlaylistName" && activeDrawerTab !== "queue") {
        activeDrawerTab = "queue";
        renderDrawerTabs();
        renderQueue();
        return;
      }
      return setDrawer(false);
    }
    if (id === "play") return togglePlay();
    if (id === "prev") return jumpTrack(-1);
    if (id === "next") return jumpTrack(1);
    if (id === "restartTrack") {
      audio.currentTime = 0;
      playback.autoPlayOnLoad = true;
      safePlayAudio({ fadeIn: false });
      persistCurrentProgress(true);
      toast("已从头开始播放");
      return;
    }
    if (id === "modeBtn") {
      const idx = PLAY_MODES.findIndex((m) => m.key === store.memory.playMode);
      const next = PLAY_MODES[(idx + 1) % PLAY_MODES.length];
      store.memory.playMode = next.key;
      scheduleSave(true);
      updateModeButton();
      toast(`播放模式：${next.label}`);
      return;
    }
    if (id === "muteBtn") {
      if (audio.volume > 0) {
        mutedVolumeBackup = audio.volume;
        audio.volume = 0;
      } else {
        audio.volume = mutedVolumeBackup || 0.7;
      }
      store.memory.volume = audio.volume;
      scheduleSave();
      updatePlayerBar();
      return;
    }
    if (id === "toggleWindowMode") {
      store.memory.windowMode = store.memory.windowMode === "tab" ? "popup" : "tab";
      scheduleSave(true);
      renderMemoryBox();
      toast(
        store.memory.windowMode === "popup"
          ? "已开启独立窗口模式（下次打开生效）"
          : "已切换为普通标签页模式（下次打开生效）"
      );
      return;
    }
    if (id === "toggleAutoNext") {
      store.memory.autoPlayNext = !store.memory.autoPlayNext;
      scheduleSave(true);
      renderMemoryBox();
      toast(store.memory.autoPlayNext ? "已开启播完自动切歌" : "已关闭播完自动切歌");
      return;
    }
    if (id === "toggleAutoRestore") {
      store.memory.autoRestoreProgress = !store.memory.autoRestoreProgress;
      scheduleSave(true);
      renderMemoryBox();
      toast(store.memory.autoRestoreProgress ? "已开启自动恢复进度" : "已关闭自动恢复进度");
      return;
    }
    if (id === "newPlaylist") {
      openModal({ type: "create_pl", title: "新建歌单", placeholder: "例如：深夜学习 / 日语精选" });
      return;
    }
    if (id === "renamePlaylistBtn") {
      const pl = activePlaylist();
      if (pl) openModal({ type: "rename_pl", playlistId: pl.id, title: "重命名歌单", value: pl.name });
      return;
    }
    if (id === "deletePlaylistBtn") {
      const pl = activePlaylist();
      if (!pl) return;
      const isCol = S.isCollection(pl);
      if (!isCol && S.getCustomPlaylists(store).length <= 1) return toast("至少保留一个自建歌单");
      if (S.deletePlaylist(store, pl.id)) {
        scheduleSave(true);
        renderAll();
        toast(isCol ? `已取消收藏合集「${pl.name}」` : `已删除歌单「${pl.name}」`);
      }
      return;
    }
    if (id === "playAllBtn") {
      const pl = activePlaylist();
      const tab = store.memory.activeTab;
      let ids = pl?.trackIds || [];
      let targetPlId = pl?.id || getTargetCustomPlaylistId();
      let queueIds = null;
      let queueLabel = "";
      if (tab === "library") {
        ids = S.getAllLibraryTrackIds(store);
        targetPlId = getTargetCustomPlaylistId();
        queueIds = ids;
        queueLabel = "全部曲库";
      } else if (tab === "history") {
        ids = store.history;
        targetPlId = getTargetCustomPlaylistId();
        queueIds = ids;
        queueLabel = "最近播放";
      }
      if (ids.length > 0 && store.tracks[ids[0]]) {
        loadAndPlayTrack(store.tracks[ids[0]], {
          playlistId: targetPlId,
          autoPlay: true,
          restoreProgress: false,
          queueIds,
          queueLabel,
        });
      }
      return;
    }
    if (id === "shuffleAllBtn") {
      const pl = activePlaylist();
      const tab = store.memory.activeTab;
      let ids = pl?.trackIds || [];
      let targetPlId = pl?.id || getTargetCustomPlaylistId();
      let queueIds = null;
      let queueLabel = "";
      if (tab === "library") {
        ids = S.getAllLibraryTrackIds(store);
        targetPlId = getTargetCustomPlaylistId();
        queueIds = ids;
        queueLabel = "全部曲库";
      } else if (tab === "history") {
        ids = store.history;
        targetPlId = getTargetCustomPlaylistId();
        queueIds = ids;
        queueLabel = "最近播放";
      }
      if (ids.length > 0) {
        store.memory.playMode = "shuffle";
        scheduleSave(true);
        updateModeButton();
        const pick = ids[Math.floor(Math.random() * ids.length)];
        if (store.tracks[pick]) {
          loadAndPlayTrack(store.tracks[pick], {
            playlistId: targetPlId,
            autoPlay: true,
            restoreProgress: false,
            queueIds,
            queueLabel,
          });
        }
      }
      return;
    }
    if (id === "exportBtn") return exportBackup();
    if (id === "importBtn") return $("#importFile").click();
    if (id === "checkUpdateBtn") return runUpdateCheck({ force: true, silent: false });
    if (id === "downloadUpdateBtn") {
      const targetUrl = updateState.downloadUrl || updateState.releaseUrl || "https://github.com/lx1229/loop/releases";
      window.open(targetUrl, "_blank", "noopener");
      return;
    }
    if (id === "retrySearchBtn") return runBiliSearch(searchState.keyword, searchState.page, true);
    if (id === "toggleSearchZone") {
      searchState.tids = searchState.tids === 3 ? 0 : 3;
      renderSearchPanel();
      if (searchState.keyword) runBiliSearch(searchState.keyword, 1);
      return;
    }
    if (id === "clearSearchHistory") {
      store.memory.searchHistory = [];
      scheduleSave(true);
      renderSearchPanel();
      return;
    }
    if (id === "searchPrevPage" && searchState.page > 1) {
      return runBiliSearch(searchState.keyword, searchState.page - 1);
    }
    if (id === "searchNextPage" && searchState.page < searchState.numPages) {
      return runBiliSearch(searchState.keyword, searchState.page + 1);
    }

    const lyricLine = e.target.closest("[data-lyric-time]");
    if (lyricLine) {
      const t = Number(lyricLine.dataset.lyricTime);
      const offset = currentTrack()?.lyricOffset || 0;
      if (Number.isFinite(t) && t >= 0 && Number.isFinite(audio.duration)) {
        const target = Math.min(audio.duration, Math.max(0, t - offset));
        audio.currentTime = target;
        if (audio.paused) {
          playback.autoPlayOnLoad = true;
          safePlayAudio({ fadeIn: false });
        }
        syncLyricsHighlight(target, true);
      }
      return;
    }

    const drawerTab = e.target.closest("[data-drawer]");
    if (drawerTab) {
      activeDrawerTab = drawerTab.dataset.drawer;
      renderDrawerTabs();
      return;
    }

    const tabBtn = e.target.closest("[data-tab]");
    if (tabBtn) {
      store.memory.activeTab = tabBtn.dataset.tab;
      searchQuery = "";
      $("#searchInput").value = "";
      scheduleSave();
      renderSidebar();
      renderList();
      if (store.memory.activeTab === "search") {
        setTimeout(() => $("#globalSearchInput").focus(), 20);
      }
      return;
    }

    const plBtn = e.target.closest("[data-playlist]");
    if (plBtn) {
      store.memory.activeTab = "playlist";
      store.memory.activePlaylistId = plBtn.dataset.playlist;
      searchQuery = "";
      $("#searchInput").value = "";
      S.markCollectionSeen(store, store.memory.activePlaylistId);
      scheduleSave(true);
      renderSidebar();
      renderList();
      return;
    }

    const importTab = e.target.closest("[data-import-tab]");
    if (importTab) {
      importState.selectedIdx = Number(importTab.dataset.importTab) || 0;
      renderImportModal();
      return;
    }

    const openExt = e.target.closest("[data-open-ext]");
    if (openExt) {
      chrome.tabs.create({ url: openExt.dataset.openExt });
      return;
    }

    const chip = e.target.closest("[data-search-chip]");
    if (chip) {
      const kw = chip.dataset.searchChip;
      $("#globalSearchInput").value = kw;
      $("#globalSearchClear").style.display = kw ? "grid" : "none";
      runBiliSearch(kw, 1);
      return;
    }

    const queueIdxEl = e.target.closest("[data-queue-idx]");
    if (queueIdxEl) {
      const q = getPlaybackQueue();
      const target = q.tracks[Number(queueIdxEl.dataset.queueIdx)];
      if (target) {
        loadAndPlayTrack(target, {
          playlistId: q.playlistId,
          autoPlay: true,
          restoreProgress: false,
          queueIds: playback.queueIds,
          queueItems: playback.queueItems,
          queueLabel: playback.queueLabel,
        });
      }
      return;
    }

    const searchPlay = e.target.closest("[data-search-play]");
    if (searchPlay) {
      const item = searchState.items[Number(searchPlay.dataset.searchPlay)];
      if (item) {
        loadAndPlayTrack(item, {
          playlistId: getTargetCustomPlaylistId(),
          autoPlay: true,
          restoreProgress: false,
          queueItems: searchState.items,
          queueLabel: `搜索 · ${searchState.keyword || "B站"}`,
        });
      }
      return;
    }

    const searchAdd = e.target.closest("[data-search-add]");
    if (searchAdd) {
      const item = searchState.items[Number(searchAdd.dataset.searchAdd)];
      if (item) {
        const parsed = S.parseBiliUrl(item.url);
        const inPlIds = S.getTrackCustomPlaylistIds(store, parsed.id);
        if (inPlIds.length > 0) {
          // 已在自建歌单中 → 打开多歌单勾选弹窗，支持加入更多歌单或移除
          openPlaylistChecklistModal(item);
        } else {
          // 未收藏 → 按顶部「默认加入」歌单直接一键收藏，零弹窗摩擦
          const targetId = getTargetCustomPlaylistId();
          const { added, playlist } = S.addTrackToPlaylist(store, targetId, item);
          if (playlist) {
            if (added) {
              scheduleSave(true);
              renderSidebar();
              renderQueue();
              updateNowPlayingUI();
              renderSearchPanel();
              toast(`已收藏到「${playlist.name}」（再次点击可管理多歌单）`);
            } else {
              openPlaylistChecklistModal(item);
            }
          }
        }
      }
      return;
    }

    const searchImp = e.target.closest("[data-search-import]");
    if (searchImp) {
      const bvid = searchImp.dataset.searchImport;
      if (bvid) openImportModal(`https://www.bilibili.com/video/${bvid}/`, true);
      return;
    }

    const playEl = e.target.closest("[data-play-id]");
    if (playEl) {
      const track = store.tracks[playEl.dataset.playId];
      if (track) {
        const ctx = playEl.dataset.playContext || "";
        let queueIds = null;
        let queueLabel = "";
        if (ctx === "library") {
          queueIds = S.getAllLibraryTrackIds(store);
          queueLabel = "全部曲库";
        } else if (ctx === "history") {
          queueIds = [...store.history];
          queueLabel = "最近播放";
        } else if (ctx === "home_recent") {
          queueIds = S.getAllLibraryTrackIds(store)
            .map((id) => store.tracks[id])
            .filter(Boolean)
            .sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0))
            .map((t) => t.id);
          queueLabel = "最近添加";
        }
        loadAndPlayTrack(track, {
          playlistId: playEl.dataset.playPl || store.memory.activePlaylistId,
          autoPlay: true,
          restoreProgress: false,
          queueIds,
          queueLabel,
        });
      }
      return;
    }

    const dlBtn = e.target.closest("[data-download-track]");
    if (dlBtn) {
      const track = store.tracks[dlBtn.dataset.downloadTrack];
      if (track) downloadTrackAudio(track);
      return;
    }

    const renameBtn = e.target.closest("[data-rename-track]");
    if (renameBtn) {
      const tid = renameBtn.dataset.renameTrack;
      const track = store.tracks[tid];
      if (track) {
        openModal({
          type: "rename_track",
          trackId: tid,
          title: "自定义歌曲显示名称（留空恢复原标题）",
          value: track.customTitle || track.title,
          placeholder: track.title,
        });
      }
      return;
    }

    const addOtherBtn = e.target.closest("[data-add-other]");
    if (addOtherBtn) {
      const tid = addOtherBtn.dataset.addOther;
      const t = store.tracks[tid];
      if (t) openPlaylistChecklistModal(t);
      return;
    }

    const rmBtn = e.target.closest("[data-remove]");
    if (rmBtn) {
      const tid = rmBtn.dataset.remove;
      if (store.memory.activeTab === "playlist") {
        const pl = activePlaylist();
        if (pl && S.removeTrackFromPlaylist(store, pl.id, tid)) {
          scheduleSave(true);
          renderSidebar();
          renderList();
          renderQueue();
          updateNowPlayingUI();
          toast("已从当前歌单移除");
        }
      } else if (store.memory.activeTab === "history") {
        store.history = store.history.filter((x) => x !== tid);
        scheduleSave(true);
        renderSidebar();
        renderList();
        toast("已从最近播放移除");
      }
    }
  });

  $("#volume").oninput = (e) => {
    const val = Number(e.target.value);
    audio.volume = val;
    store.memory.volume = val;
    scheduleSave();
    updatePlayerBar();
  };

  $("#seek").onclick = (e) => {
    if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
    const r = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    audio.currentTime = ratio * audio.duration;
    persistCurrentProgress(true);
    updatePlayerBar();
    syncLyricsHighlight(audio.currentTime, true);
  };

  $("#searchInput").oninput = (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderList();
  };

  $("#globalSearchInput").oninput = (e) => {
    $("#globalSearchClear").style.display = e.target.value ? "grid" : "none";
  };

  $("#globalSearchInput").onkeydown = (e) => {
    if (e.key === "Enter") {
      handleGlobalSearchSubmit(e.target.value);
    }
  };

  $("#lrcSizeRange").oninput = (e) => {
    store.memory.lyricStyle.fontSize = Number(e.target.value) || 18;
    applyLyricStyle();
    scheduleSave();
  };

  $("#fxEqGrid")?.addEventListener("input", (e) => {
    const t = e.target;
    if (!t || t.tagName !== "INPUT") return;
    fxEngine?.resume();
    const fx = getAudioFx();
    const val = Number(t.value) || 0;
    const dbText = val > 0 ? `+${val}` : String(val);

    if (t.dataset.fxSlider10 !== undefined) {
      const idx = Number(t.dataset.fxSlider10);
      if (idx >= 0 && idx < 10) {
        fx.bands[idx] = val;
        const dbEl = $(`[data-fx-db="10:${idx}"]`);
        if (dbEl) dbEl.textContent = dbText;
      }
    } else if (t.dataset.fxSlider5 !== undefined && FX) {
      const gIdx = Number(t.dataset.fxSlider5);
      const grp = FX.FIVE_BAND_GROUPS[gIdx];
      if (grp) {
        grp.indices.forEach((bIdx) => {
          fx.bands[bIdx] = val;
        });
        const dbEl = $(`[data-fx-db="5:${gIdx}"]`);
        if (dbEl) dbEl.textContent = dbText;
      }
    }

    if (fx.preset !== "custom") {
      fx.preset = "custom";
      const presetList = $("#fxPresetList");
      if (presetList && !presetList.querySelector('[data-fx-preset="custom"]')) {
        presetList.querySelectorAll(".fx-pill").forEach((el) => el.classList.remove("active"));
        presetList.insertAdjacentHTML(
          "beforeend",
          '<button class="fx-pill active" data-fx-preset="custom">自定义</button>'
        );
      }
    }
    applyAudioFx();
    scheduleSave();
  });

  $("#fxStereoRange")?.addEventListener("input", (e) => {
    fxEngine?.resume();
    const fx = getAudioFx();
    fx.stereoWidth = Math.max(0, Math.min(100, Math.round(Number(e.target.value) || 0)));
    const valEl = $("#fxStereoVal");
    if (valEl) valEl.textContent = `${fx.stereoWidth}%`;
    applyAudioFx();
    scheduleSave();
  });

  $("#fxExciterRange")?.addEventListener("input", (e) => {
    fxEngine?.resume();
    const fx = getAudioFx();
    fx.exciter = Math.max(0, Math.min(100, Math.round(Number(e.target.value) || 0)));
    const valEl = $("#fxExciterVal");
    if (valEl) valEl.textContent = `${fx.exciter}%`;
    applyAudioFx();
    scheduleSave();
  });

  $("#preferQualitySelect")?.addEventListener("change", (e) => {
    store.memory.preferQuality = e.target.value || "auto";
    scheduleSave(true);
    const labelMap = {
      auto: "自动最高（优先 Hi-Res 无损）",
      "30280": "192k AAC",
      "30232": "132k AAC",
      "30216": "64k AAC",
    };
    toast(`默认音质偏好：${labelMap[store.memory.preferQuality] || "自动最高"}`);
  });

  $("#lrcCustomColor").oninput = (e) => {
    store.memory.lyricStyle.color = e.target.value;
    applyLyricStyle();
    scheduleSave();
  };

  $("#targetPlaylist").onchange = (e) => {
    store.memory.targetPlaylistId = e.target.value;
    scheduleSave();
    if (store.memory.activeTab === "search") renderSearchPanel();
  };

  $("#modalChecklist")?.addEventListener("change", (e) => {
    const cb = e.target;
    if (!cb || cb.type !== "checkbox" || !modalState || modalState.mode !== "checklist") return;
    if (cb.checked) modalState.selectedIds.add(cb.value);
    else modalState.selectedIds.delete(cb.value);
    cb.closest(".modal-check-item")?.classList.toggle("checked", cb.checked);
  });

  $("#modalQuickNewInput")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      createQuickPlaylistInChecklist();
    }
    if (e.key === "Escape") closeModal();
  });

  $("#importFile").onchange = handleImportFile;

  $("#lrcFileInput").onchange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      $("#lrcTextarea").value = await file.text();
    } catch {
      toast("读取 LRC 文件失败");
    }
  };

  $("#modalInput").onkeydown = (e) => {
    if (e.key === "Enter") confirmModal();
    if (e.key === "Escape") closeModal();
  };

  $("#importUrlInput").onkeydown = (e) => {
    if (e.key === "Enter") parseImportUrl();
    if (e.key === "Escape") closeImportModal();
  };

  $("#importNewPlName")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") confirmCollectionImport();
    if (e.key === "Escape") closeImportModal();
  });

  document.querySelectorAll('input[name="importMode"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      if (importState.collections.length) {
        renderImportModal();
        const mode = document.querySelector('input[name="importMode"]:checked')?.value;
        if (mode === "new" || mode === "collection") $("#importNewPlName")?.focus();
      }
    });
  });

  $("#syncIntervalSelect")?.addEventListener("change", (e) => {
    const val = Number(e.target.value);
    store.memory.syncSettings = store.memory.syncSettings || { enabled: true, intervalMinutes: 60 };
    store.memory.syncSettings.intervalMinutes = Number.isFinite(val) ? val : 60;
    scheduleSave(true);
    callBgApi("BILIMUSIC_API_RESCHEDULE_SYNC_ALARM", {}).catch(() => {});
    toast(val > 0 ? `后台自动同步频率：每 ${val >= 60 ? `${val / 60} 小时` : `${val} 分钟`}` : "已切换为仅手动 / 打开时同步");
  });

  $("#lrcQueryTrack").onkeydown = (e) => {
    if (e.key === "Enter") runLrcSearch();
    if (e.key === "Escape") closeLrcSearchModal();
  };

  $("#lrcQueryArtist").onkeydown = (e) => {
    if (e.key === "Enter") runLrcSearch();
    if (e.key === "Escape") closeLrcSearchModal();
  };

  async function toggleBrowserFullscreen() {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      toast("当前窗口无法切换全屏");
    }
  }

  function updateFullscreenIcon() {
    const btn = $("#barFullscreenBtn");
    if (!btn) return;
    const isFs = Boolean(document.fullscreenElement);
    btn.innerHTML = isFs ? ICONS.fsExit : ICONS.fsEnter;
    btn.classList.toggle("active", isFs);
    btn.title = isFs ? "退出浏览器全屏 (F / Esc)" : "进入浏览器全屏 (F)";
  }

  document.addEventListener("fullscreenchange", updateFullscreenIcon);

  // 键盘快捷键
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (drawerOpen) {
        setDrawer(false);
        return;
      }
      if (immersionOpen && !document.fullscreenElement) setImmersion(false);
      return;
    }
    const tag = e.target?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.code === "Space") {
      e.preventDefault();
      togglePlay();
    } else if (e.key === "l" || e.key === "L") {
      e.preventDefault();
      setImmersion(!immersionOpen);
    } else if (e.key === "f" || e.key === "F") {
      e.preventDefault();
      toggleBrowserFullscreen();
    } else if ((e.metaKey || e.ctrlKey) && e.code === "ArrowLeft") {
      e.preventDefault();
      jumpTrack(-1);
    } else if ((e.metaKey || e.ctrlKey) && e.code === "ArrowRight") {
      e.preventDefault();
      jumpTrack(1);
    } else if (e.code === "ArrowLeft" && Number.isFinite(audio.currentTime)) {
      e.preventDefault();
      audio.currentTime = Math.max(0, audio.currentTime - 5);
    } else if (e.code === "ArrowRight" && Number.isFinite(audio.duration)) {
      e.preventDefault();
      audio.currentTime = Math.min(audio.duration, audio.currentTime + 5);
    }
  });

  // 拖拽排序
  const listEl = $("#list");
  listEl.addEventListener("dragstart", (e) => {
    const row = e.target.closest(".track[draggable='true']");
    if (!row) return;
    draggedTrackIndex = Number(row.dataset.index);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", String(draggedTrackIndex));
    row.style.opacity = "0.45";
  });
  listEl.addEventListener("dragend", (e) => {
    const row = e.target.closest(".track");
    if (row) row.style.opacity = "";
    listEl.querySelectorAll(".drag-over").forEach((el) => el.classList.remove("drag-over"));
    draggedTrackIndex = null;
  });
  listEl.addEventListener("dragover", (e) => {
    if (draggedTrackIndex === null) return;
    const row = e.target.closest(".track[draggable='true']");
    if (!row) return;
    e.preventDefault();
    listEl.querySelectorAll(".drag-over").forEach((el) => el.classList.remove("drag-over"));
    row.classList.add("drag-over");
  });
  listEl.addEventListener("drop", (e) => {
    if (draggedTrackIndex === null) return;
    const row = e.target.closest(".track[draggable='true']");
    if (!row) return;
    e.preventDefault();
    const targetIndex = Number(row.dataset.index);
    const pl = activePlaylist();
    if (pl && S.moveTrackInPlaylist(store, pl.id, draggedTrackIndex, targetIndex)) {
      scheduleSave(true);
      renderList();
      renderQueue();
      toast("已调整歌单顺序");
    }
    draggedTrackIndex = null;
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local" || !changes[S.STORE_KEY]?.newValue) return;
    const writer = changes.bm_last_writer?.newValue;
    if (typeof writer === "string" && writer.startsWith(`${TAB_INSTANCE_ID}_`)) return;
    store = changes[S.STORE_KEY].newValue;
    renderSidebar();
    renderQueue();
    renderFxPanel();
    renderMemoryBox();
    updateNowPlayingUI();
    if (store.memory.activeTab === "search") renderSearchPanel();
    else renderList();
  });

  window.addEventListener("beforeunload", () => persistCurrentProgress(true));
  window.addEventListener("pagehide", () => persistCurrentProgress(true));
  window.addEventListener("hashchange", checkHashImport);

  function checkHashImport() {
    if (location.hash.startsWith("#import=")) {
      const url = decodeURIComponent(location.hash.slice("#import=".length));
      history.replaceState(null, "", location.pathname);
      if (url) openImportModal(url, true);
    }
  }

  let updateState = {
    checking: false,
    currentVersion: chrome.runtime.getManifest?.()?.version || "1.0.0",
    latestVersion: "",
    hasUpdate: false,
    releaseUrl: "https://github.com/lx1229/loop/releases",
    downloadUrl: "https://github.com/lx1229/loop/releases",
  };

  function renderUpdateBox(statusMsg = "") {
    const verEl = $("#appVersionText");
    if (verEl) verEl.textContent = `v${updateState.currentVersion}`;
    const dotEl = $("#settingsUpdateDot");
    if (dotEl) dotEl.style.display = updateState.hasUpdate ? "inline-block" : "none";
    const statusEl = $("#updateStatusText");
    if (statusEl && statusMsg) statusEl.textContent = statusMsg;
    const dlBtn = $("#downloadUpdateBtn");
    if (dlBtn) {
      dlBtn.style.display = updateState.hasUpdate ? "inline-flex" : "none";
      if (updateState.hasUpdate && updateState.latestVersion) {
        dlBtn.textContent = `下载 v${updateState.latestVersion}`;
      }
    }
    const chkBtn = $("#checkUpdateBtn");
    if (chkBtn) {
      chkBtn.disabled = updateState.checking;
      chkBtn.textContent = updateState.checking ? "检查中…" : "检查更新";
    }
  }

  async function runUpdateCheck({ force = false, silent = false } = {}) {
    if (updateState.checking) return;
    updateState.checking = true;
    renderUpdateBox(silent ? "" : "正在检查 GitHub 最新版本…");
    try {
      const data = await callBgApi("BILIMUSIC_API_CHECK_UPDATE", { force });
      updateState = {
        ...updateState,
        checking: false,
        currentVersion: data?.currentVersion || updateState.currentVersion,
        latestVersion: data?.latestVersion || updateState.currentVersion,
        hasUpdate: Boolean(data?.hasUpdate),
        releaseUrl: data?.releaseUrl || updateState.releaseUrl,
        downloadUrl: data?.downloadUrl || updateState.downloadUrl,
      };
      if (updateState.hasUpdate) {
        renderUpdateBox(`发现新版本 v${updateState.latestVersion}（点击下载精简安装包）`);
        if (!silent) toast(`发现新版本 v${updateState.latestVersion}`);
      } else {
        renderUpdateBox(`当前已是最新版本 (v${updateState.currentVersion})`);
        if (!silent) toast(`当前已是最新版本 (v${updateState.currentVersion})`);
      }
    } catch (err) {
      updateState.checking = false;
      renderUpdateBox(silent ? "" : `检查失败：${err?.message || "请检查网络连接"}`);
      if (!silent) toast("检查更新失败，请稍后重试");
    }
  }

  // ==================== 启动初始化 ====================
  (async () => {
    store = await S.loadStore();
    if (store.memory.activeTab === "current") store.memory.activeTab = "playlist";
    audio.volume = Number.isFinite(store.memory.volume) ? store.memory.volume : 0.7;
    renderAll();
    renderUpdateBox();
    runUpdateCheck({ force: false, silent: true });

    // 启动时若开启自动同步且存在超过 15 分钟未同步的合集，静默检查一次更新
    const ss = store.memory.syncSettings || { enabled: true };
    if (ss.enabled !== false) {
      const staleCols = S.getCollections(store).filter(
        (c) => c.sync?.autoSync !== false && Date.now() - (c.sync?.lastSyncedAt || 0) > 15 * 60 * 1000
      );
      if (staleCols.length > 0) {
        setTimeout(() => {
          syncAllCollections({ force: false, silent: true });
        }, 1200);
      }
    }

    const lastId = store.memory.lastTrackId;
    if (lastId && store.tracks[lastId]) {
      loadAndPlayTrack(store.tracks[lastId], {
        playlistId: store.memory.lastPlaylistId || store.memory.activePlaylistId,
        autoPlay: false,
        restoreProgress: true,
      });
    } else {
      loadLyricsForTrack(null);
    }

    checkHashImport();
  })();
})();
