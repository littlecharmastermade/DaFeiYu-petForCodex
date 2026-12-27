# 大肥鱼 1.3.0 🐋

**可以直接请自己的 AI 安装。** 把下面这段话发给能操作你电脑的 AI 即可。

```text
请帮我安装「大肥鱼」1.3.0 桌宠。请把完整包解压到新目录。
完整包 https://github.com/littlecharmastermade/DaFeiYu-petForCodex/releases/download/v1.3.0/DaFeiYu-petForCodex-1.3.0.zip
如果只有单文件 HTML，请只打开它体验互动，说明安装桌宠还需要完整包。
项目在 https://github.com/littlecharmastermade/DaFeiYu-petForCodex
使用完整包时，先确认我的客户端支持本地 v2 桌宠，阅读 README 和 LICENSE，再检查并运行 tools/install.py。
保留我已有的桌宠和配置。安装后核对文件，帮我找到选择「大肥鱼」的入口。
如果当前客户端不支持本地导入，请打开项目里的 index.html 给我预览。
```

**[下载 1.3.0 完整包](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/releases/download/v1.3.0/DaFeiYu-petForCodex-1.3.0.zip)** · [发布页](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/releases/tag/v1.3.0) · **[海边陪伴](#海边陪伴)** · [独立 GIF](#独立-gif) · [Mac 小窗](#mac-透明小窗) · [旧版 1.1](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/archive/refs/tags/v1.1.zip) · [版本记录](CHANGELOG.md) · [手动安装](#手动安装) · [动作与触发](#动作与触发) · [致谢](#致谢) · [素材来源](#references) · [MITNC-1.1](LICENSE)

| 想怎么玩 | 下载与使用 |
| --- | --- |
| 安装 Codex 桌宠 | [完整包](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/releases/download/v1.3.0/DaFeiYu-petForCodex-1.3.0.zip) 解压后按[安装说明](#手动安装)操作。也可以直接打开里面的 `index.html` |
| 只想先喂顿白饭 | [单文件离线播放器](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/releases/download/v1.3.0/DaFeiYu-1.3.0.html) 下载后用浏览器打开，选「开饭啦」→「连播」 |
| 让她待在 Mac 桌面 | [Mac 小窗](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/releases/download/v1.3.0/DaFeiYu-1.3.0-macOS-arm64.zip) 适用于 Apple 芯片和 macOS 13 及以上系统，详见[使用说明](#mac-透明小窗) |
| 保存这次的八段新动作 | [透明 GIF 压缩包](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/releases/download/v1.3.0/DaFeiYu-1.3.0-GIFs.zip)，每段一份，384 × 416 像素 |

可用 [SHA-256 校验值](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/releases/download/v1.3.0/SHA256SUMS.txt) 核对下载。完整包和 Mac 小窗附带 [MITNC-1.1 许可](LICENSE)。

白饭还没端来，大肥鱼已经把盆敲了两下。给她添一勺，她会把不锈钢盆举到整张脸都看不见。等她放下盆，两边腮帮子都鼓了起来。这个盆还能当隔热盾，有浪的时候就当小船。

| 鲸吞白饭 | 单兵突入大气层 | 鞭炮炸盆 | 转圈圈甩尾巴 |
| :---: | :---: | :---: | :---: |
| ![捧起不锈钢盆大口吃白饭](previews/gulp.gif) | ![头顶钢盆，穿过金色激波](previews/atmosphere.gif) | ![鞭炮炸飞盆子，落在头上](previews/firecracker.gif) | ![转圈甩尾，落回地面](previews/spin.gif) |

## 海边陪伴

在 `index.html` 中选择一个主题，点卡片单独玩。点「连播」会顺序播放这一组的四段动画一次。连播时点大肥鱼可以跳到下一段，点「结束连播」可随时回到待机。想慢慢等她回应，直接选卡片就好。

在「陪伴」里移动鼠标，或者用手指点点海边，她会转头看过去。停下约一秒半，她就回到待机。开启「自己玩」，她会在几轮打盹之后，自己吃白饭、冲浪、打喷嚏，偶尔等你添饭。画面右上角可以暂停。系统开启「减弱动态效果」时，播放器默认暂停，点击动作即可播放。

### 开饭啦

点「敲盆催饭」，等她放下勺子、举着空盆看你。选「给她添饭」或直接点她，饭就会堆成小山。吃完她会拍拍肚子，突然打个嗝，再捂住嘴冲你竖起大拇指。也可以直接点「再来亿碗」，等饭堆好再点「开吃！」。

| 敲盆催饭 | 再来亿碗 | 鲸吞白饭 | 饱嗝藏不住 |
| :---: | :---: | :---: | :---: |
| ![敲两下钢盆催饭](previews/drum.gif) | ![白饭高过鼻尖](previews/refill.gif) | ![举起饭盆，尾巴竖起来](previews/gulp.gif) | ![捂嘴打嗝](previews/tummy.gif) |

### 去海边

她打喷嚏时头顶会冒出小喷泉。红螃蟹一路爬上她的发箍，点「一起比耶」就能看她学蟹钳。坐着钢盆冲完浪，她还会打开贝壳，点「收下珍珠」看看她的表情。

| 阿嚏小喷泉 | 蟹蟹比个耶 | 钢盆冲浪 | 珍珠送给你 |
| :---: | :---: | :---: | :---: |
| ![打喷嚏时头顶喷出水花](previews/sneeze.gif) | ![和小螃蟹一起比耶](previews/crab.gif) | ![乘着钢盆冲过浪头](previews/surf.gif) | ![从粉色贝壳里找到珍珠](previews/pearl.gif) |

### 陪陪我

| 摸摸头 | 分你一口 | 盆里躲猫猫 | 抱鲸晚安 |
| :---: | :---: | :---: | :---: |
| ![双手捧脸，歪头蹭蹭](previews/pat.gif) | ![她从钢盆里拿出一只鲸鱼饭团递给你](previews/share.gif) | ![藏进不锈钢盆，露出一截鲸尾](previews/hide.gif) | ![打个哈欠，枕着浅蓝色小鲸鱼睡着](previews/night.gif) |

- 选「**摸摸头**」或点她的头发，她会眯起眼睛，左右蹭蹭手心。点画面右侧的尾巴，她会转头抓住它。
- 选「**分你一口**」，等她递出小鲸鱼饭团。点饭团或「接过饭团」，她会冲你眨眨眼。等了五秒多还没人接，她就把饭团放回盆里。
- 玩「**盆里躲猫猫**」时，戳一下盆里露出的尾巴就能找到她。等一等，她也会忍不住自己探头。
- 点「**抱鲸晚安**」后天色暗下来，她抱住软乎乎的小鲸鱼入睡。点她或「轻轻叫醒她」就能醒来。

## Mac 透明小窗

下载 `DaFeiYu-1.3.0-macOS-arm64.zip`，在 Mac 解压，双击其中的 `大肥鱼-1.3.app`。小窗会出现在屏幕右下角，菜单栏有一个餐具图标。此应用在 Apple 芯片 Mac 上构建，系统最低版本为 macOS 13。它使用本地临时签名，未做 Apple 公证。若系统阻止打开，可以用下方源码构建，或直接使用离线 HTML。

- 右键选「**一直吃白饭**」可持续循环捧盆动作。点她一下或再次选这项就能停下。选「开饭四连」可看一次完整的敲盆、添饭、开吃和饭后反应。想看原来的小勺动作，选「喂一勺白饭」。
- 点头发摸摸头，点右下方的尾巴让她回头抓。出现等你回应的姿势时，点她或从菜单选择相应动作。拖动时可以看到小短腿向左或向右跑，松开就恢复。鼠标在小窗内移动时，她会跟着看。
- 右键或点**菜单栏餐具图标**，可以选择单个动作、分组连播、调整大小、取消置顶或暂停。藏起来后用菜单栏的「显示大肥鱼」找回，换显示器时可以选「回到主屏幕」。选「退出大肥鱼」关闭，移走应用即可卸载。

小窗独立运行，不读取聊天内容、任务状态或全局鼠标位置，不安装开机启动项。它与客户端中的大肥鱼可以各自运行。两边都打开时，桌面可能出现两只大肥鱼。

## 独立 GIF

1.3 的八个新动作各有一份 384 × 416 的透明循环 GIF。点击名称即可打开单张动图。「鲸吞白饭」也是本版的桌宠工作动作，其他七段可在播放器和 Mac 小窗里玩。

| 开饭啦 | 去海边 |
| --- | --- |
| [敲盆催饭](previews/drum.gif) | [阿嚏小喷泉](previews/sneeze.gif) |
| [再来亿碗](previews/refill.gif) | [珍珠送给你](previews/pearl.gif) |
| [鲸吞白饭](previews/gulp.gif) | [蟹蟹比个耶](previews/crab.gif) |
| [饱嗝藏不住](previews/tummy.gif) | [钢盆冲浪](previews/surf.gif) |

1.2 的八份动图也保留了。点「陪伴」下方的「喂白饭」可以看她用小勺吃饭。

| 日常动作 | 陪伴互动 |
| --- | --- |
| [小勺吃白饭](previews/rice.gif) | [摸摸头](previews/pat.gif) |
| [转圈圈甩尾巴](previews/spin.gif) | [分你一口](previews/share.gif) |
| [向左跑](previews/left.gif) | [盆里躲猫猫](previews/hide.gif) |
| [向右跑](previews/right.gif) | [抱鲸晚安](previews/night.gif) |

<p align="center">
  <img src="previews/left.gif" width="192" alt="短腿向左跑">
  <img src="previews/right.gif" width="192" alt="短腿向右跑">
</p>

打开「放映室」可以单独播放 **24 个动作**，用「新增」直接找这次的八段动画。可按「桌宠」和「彩蛋」筛选，分别有 10 组和 14 组。「四处看」依次展示 16 个方向。点大肥鱼暂停，用前后帧按钮、进度条或慢放检查细节。取消循环后，动作播完会回到待机。

- **完整包**里的 `index.html` 会在新标签页打开 GIF，右键或长按即可保存。也可以直接复制 [previews](previews) 里的文件。
- 另行提供的**单文件版** `DaFeiYu-1.3.0.html` 已经内嵌所有动图。在「放映室」选好动作，点「保存 GIF」即可。页面和动图全程离线、无声。

## 1.1 保留动作

| 打盹偷瞄 | 抓到自己的尾巴 | 白饭戴头上 | 别按红钮 |
| :---: | :---: | :---: | :---: |
| ![打盹时睁一只眼偷瞄](previews/idle.gif) | ![发现尾巴挠脸，抱住它再竖起大拇指](previews/review.gif) | ![端起钢盆，白饭却跑到了刘海上](previews/spill.gif) | ![一巴掌拍下红钮，钢盆滑下来遮住眼睛](previews/button.gif) |
| 桌宠待机 | 桌宠检查成果 | 播放器彩蛋 | 播放器彩蛋 |

前两段分别在待机和检查成果时播放。在「放映室」点相应的名称，就能看另外两段。按红钮时的「−1M Token」只是动画里的玩笑，播放器不联网，也不使用模型额度。

| 哦鲸鲸…… | 四处看 |
| :---: | :---: |
| ![挥手，冒出无声的中文气泡](previews/greeting.gif) | ![从正上方开始，顺时针依次看向 16 个方向](previews/look.gif) |

## 手动安装

适用于能从本机 `pets` 文件夹读取 **v2 精灵图** 的 Codex 或 ChatGPT 桌面客户端。请先在设置里确认有本地宠物入口。仅支持账户宠物的版本可能不读取本地文件。安装器只写入本机，不会登录、上传、切换宠物或更改客户端。

如果已在本地安装其他版本，先将原来的 `DaFeiYu-petForCodex` 文件夹移到 `pets` 目录外备份，再安装新版本。要恢复旧版，移出新文件夹，把备份放回原位即可。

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
2. 检查待机时是否会低头打盹、睁一只眼偷瞄。支持悬停动作的客户端里，把鼠标移到她身上可以看到转圈甩尾和落地眨眼。
3. 如果列表里找不到她，检查是否多套了一层解压目录、客户端是否用了别的 `CODEX_HOME`，以及版本是否支持本地 v2 宠物。仍不支持时可用离线播放器查看全部动作。

卸载时先切换到另一只宠物，再将本地 `DaFeiYu-petForCodex` 文件夹移出 `pets`。其他宠物不受影响。

## 动作与触发

桌面端负责触发和播放。下表是这套素材对应的状态。不同版本的触发时机可能不同。

| 状态 | 画面 | 帧数 |
| --- | --- | ---: |
| `idle` | 打盹，歪头偷瞄 | 6 |
| `running-right` / `running-left` | 小短腿向右跑、向左跑，跨步时眯眼笑 | 各 8 |
| `waving` | 挥手，弹出「哦鲸鲸……」气泡，全程无声 | 4 |
| `jumping` | 起跳转圈、甩鲸尾、眨眼落地 | 5 |
| `failed` | 鞭炮炸飞钢盆，最后扣在头上 | 8 |
| `waiting` | 顶着不锈钢盆突入大气层 | 6 |
| `running` | 工作时两手举起钢盆，鲸吞白饭，鼓起脸颊 | 6 |
| `review` | 检查成果，抓到自己的尾巴 | 6 |
| 视线 | 从正上方起，每隔 22.5° 一个方向 | 16 |

**吃饭为什么会停？** 部分客户端会在播放三轮后回到待机，任务可能仍在进行。想一直看她吃饭，可以在 `index.html` 的「放映室」选择「鲸吞白饭」或「小勺吃白饭」并勾选「循环」，也可以手动开启 Mac 小窗的「一直吃白饭」。

**为什么盯着一个方向？** 桌面端可以根据快捷聊天的输入光标或电脑操作指针选取单帧。目标没有改变时，姿势可能会保持不动。「放映室」的「四处看」按顺序展示全部方向。离线网页和 Mac 小窗会在鼠标停下约一秒半后自动回正。

## 文件和开发

- [pet.json](pet.json) 描述本地桌宠。[spritesheet.png](spritesheet.png) 为带透明通道的 1536 × 2288 精灵图。
- [assets/layout.json](assets/layout.json) 记录 8 列 × 11 行的布局。每格 192 × 208 像素，含 73 个动作帧、1 个中立姿势和 14 个空格。行列从 0 开始。
- [motions.js](motions.js) 是网页与 Mac 小窗共用的动作清单。每一帧写作 `[图片编号, 行, 列, 毫秒]`。图片 0 为精灵图。1 至 3 为戴盆、落地和钢盆下落补帧，4 为两行六列的 [彩蛋图](assets/extras.png)，5 为闭眼过渡帧。
- 6 为 [陪伴互动](assets/companion.webp)，7 为 [动作近景](assets/closeup.webp)，8 为 [开饭和海边的八个新动作](assets/supper.webp)。这三张图每格 384 × 416。近景图仍保留小勺吃饭。没有高清版本的中立姿势直接取原始精灵图第 0 行第 6 列。
- [player.js](player.js)、[player.css](player.css) 与 [index.html](index.html) 构成播放器。修改文件夹版后重新打开页面即可。

用 Python 3.9 或更高版本可检查安装器，并从仓库根目录生成 `dist/大肥鱼-1.3.html`。两条命令都只使用标准库，安装测试写入临时目录。

```sh
python3 tools/test_install.py
python3 tools/build_player.py
```

如果已有 Node.js、`playwright-core` 和对应的 Chromium、WebKit 测试浏览器，生成单文件版后可运行 `node tools/test_player.cjs`，检查两种离线入口、逐帧播放、GIF 保存、视线和互动。正常使用播放器无需这些工具。

Mac 小窗的 [Swift 源码](mac) 使用 AppKit。在装有 Swift 编译工具的 Mac 上，从仓库根目录运行 [打包脚本](tools/build_mac.py) 即可。脚本在临时目录切出独立帧、检查动画和菜单、编译本机架构的应用并验证签名，最后写入 `dist/大肥鱼-1.3-macOS.zip`。只验证时使用 `--test`。

```sh
python3 tools/build_mac.py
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

1.2 和 1.3 延续大肥鱼原有设定，按原来的立绘与动作图集绘制，没有新增外部参考。[1.3.0 版本快照](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/tree/v1.3.0) 收录下表中的素材，包内相对路径也可离线打开。1.1 旧版素材链接保留公开网址。

| 1.3 分类 | 文件与预览 |
| --- | --- |
| 桌宠和索引 | [完整精灵图](spritesheet.png) · [帧布局](assets/layout.json) · [动作和时长](motions.js) |
| 原画合图 | [开饭和海边](assets/supper.webp) |
| 开饭啦 | [敲盆催饭](previews/drum.gif) · [再来亿碗](previews/refill.gif) · [鲸吞白饭](previews/gulp.gif) · [饱嗝藏不住](previews/tummy.gif) |
| 去海边 | [阿嚏小喷泉](previews/sneeze.gif) · [珍珠送给你](previews/pearl.gif) · [蟹蟹比个耶](previews/crab.gif) · [钢盆冲浪](previews/surf.gif) |

| 1.2 分类 | 文件与预览 |
| --- | --- |
| 重绘动作 | [小勺吃白饭](previews/rice.gif) · [转圈圈甩尾巴](previews/spin.gif) · [向左跑](previews/left.gif) · [向右跑](previews/right.gif) |
| 互动原画 | [近景图](assets/closeup.webp) · [彩蛋图](assets/companion.webp) |
| 互动 GIF | [摸摸头](previews/pat.gif) · [分你一口](previews/share.gif) · [盆里躲猫猫](previews/hide.gif) · [抱鲸晚安](previews/night.gif) |

| 1.1 分类 | 文件与预览 |
| --- | --- |
| 桌宠动作 | [1.1 完整精灵图](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/spritesheet.png) · [帧布局](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/assets/layout.json) |
| 日常动作 | [打盹偷瞄](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/previews/idle.gif)、[抓到自己的尾巴](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/previews/review.gif)、[四处看](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/previews/look.gif)、[哦鲸鲸……](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/previews/greeting.gif) |
| 经典动作 | [吃白饭](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/previews/rice.gif)、[单兵突入大气层](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/previews/atmosphere.gif)、[鞭炮炸盆](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/previews/firecracker.gif)、[转圈圈甩尾巴](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/previews/spin.gif) |
| 播放器彩蛋 | [彩蛋精灵图](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/assets/extras.png) · [白饭戴头上](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/previews/spill.gif)、[别按红钮](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/previews/button.gif) |
| 播放器补帧 | [戴盆](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/assets/helmet.png)、[落地](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/assets/landing.png)、[钢盆下落](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/assets/falling.png)、[闭眼](https://github.com/littlecharmastermade/DaFeiYu-petForCodex/blob/v1.1/assets/blink.png) |

## 许可

本项目采用 **MIT + No Capture License（MITNC-1.1）**，属于源码可用许可。复制、修改或分发前请阅读并保留 [LICENSE](LICENSE) 中的版权与许可声明。适用范围和排除条件以完整许可文本为准。

[上游 v1.1 许可文本](https://github.com/the-shop/mitnc/blob/v1.1/LICENSE) · Copyright © 2026 littlecharmastermade
