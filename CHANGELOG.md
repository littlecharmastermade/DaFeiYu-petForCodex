# 大肥鱼 · 版本记录

## 1.1

[下载 1.1 完整包](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/archive/refs/tags/v1.1.zip) · [下载 1.0 完整包](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/archive/refs/tags/v1.0.zip)

`v1.1.0` 保留原始发布时的文件。`v1.1` 补充 GPT 龙娘的配图与致谢，更新下载说明，桌宠和播放器内容不变。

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
