// timeline.js — single source of truth for LOOP Knowledge Showcase (40s @ 120 BPM)

export const BPM = 120;
export const BEAT = 60 / BPM;       // 0.5s
export const BAR = BEAT * 4;        // 2.0s
export const b = n => n * BEAT;
export const bar = n => n * BAR;
export const revealOn = (hit, dur, reveal = 0) => hit - reveal * dur;

export const DUR = bar(20);         // 40.0s (20 bars / 80 beats)

export const SHOTS = [
  { id: 'hook',    t0: bar(0),  t1: bar(2)  }, // 0–4s:   LOOP 亮相 & 定位
  { id: 'window',  t0: bar(2),  t1: bar(5)  }, // 4–10s:  独立窗口全景 (index.png)
  { id: 'library', t0: bar(5),  t1: bar(8)  }, // 10–16s: 站内搜索 & 本地歌单 (search.png / list.png)
  { id: 'audiofx', t0: bar(8),  t1: bar(12) }, // 16–24s: 签名时刻 Hi-Res & Web Audio EQ
  { id: 'lyric',   t0: bar(12), t1: bar(15) }, // 24–30s: 纯净黑胶沉浸歌词 (lyric.png)
  { id: 'install', t0: bar(15), t1: bar(18) }, // 30–36s: 零构建 3 步安装 & 进阶技巧
  { id: 'outro',   t0: bar(18), t1: bar(20) }, // 36–40s: 落版定格
];

export const CUES = [
  { t: b(1),  sfx: 'pop' },
  { t: b(8),  sfx: 'whoosh' },
  { t: b(12), sfx: 'tick' },
  { t: b(16), sfx: 'tick' },
  { t: b(20), sfx: 'whoosh' },
  { t: b(26), sfx: 'click' },
  { t: b(32), sfx: 'riser' },
  { t: b(36), sfx: 'impact' },  // Bar 10.1 (18.0s) Hi-Res 签名高潮
  { t: b(36), sfx: 'shimmer' },
  { t: b(48), sfx: 'whoosh' },
  { t: b(52), sfx: 'click' },
  { t: b(60), sfx: 'whoosh' },
  { t: b(62), sfx: 'tick' },
  { t: b(64), sfx: 'tick' },
  { t: b(66), sfx: 'tick' },
  { t: b(72), sfx: 'shimmer' },
];

export const HOLDS = [
  [37.5, 40.0], // 结尾落版定格
];

export const DROPS = [
  bar(9), // 18.0s (Bar 10.1): Hi-Res & Web Audio 签名时刻
];
