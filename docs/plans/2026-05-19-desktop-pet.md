# Desktop Pet Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a cute cross-platform desktop pet prototype with DeepSeek chat, roleplay prompts, reminders, pomodoro, activity heartbeat, and simple click interactions.

**Architecture:** Use Electron for cross-platform desktop windows and OS integration, React for polished hand-drawn UI panels, and a small main-process service layer for settings, timers, activity tracking, and DeepSeek calls. Keep the pet window lightweight and transparent, with separate renderer views for chat and settings.

**Tech Stack:** Electron, React, TypeScript, Vite, CSS, electron-store, axios.

---

### Task 1: Project Scaffold

**Files:**
- Create: `desktop-pet/package.json`
- Create: `desktop-pet/tsconfig.json`
- Create: `desktop-pet/vite.config.ts`
- Create: `desktop-pet/src/main/main.ts`
- Create: `desktop-pet/src/main/preload.ts`
- Create: `desktop-pet/src/renderer/index.html`
- Create: `desktop-pet/src/renderer/src/App.tsx`
- Create: `desktop-pet/src/renderer/src/main.tsx`
- Create: `desktop-pet/src/renderer/src/styles.css`

**Steps:**
1. Create a Vite + React + Electron project without using a generator, so files stay small and controlled.
2. Add scripts for `dev`, `build`, `start`, and `package`.
3. Run `npm install`.
4. Run `npm run dev` and verify a desktop window opens.

### Task 2: Asset Import

**Files:**
- Copy: `/Users/llllllllllllll/Desktop/主图.png` to `desktop-pet/assets/pet/main.png`
- Copy: `/Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek/files/图片16等分/提醒喝水.png` to `desktop-pet/assets/pet/reminder_water.png`
- Copy available cut images to `desktop-pet/assets/pet/slices/`

**Steps:**
1. Preserve original files.
2. Use imported assets in the renderer through Electron-safe asset paths.
3. Fall back to `main.png` when a state-specific image is missing.

### Task 3: Transparent Pet Window

**Files:**
- Modify: `desktop-pet/src/main/main.ts`
- Modify: `desktop-pet/src/renderer/src/App.tsx`
- Modify: `desktop-pet/src/renderer/src/styles.css`

**Steps:**
1. Create a transparent, frameless, always-on-top pet window.
2. Add drag support through a custom title/drag area.
3. Add compact buttons: chat, reminders, settings, minimize, quit.
4. Add click interaction with short animation and randomized speech bubble.

### Task 4: DeepSeek Chat

**Files:**
- Modify: `desktop-pet/src/main/main.ts`
- Modify: `desktop-pet/src/main/preload.ts`
- Modify: `desktop-pet/src/renderer/src/App.tsx`

**Steps:**
1. Store API key and model settings locally.
2. Provide a roleplay system prompt editor.
3. Send chat messages to DeepSeek's OpenAI-compatible API.
4. Show loading, errors, and assistant responses.

### Task 5: Reminders and Pomodoro

**Files:**
- Modify: `desktop-pet/src/main/main.ts`
- Modify: `desktop-pet/src/renderer/src/App.tsx`

**Steps:**
1. Add pomodoro start/stop with default 25 minutes.
2. Add simple alarm/reminder creation in minutes.
3. Notify renderer when timers complete.
4. Show pet speech and optional system notification.

### Task 6: Activity Heartbeat

**Files:**
- Modify: `desktop-pet/src/main/main.ts`
- Modify: `desktop-pet/src/main/preload.ts`
- Modify: `desktop-pet/src/renderer/src/App.tsx`

**Steps:**
1. Track mouse and keyboard activity from renderer-level events for first prototype.
2. Trigger active or idle messages at randomized intervals.
3. Keep the implementation replaceable with native global hooks later.

### Task 7: Launchers

**Files:**
- Create: `desktop-pet/启动桌宠.command`
- Create: `desktop-pet/启动桌宠.bat`

**Steps:**
1. Add mac launcher that runs `npm run dev` from the project folder.
2. Add Windows launcher for the same behavior.
3. Mark `.command` executable.

### Task 8: Verification

**Steps:**
1. Run `npm run build`.
2. Run `npm run dev`.
3. Open the app and verify visible pet, panel switching, click animation, timer controls, and settings persistence.
4. Document remaining gaps: packaging, true global activity hooks, additional art states.
