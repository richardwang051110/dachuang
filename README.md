# V2G 城市地下能源枢纽 · 项目展示站

纯静态单页网站，**不需要安装任何依赖、不需要构建**。把本文件夹里的内容原样上传到 GitHub 仓库根目录，开启 GitHub Pages 即可访问。

---

## 一、文件结构

```
website/
├── index.html              ← 页面主体（所有文案都在这里）
├── assets/
│   ├── css/style.css       ← 样式（配色、字号、间距都在这）
│   ├── js/
│   │   ├── main.js         ← 交互（滚动动画、数字滚动、情景切换）
│   │   ├── model-viewer.js ← 三维模型查看器
│   │   └── vendor/         ← three.js 本体（本地文件，不联网也能跑）
│   ├── models/
│   │   └── garage.glb      ← 车库三维模型（2.5 MB，网页唯一能读的格式）
│   └── img/
│       ├── v2g-diagram.png ← 图 1 V2G 示意图
│       └── ev-flow.png     ← 图 2 EV 充放电控制流程
├── .nojekyll               ← 让 GitHub Pages 跳过 Jekyll 处理，别删
└── README.md               ← 本文件（不影响网页）
```

> **上传时整个文件夹的内容都要传**，不能只传 `index.html`。页面要靠 `assets/` 里的样式、脚本、图片和模型才能正常显示，少一个文件夹就会变成没有排版的纯文字。

## 二、部署到 GitHub Pages（三步）

1. **建仓库**：GitHub 右上角 `+` → New repository → 名称随意（比如 `v2g-parking`）→ 选 **Public** → Create。
2. **传文件**：进入仓库 → `Add file` → `Upload files` → 把 `website` 文件夹**里面的所有内容**（不是 website 文件夹本身）拖进去 → Commit。
   传完后仓库根目录应该能直接看到 `index.html`。
3. **开 Pages**：仓库 `Settings` → 左侧 `Pages` → Source 选 `Deploy from a branch` → 分支 `main`、目录 `/ (root)` → `Save`。

等 1～2 分钟，访问：

```
https://你的用户名.github.io/仓库名/
```

以后改完文件，重新上传并 Commit，Pages 会自动重新发布（约 1 分钟生效）。

> 如果用命令行：`git clone` 仓库后把文件拷进根目录，`git add . && git commit -m "site" && git push`，效果一样。

## 三、以后想改什么，改哪里

| 想改的内容 | 位置 |
| --- | --- |
| 标题、段落、项目数据 | `index.html`，按 `Command + F` 搜关键词即可 |
| 首屏大标题、副标题 | `index.html` 里搜「把地下车库」（上方有 `★` 注释标出） |
| 首屏四个大数字 | `index.html` 里直接改页面上的数字，动画会自动跟随，**只改这一处** |
| 主题色（薄荷绿 / 深海军蓝） | `style.css` 顶部 `:root` 里的 `--mint`、`--navy` |
| 情景测算数值 | `assets/js/main.js` 里的 `SCENARIOS`（三档情景的唯一数据源） |
| 团队成员 | `index.html` 中 `<!-- ★ 团队成员 -->` 下方，复制一整段 `<article class="member"> … </article>` |
| 换图片 | 用同名文件覆盖 `assets/img/` 里的图片，无需改代码 |

> 改文字只碰「中文」，不碰 `<` `>` 包起来的部分。比如 `<h2>两重压力</h2>`，只改「两重压力」。

## 四、用 VS Code 边改边看（在软件内部实时预览）

**首选：Live Preview 插件（预览就在 VS Code 里面，不弹外部浏览器）**

1. **打开文件夹**：`File → Open Folder`，选 `website` 整个文件夹（不是单个 html 文件，否则图片和样式加载不出来）。
2. **装插件**：`Command + Shift + X` → 搜 `Live Preview` → 选作者是 **Microsoft** 的那个 → `Install`。
3. **打开** `index.html`（单击，让它出现在编辑器里）。
4. **显示预览**：点编辑器**右上角**那个「放大镜 + 小网页」图标，或者 `Command + Shift + P` 输入 `Live Preview: Show Preview` 回车。预览会作为一个**标签页**出现在 VS Code 里。
5. **分屏看**：把预览标签页**拖到右侧**，或用 `Command + \` 分屏，左边改代码、右边看效果。
6. **改完按 `Command + S`**，预览自动刷新。

> 已经装过 `Live Server` 的话，先点右下角 `Port: 5500` 把它关掉，两个一起开容易混。

顺手可装的两个插件（都免费）：
- `Chinese (Simplified) Language Pack` → 界面变中文；
- `Prettier` → 保存时自动把缩进排整齐（会把换行重排，介意可以不装）。

**看整体效果**：`Command` + `-` 缩小字号能一屏看更多；想把预览调成手机宽度，见下方「检查手机效果」。

## 五、三维模型（.blend 已转成网页格式）

浏览器打不开 `.blend` 工程文件，必须导出成 `glTF`（后缀 `.glb`）才能显示。当前站里的模型就是这样来的：

- 原始文件：`3d模型/车库_圆柱版_v2.blend`（34.8 m 外径、52 m 地下深度、20 层、182 个网格、21 种材质）
- 网页用文件：`assets/models/garage.glb`（2.5 MB，按材质合并成 16 个网格，75,228 个三角面）

**⚠️ 网页里的模型是"导出的副本"，不是活的链接。** 改了 `.blend`，网页不会自动变——就像改了 Word 文档，导出的 PDF 不会自己更新。每次改完模型，需要重新导出一次。

### 方式一：双击脚本（推荐，最省事）

项目根目录的 **`一键更新网站模型.command`**，双击它：

1. 自动把 `.blend` 导出成网页用的 `garage.glb`；
2. 自动按材质合并零碎对象（182 个 → 16 个），同时去掉隐藏对象，体积从 4.2 MB 压到 2.5 MB；
3. 自动把旧模型备份到 `_模型备份/`，日期命名，跑一次存一份；
4. 刷新网页即可看到新模型。

> 第一次双击如果提示"无法打开"，右键 → `打开` → 再点 `打开` 即可（macOS 的一次性安全提示）。
> 脚本会自动挑文件夹里**最新的**「车库*.blend」，所以 v2、v3 存进去直接双击就行，不用改路径。想指定某个文件，用 VS Code 打开脚本，改第 9 行的 `BLEND_DIR`。

### 方式二：手动导出

1. Blender 打开最新的 `.blend`，全选（`A`）；
2. `File → Export → glTF 2.0 (.glb/.gltf)`；
3. 格式选 **glTF Binary (.glb)**，导出；
4. 重命名为 `garage.glb`，覆盖 `assets/models/` 里的旧文件。

### 上线只需替换一个文件

模型更新后，GitHub 上**不用重新上传整个文件夹**，只传这一个：

1. 仓库里点进 `assets` → `models`；
2. 右上 `Add file → Upload files`，把新的 `garage.glb` 拖进去；
3. 同名文件会被覆盖，`Commit changes`，等 1 分钟生效。

> 脚本会自动把同材质的零碎对象合并（v2 从 182 个网格合并为 16 个），拖拽明显更流畅；手动导出可以跳过这一步，只是文件会略大、帧率略低。

**关于本地预览**：三维用了 ES 模块，浏览器不许 `file://` 加载。所以**必须用 Live Preview / Live Server 打开**（地址是 `http://127.0.0.1:…`）；直接双击 `index.html` 时，模型区域会显示一句提示，这是正常的。线上（GitHub Pages）是 https，不存在这个问题。

## 六、几条维护提示

- **别改文件名**：`index.html`、`style.css`、`main.js` 被互相引用，改名会导致样式或交互失效。
- **图片别太大**：单张控制在 500 KB 以内，加载更快。建议宽度 1600px 左右。
- **数据声明**：页脚已注明所有参数为规划参数 / 情景假设。发表对外版本时，请保留这段说明，避免被误读为已建成项目。
- **手机上看着不对**：先检查是否漏传了 `assets` 文件夹（路径大小写敏感，GitHub 区分大小写）。
