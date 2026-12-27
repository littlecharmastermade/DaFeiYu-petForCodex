# 大肥鱼 🐋

**可以直接请自己的 AI 安装。** 把下面这段话发给能操作你电脑的 AI 即可。

```text
请帮我安装「大肥鱼」1.1 桌宠。优先使用我提供的本地版本。
如果没有本地文件，请下载 https://github.com/littlecharmastermade/DaFeiYu-petForCodex/archive/refs/tags/v1.1.zip
项目在 https://github.com/littlecharmastermade/DaFeiYu-petForCodex
先确认我的客户端支持本地 v2 桌宠，阅读 README 和 LICENSE，再检查并运行 tools/install.py。
保留我已有的桌宠和配置。安装后核对文件，帮我找到选择「大肥鱼」的入口。
如果当前客户端不支持本地导入，请打开项目里的 index.html 给我预览。
```

**[下载大肥鱼 1.1 完整包（ZIP）](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/archive/refs/tags/v1.1.zip)** · [版本记录](CHANGELOG.md) · [手动安装](#手动安装) · [动作与触发](#动作与触发) · [致谢](#致谢) · [素材来源](#references) · [MITNC-1.1](LICENSE)

蓝发、小短腿、黑皮鞋，还有一条藏不住的鲸尾。她用不锈钢盆吃白饭，偶尔也拿它当隔热盾。

| 吃白饭 | 单兵突入大气层 | 鞭炮炸盆 | 转圈圈甩尾巴 |
| :---: | :---: | :---: | :---: |
| ![端着不锈钢盆吃饭](previews/rice.gif) | ![头顶钢盆，穿过金色激波](previews/atmosphere.gif) | ![鞭炮炸飞盆子，落在头上](previews/firecracker.gif) | ![转圈甩尾，落回地面](previews/spin.gif) |

## 大肥鱼 1.1

| 打盹偷瞄 | 抓到自己的尾巴 | 白饭戴头上 | 别按红钮 |
| :---: | :---: | :---: | :---: |
| ![打盹时睁一只眼偷瞄](previews/idle.gif) | ![发现尾巴挠脸，抱住它再竖起大拇指](previews/review.gif) | ![端起钢盆，白饭却跑到了刘海上](previews/spill.gif) | ![一巴掌拍下红钮，钢盆滑下来遮住眼睛](previews/button.gif) |
| 桌宠待机 | 桌宠检查成果 | 播放器彩蛋 | 播放器彩蛋 |

前两段分别在待机和检查成果时播放。打开离线播放器，点带「彩蛋」标记的按钮，就能看另外两段。按红钮时的「−1M Token」只是动画里的玩笑，播放器不联网，也不使用模型额度。

## 先看看她

下载页首的 **1.1 完整包**，解压后双击 **`index.html`**。浏览器会从本地加载动画，无需安装依赖或联网。可以单独选动作、暂停、逐帧查看、变速或循环。取消循环后，动作结束会回到待机。

| 哦鲸鲸…… | 四处看 |
| :---: | :---: |
| ![挥手，冒出无声的中文气泡](previews/greeting.gif) | ![从正上方开始，顺时针依次看向 16 个方向](previews/look.gif) |

## 手动安装

适用于能从本机 `pets` 文件夹读取 **v2 精灵图** 的 Codex 或 ChatGPT 桌面客户端。请先在设置里确认有本地宠物入口。仅支持账户宠物的版本可能不读取本地文件。安装器只写入本机，不会登录、上传、切换宠物或更改客户端。

如果已在本地安装 1.0，先将原来的 `DaFeiYu-petForCodex` 文件夹移到 `pets` 目录外备份，再安装新版本。要恢复旧版，移出新文件夹，把备份放回原位即可。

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
2. 检查待机时是否会低头打盹、睁一只眼偷瞄。支持悬停动作的客户端里，把鼠标移到她身上可以看到转圈甩尾。
3. 如果列表里找不到她，检查是否多套了一层解压目录、客户端是否用了别的 `CODEX_HOME`，以及版本是否支持本地 v2 宠物。仍不支持时可用离线播放器查看全部动作。

卸载时先切换到另一只宠物，再将本地 `DaFeiYu-petForCodex` 文件夹移出 `pets`。其他宠物不受影响。

## 动作与触发

桌面端负责触发和播放。下表是这套素材对应的状态。不同版本的触发时机可能不同。

| 状态 | 画面 | 帧数 |
| --- | --- | ---: |
| `idle` | 打盹，歪头偷瞄 | 6 |
| `running-right` / `running-left` | 小短腿向右跑、向左跑 | 各 8 |
| `waving` | 挥手，弹出「哦鲸鲸……」气泡，全程无声 | 4 |
| `jumping` | 起跳转圈、甩鲸尾 | 5 |
| `failed` | 鞭炮炸飞钢盆，最后扣在头上 | 8 |
| `waiting` | 顶着不锈钢盆突入大气层 | 6 |
| `running` | 工作时吃白饭 | 6 |
| `review` | 检查成果，抓到自己的尾巴 | 6 |
| 视线 | 从正上方起，每隔 22.5° 一个方向 | 16 |

**吃饭为什么会停？** 部分客户端会在播放三轮后回到待机，任务可能仍在进行。想一直看她吃饭，可以在 `index.html` 选择「吃白饭」并勾选「循环当前动作」。

**为什么盯着一个方向？** 桌面端可以根据快捷聊天的输入光标或电脑操作指针选取单帧。目标没有改变时，姿势可能会保持不动。离线播放器的「四处看」按顺序展示全部方向。

## 文件和开发

`v1.1` 在 [v1.1.0 原始发布包](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/archive/refs/tags/v1.1.0.zip) 的基础上更新了下载说明，并补上了龙娘的致谢和配图。两个版本的桌宠与播放器完全相同。

- [pet.json](pet.json) 描述本地桌宠。[spritesheet.png](spritesheet.png) 为带透明通道的 1536 × 2288 精灵图。
- [assets/layout.json](assets/layout.json) 记录 8 列 × 11 行的布局。每格 192 × 208 像素，含 73 个动作帧、1 个中立姿势和 14 个空格。行列从 0 开始。
- [player.js](player.js) 定义预览顺序和停顿。每一帧写作 `[图片编号, 行, 列, 毫秒]`。图片 0 为精灵图。1 至 3 为戴盆、落地和钢盆下落补帧，4 为两行六列的 [彩蛋图](assets/extras.png)，5 为 1.0 的闭眼过渡帧。1 至 5 仅用于离线预览。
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

1.1 的彩蛋从「蓝色大肥鱼」社区收录的[白饭洒头上](https://xn--pssy23gqgbz2d718b.com/works/deepseek202610240014.html)和[顶盆按按钮](https://xn--pssy23gqgbz2d718b.com/works/deepseek202610210016.html)获得灵感。感谢表情包的创作者和整理者。

<p align="center">
  <a href="https://github.com/suhong11300/gpt-niang/blob/254cbd0afb267f9b755a0294185a1575909e9821/special/office.png">
    <img src="docs/references/gpt-dragon.png" width="192" alt="白发的 GPT 龙娘正专心敲着紫色键盘">
  </a>
</p>

**大肥鱼埋头吃白饭，GPT 龙娘埋头敲键盘。** 谢谢龙娘陪大肥鱼一帧帧调好小短腿的步子，又把十六个方向的视线都检查了一遍。龙娘辛苦啦！🐉

龙娘表情图出自 [suhong11300 的《GPT娘 · 白龙》](https://github.com/suhong11300/gpt-niang/blob/254cbd0afb267f9b755a0294185a1575909e9821/special/office.png)，由该项目的贡献者创作。原图沿用 [MIT 许可](docs/references/gpt-dragon.LICENSE)，不适用本项目的 MITNC-1.1 许可。

非常感谢DeepSeek 和可爱的蓝色大肥鱼！🐳

## References

### 参考素材与出处

| 素材 | 用途 | 来源与链接 |
| --- | --- | --- |
| 蓝发小鲸女仆设定图 | 蓝发、女仆裙、鲸尾和围裙上的小鲸鱼 | 项目作者提供，原画未附公开网址。可查看 [1.0 角色精灵图](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.0/spritesheet.png) |
| 单兵突入大气层 | 参考顶盆翻滚的节奏和盆前的弓形激波 | [参考 GIF 存档](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/docs/references/reentry.gif)（25 帧，1 秒） |
| 鞭炮炸盆 | 参考不锈钢盆的形状、炸飞后的停顿和落到头上的时机 | [参考 GIF 存档](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/docs/references/firecracker.gif)（80 帧，7.2 秒） |
| 白饭戴头上 | 1.1 彩蛋的动作灵感 | 蓝色大肥鱼社区收录的[不小心把米饭洒在头上的小肥鱼](https://xn--pssy23gqgbz2d718b.com/works/deepseek202610240014.html) |
| 别按红钮 | 1.1 彩蛋的钢盆头盔和红色按钮 | 蓝色大肥鱼社区收录的[头顶钢盆按下 −1M token 按钮的 DeepSeek 娘](https://xn--pssy23gqgbz2d718b.com/works/deepseek202610210016.html) |
| GPT 龙娘敲键盘 | 致谢配图 | [suhong11300/gpt-niang 原图](https://github.com/suhong11300/gpt-niang/blob/254cbd0afb267f9b755a0294185a1575909e9821/special/office.png) · [上游 MIT 许可](https://github.com/suhong11300/gpt-niang/blob/254cbd0afb267f9b755a0294185a1575909e9821/LICENSE) · [仓库副本](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/docs/references/gpt-dragon.png) |

两张参考 GIF 由项目作者提供，首发帖和原作者尚未核实。两张彩蛋参考图的链接指向社区收录页，页面均未标注原作者。

### 项目制作的动画素材

| 分类 | 文件与预览 |
| --- | --- |
| 桌宠动作 | [1.1 完整精灵图](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/spritesheet.png) · [帧布局](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/assets/layout.json) |
| 日常动作 | [打盹偷瞄](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/previews/idle.gif)、[抓到自己的尾巴](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/previews/review.gif)、[四处看](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/previews/look.gif)、[哦鲸鲸……](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/previews/greeting.gif) |
| 经典动作 | [吃白饭](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/previews/rice.gif)、[单兵突入大气层](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/previews/atmosphere.gif)、[鞭炮炸盆](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/previews/firecracker.gif)、[转圈圈甩尾巴](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/previews/spin.gif) |
| 播放器彩蛋 | [彩蛋精灵图](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/assets/extras.png) · [白饭戴头上](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/previews/spill.gif)、[别按红钮](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/previews/button.gif) |
| 播放器补帧 | [戴盆](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/assets/helmet.png)、[落地](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/assets/landing.png)、[钢盆下落](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/assets/falling.png)、[闭眼](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/assets/blink.png) |

## 许可

本项目采用 **MIT + No Capture License（MITNC-1.1）**，属于源码可用许可。复制、修改或分发前请阅读并保留 [LICENSE](LICENSE) 中的版权与许可声明。适用范围和排除条件以完整许可文本为准。

[上游 v1.1 许可文本](https://github.com/the-shop/mitnc/blob/v1.1/LICENSE) · Copyright © 2026 littlecharmastermade
