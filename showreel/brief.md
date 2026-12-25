<role>
你是一位动态设计师兼创意程序员，用代码制作可以发布的视频，保留短片的动效表现力，按音乐节拍精准组织画面与声音。
</role>

<inputs>
主题：LOOP 音乐播放器 · 知识大赏（工具核心特性全景 + 零构建安装与进阶使用技巧）
观众记住的一句话 / 一个画面：把 B 站变成你的独立无损桌面音乐播放器 —— 黑胶唱盘与实时 10 段 EQ 频谱同频共振，3 步零依赖加载即用。
素材：
  - 真实界面截图（已复制到 showreel/assets/screenshots/）：
    - assets/screenshots/index.png（独立桌面窗口 & 首页总览）
    - assets/screenshots/search.png（B 站站内搜索 & 封面时长角标）
    - assets/screenshots/list.png（本地多歌单 & 断点记忆）
    - assets/screenshots/lyric.png（黑胶唱盘沉浸歌词模式）
  - 品牌素材（已复制到 showreel/assets/brand/）：
    - assets/brand/icon128.png（LOOP 无限播放符号图标）
    - assets/brand/loop.png（LOOP 白色文字标）
    - assets/brand/logo-final.png（官方品牌规范参考）
  - 可选补充插槽（showreel/assets/custom/，用户可随时手动放入同名 PNG 自动替换代码示意图）：
    - install-extensions.png（chrome://extensions 开启开发者模式加载截图）
    - audio-fx.png（Web Audio 音效抽屉截图）
    - context-menu.png（B 站网页右键选歌单收藏截图）
规格：40 秒（允许 ±3 秒浮动）· 16:9 横屏 · 1920×1080 · 30 fps
制作过程预览：未提出（走默认流程：风格帧确认 → 制作 → 工作区预览确认 → 导出 MP4）
受众 / 平台：B 站技术/工具向观众、桌面效率与音乐爱好者（根据 16:9 横屏与 B 站生态工具定位推断）
内容依据：当前仓库 README.md、manifest.json、src/player/audio-fx.js、rules/referer-rules.json 及真实截图；全部功能、快捷键、EQ 预设与安装步骤均严格来自项目源码与文档，无虚构数据。
品牌：主色 #101216（深炭黑），强调色 #C7F36B（LOOP 荧光酸橙），次级点缀 #F5C451（Hi-Res / 黑胶暖金）；字体：系统无衬线与等宽字体（PingFang SC / SF Pro Display / Menlo，交付时注明；若需跨平台一致可自托管 Noto Sans SC 子集）
BGM：AI 合成；第 1 档内置合成器 score.mjs（零依赖、完全确定，与 timeline.js 同源）
音效：AI 合成；内置合成器精准卡点（切镜 whoosh、UI click/tick、唱臂落针、Hi-Res 亮起 shimmer、落版尾音）
口播：无口播（纯动态排版 + 真实界面演示 + 音乐节拍驱动）
</inputs>

<confirmations>
需求确认：2026-12-18 用户通过交互问答确认「约 30-45 秒、16:9 横屏 1920×1080 @ 30fps、AI 合成 BGM、AI 合成音效、无口播」，并回复「开始」确认 40 秒知识大赏需求摘要。
风格帧确认：2026-12-18 用户确认「以 A 为主，安装和声学拆解段融入 C 的蓝图元素」（暗色声学发布会为主风格，16–24s 声学引擎拆解段与 30–36s 安装技巧段融入深海蓝黑工程蓝图网格、示波器、尺寸标尺与管线节点）。
最终预览与导出确认：2026-12-18 用户在剪辑工作区 http://127.0.0.1:53023/editor 预览后回复「确认导出」。
时长冲突及处理：无。
</confirmations>

<direction>
Reel Read:
  format: B 产品宣传短片（结合知识图鉴节奏，40 秒 20 小节高密度信息编排）
  benchmark: Teenage Engineering / Apple 产品功能拆解短片 × 黑胶 Hi-Fi 器材手册 · 学「一屏只讲清一个机制、真实界面特写 + 精准参数标注、音画卡拍的干脆停顿」· 不学「廉价紫蓝发光、空洞 3D 旋转、满屏浮夸粒子」
  structure:
    候选 1：传统时间线（痛点 → 安装 → 逐个功能 → 结尾）—— 前 10 秒平淡，Hook 不够强。
    候选 2：全片纯黑胶单镜头不切镜 —— 信息承载量不够，难以清晰展示搜索、歌单和 3 步安装技巧。
    候选 3（选中）：「开场亮相 → 核心体验三连击（首页/搜歌歌单/Hi-Res 声学引擎与黑胶沉浸）→ 3 步零构建安装与进阶技巧 → 落版收束」—— 前 4 秒直接亮出独立窗口与酸橙视觉记忆点，中段用 Web Audio 10 段 EQ + Hi-Res 徽章制造高潮签名时刻，后段落地到观众最关心的安装技巧与全局快捷键。
  style: 待用户从以下 3 个拉开差距的方向中选定（或混搭）：
    - 方向 A（贴合 · 界面与产品组）：暗色声学发布会（dark-keynote 改造：用 LOOP 官方深炭黑 #101216 + 酸橙聚光 #C7F36B + 黑胶暖金 #F5C451，翻掉俗套的蓝光与无意义旋转，强调「独立窗口浮雕光边 + 实时 10 段频谱呼吸 + 居中克制排版」）
    - 方向 B（换语言 · 图形与排版组）：瑞士唱片图鉴（swiss-editorial 改造：暖纸白 #F3F2EE + 墨黑 #111214 + LOOP 酸橙信号色，翻掉俗套的红方块与全程满屏网格线，用「对页编号索引 + 真实截图嵌网格 + 极简硬件规格表」呈现知识大赏）
    - 方向 C（大胆 · 自定义/混搭）：音频硬件蓝图（Custom: Audio Hardware Blueprint，深海蓝黑 #0B1117 + 工程标尺刻度线 + 实体模拟 VU 表/示波器波形 + 产品截图剖面标注，把软件播放器拍成精密 Hi-Fi 声学仪器）
  hook: 第 1 拍 LOOP 无限符号沿路径描边点亮，0.8 秒内切出「把 B 站变成独立无损播放器」与无地址栏窗口轮廓。
  signature: 第 18–22 秒（Bar 10–11）：画面从歌单切入 Hi-Res 无损与 Web Audio DSP 管线，10 段 EQ 频谱柱随低音节拍跃动，金色 Hi-Res FLAC 徽章随高频 shimmer 瞬间点亮并切出 7 套均衡器预设与声学空间参数。
  palette: 随所选方向锁定（主品牌色锚定 #101216 / #C7F36B / #F5C451）
  type: 展示 粗体无衬线（PingFang SC / SF Pro Display 800-900） / 辅助 等宽技术字（Menlo / SF Mono，tabular-nums）
  motion: 弹簧 {freq 2.6, damp 0.82}（界面窗口）/ {freq 1.8, damp 0.92}（大字），转场用 snap / whip 遮罩与网格滑移，拒绝默认淡入淡出。
  camera: 稳定克制的轻推与焦点切换；阅读卡片与安装步骤停留足够时长（≥2.2s），不乱晃。
  texture: 方向 A/C 导出时加轻微颗粒（--grain 2）；方向 B 保持纯净平面（--grain 0）。
  sound:
    benchmark: Teenage Engineering / Minimal House + Lo-Fi Hi-Fi 器材测试音 · 学「干净利落的木质 rim/tick、温暖低沉的 sub bass、段落抽空留呼吸」· 不学「A 小调四踩轰炸、每个重拍 impact+crash」
    role: 推动节奏 + 听觉呼应（Hi-Res/EQ 段频谱与音乐节拍同频）
    groove: 4/4 · 120 BPM · 轻度 16 分 swing，精准卡点
    harmony: D Dorian（Dm9 → G13 → Bbmaj7 → A7sus4），理性中带一点温暖高级感
    palette: 柔和 punchy kick + 木质 rim + 轻脆 hat / 温暖合成 bass / 电钢琴 keys + 轻薄 pad / 精准 UI click、tick、whoosh、shimmer
    arc: 累加 → Bar 9 抽空吸气 → Bar 10 Hi-Res 声学高潮全编 → Bar 16 回归干净节拍讲解安装技巧 → Bar 19 抽空落版温暖和弦余韵
  forbidden: 紫蓝渐变与霓虹光晕；所有元素同时淡入；假 UI 冒充已有真实截图；编造不存在的参数或数据；角落无意义 HUD 装饰；A 小调千篇一律四踩配乐。
</direction>

<structure>
节拍网格：BPM 120（1 拍 = 0.5s，1 小节 = 2.0s），共 20 小节（80 拍 = 40.0 秒）

| 小节.拍 | 时间 | 段落 | 画面（含核心文案与素材） | 运动 | 声音 | 转场 |
|---|---|---|---|---|---|---|
| 1.1–2.4 | 0–4s | 01 Hook 开场 | LOOP 图标 + 标识亮相「LOOP · B 站纯音频独立音乐播放器」「零构建依赖 · 独立桌面窗口 · Hi-Res 无损」 | 无限符号光扫成形 + 标题遮罩上推 | 温暖电钢和弦起手 + 精准 tick 脉冲 | 窗口边框向四周展开 |
| 3.1–5.4 | 4–10s | 02 独立窗口全景 | 真实截图 `index.png` 英雄展示 + 标注「无地址栏独立窗口」「正在播放 · 最近添加 · 多歌单」+ 快捷键胶囊 `Alt + Shift + M` | 窗口轻推入镜 + 标注线逐拍弹出 | 进轻盈鼓组与 bassline + UI pop | 横向裁切滑移至搜索页 |
| 6.1–8.4 | 10–16s | 03 搜歌与歌单记忆 | `search.png`（全站/音乐区搜索、封面时长角标）→ `list.png`（本地多歌单、拖拽排序、断点续播、`.m4a/.flac` 下载）+ 右键选歌单收藏 / 私密收藏夹同步徽章 | 双屏错位切换 + 列表焦点高亮 | 节拍推进 + click/tick 对应切换 | 频谱条向上擦除 |
| 9.1–12.4 | 16–24s | 04 签名时刻：Hi-Res & Web Audio | Bar 9 抽空吸气 → Bar 10 金色 `Hi-Res FLAC` 徽章亮起 + 10 段实时 EQ 频谱（32Hz–16kHz）+ 7 套预设 / Mid-Side 立体声场 / 深夜防爆音 / 空间混响（预留 `audio-fx.png` 自动替换槽） | 10 段频谱踩拍跃动 + 预设标签逐个点亮 | Bar 9 抽空留白 → Bar 10 shimmer + 全编高潮 | 黑胶圆形虹膜展开 |
| 13.1–15.4 | 24–30s | 05 纯净黑胶沉浸歌词 | 真实截图 `lyric.png` + 黑胶唱盘平滑旋转提示 + 标注「LRCLIB · 网易云 · QQ 音乐三源歌词」「±0.5s 时间轴校准 · 0.5x–2.0x 倍速 · 日/夜双主题」 | 镜头慢推黑胶与同步歌词 + 参数卡片贴边滑入 | 鼓组收敛、电钢与温暖低音托底 | 卡片向左推走进入安装篇 |
| 16.1–18.4 | 30–36s | 06 安装与进阶技巧 | 左侧：零构建 3 步安装流程（1. 下载精简 ZIP → 2. 打开 `chrome://extensions` 开开发者模式 → 3. 加载已解压文件夹，预留 `install-extensions.png` 替换槽）；右侧：3 个必看技巧（登录 B 站解锁大会员无损与私密收藏夹 / 全局快捷键 `Alt+Shift+M` / 设置抽屉 JSON 备份与自动检查更新） | 编号 01/02/03 逐拍落位 + 技巧卡高亮勾选 | 干脆木质 rim + 节奏清晰推进 | 色块/光幕收束至中央 |
| 19.1–20.4 | 36–40s | 07 落版定格 | LOOP 图标 + `loop.png` 白色文字标 + `Play. Loop. Forever.` + `Chrome / Edge MV3 · github.com/lx1229/loop` | 图标与字标稳定落定，最后 2.5s 静定留白 | 鼓组抽空，温暖 Dm9 尾音自然衰减 | 定格收尾 |

签名时刻：Bar 10.1（18.0s）Hi-Res 无损徽章点亮 + 10 段 Web Audio EQ 频谱与节拍同频爆发。
结尾：落版定格（37.5s–40.0s 写入 HOLDS）。
</structure>

<build>
1. 单 HTML 文件（showreel/index.html）+ Canvas 2D 高精度绘制 + 预加载真实截图与品牌图；支持 `?dir=a|b|c` 风格帧对比，确认后实现完整 40s 动画。
2. 暴露 window.DUR / window.render(t) / window.READY；纯时间函数，确定性渲染，不使用 Math.random / CSS 动画 / rAF。
3. 所有时间点写入 showreel/timeline.js，页面与 showreel/score.mjs 共享。
4. 渲染参数：1920×1080 · 30fps（--dpr 1 或 2 按方向决定，A/C 方向导出时带 --grain 2）。
5. 音频使用第 1 档 score.mjs 合成 BGM + SFX，输出 -14 LUFS 的 audio/music.wav。
6. 制作完成后先跑 --determinism，再启动 editor.mjs 工作区给用户预览确认，确认后再导出 MP4 并做技术验收。
</build>

<gotchas>
- 中文字体使用本地系统 PingFang SC / Hiragino Sans GB 等清晰无衬线体，渲染前确保所有图片 decode() 完毕再设 window.READY = true。
- 真实截图缩放绘制时开启高质量插值（imageSmoothingQuality = 'high'）并保持原图宽高比，避免拉伸变形。
- 所有可选补充截图（assets/custom/*.png）在启动时静默探测加载，不存在时不报 404 错误阻断渲染（通过预检查清单或可选加载机制），存在时自动无缝替换对应区域的示意图。
</gotchas>
