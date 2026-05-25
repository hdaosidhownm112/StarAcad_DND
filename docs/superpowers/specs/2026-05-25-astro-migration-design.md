# 星芒学院资料馆 — Astro 迁移设计

## 背景

当前 `index.html` 是 2700+ 行纯 HTML 单体文件。新增文章需手写 `<p>`、`<span class="char-xxx">` 等标签，对不会前端的维护者是门槛。迁移到 Astro 后，文章为纯 Markdown，主题框架复用组件，只需在 `content/` 下新建 `.md` 文件即可发布。

## 架构

```
单页 HTML（现状）              Astro 静态站点（目标）
───────────────────            ──────────────────────
index.html 包含:               独立页面路由:
  <style>       →              BaseLayout（全局壳 + Nav）
  <body>                       /          index.astro   空首页
    #panel-works     →         /works     works.astro   文章列表 + 单篇
    #panel-mainstory  →        /mainstory mainstory.astro
    #panel-setting    →        /setting   setting.astro
    #panel-gallery    →        /gallery   gallery.astro
  <script>      →

文章内容嵌入 HTML              content/ 下 .md 文件
  每段手写 <p>               正文纯文本，空行分段
  角色名手动 <span>          暂用普通文本，后续加高亮插件
```

## 技术选型

- **框架**: Astro（静态站点生成，零 JS 输出，GitHub Pages 友好）
- **样式**: Astro 默认 + CSS 变量（后续迭代加星空主题）
- **部署**: GitHub Actions → GitHub Pages
- **内容**: Markdown + YAML frontmatter，Astro Content Collections

## 项目结构

```
starspire-archive/
├── astro.config.mjs
├── package.json
├── tsconfig.json              # Astro 默认生成
├── src/
│   ├── pages/
│   │   ├── index.astro        # 空首页，用 BaseLayout 包裹
│   │   ├── works.astro        # 小作文合集：[...slug].astro 单篇路由
│   │   ├── mainstory.astro    # 主线剧情
│   │   ├── setting.astro      # 设定资料库
│   │   └── gallery.astro      # 图像资料
│   ├── layouts/
│   │   └── BaseLayout.astro   # 全局壳：<html> + Nav + <slot />
│   ├── components/
│   │   ├── Nav.astro          # 顶部导航（4 页签，高亮当前页）
│   │   ├── TocNav.astro       # 侧边目录（从 collection 数据生成）
│   │   └── StarBackground.astro # 星空 Canvas（占位，后续实现）
│   └── content.config.ts      # Content Collections 定义
├── content/
│   ├── works/
│   │   ├── running/
│   │   │   ├── born-to-run.md
│   │   │   ├── id-rather-to-sailing.md
│   │   │   ├── ninfa.md
│   │   │   └── libeslied.md
│   │   ├── 夜语兄妹轶事录/
│   │   │   ├── 口舌之契.md
│   │   │   └── 灰烬编年.md
│   │   └── 某牧师日志/
│   │       └── 月亮很好看.md
│   ├── mainstory/             # 8 章主线剧情 .md
│   └── setting/               # 设定条目 .md（角色、装备等）
└── .github/workflows/
    └── deploy.yml             # GitHub Pages 自动部署
```

## Content Collections Schema

### works / mainstory

```yaml
---
title: Born To Run        # 必填：章节标题
number: 1                 # 必填：排序编号（TOC 以此排列）
category: running          # 必填：所属子目录名
categoryLabel: 卷一 · Running  # 选填：TOC 中显示的卷名
---
正文内容...
```

### setting

```yaml
---
title: 赫尔法             # 必填：条目名
section: 角色             # 选填：分类（角色/装备/世界观/地点）
tags: [PC, 精灵, 德鲁伊]  # 选填：标签列表
summary: 狼形态精灵...    # 选填：卡片摘要
---
正文内容...
```

## 页面路由设计

| 路由 | 功能 | 数据来源 |
|---|---|---|
| `/` | 空首页，留接口 | 无 |
| `/works` | 小作文合集，按 category 分组的文章列表 | `getCollection('works')` |
| `/works/[slug]` | 单篇文章阅读页 | `getEntryBySlug('works', slug)` |
| `/mainstory` | 主线剧情列表 | `getCollection('mainstory')` |
| `/mainstory/[slug]` | 单篇主线 | 同上 |
| `/setting` | 设定资料库，卡片网格 | `getCollection('setting')` |
| `/gallery` | 图像资料，占位 | 无 |

## 首页接口

`index.astro` 内容完全由用户设计，只提供：

1. **BaseLayout** — 包裹组件，提供全局 `<html>` 结构、字符集、viewport、Nav
2. **Nav 组件** — 可单独 import
3. **CSS 变量** — `--bg` `--text` `--accent` `--surface` 等全局可用
4. **getCollection()** — 首页可查询文章列表展示最近更新

## 新增文章流程

1. 在 `content/works/<分类>/` 下新建 `.md` 文件
2. 复制已有文件的 frontmatter 模板，改 title 和 number
3. 正文直接粘贴纯文本，空行自动分段
4. `git add` + `git commit` + `git push`
5. GitHub Actions 自动 deploy

维护者全程不碰 HTML/CSS/JS。

## 不在 V1 范围内

- 星空 Canvas 动画背景
- 角色名彩色高亮（`<span class="char-helfa">`）
- 图片灯箱画廊
- 移动端汉堡菜单
- 阅读进度条
- 深色主题精细还原

以上在后续迭代中逐步加入，V1 只确保：页面能访问、文章能 Markdown 编写、导航能切换、部署能自动。

## 部署

- 目标：`WBot-design/StarAcad_DND` 的 `gh-pages` 分支（或 `main` 分支 `/docs`）
- 方式：GitHub Actions，`astro build` → `peaceiris/actions-gh-pages`
- 域名：`WBot-design.github.io/StarAcad_DND`（或自定义域名）
