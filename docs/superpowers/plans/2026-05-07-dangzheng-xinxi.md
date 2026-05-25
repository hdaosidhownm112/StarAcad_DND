# dangzheng-xinxi Skill 实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 创建党政信息写作辅助 skill，将信息写作技巧、采编方法和报送要求提炼为 AI 可主动应用的写作规则和 6 步工作流程。

**Architecture:** 纯 Markdown skill，两个文件。SKILL.md 为入口（触发条件、规则、工作流），references/ 下存放用户提供的原文全文作为深度参考。

**Tech Stack:** Markdown + YAML frontmatter

---

### Task 1: 创建目录结构

**Files:**
- Create: `.claude/skills/dangzheng-xinxi/` (directory)
- Create: `.claude/skills/dangzheng-xinxi/references/` (directory)

- [ ] **Step 1: 创建目录**

```bash
mkdir -p /Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek/.claude/skills/dangzheng-xinxi/references
```

Expected: 目录创建成功，无错误输出。

---

### Task 2: 写入完整参考手册

**Files:**
- Create: `.claude/skills/dangzheng-xinxi/references/xinxi-xiezuo-wanquan-shouce.md`

- [ ] **Step 1: 写入参考手册文件**

将用户提供的原文全文（信息的含义和作用、写作技巧、采编方法、报送要求）写入 `references/xinxi-xiezuo-wanquan-shouce.md`，保持原文结构，适当用 Markdown 标题层级排版。

文件内容概要：
- 一、信息的含义和作用（什么是信息、基本特征 5 条、具体作用 4 条）
- 二、信息的写作技巧（总体规律、逻辑结构 5 构件、形式结构 4 种、主题提炼与语言风格）
- 三、信息的采编方法（9 种方法）
- 四、信息员投稿注意事项（4 条细节）

- [ ] **Step 2: 验证文件可读**

```bash
wc -l /Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek/.claude/skills/dangzheng-xinxi/references/xinxi-xiezuo-wanquan-shouce.md
```

Expected: 文件行数 > 100，内容完整。

---

### Task 3: 编写 SKILL.md 主文件

**Files:**
- Create: `.claude/skills/dangzheng-xinxi/SKILL.md`

- [ ] **Step 1: 写入 SKILL.md**

SKILL.md 包含以下章节（约 150 行）：

**Frontmatter:**
```yaml
---
name: dangzheng-xinxi
description: 党政信息写作助手。辅助起草和润色党政信息稿（政务信息/党务信息），提供标题、结构、语言等写作规范指导，支持信息采编方法查询。Use when user asks about "党政信息", "政务信息", "党务信息", "信息写作", "信息报送", "信息采编", "写信息", "报信息", or inputs "/信息".
---
```

**正文章节：**

1. **触发条件** — 关键词列表
2. **信息类型与结构公式** — 表格：4 种类型 + 主体结构公式 + 适用场景
3. **标题规范** — 5 种标题类型表 + 4 点要求
4. **结构选择** — 4 种形式结构（倒金字塔/金字塔/并列式/自由式），含特征和适用场景
5. **语言规范** — 「八忌」检查清单 + 语言风格要求
6. **写作工作流程** — 6 步流程图：
   - 第一步：判断信息类型 → 确定结构公式
   - 第二步：草拟标题 → 从 5 种类型选
   - 第三步：写导语（可选）→ 叙述式/概括式/议论式/设问式
   - 第四步：展开主体 → 选结构
   - 第五步：必要的背景交代 + 结尾
   - 第六步：自检（八忌 + 语言精练度）
7. **采编方法速查** — 9 种方法列表
8. **投稿注意事项** — 4 条
9. **与其他 skill 的关系** — gongwen / chinese-writing-check 分工说明

- [ ] **Step 2: 验证文件行数和格式**

```bash
head -5 /Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek/.claude/skills/dangzheng-xinxi/SKILL.md
```

Expected: frontmatter 格式正确（`---` 起止，含 name 和 description）。

---

### Task 4: 验证与收尾

- [ ] **Step 1: 确认所有文件就位**

```bash
find /Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek/.claude/skills/dangzheng-xinxi -type f
```

Expected: 2 个文件 — `SKILL.md` 和 `references/xinxi-xiezuo-wanquan-shouce.md`

- [ ] **Step 2: 确认 SKILL.md 内容完整**

检查 SKILL.md 包含所有必要章节：触发条件、信息类型表、标题规范、结构选择、语言规范（八忌）、工作流程（6 步）、采编方法（9 种）、投稿注意事项。
