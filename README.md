# 大肥鱼 🐋

**可以直接请自己的 AI 安装。** 把下面这段话发给能操作你电脑的 AI 即可。

```text
请帮我安装「大肥鱼」桌宠。项目在 https://github.com/littlecharmastermade/DaFeiYu-petForCodex
先确认我的客户端支持本地 v2 桌宠，阅读 README 和 LICENSE，再检查并运行 tools/install.py。
保留我已有的桌宠和配置。安装后核对文件，帮我找到选择「大肥鱼」的入口。
如果当前客户端不支持本地导入，请打开项目里的 index.html 给我预览。
```

[下载完整 ZIP](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/archive/refs/tags/v1.0.0.zip) · [手动安装](#手动安装) · [动作与触发](#动作与触发) · [致谢](#致谢) · [MITNC-1.1](LICENSE)

蓝发、小短腿、黑皮鞋，还有一条藏不住的鲸尾。她用不锈钢盆吃白饭，偶尔也拿它当隔热盾。

| 吃白饭 | 单兵突入大气层 | 鞭炮炸盆 | 转圈圈甩尾巴 |
| :---: | :---: | :---: | :---: |
| ![端着不锈钢盆吃饭](previews/rice.gif) | ![头顶钢盆，穿过金色激波](previews/atmosphere.gif) | ![鞭炮炸飞盆子，落在头上](previews/firecracker.gif) | ![转圈甩尾，落回地面](previews/spin.gif) |

## 先看看她

下载 ZIP 后完整解压，双击 **`index.html`**。浏览器会从本地加载动画，无需安装依赖或联网。可以单独选动作、暂停、逐帧查看、变速或循环。取消循环后，动作结束会回到待机。

| 待机 | 哦鲸鲸…… | 四处看 |
| :---: | :---: | :---: |
| ![待机时眨眼摆尾](previews/idle.gif) | ![挥手，冒出无声的中文气泡](previews/greeting.gif) | ![从正上方开始，顺时针依次看向 16 个方向](previews/look.gif) |

## 手动安装

适用于能从本机 `pets` 文件夹读取 **v2 精灵图** 的 Codex 或 ChatGPT 桌面客户端。请先在设置里确认有本地宠物入口。仅支持账户宠物的版本可能不读取本地文件。安装器只写入本机，不会登录、上传、切换宠物或更改客户端。

### 方法一 · 用安装脚本

需要 Python 3.9 或更高版本，只用标准库。在解压后能看到 `pet.json` 的目录里打开终端。

**macOS 或 Linux**

```sh
python3 tools/install.py --check
python3 tools/install.py
```

**Windows PowerShell**

```powershell
py -3 tools/install.py --check
py -3 tools/install.py
```

第一条命令检查配置、图像尺寸、PNG 完整性和许可标识。第二条命令安装并比对文件。已安装相同版本时会跳过，遇到不同内容的同名目录会停止。

### 方法二 · 直接复制文件

没有 Python 也可以安装。先找到客户端的本地宠物目录。

| 环境 | 大肥鱼的目标文件夹 |
| --- | --- |
| macOS 或 Linux 默认位置 | `~/.codex/pets/DaFeiYu-petForCodex/` |
| Windows 默认位置 | `%USERPROFILE%\.codex\pets\DaFeiYu-petForCodex\` |
| 自定义了 `CODEX_HOME` | 该目录下的 `pets/DaFeiYu-petForCodex/` |

如果目的地已有其他同名文件，请先备份。新建文件夹，只需把仓库根目录的以下三个文件一起复制进去。

```text
pets/
└── DaFeiYu-petForCodex/
    ├── pet.json
    ├── spritesheet.png
    └── LICENSE
```

### 选择和验证

1. 重新打开客户端的宠物设置，找到「大肥鱼」并选中。若列表没有刷新，保存手头工作后重启客户端。
2. 检查待机时是否会眨眼。支持悬停动作的客户端里，把鼠标移到她身上可以看到转圈甩尾。
3. 如果列表里找不到她，检查是否多套了一层解压目录、客户端是否用了别的 `CODEX_HOME`，以及版本是否支持本地 v2 宠物。仍不支持时可用离线播放器查看全部动作。

卸载时先切换到另一只宠物，再将本地 `DaFeiYu-petForCodex` 文件夹移出 `pets`。其他宠物不受影响。

## 动作与触发

桌面端负责触发和播放。下表是这套素材对应的状态。不同版本的触发时机可能不同。

| 状态 | 画面 | 帧数 |
| --- | --- | ---: |
| `idle` | 眨眼、摆尾 | 6 |
| `running-right` / `running-left` | 小短腿向右跑、向左跑 | 各 8 |
| `waving` | 挥手，弹出「哦鲸鲸……」气泡，全程无声 | 4 |
| `jumping` | 起跳转圈、甩鲸尾 | 5 |
| `failed` | 鞭炮炸飞钢盆，最后扣在头上 | 8 |
| `waiting` | 顶着不锈钢盆突入大气层 | 6 |
| `running` | 工作时吃白饭 | 6 |
| `review` | 检查成果 | 6 |
| 视线 | 从正上方起，每隔 22.5° 一个方向 | 16 |

**吃饭为什么会停？** 部分客户端会在播放三轮后回到待机，任务可能仍在进行。想一直看她吃饭，可以在 `index.html` 选择「吃白饭」并勾选「循环当前动作」。

**为什么盯着一个方向？** 桌面端可以根据快捷聊天的输入光标或电脑操作指针选取单帧。目标没有改变时，姿势可能会保持不动。离线播放器的「四处看」按顺序展示全部方向。

## 文件和开发

- [pet.json](pet.json) 描述本地桌宠。[spritesheet.png](spritesheet.png) 为带透明通道的 1536 × 2288 精灵图。
- [assets/layout.json](assets/layout.json) 记录 8 列 × 11 行的布局。每格 192 × 208 像素，含 73 个动作帧、1 个中立姿势和 14 个空格。行列从 0 开始。
- [player.js](player.js) 定义预览顺序和停顿。每一帧写作 `[图片编号, 行, 列, 毫秒]`。图片 0 为精灵图，1 至 3 为 `assets/` 中的戴盆、落地和钢盆下落补帧，仅用于预览。
- [player.css](player.css) 与 [index.html](index.html) 构成播放器。修改后重新打开页面即可，无需构建。

运行安装器测试，测试只写入临时目录。

```sh
python3 tools/test_install.py
```

## 致谢

「[单兵突入大气层](docs/references/reentry.gif)」和「[鞭炮炸盆](docs/references/firecracker.gif)」参考了流传的表情包，在此表示衷心感谢。

<p align="center">
  <img src="docs/references/reentry.gif" width="240" alt="原表情包：顶着不锈钢盆翻滚，盆前亮起金色弓形激波">
  <img src="docs/references/firecracker.gif" width="166" alt="原表情包：鞭炮炸飞钢盆，她仰头等了几秒，盆正好扣在头上">
</p>

两张参考 GIF 的权利归原作者所有，本项目的 MITNC-1.1 许可不涵盖这两张动图。

非常感谢DeepSeek 和可爱的蓝色大肥鱼！🐳

## 许可

本项目采用 **MIT + No Capture License（MITNC-1.1）**，属于源码可用许可。复制、修改或分发前请阅读并保留 [LICENSE](LICENSE) 中的版权与许可声明。适用范围和排除条件以完整许可文本为准。

[上游 v1.1 许可文本](https://github.com/the-shop/mitnc/blob/v1.1/LICENSE) · Copyright © 2026 littlecharmastermade
