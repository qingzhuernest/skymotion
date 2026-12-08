# 仓库维护说明

## 目录与职责

| 路径 | 内容 | 修改方式 |
| --- | --- | --- |
| `site/` | 唯一的网站发布根目录；顶层仅保留公开 HTML 页面、下载手册（`.md`）及站点根静态声明文件 | 浏览器访问此目录；打包时移除 `site/` 前缀，公开 URL 保持稳定 |
| `site/observatory/` | 天文台液态玻璃全画幅壳层（`core.css`、`lab.css`、`space.css`、`docs.css`、`welcome.css`）、顶栏/抽屉装配（`shell.js`）与边缘磁吸浮动引擎（`magnetic-float.js`） | 按视图职责与壳层状态维护，不改动底层天文计算公式 |
| `site/js/` | 实验台核心天文几何、阴影/日晷/日行迹模型、多图工作区、标注/搭建与双语切换脚本 | 按各自模块维护；生成标记区段由 `scripts/site_sources.py` 与 `scripts/prerender-pages.py` 同步 |
| `site/css/` | 全站语义调色板（`ui-palette.css`）、组件基础层与实验台/阅读排版样式 | 颜色种子统一来自 `site/css/ui-palette.css` |
| `site/vendor/` | 随站分发的公共运行时库与许可声明（`astronomy.js`、`material-web.*`、`theme-colors.*`） | 保留原版权声明；打包依赖通过 `scripts/material-web` 与 `scripts/theme-colors` 生成 |
| `site/data/` | 页面与图解目录（`site-catalog.json`）、状态初值与边界（`lab-state.json`）、中英词条（`i18n-*.json`）与预热清单（`page-cache-manifest.json`） | 修改原稿后运行生成器同步脚本与预渲染页 |
| `site/space/` | 三维天空、星表数据、行星贴图与 Three.js 依赖 | 保留第三方许可 |
| `site/lunar/` | 地升地落模块 | 与实验台共用主题、标注和天文台壳层 |
| `site/fonts/` | 本地字体子集及许可 | 不改变已有字形与字体选择 |
| `site/docs/` | 既有公开操作说明、发布说明与审查记录 | 保留既有公开 URL |
| `site/assistant/` | 本地搜索的界面、运行时、检索、模型与向量 | 模块职责见 `SEARCH.md`；第三方与生成件分开 |
| `docs/document-content.json` | 四份双语文档的唯一原稿 | 运行文档生成器；不直接编辑生成的手册 |
| `docs/architecture/` | 产品/设计约束、全代码地图和搜索接口 | `CODE-MAP.md` 由清单工具生成；其余直接维护 |
| `docs/assistant/` | 搜索原稿、维护说明与历史验证 | 公共资料不包含私人链接 |
| `docs/reviews/` | 历史审查报告 | 历史记录，不作为当前缺陷清单 |
| `scripts/` | 生成器、模板、字体与数据维护工具 | 从仓库根运行 |
| `scripts/material-web/` · `scripts/theme-colors/` | Material 组件与主题颜色依赖构建入口 | 分别输出 `site/vendor/material-web.js` 与 `site/vendor/theme-colors.js` |
| `tests/` · `tests/browser/` | 单元与浏览器回归验证及固定版本测试依赖 | 验证器服务 `site/`；测试依赖不随网站发布 |
| `.github/scripts/` · `.github/workflows/` | 打包、路径选择验证与正式/预览部署工作流 | 只有 `main` 发布正式站；开发分支部署独立 Cloudflare Pages 预览 |
| 根目录 README、许可、配置 | 仓库入口、版权和开发配置 | 保持精简 |

完整的逐文件清单见 [file-inventory.md](file-inventory.md)。它与[代码地图](architecture/CODE-MAP.md)由 `python3 scripts/repository-index.py` 一起生成；文件新增或移动后先暂存，再更新两份输出。所有文档入口见[文档导航](README.md)。

## 日常命令

从仓库根运行：

```sh
python3 -m http.server 8000 --directory site
python3 scripts/check-sources.py
python3 scripts/site_sources.py --check
python3 scripts/build-documents.py --check
python3 scripts/prerender-pages.py --check
python3 scripts/build-assistant-knowledge.py --check
python3 scripts/repository-index.py --check
node .github/scripts/verify-site.cjs deployment-paths.cjs
python3 .github/scripts/prepare_site.py --output dist
```

生成时移除 `--check`。文档模板始终从 `scripts/` 读取，原稿从 `docs/` 读取，所有网页输出到 `site/`。根目录许可证和 `site/LICENSE`、`site/NOTICE` 保持一致；公开第三方声明在 `site/THIRD-PARTY-NOTICES.md`，仓库根入口链接到该文件。

`dist/`、浏览器产物、依赖目录和 Python 缓存均不提交。打包脚本仅复制 Git 已跟踪的 `site/` 文件，因此文档原稿、测试、开发工具不会进入发布包。原有公开页面相对路径不变，正式站与 GitHub 项目子路径共用同一份文件。

## 分支规则和本次整理

- `main`：唯一正式发布分支（保持原有线上正式站与镜像部署稳定不变）。
- `v2`：当前全画幅天文台液态玻璃界面与目录模块化整理分支，通过 `.github/workflows/preview.yml` 发布独立 Cloudflare Pages 分支预览（`v2.skymotion-5md.pages.dev`），不影响正式站。

2026-12-07 整理中，在保持 `main`（`7bf33c1bf07ca060171f1e5a0fdbf80be8f6219f`）完全不动的前提下：
1. 将原本混杂在 `site/` 根目录的脚本、样式、运行库与数据目录按职责归入 `site/observatory/`、`site/js/`、`site/css/`、`site/vendor/`、`site/data/`，`site/` 顶层仅保留公开网页与下载文档入口。
2. 将历史归档与已合并的冗余远端分支（`preview/local-assistant-v1`、`archive/2026-10/*`、`project-archive`）及更名前的旧开发分支 `ui-m3-expressive-reboot` 哈希记录在 [branches.json](branches.json) 后从远端清理，远端仅保留 `main` 与当前开发分支 `v2`。

发布验证由 `.github/scripts/select-checks.cjs` 按模块路径选择；主题预设启动数据由 `scripts/site_sources.py` 从 `site/css/ui-palette.css` 生成，编辑颜色后应运行该生成器。

“搜索”源码与本地模型资源统一保存在 `site/assistant/`，构建依赖在 `scripts/assistant/`，资料原稿和说明在 `docs/assistant/`。

## 代码整理与验证范围

共享逻辑保留一个所有者：函数声明提取和章节纯文本提取在 `document_model.py` 中维护，文档生成与搜索编译复用；搜索 UI 不再拥有 Worker 生命周期。倒排索引和资料字典预计算，查询对象在文字选择与语义建议中复用。科学模型、对象身份、存档格式和公开路径按各自模块维护，不通过全局拦截重复实现。

`check-sources.py` 解析全部 Git 跟踪 JS、Python、JSON 并核对 HTML 本地素材引用；不会运行网站科学脚本。完整文件清单包含素材、许可、原稿，代码地图另外统计手写代码、生成件、第三方、测试和工具。行数、静态语法通过与浏览器/模型验证分别报告，不把一种证据冒充另一种。
