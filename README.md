# 星芒学院 · 资料馆

星芒学院 D&D 战役的文学资料库。基于 [Frosti](https://github.com/EveSunMaple/Frosti) 模板构建，Astro 静态站点，Markdown 撰写文章，GitHub Actions 自动部署到 GitHub Pages。

**站点**: [www.sterne.cc.cd](https://www.sterne.cc.cd)

## 内容

- **小作文合集** (`/works`) — 17 篇角色外传，分 Running / 夜语兄妹轶事录 / 某牧师日志 / 星间的德鲁伊 四个分类
- **主线剧情** (`/mainstory`) — 8 章战役主线
- **设定资料库** (`/setting`) — 世界观、角色、装备设定卡片
- **图像资料** (`/gallery`) — 角色立绘与插画

## 新增文章

在 `src/content/<collection>/` 对应目录下新建 `.md` 文件：

```md
---
title: "文章标题"
number: 5
category: "running"
categoryLabel: "Running"
pubDate: 2025-09-01
draft: false
---

正文内容。段落之间空一行。
```

推送后 GitHub Actions 自动构建部署，2-3 分钟后线上生效。

## 本地开发

```bash
npm install
npm run dev        # http://localhost:4321
npx astro build    # 构建到 dist/
```

## 部署

推送 `main` 分支触发 `.github/workflows/ci.yml`，构建并部署到 GitHub Pages（自定义域名 `www.sterne.cc.cd`）。
