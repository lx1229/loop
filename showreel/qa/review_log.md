# LOOP 音乐播放器 · 知识大赏 — 成片验收与审片记录

## 1. 交付产物
- **成片 MP4（工作区导出）**：`out/editor-1797586350067-jddlq8.mp4`（1920×1080 · 30 fps · 40.00s · 1200 帧 · grain=2）
- **封面图（Poster）**：`out/poster.png`（取自 19.5s Hi-Res & Web Audio 声学引擎签名时刻）
- **脚本与规范**：`brief.md`、`timeline.js`、`index.html`、`score.mjs`、`custom-assets.js`
- **工作区导出快照**：`.showreel-editor/exports/1797586350067-jddlq8/`

## 2. 技术检查结果（全部 PASS，无 NOT CHECKED）
- `PASS` 文件解码：1200 帧，40.00s
- `PASS` 分辨率：1920×1080（符合预期）
- `PASS` 帧率：30.00 fps（符合预期）
- `PASS` 时长与帧数：40.000s / 1200 帧完全匹配
- `PASS` 音轨存在：有（`audio/music.wav`）
- `PASS` 黑帧检测：无黑帧
- `PASS` 闪帧检测：无闪帧
- `PASS` 响度：−14.1 LUFS（目标 −14 ± 1.5 LUFS）
- `PASS` 真峰值：−1.5 dBTP（目标 ≤ −1 dBTP）
- `PASS` 确定性渲染：6/6 抽检时间点乱序渲染逐像素一致
- **Drop 呼吸实测**（@18.00s）：Drop 前半拍回落 −20.3 dB，落点抬升 +7.9 dB

## 3. 人工审片观察（基于 `qa-sheet.png` 与 `qa-phone.png`）
- **构图与可读性**：7 个章节（Hook、独立窗口、搜歌与歌单、Hi-Res 与 Web Audio 蓝图、黑胶沉浸歌词、3 步零构建安装与进阶技巧、落版定格）层次分明；手机缩略图（`qa-phone.png`）下所有中英文大标题、编号与核心参数清晰可辨。
- **用户自补素材融合**：用户补充的 `context-menu.png`（Shot 3 右侧）与 `audio-fx.png`（Shot 4 右侧蓝图框内）均已自动加载并无拉伸变形地融入画面。
- **待优化参考项（非阻断）**：
  1. **音频频谱提示（WARN）**：31–125 Hz 低频偏厚（+19.0 dB re 1 kHz）、4–8 kHz 踩镲/高频略亮（−2.0 dB re 1 kHz）。如听感觉得低音略重或高频略刺耳，可在 `score.mjs` 中微调 `bass` / `kick` 增益与 `hat` 音量后重新导出。
  2. **阅读停留段**：`qa.log` 标记 13.8–16.0s（歌单管理说明）和 33.0–36.0s（3 步安装与进阶技巧）画面静止超过 0.8s，属于为方便观众读清安装命令与快捷键的刻意停留；如需进一步增加微动，可给蓝图边线加细微扫描脉冲。
  3. **字体跨平台说明**：当前使用 macOS 本地 `PingFang SC` / `SF Mono`，在本机渲染效果极佳；若需迁移到 Linux/Windows 渲染并保持字形完全一致，建议将思源黑体子集 `.woff2` 放入 `fonts/`。

## 4. 素材来源与授权清单
- 真实产品界面截图（`assets/screenshots/index.png`、`search.png`、`list.png`、`lyric.png`）与品牌图标（`icon128.png`、`loop.png`）：来自用户当前 `loop` 仓库自有资产。
- 用户手动补充截图（`assets/custom/`）：来自用户本地提供。
- 背景音乐与音效（`audio/music.wav`）：由 `motion-showreel` 内置零依赖合成器 `score.mjs` 本地确定性生成，无第三方版权风险。
