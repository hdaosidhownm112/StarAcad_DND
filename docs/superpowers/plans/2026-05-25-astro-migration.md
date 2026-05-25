# Astro 迁移实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 将现有的单体 HTML 页面迁移到 Astro 静态站点，文章用 Markdown 管理，GitHub Pages 自动部署。

**Architecture:** Astro Content Collections 管理 Markdown 文章，BaseLayout 提供全局导航壳，4 个独立页面路由。纯静态输出，零客户端 JS。

**Tech Stack:** Astro 5.x, Node.js v24, npm, GitHub Actions, GitHub Pages

---

### Task 1: 初始化 Astro 项目

**Files:**
- Create: `astro.config.mjs`, `package.json`, `tsconfig.json`
- Create: `src/env.d.ts`
- Modify: `.gitignore`

- [ ] **Step 1: 在项目根目录创建 Astro 项目**

```bash
cd /Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek
npm create astro@latest . -- --template minimal --skip-houston --no-install
```

如果交互式提示，选择：
- Empty project
- TypeScript: Yes (strict)
- Install dependencies: Yes
- Git: No (已经有 git 仓库)

- [ ] **Step 2: 安装依赖**

```bash
npm install
```

- [ ] **Step 3: 验证 astro.config.mjs**

```javascript
// astro.config.mjs
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://WBot-design.github.io',
  base: '/StarAcad_DND',
});
```

- [ ] **Step 4: 更新 .gitignore 添加 Astro 生成目录**

```
# Astro
dist/
.superpowers/
```

- [ ] **Step 5: 验证项目可构建**

```bash
npx astro build
```

预期：`dist/` 目录生成，无报错。

- [ ] **Step 6: 提交**

```bash
git add astro.config.mjs package.json package-lock.json tsconfig.json src/
git commit -m "feat: 初始化 Astro 项目

- 使用 minimal 模板，配置 GitHub Pages base 路径

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>"
```

---

### Task 2: 配置 Content Collections

**Files:**
- Create: `src/content.config.ts`

- [ ] **Step 1: 创建 Content Collections 配置**

```typescript
// src/content.config.ts
import { defineCollection, z } from 'astro:content';

const chapterCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    number: z.number(),
    category: z.string(),
    categoryLabel: z.string().optional(),
  }),
});

const settingCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    section: z.string().optional(),
    tags: z.array(z.string()).optional().default([]),
    summary: z.string().optional(),
  }),
});

export const collections = {
  works: chapterCollection,
  mainstory: chapterCollection,
  setting: settingCollection,
};
```

- [ ] **Step 2: 创建内容目录结构**

```bash
mkdir -p content/works/running
mkdir -p content/works/夜语兄妹轶事录
mkdir -p content/works/某牧师日志
mkdir -p content/mainstory
mkdir -p content/setting/角色
mkdir -p content/setting/装备
mkdir -p content/setting/世界观
mkdir -p content/setting/地点
```

- [ ] **Step 3: 提交**

```bash
git add src/content.config.ts content/
git commit -m "feat: 配置 Content Collections（works/mainstory/setting）

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>"
```

---

### Task 3: 创建 BaseLayout 和 Nav 组件

**Files:**
- Create: `src/layouts/BaseLayout.astro`
- Create: `src/components/Nav.astro`

- [ ] **Step 1: 创建 Nav 组件**

```astro
---
// src/components/Nav.astro
const navItems = [
  { href: '/', label: '首页' },
  { href: '/works', label: '小作文合集' },
  { href: '/mainstory', label: '主线剧情' },
  { href: '/setting', label: '设定资料库' },
  { href: '/gallery', label: '图像资料' },
];

const currentPath = Astro.url.pathname;
---

<nav>
  <a href="/" class="brand">星芒学院</a>
  <div class="nav-links">
    {navItems.map(item => (
      <a
        href={item.href}
        class:list={[
          'nav-link',
          { active: currentPath === item.href || (item.href !== '/' && currentPath.startsWith(item.href)) }
        ]}
      >
        {item.label}
      </a>
    ))}
  </div>
</nav>

<style>
  nav {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    padding: 0 1.5rem;
    height: 56px;
    background: rgba(10, 10, 26, 0.9);
    border-bottom: 1px solid rgba(212, 165, 116, 0.15);
    position: sticky;
    top: 0;
    z-index: 100;
  }
  .brand {
    font-weight: 700;
    color: #d4a574;
    text-decoration: none;
    font-size: 1rem;
    letter-spacing: 0.05em;
    white-space: nowrap;
    margin-right: 1rem;
  }
  .nav-links {
    display: flex;
    gap: 0.25rem;
  }
  .nav-link {
    background: none;
    border: none;
    color: #9a9484;
    font-size: 0.9rem;
    text-decoration: none;
    padding: 0.5rem 1rem;
    border-radius: 6px;
    transition: color 0.2s, background 0.2s;
  }
  .nav-link:hover {
    color: #e8e0d4;
    background: rgba(212, 165, 116, 0.06);
  }
  .nav-link.active {
    color: #f0c060;
    background: rgba(212, 165, 116, 0.1);
  }
</style>
```

- [ ] **Step 2: 创建 BaseLayout**

```astro
---
// src/layouts/BaseLayout.astro
import Nav from '../components/Nav.astro';
---

<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>星芒学院 · 资料馆</title>
  <style is:global>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg: #0a0a1a;
      --surface: #12122a;
      --text: #e8e0d4;
      --text-muted: #9a9484;
      --accent: #d4a574;
      --accent-glow: #f0c060;
      --border: rgba(212, 165, 116, 0.15);
    }

    html {
      color-scheme: dark;
      scroll-behavior: smooth;
    }

    body {
      font-family: "PingFang SC", "Hiragino Sans GB", "Noto Serif SC", Georgia, serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.9;
      font-size: 17px;
      -webkit-font-smoothing: antialiased;
      min-height: 100vh;
    }

    a { color: var(--accent); }
  </style>
</head>
<body>
  <Nav />
  <slot />
</body>
</html>
```

- [ ] **Step 3: 提交**

```bash
git add src/layouts/ src/components/
git commit -m "feat: 创建 BaseLayout 和 Nav 组件，深色主题基础样式

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>"
```

---

### Task 4: 创建所有页面路由

**Files:**
- Create: `src/pages/index.astro`
- Create: `src/pages/works.astro`
- Create: `src/pages/works/[...slug].astro`
- Create: `src/pages/mainstory.astro`
- Create: `src/pages/mainstory/[...slug].astro`
- Create: `src/pages/setting.astro`
- Create: `src/pages/gallery.astro`

- [ ] **Step 1: 创建空首页**

```astro
---
// src/pages/index.astro
import BaseLayout from '../layouts/BaseLayout.astro';
---

<BaseLayout>
  <main style="max-width:800px;margin:0 auto;padding:4rem 1.5rem;">
    <!-- ============================================================
      首页由你设计
      可用资源：
        - CSS 变量：var(--bg) var(--text) var(--accent) var(--accent-glow)
        - Nav 组件已在 BaseLayout 中
        - 可 import { getCollection } from 'astro:content' 获取文章列表
        - 组件目录：src/components/
      ============================================================ -->
    <h1 style="color:var(--accent-glow);font-size:2rem;text-align:center">
      星芒学院 · 资料馆
    </h1>
    <p style="color:var(--text-muted);text-align:center;margin-top:1rem">
      在此设计首页内容
    </p>
  </main>
</BaseLayout>
```

- [ ] **Step 2: 创建小作文合集列表页**

```astro
---
// src/pages/works.astro
import { getCollection } from 'astro:content';
import BaseLayout from '../layouts/BaseLayout.astro';

const chapters = await getCollection('works');
chapters.sort((a, b) => a.data.number - b.data.number);

// 按 category 分组
const groups = new Map<string, typeof chapters>();
for (const ch of chapters) {
  const cat = ch.data.category;
  if (!groups.has(cat)) groups.set(cat, []);
  groups.get(cat)!.push(ch);
}
---

<BaseLayout>
  <main style="max-width:800px;margin:0 auto;padding:2rem 1.5rem 6rem;">
    <h1 style="color:var(--accent-glow);font-size:2rem;margin-bottom:2rem;">
      小作文合集
    </h1>

    {Array.from(groups.entries()).map(([cat, items]) => (
      <section style="margin-bottom:2.5rem;">
        <h2 style="color:var(--accent);font-size:0.85rem;font-weight:700;
          letter-spacing:0.06em;padding:0.5rem 0;border-bottom:1px solid var(--border);margin-bottom:0.75rem;">
          {items[0].data.categoryLabel || cat}
        </h2>
        <ul style="list-style:none;">
          {items.map(ch => (
            <li style="margin-bottom:0.25rem;">
              <a href={`/works/${ch.slug}`}
                style="display:block;color:var(--text-muted);text-decoration:none;
                font-size:0.9rem;padding:0.4rem 0.75rem;border-radius:5px;
                border-left:2px solid transparent;transition:all 0.2s;">
                {ch.data.title}
              </a>
            </li>
          ))}
        </ul>
      </section>
    ))}

    {chapters.length === 0 && (
      <p style="color:var(--text-muted);text-align:center;padding:4rem 0;">
        暂无文章
      </p>
    )}
  </main>
</BaseLayout>
```

- [ ] **Step 3: 创建小作文合集单篇阅读页**

```astro
---
// src/pages/works/[...slug].astro
import { getCollection } from 'astro:content';
import BaseLayout from '../../layouts/BaseLayout.astro';

export async function getStaticPaths() {
  const chapters = await getCollection('works');
  return chapters.map(ch => ({ params: { slug: ch.slug } }));
}

const { slug } = Astro.params;
const chapters = await getCollection('works');
const chapter = chapters.find(ch => ch.slug === slug);

const allChapters = chapters.sort((a, b) => a.data.number - b.data.number);
const currentIndex = allChapters.findIndex(ch => ch.slug === slug);
const prev = currentIndex > 0 ? allChapters[currentIndex - 1] : null;
const next = currentIndex < allChapters.length - 1 ? allChapters[currentIndex + 1] : null;

if (!chapter) {
  return Astro.rewrite('/404');
}

const { Content } = await chapter.render();
---

<BaseLayout>
  <main style="max-width:680px;margin:0 auto;padding:2rem 1.5rem 6rem;">
    <article>
      <header style="margin-bottom:2rem;padding-bottom:1rem;border-bottom:1px solid var(--border);">
        <div style="font-size:0.75rem;font-weight:600;letter-spacing:0.15em;
          color:var(--accent);text-transform:uppercase;">
          第{chapter.data.number}章
        </div>
        <h1 style="font-size:2rem;font-weight:700;color:var(--accent-glow);
          margin-top:0.3rem;letter-spacing:0.03em;">
          {chapter.data.title}
        </h1>
      </header>

      <div style="text-align:justify;">
        <Content />
      </div>
    </article>

    <nav style="display:flex;justify-content:space-between;margin-top:4rem;
      padding-top:1.5rem;border-top:1px solid var(--border);">
      {prev ? (
        <a href={`/works/${prev.slug}`} style="color:var(--text-muted);text-decoration:none;
          font-size:0.9rem;">
          ← {prev.data.title}
        </a>
      ) : <span />}
      {next ? (
        <a href={`/works/${next.slug}`} style="color:var(--text-muted);text-decoration:none;
          font-size:0.9rem;">
          {next.data.title} →
        </a>
      ) : <span />}
    </nav>
  </main>
</BaseLayout>
```

- [ ] **Step 4: 创建主线剧情列表页**

```astro
---
// src/pages/mainstory.astro
import { getCollection } from 'astro:content';
import BaseLayout from '../layouts/BaseLayout.astro';

const chapters = await getCollection('mainstory');
chapters.sort((a, b) => a.data.number - b.data.number);
---

<BaseLayout>
  <main style="max-width:800px;margin:0 auto;padding:2rem 1.5rem 6rem;">
    <h1 style="color:var(--accent-glow);font-size:2rem;margin-bottom:2rem;">
      主线剧情
    </h1>

    <ul style="list-style:none;">
      {chapters.map(ch => (
        <li style="margin-bottom:0.25rem;">
          <a href={`/mainstory/${ch.slug}`}
            style="display:block;color:var(--text-muted);text-decoration:none;
            font-size:0.9rem;padding:0.4rem 0.75rem;border-radius:5px;
            border-left:2px solid transparent;transition:all 0.2s;">
            <span style="color:var(--accent);font-size:0.75rem;margin-right:0.75rem;">
              主线 · {ch.data.number}
            </span>
            {ch.data.title}
          </a>
        </li>
      ))}
    </ul>

    {chapters.length === 0 && (
      <p style="color:var(--text-muted);text-align:center;padding:4rem 0;">
        暂无文章
      </p>
    )}
  </main>
</BaseLayout>
```

- [ ] **Step 5: 创建主线剧情单篇阅读页**

```astro
---
// src/pages/mainstory/[...slug].astro
import { getCollection } from 'astro:content';
import BaseLayout from '../../layouts/BaseLayout.astro';

export async function getStaticPaths() {
  const chapters = await getCollection('mainstory');
  return chapters.map(ch => ({ params: { slug: ch.slug } }));
}

const { slug } = Astro.params;
const chapters = await getCollection('mainstory');
const chapter = chapters.find(ch => ch.slug === slug);

const allChapters = chapters.sort((a, b) => a.data.number - b.data.number);
const currentIndex = allChapters.findIndex(ch => ch.slug === slug);
const prev = currentIndex > 0 ? allChapters[currentIndex - 1] : null;
const next = currentIndex < allChapters.length - 1 ? allChapters[currentIndex + 1] : null;

if (!chapter) {
  return Astro.rewrite('/404');
}

const { Content } = await chapter.render();
---

<BaseLayout>
  <main style="max-width:680px;margin:0 auto;padding:2rem 1.5rem 6rem;">
    <article>
      <header style="margin-bottom:2rem;padding-bottom:1rem;border-bottom:1px solid var(--border);">
        <div style="font-size:0.75rem;font-weight:600;letter-spacing:0.15em;
          color:var(--accent);text-transform:uppercase;">
          主线 · {chapter.data.number}
        </div>
        <h1 style="font-size:2rem;font-weight:700;color:var(--accent-glow);
          margin-top:0.3rem;letter-spacing:0.03em;">
          {chapter.data.title}
        </h1>
      </header>

      <div style="text-align:justify;">
        <Content />
      </div>
    </article>

    <nav style="display:flex;justify-content:space-between;margin-top:4rem;
      padding-top:1.5rem;border-top:1px solid var(--border);">
      {prev ? (
        <a href={`/mainstory/${prev.slug}`} style="color:var(--text-muted);text-decoration:none;
          font-size:0.9rem;">
          ← {prev.data.title}
        </a>
      ) : <span />}
      {next ? (
        <a href={`/mainstory/${next.slug}`} style="color:var(--text-muted);text-decoration:none;
          font-size:0.9rem;">
          {next.data.title} →
        </a>
      ) : <span />}
    </nav>
  </main>
</BaseLayout>
```

- [ ] **Step 6: 创建设定资料库页**

```astro
---
// src/pages/setting.astro
import { getCollection } from 'astro:content';
import BaseLayout from '../layouts/BaseLayout.astro';

const entries = await getCollection('setting');

const sections = new Map<string, typeof entries>();
for (const entry of entries) {
  const sec = entry.data.section || '未分类';
  if (!sections.has(sec)) sections.set(sec, []);
  sections.get(sec)!.push(entry);
}
---

<BaseLayout>
  <main style="max-width:800px;margin:0 auto;padding:2rem 1.5rem 6rem;">
    <h1 style="color:var(--accent-glow);font-size:2rem;margin-bottom:2rem;">
      设定资料库
    </h1>

    {Array.from(sections.entries()).map(([sec, items]) => (
      <section style="margin-bottom:3rem;">
        <h2 style="color:var(--accent-glow);font-size:1.2rem;margin-bottom:1rem;
          padding-bottom:0.5rem;border-bottom:1px solid var(--border);">
          {sec}
        </h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1rem;">
          {items.map(entry => (
            <div style="background:var(--surface);border:1px solid var(--border);
              border-radius:10px;padding:1.25rem;">
              <h3 style="color:var(--accent);font-size:1rem;margin-bottom:0.4rem;">
                {entry.data.title}
              </h3>
              {entry.data.tags.length > 0 && (
                <div style="margin-bottom:0.6rem;">
                  {entry.data.tags.map(tag => (
                    <span style="display:inline-block;background:rgba(212,165,116,0.12);
                      color:var(--accent);font-size:0.7rem;padding:0.15rem 0.55rem;
                      border-radius:3px;margin-right:0.3rem;">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              {entry.data.summary && (
                <p style="font-size:0.85rem;color:var(--text-muted);line-height:1.7;">
                  {entry.data.summary}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
    ))}

    {entries.length === 0 && (
      <p style="color:var(--text-muted);text-align:center;padding:4rem 0;">
        暂无设定条目
      </p>
    )}
  </main>
</BaseLayout>
```

- [ ] **Step 7: 创建图像资料占位页**

```astro
---
// src/pages/gallery.astro
import BaseLayout from '../layouts/BaseLayout.astro';
---

<BaseLayout>
  <main style="max-width:800px;margin:0 auto;padding:4rem 1.5rem;">
    <h1 style="color:var(--accent-glow);font-size:2rem;margin-bottom:2rem;">
      图像资料
    </h1>
    <p style="color:var(--text-muted);text-align:center;padding:4rem 0;">
      图像画廊 — 待后续实现
    </p>
  </main>
</BaseLayout>
```

- [ ] **Step 8: 验证构建**

```bash
npx astro build
```

预期：无报错，`dist/` 目录下生成所有页面。

- [ ] **Step 9: 提交**

```bash
git add src/pages/
git commit -m "feat: 创建所有页面路由（首页/小作文/主线/设定/画廊）

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>"
```

---

### Task 5: 迁移现有内容到 Markdown

**Files:**
- Create: `content/works/running/born-to-run.md`
- Create: `content/works/running/id-rather-to-sailing.md`
- Create: `content/works/running/ninfa.md`
- Create: `content/works/running/libeslied.md`
- Create: `content/works/夜语兄妹轶事录/口舌之契.md`
- Create: `content/works/夜语兄妹轶事录/灰烬编年.md`
- Create: `content/works/某牧师日志/月亮很好看.md`
- Create: `content/mainstory/星芒之始.md` ~ `决战与新生.md`（8 篇）

- [ ] **Step 1: 迁移小作文 — Born To Run**

从当前 `index.html` 中提取对应的 `<article>` 内容，去掉 HTML 标签，转为纯文本 Markdown。

```markdown
---
title: Born To Run
number: 1
category: running
categoryLabel: 卷一 · Running
---

金黄色的原野上，一只狼正在飞驰。它不知它要往何方，但道路自然地在它眼前延伸，稻谷也顺着它的毛皮分开，空气在它的耳尖拉出一条看不见的线。村庄不见了，远山也不见了，这里就是它的世界。它知道这一片是老马克的，那一片是马库斯的地。它给桑树取名，靠着树干，就像靠着自己熟识已久的老朋友。大地从它的脚掌上涌入了一种力量，这力量在它的身躯里面回荡着，带着一股不可言说的冲动化成一声长长的啸叫。它追着自己的叫声往前奔跑。它看见小溪，闻着水流冲在石头上散发的清清的气味，又学着不知名的蓝绿色小鸟，从一块石头轻巧地跳到另一块石头。毫无疑问，它就是这里的国王。这里的一切似乎因它的存在而有了生机，而它自然是不屑于当这个国王的，它只是在奔跑着——狼生来就是要奔跑的。

我们所说的这只狼名叫赫尔法。这只狼并不总是有机会奔跑。

"大德鲁伊，你是贤者，一定要给我断掉这个事情！我家的地5年前就一直说了，这块地当时是我的呀。不能因为我在这里种了树，就遮挡了隔壁的地，就说这是我的错。我也没有故意要让树往这里长，为什么不能让我种个树？他凭什么修剪我的树？他凭什么剪我的树？他哪里来的权利？天地良心，我作为村庄里的老伙计，几十年来我都为村里做事情，想办法修路、开垦、建房子，哪件事情没有我的参与？我作为一个几十年的荣誉村民，我只是捍卫我自家地的阳光。难道说你们都是沆瀣一气？你们都是一伙的吗？天呐，这里也太黑暗了，我自认为我做的一点都没有错。如果村子里的大家都认为这样，那我至少相信我们的大德鲁伊还是秉持着公道的。我宁可受你们的欺负，撤掉我的荣誉村民称号也好，我只是要一个公道，我只是要一个属于我本来的东西！"

诸如此类的吵架，它已经听过无数遍了。

"汝等何必喧哗，"狼说，"汝等各自立场皆有自己的义理。然如此争执下去将没完没了，不如汝等都退一步，将此处有争议的地方都让出来。如何啊？如果都不愿意让出来，那就继续这样子共有吧。大家都是小朋友，和气一点。"

之类的。人类都是大蠢货——狼在心里早就骂了无数遍了，总是想要去争夺更多利益。

后来，狼骂人的机会越来越少了。渐渐的，人们拥有了更多更好的生计，他们以往所争执的那些事情，似乎都消散在了风里。大家都敞开怀抱躺在大地上，任由狼肆意奔跑。

人类有时候还挺可爱的。在这群人类当中，它最在意一个头顶光环的小孩。他似乎带着一种与生俱来的能力，在狼看来，他也带着一种与生俱来的宿命。不过这宿命是好是坏呢？狼才不关心这些。他总是要当最强的一个，无论是磨练技艺，还是后来学着做那所谓的生意也好，他总是一副和气的外表和所作所为，暗暗地去编织他的计划。

"大蠢货。"狼这样想着。有这么好、这么广阔的天地，不知将自己的心安放在何处才好，他却执着于那一小点，以至于他根本看不见其他的地方。

狼变成了带着精灵特征的少女，踩着雪橇从山顶一跃而下，任由自己投入重力的怀抱。而他却走着最好走的、紧实的雪地，绕过障碍，寻找着适宜加速的机会。他认真地思考着哪里是捷径，力求用完美的动作去契合更优的路线，以更快的速度到达终点——时而在缓坡上蓄力，然后在一个大下坡上冲出直线。狼一直学不会像他那样滑雪，与其说是滑雪，不如说一直都是在玩耍。这里一切都是她的好朋友，在好朋友的身边就应该是肆意和放松的。

每当他的眼睛微眯、认真地看着路线的时候，狼总要争风吃醋般地欢呼，或是肆意妄为地炫耀。或是扬起粉末的浪花，或是击落树梢上的积雪，时而跟在身后，时而绕在身旁，专挑风最猛烈的那一刻，许下比赛的赌约和奖品，事后又总以各种理由赖掉，或是偷换约定。

"喂，输了的人，下次爬山的时候要负责拿装备——"从能被月亮照到的地方开始，穿过黑黑的针叶林，少女这样喊道，她多想一直这样子滑下去呀！

他还是走了。狼早就知道，就像其他孩子一样，他们本就不是同一类人——一个生来就是为了奔跑，一个只是用奔跑的方式游戏。狼也知道，就像其他孩子一样，过不了多久，他也会灰心丧气地回来。

或许不会吧。少女不想管这些事情。她又躺在自己的屋顶上，今晚是一个明亮且多云的晚上，风带着云一边变换着形状一边往后退去。少女坐在瓦片构成的小船上，慢慢地航行。她的心荡漾着、荡漾着，想起来之前听见的一个传言：从这出去的一名冒险者，带着光环，还变成了亡灵。

月亮被轻轻地罩住了，光芒正照着远处的雪山。少女从房顶跳了下来，狼再次开始了奔跑。
```

> **注意**：迁移时去掉 `<span class="char-helfa">` / `<span class="char-faziole">` / `<span class="char-place">` 等标签，角色名暂用纯文本。空行替代 `<div class="scene-divider">* * *</div>`。（V1 不做角色高亮，后续通过 Markdown remark 插件实现。）

- [ ] **Step 2: 迁移其余 6 篇小作文**

同理，从 `index.html` 中提取正文内容。每篇一个 `.md` 文件，放在对应子目录下，frontmatter 的 number 递增。

文件清单：
- `content/works/running/id-rather-to-sailing.md` — number: 2
- `content/works/running/ninfa.md` — number: 3
- `content/works/running/libeslied.md` — number: 4
- `content/works/夜语兄妹轶事录/口舌之契.md` — number: 1, category: 夜语兄妹
- `content/works/夜语兄妹轶事录/灰烬编年.md` — number: 2, category: 夜语兄妹
- `content/works/某牧师日志/月亮很好看.md` — number: 1, category: 某牧师日志

- [ ] **Step 3: 迁移 8 篇主线剧情**

从 `index.html` 中提取主线剧情面板的 8 篇文章。文件名用英文 slug：

- `content/mainstory/stars-beginning.md` — 星芒之始, number: 1
- `content/mainstory/underdark-rescue.md` — 幽暗营救, number: 2
- `content/mainstory/sea-breeze-glowbees.md` — 海风与荧蜂, number: 3
- `content/mainstory/arena-and-oak.md` — 斗技场与橡木, number: 4
- `content/mainstory/hills-old-home.md` — 丘陵旧居, number: 5
- `content/mainstory/lagel-and-docks.md` — 遗产与码头, number: 6
- `content/mainstory/haunted-and-faceless.md` — 鬼屋与无面之神, number: 7
- `content/mainstory/battle-and-rebirth.md` — 决战与新生, number: 8

每篇 frontmatter 示例：

```markdown
---
title: 星芒之始
number: 1
category: main
categoryLabel: 主线剧情
---
```

- [ ] **Step 4: 迁移部分设定条目（代表性示例）**

创建 3-5 个设定 .md 文件作为示例：

```markdown
---
title: 赫尔法
section: 角色
tags: [PC, 精灵, 德鲁伊, 狼形态]
summary: 狼形态的精灵德鲁伊，奥尔蒂塞伊的大德鲁伊，法齐奥利的青梅竹马。
---

正文内容...
```

- [ ] **Step 5: 验证构建**

```bash
npx astro build
npx astro dev
```

预期：`dist/` 生成所有文章页面，`localhost:4321` 可浏览所有文章。

- [ ] **Step 6: 提交**

```bash
git add content/
git commit -m "feat: 迁移现有内容到 Markdown（7 篇小作文 + 8 篇主线）

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>"
```

---

### Task 6: 配置 GitHub Actions 自动部署

**Files:**
- Create: `.github/workflows/deploy.yml`

- [ ] **Step 1: 创建 deploy workflow**

```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npx astro build

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

- [ ] **Step 2: 提交并推送触发首次部署**

```bash
git add .github/workflows/deploy.yml
git commit -m "feat: 配置 GitHub Actions 自动部署到 GitHub Pages

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>"
git push origin main
```

- [ ] **Step 3: 在 GitHub 上启用 Pages**

1. 打开 `https://github.com/WBot-design/StarAcad_DND/settings/pages`
2. Source: **GitHub Actions**
3. 等待 workflow 运行完成
4. 访问 `https://WBot-design.github.io/StarAcad_DND/`

---

### Task 7: 最终验证

- [ ] **Step 1: 本地构建验证**

```bash
npx astro build
```

预期：无报错。

- [ ] **Step 2: 本地开发服务器验证**

```bash
npx astro dev
```

浏览器打开 `http://localhost:4321/StarAcad_DND/`，逐页检查：
- 首页：显示占位内容
- /works/：列出 7 篇小作文，按 category 分组
- /works/running/born-to-run：正文显示正确
- /mainstory/：列出 8 篇主线
- /setting/：显示设定卡片
- /gallery/：显示占位
- 导航栏 5 个链接均正确跳转

- [ ] **Step 3: 检查 GitHub Pages 线上版本**

访问线上 URL，逐页确认与本地一致。

- [ ] **Step 4: 推送所有更改**

```bash
git push origin main
```
