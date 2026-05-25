---
name: git-push
description: Use when the user asks to edit, modify, update the StarAcad_DND website, or save/push/commit changes to its repository. Covers both editing content Markdown files and the full git workflow.
---

# StarAcad_DND 网页维护

## Overview

星芒学院资料馆基于 Astro + Frosti 模板构建。**文章全部用 Markdown 编写**，无需手写 HTML。部署通过 GitHub Actions 自动完成，推送即上线。

- 站点 URL：`https://www.sterne.cc.cd`
- Astro 配置：`astro.config.mjs`（base: `/`，site: `https://www.sterne.cc.cd`）
- 站点配置：`frosti.config.yaml`（菜单、社交链接）
- 主题：daicyUI dracula（深色）/ winter（浅色）

## 仓库信息

- 本地路径：`/Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek`
- 远程：`https://github.com/WBot-design/StarAcad_DND.git`
- 分支：`main`
- 原始旧文件 `index.html` 仍保留在根目录，但已不再使用

## 代理

所有 git 操作需先设置代理：

```bash
export https_proxy=http://127.0.0.1:47721
export http_proxy=http://127.0.0.1:47721
export all_proxy=socks5://127.0.0.1:47721
```

## 文章结构

```
src/content/
├── works/                  # 小作文合集
│   ├── running/            #   卷一 · Running
│   │   ├── born-to-run.md
│   │   └── ...
│   ├── 夜语兄妹轶事录/      #
│   │   ├── tongue-pact.md
│   │   └── ashes-chronicle.md
│   └── 某牧师日志/          #
│       └── moon-is-beautiful.md
├── mainstory/              # 主线剧情
│   ├── stars-beginning.md
│   └── ...
└── setting/                # 设定资料库（待填充）
```

所有文章使用同一 frontmatter 格式（`src/content/config.ts` 中定义的 `chapter` schema）。

## 常见操作

### 新增小作文

在 `src/content/works/<分类目录>/` 下新建 `.md` 文件：

```md
---
title: "文章标题"
number: 5
category: "running"
categoryLabel: "卷一 · Running"
pubDate: 2025-09-01
draft: false
---

正文内容。段落之间空一行即可。

无需手写任何 HTML 标签。
```

- `category`：分类 ID（`running` / `ny` / `priest-diary`）
- `categoryLabel`：侧边栏和文章卡片上显示的类目名
- `number`：在类目内的排序号
- `draft: true` 则仅本地可见，不发布

### 新增主线剧情

在 `src/content/mainstory/` 下新建 `.md`：

```md
---
title: "章节标题"
number: 9
category: "mainstory"
categoryLabel: "主线剧情"
pubDate: 2025-10-01
---
```

### 新增设定资料

在 `src/content/setting/` 下新建 `.md`：

```md
---
title: "条目名称"
section: "世界观"
tags: ["地理", "魔法"]
summary: "一句话概述"
pubDate: 2025-09-01
draft: false
---
```

### 修改已有文章

直接编辑对应的 `.md` 文件。

### 修改站点配置

- 菜单项、主题、社交链接 → `frosti.config.yaml`
- 页面布局 → `src/pages/` 下的 `.astro` 文件
- 组件 → `src/components/` 下的 `.astro` 文件

### 背景音乐

将 `bgm.mp3` 放入 `public/music/` 目录，推送即可。播放器按钮在页面右下角。

### 新增顶级页面

在 `src/pages/` 下新建 `.astro` 文件，在 `frosti.config.yaml` 的 `menu` 中添加入口。

## 本地预览与发布流程

### 1. 本地预览

```bash
cd "/Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek"
npm run dev
```

浏览器打开 `http://localhost:4321`，修改文章即时热更新，无需刷新。

### 2. 本地构建验证（可选）

```bash
npx astro build
```

确认无报错即可。

### 3. 提交推送

```bash
cd "/Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek"
git add src/content/      # 仅文章内容
git commit -m "feat: 新增 xxx 文章"
git pull --rebase origin main   # 先拉取远程避免冲突
git push origin main
```

### 4. 等待自动部署

推送后 GitHub Actions 自动构建部署，约 2-3 分钟后在 https://www.sterne.cc.cd 生效。

## 注意事项

- 新增文章优先 `git add src/content/<具体文件>`，避免 `git add -A` 误提交其他改动
- 推送前 `git status` 确认暂存区无误
- 推送失败被拒时先 `git pull --rebase origin main` 再 push
- 内容文件是 Markdown，不要手动写 `<p>`、`<span>` 等 HTML 标签
- 旧版 `index.html` 已弃用，不要再编辑它
- `npm run build` 可能因 `astro check` 耗内存而失败，本地构建用 `npx astro build` 跳过检查
