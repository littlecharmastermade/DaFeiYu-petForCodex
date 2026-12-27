# 大肥鱼 · 版本记录

## 1.3.0 · 2026-12-27

[GitHub Release](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/releases/tag/v1.3.0) · [完整包](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/releases/download/v1.3.0/DaFeiYu-petForCodex-1.3.0.zip) · [透明 GIF](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/releases/download/v1.3.0/DaFeiYu-1.3.0-GIFs.zip) · [Mac 小窗](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/releases/download/v1.3.0/DaFeiYu-1.3.0-macOS-arm64.zip) · [单文件播放器](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/releases/download/v1.3.0/DaFeiYu-1.3.0.html)

本次正式发布包含 1.2 预览版的全部动作和互动。

- 工作时捧起圆底不锈钢盆「鲸吞白饭」。1.2 图集另外 82 格保留原始像素，小勺吃饭保留在离线播放器和独立小窗中。
- [开饭和海边](README.md#独立-gif) 共八段动作、48 张新画面。每段有一份 384 × 416 透明循环 GIF。
- 三组卡片支持单独互动和一键连播。放映室提供 24 组动作、171 个播放帧，可筛选和单独保存。补回了高清预览中三处中立站姿。
- [Mac 透明小窗](README.md#mac-透明小窗) 支持拖动跑步、点按互动、手动连续吃饭、暂停、切换大小和置顶。使用按需加载的独立帧，减少大图重复解码。
- 1.3 的 `spritesheet.png` SHA-256 为 `0bd90392e05aa2d44be36d17a2c014406344912c6cd7246fa7f0c323103815d5`。

## 1.2 预览版

- 桌宠重绘 27 帧。抱着圆底钢盆吃白饭，鼓着腮帮笑。跳起来转一圈，尾巴绕过裙摆，落地眨眼。向左和向右跑各有八帧。
- 打盹偷瞄、抓尾巴、无声气泡「哦鲸鲸……」、鞭炮炸盆、单兵突入大气层、中立姿势和十六向视线保留 1.1 的原始像素。
- 新增四个播放器彩蛋。摸摸头、接住她递来的鲸鱼饭团、在钢盆里找尾巴、叫醒抱着小鲸鱼睡着的她。在海边点按或移动指针可以引导视线。
- 「放映室」提供 16 个单独动作。八个新绘动作各有一份 [384 × 416 透明 GIF](README.md#独立-gif)。[打包脚本](tools/build_player.py) 可以生成包含全部动图的离线 HTML。
- 1.2 的 `spritesheet.png` SHA-256 为 `9f77b0af86f5cec7ce55e2b71214876dafe8c428e6b2b54e2f3a52f6d98593cc`。

## 1.1

[下载 1.1 完整包](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/archive/refs/tags/v1.1.zip) · [下载 1.0 完整包](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/archive/refs/tags/v1.0.zip)

[v1.1.0](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/archive/refs/tags/v1.1.0.zip) 保留原始发布时的文件。`v1.1` 补充 GPT 龙娘的配图与致谢，更新下载说明，桌宠和播放器内容不变。

- 待机时打个盹，歪歪头，再睁一只眼偷瞄。检查成果时，她发现有东西挠脸，转头一看，原来是自己的尾巴。
- 两组动作各六帧。其余七种标准动作、十六向视线和中立姿势沿用 1.0。播放器里的炸盆、突入大气层也保留了原来的过渡帧。
- 离线播放器新增两个独立彩蛋「白饭戴头上」和「别按红钮」。按下红钮时显示的「−1M Token」是玩笑，播放器全程离线。
- `spritesheet.png` 的 SHA-256 为 `a86401595fb3ec21637a318b9ba81a953884f43fc3ca0703d7d5fa09c1152644`。

## 1.0

首版桌宠，包含九种标准状态、十六向视线和一个中立姿势。桌宠使用 v2 精灵图格式，版本号与图片格式分别管理。

- 工作时抱着不锈钢盆吃白饭，等待时顶盆突入大气层。鞭炮炸盆和转圈甩尾各自独立。
- 挥手时弹出无声的「哦鲸鲸……」气泡。离线播放器支持慢放、逐帧和循环。
- 初始发布标签为 `v1.0.0`。随后补充了 README 的致谢与两张参考动图，桌宠动画保持不变。包含致谢的存档标签为 `v1.0`。

### 提取 1.0

在仓库根目录运行以下命令，可在不切换当前工作目录版本的情况下导出完整存档。

```sh
git archive --format=zip --prefix=DaFeiYu-1.0/ --output=../DaFeiYu-1.0.zip v1.0
```

`spritesheet.png` 的 SHA-256 为 `0e477231c3f791739fc0cdceaada711008a1a425bf4d99381732c1400c089592`。
