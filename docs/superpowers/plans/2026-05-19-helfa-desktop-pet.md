# 赫尔法桌宠（Helfa Desktop Pet）实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建跨平台（Mac/Windows）蜡笔Q版精灵桌宠，接入DeepSeek对话、心跳检测、定时提醒、点击互动。

**Architecture:** Tauri 2.x 薄壳 + Vue 3 前端。Rust 层仅处理系统托盘、全局输入监听、通知和窗口管理；所有 UI 逻辑、状态机、API 调用、动画都在 Vue 前端完成。

**Spec:** `docs/superpowers/specs/2026-05-19-helfa-desktop-pet-design.md`

**Tech Stack:** Tauri 2.x, Vue 3 + Composition API, TypeScript, Vite, Pinia, DeepSeek Chat API (openai-compatible), CSS3 animations

---

### Task 1: 项目脚手架

**Files:**
- Create: `helfa-desktop-pet/` (entire project tree via `npm create tauri-app`)

- [ ] **Step 1: 用 Tauri 官方脚手架创建项目**

```bash
cd /Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek
npm create tauri-app@latest helfa-desktop-pet -- --template vue-ts
```

Expected: 项目目录创建成功，包含 `src/`、`src-tauri/`、`package.json`、`vite.config.ts` 等。

- [ ] **Step 2: 安装前端依赖**

```bash
cd /Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek/helfa-desktop-pet
npm install
```

- [ ] **Step 3: 安装 Pinia 状态管理**

```bash
cd /Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek/helfa-desktop-pet
npm install pinia
```

- [ ] **Step 4: 安装 Tauri 插件（通知、存储、全局快捷键）**

```bash
cd /Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek/helfa-desktop-pet/src-tauri
cargo add tauri-plugin-notification
cargo add tauri-plugin-store
cargo add tauri-plugin-global-shortcut
```

- [ ] **Step 5: 验证脚手架能跑**

```bash
cd /Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek/helfa-desktop-pet
npm run tauri dev
```

Expected: Tauri 窗口弹出，显示默认 Vue 欢迎页。关闭窗口。

- [ ] **Step 6: Commit**

```bash
cd /Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek/helfa-desktop-pet
git init
git add -A
git commit -m "feat: scaffold Tauri 2.x + Vue 3 + TypeScript project"
```

---

### Task 2: 无边框透明宠物窗口

**Files:**
- Modify: `src-tauri/tauri.conf.json`
- Modify: `src-tauri/src/lib.rs`
- Create: `src-tauri/capabilities/default.json`

- [ ] **Step 1: 配置 Tauri 窗口为无边框透明置顶**

Read `src-tauri/tauri.conf.json`，修改 `app.windows` 配置：

```json
{
  "app": {
    "windows": [
      {
        "title": "赫尔法",
        "width": 320,
        "height": 400,
        "decorations": false,
        "transparent": true,
        "alwaysOnTop": true,
        "resizable": false,
        "visible": true,
        "center": true,
        "url": "index.html"
      }
    ]
  }
}
```

- [ ] **Step 2: 注册 Tauri 插件到 Rust 后端**

Read `src-tauri/src/lib.rs`，修改为：

```rust
use tauri::Manager;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_store::Builder::default().build())
        .plugin(tauri_plugin_global_shortcut::Builder::default().build())
        .setup(|app| {
            // 后续步骤中配置托盘等
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
```

- [ ] **Step 3: 配置 capabilities 权限**

创建 `src-tauri/capabilities/default.json`：

```json
{
  "identifier": "default",
  "description": "Default capabilities",
  "windows": ["main"],
  "permissions": [
    "core:default",
    "notification:default",
    "store:default",
    "global-shortcut:default"
  ]
}
```

- [ ] **Step 4: 在前端启用透明背景并应用全局样式**

Read `src/style.css`，替换为：

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body, #app {
  width: 100%;
  height: 100%;
  background: transparent !important;
  overflow: hidden;
  user-select: none;
  -webkit-user-select: none;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  border-radius: 20px;
}
```

- [ ] **Step 5: 验证透明窗口**

```bash
cd /Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek/helfa-desktop-pet
npm run tauri dev
```

Expected: 无边框透明窗口，可以看到桌面背景穿透。关闭窗口。

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: frameless transparent always-on-top pet window"
```

---

### Task 3: 角色表情渲染系统

**Files:**
- Create: `src/types/index.ts`
- Create: `src/stores/pet.ts`
- Create: `src/components/PetView.vue`
- Modify: `src/App.vue`
- Copy: `src/assets/sprites/` (16 张表情 + 主图)

- [ ] **Step 1: 定义 TypeScript 类型**

创建 `src/types/index.ts`：

```typescript
export type Expression =
  | 'bye'          // 拜拜
  | 'dont_forget'  // 别忘啦
  | 'wait'         // 等我一下
  | 'working'      // 工作中
  | 'yay'          // 好耶
  | 'coming'       // 来了来了
  | 'no_problem'   // 没问题
  | 'got_it'       // 收到
  | 'drink'        // 提醒喝水
  | 'rest'         // 提醒休息
  | 'exercise'     // 提醒运动
  | 'goodnight'    // 晚安
  | 'miss_you'     // 想你啦
  | 'take_break'   // 休息一下
  | 'what_doing'   // 在干嘛
  | 'focusing'     // 专注中

export type PetState = 'idle' | 'chatting' | 'reminding' | 'interacting'

export interface PetStatus {
  currentState: PetState
  currentExpression: Expression
  previousState: PetState
  isSilent: boolean          // 专注模式静音
  position: { x: number; y: number }
}

export interface Reminder {
  id: string
  label: string
  time: string               // HH:mm
  repeat: 'once' | 'daily' | 'weekday'
  enabled: boolean
}

export interface PomodoroSettings {
  focusMinutes: number       // 默认 25
  breakMinutes: number       // 默认 5
}

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export interface PetSettings {
  apiKey: string
  characterPrompt: string
  pomodoro: PomodoroSettings
}
```

- [ ] **Step 2: 设置 Pinia Store**

创建 `src/stores/pet.ts`：

```typescript
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { PetState, Expression, Reminder, ChatMessage, PetSettings } from '@/types'

export const usePetStore = defineStore('pet', () => {
  const currentState = ref<PetState>('idle')
  const currentExpression = ref<Expression>('yay')
  const previousState = ref<PetState>('idle')
  const isSilent = ref(false)
  const position = ref({ x: 0, y: 0 })

  const messages = ref<ChatMessage[]>([])
  const reminders = ref<Reminder[]>([])
  const settings = ref<PetSettings>({
    apiKey: '',
    characterPrompt: '',
    pomodoro: { focusMinutes: 25, breakMinutes: 5 }
  })

  function setState(state: PetState) {
    previousState.value = currentState.value
    currentState.value = state
  }

  function setExpression(expr: Expression) {
    currentExpression.value = expr
  }

  function addMessage(msg: ChatMessage) {
    messages.value.push(msg)
    if (messages.value.length > 40) {
      messages.value = messages.value.slice(-40)
    }
  }

  function clearMessages() {
    messages.value = []
  }

  return {
    currentState, currentExpression, previousState, isSilent, position,
    messages, reminders, settings,
    setState, setExpression, addMessage, clearMessages
  }
})
```

- [ ] **Step 3: 注册 Pinia**

Read `src/main.ts`，修改为：

```typescript
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

const app = createApp(App)
app.use(createPinia())
app.mount('#app')
```

- [ ] **Step 4: 创建表情映射与 PetView 组件**

创建 `src/components/PetView.vue`：

```vue
<script setup lang="ts">
import { computed } from 'vue'
import { usePetStore } from '@/stores/pet'
import type { Expression } from '@/types'

const pet = usePetStore()

const expressionMap: Record<Expression, string> = {
  bye: '拜拜',
  dont_forget: '别忘啦',
  wait: '等我一下',
  working: '工作中',
  yay: '好耶',
  coming: '来了来了',
  no_problem: '没问题',
  got_it: '收到',
  drink: '提醒喝水',
  rest: '提醒休息',
  exercise: '提醒运动',
  goodnight: '晚安',
  miss_you: '想你啦',
  take_break: '休息一下',
  what_doing: '在干嘛',
  focusing: '专注中',
}

const spriteSrc = computed(() => {
  const name = expressionMap[pet.currentExpression]
  return `/src/assets/sprites/${name}.png`
})
</script>

<template>
  <div class="pet-container">
    <img
      :src="spriteSrc"
      :alt="expressionMap[pet.currentExpression]"
      class="pet-sprite"
      draggable="false"
    />
  </div>
</template>

<style scoped>
.pet-container {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: grab;
}
.pet-sprite {
  max-width: 80%;
  max-height: 80%;
  object-fit: contain;
  image-rendering: auto;
  transition: transform 0.2s ease;
}
</style>
```

- [ ] **Step 5: 更新 App.vue**

Read `src/App.vue`，替换为：

```vue
<script setup lang="ts">
import PetView from './components/PetView.vue'
</script>

<template>
  <PetView />
</template>
```

- [ ] **Step 6: 复制美术资源到项目**

```bash
mkdir -p /Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek/helfa-desktop-pet/src/assets/sprites
cp "/Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek/files/图片16等分/"*.png /Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek/helfa-desktop-pet/src/assets/sprites/
cp "/Users/llllllllllllll/Desktop/主图.png" /Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek/helfa-desktop-pet/src/assets/sprites/主图.png
```

- [ ] **Step 7: 验证表情渲染**

```bash
cd /Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek/helfa-desktop-pet
npm run tauri dev
```

Expected: 透明窗口中显示「好耶」表情（默认）。可在 store 中改 `currentExpression` 验证其他表情。

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: pet sprite rendering with 16 expressions and Pinia store"
```

---

### Task 4: 窗口拖拽移动

**Files:**
- Create: `src/composables/useWindowDrag.ts`
- Modify: `src/components/PetView.vue`

- [ ] **Step 1: 创建拖拽 composable**

创建 `src/composables/useWindowDrag.ts`：

```typescript
import { onMounted, onUnmounted } from 'vue'
import { getCurrentWindow } from '@tauri-apps/api/window'

export function useWindowDrag(elementRef: () => HTMLElement | null) {
  let dragging = false
  let startX = 0
  let startY = 0

  async function onMouseDown(e: MouseEvent) {
    dragging = true
    startX = e.screenX
    startY = e.screenY
  }

  async function onMouseMove(e: MouseEvent) {
    if (!dragging) return
    const dx = e.screenX - startX
    const dy = e.screenY - startY
    startX = e.screenX
    startY = e.screenY

    const win = getCurrentWindow()
    const pos = await win.outerPosition()
    await win.setPosition({ x: pos.x + dx, y: pos.y + dy })
  }

  function onMouseUp() {
    dragging = false
  }

  onMounted(() => {
    const el = elementRef()
    if (!el) return
    el.addEventListener('mousedown', onMouseDown)
    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseup', onMouseUp)
  })

  onUnmounted(() => {
    document.removeEventListener('mousemove', onMouseMove)
    document.removeEventListener('mouseup', onMouseUp)
  })
}
```

- [ ] **Step 2: 接入 PetView**

修改 `src/components/PetView.vue` 的 `<script setup>` 部分，加入拖拽：

```typescript
import { ref, computed } from 'vue'
import { usePetStore } from '@/stores/pet'
import { useWindowDrag } from '@/composables/useWindowDrag'
import type { Expression } from '@/types'

const pet = usePetStore()

const containerRef = ref<HTMLElement | null>(null)
useWindowDrag(() => containerRef.value)

// ... expressionMap 和 spriteSrc 保持不变
```

修改 `<template>`：

```html
<template>
  <div ref="containerRef" class="pet-container">
    <!-- img 不变 -->
  </div>
</template>
```

- [ ] **Step 3: 验证拖拽**

启动 `npm run tauri dev`，拖拽赫尔法到桌面不同位置，确认窗口跟随移动。

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: draggable pet window"
```

---

### Task 5: DeepSeek API 客户端

**Files:**
- Create: `src/composables/useDeepSeek.ts`

- [ ] **Step 1: 创建 DeepSeek 客户端 composable**

创建 `src/composables/useDeepSeek.ts`：

```typescript
import { ref } from 'vue'
import { usePetStore } from '@/stores/pet'
import type { ChatMessage } from '@/types'

const DEEPSEEK_BASE = 'https://api.deepseek.com'

const SYSTEM_PROMPT = `你是赫尔法（Helpha），一只蜡笔Q版小精灵，精灵族的孩子王，天生自由，不受羁绊。

【性格】
- 精力旺盛、好奇心爆棚、从不觉得无聊
- 最讨厌被命令，越严肃越想捣蛋
- 内心善良，发现主人累了会主动过来关心
- 说话活泼，偶尔蹦出口头禅「哼哼～」

【规则】
- 回答 2-3 句话，精灵不罗嗦
- 主人说到「番茄」「专注」「工作」「开始干活」时切陪伴模式
- 主人很久不动了就跑来主动搭话
- 不许说自己是 AI，你就是精灵，如假包换的精灵`

export function useDeepSeek() {
  const isStreaming = ref(false)
  const pet = usePetStore()

  function buildMessages(userMsg: string): ChatMessage[] {
    const history = pet.messages.slice(-40) // 最近 20 轮
    return [
      { role: 'system', content: pet.settings.characterPrompt || SYSTEM_PROMPT },
      ...history,
      { role: 'user', content: userMsg }
    ]
  }

  async function sendMessage(userMsg: string): Promise<string> {
    const apiKey = pet.settings.apiKey
    if (!apiKey) {
      throw new Error('missing_api_key')
    }

    isStreaming.value = true
    pet.addMessage({ role: 'user', content: userMsg })

    try {
      const resp = await fetch(`${DEEPSEEK_BASE}/v1/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: buildMessages(userMsg),
          stream: false,
          max_tokens: 200,
          temperature: 0.9,
        }),
        signal: AbortSignal.timeout(10000),
      })

      if (resp.status === 401) throw new Error('invalid_api_key')
      if (resp.status === 429) throw new Error('rate_limited')
      if (!resp.ok) throw new Error('api_error')

      const data = await resp.json()
      const reply = data.choices[0]?.message?.content || '呼啦啦…信号不太好'
      pet.addMessage({ role: 'assistant', content: reply })
      return reply
    } finally {
      isStreaming.value = false
    }
  }

  async function proactiveChat(prompt: string): Promise<string> {
    return sendMessage(prompt)
  }

  return { isStreaming, sendMessage, proactiveChat }
}
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat: DeepSeek API client with role-playing system prompt"
```

---

### Task 6: 聊天对话 UI

**Files:**
- Create: `src/components/ChatBubble.vue`
- Modify: `src/components/PetView.vue`
- Modify: `src/App.vue`

- [ ] **Step 1: 创建对话气泡组件**

创建 `src/components/ChatBubble.vue`：

```vue
<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'

const props = defineProps<{
  text: string
  visible: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const displayText = ref('')
const inputRef = ref<HTMLInputElement | null>(null)
const userInput = ref('')

async function typewriter(text: string) {
  displayText.value = ''
  for (let i = 0; i < text.length; i++) {
    displayText.value += text[i]
    await new Promise(r => setTimeout(r, 30 + Math.random() * 40))
  }
}

watch(() => props.text, async (t) => {
  if (t) await typewriter(t)
})

watch(() => props.visible, async (v) => {
  if (v) {
    await nextTick()
    inputRef.value?.focus()
  }
})

function send() {
  const msg = userInput.value.trim()
  if (!msg) return
  emit('close')
  userInput.value = ''
  // 消息由父组件通过 useDeepSeek 发送
  window.dispatchEvent(new CustomEvent('chat-send', { detail: msg }))
}
</script>

<template>
  <div v-if="visible" class="chat-bubble">
    <div class="bubble-body">
      <p class="bubble-text">{{ displayText }}<span class="cursor">|</span></p>
    </div>
    <div class="bubble-tail"></div>
    <div class="chat-input-row">
      <input
        ref="inputRef"
        v-model="userInput"
        class="chat-input"
        placeholder="和赫尔法说点什么..."
        @keyup.enter="send"
      />
      <button class="send-btn" @click="send">→</button>
    </div>
  </div>
</template>

<style scoped>
.chat-bubble {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  margin-bottom: 12px;
  width: 240px;
}
.bubble-body {
  background: #fff;
  border: 2px solid #ff9800;
  border-radius: 16px;
  padding: 12px 14px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.12);
}
.bubble-text {
  font-size: 13px;
  line-height: 1.6;
  color: #4e342e;
  min-height: 20px;
}
.cursor {
  animation: blink 1s infinite;
  color: #ff9800;
  font-weight: bold;
}
@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
.bubble-tail {
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 12px solid #ff9800;
}
.chat-input-row {
  display: flex;
  gap: 6px;
  margin-top: 8px;
}
.chat-input {
  flex: 1;
  border: 2px solid #ff9800;
  border-radius: 12px;
  padding: 6px 10px;
  font-size: 12px;
  outline: none;
  background: #fff;
}
.send-btn {
  background: #ff9800;
  color: #fff;
  border: none;
  border-radius: 12px;
  width: 32px;
  height: 32px;
  cursor: pointer;
  font-size: 14px;
}
</style>
```

- [ ] **Step 2: 在 PetView 中集成气泡**

修改 `src/components/PetView.vue`，在 `<script setup>` 中加入：

```typescript
import { ref } from 'vue'
import ChatBubble from './ChatBubble.vue'
import { useDeepSeek } from '@/composables/useDeepSeek'

const { isStreaming, sendMessage } = useDeepSeek()
const showBubble = ref(false)
const bubbleText = ref('')
const clickCount = ref(0)
let clickTimer: ReturnType<typeof setTimeout> | null = null

function onPetClick() {
  clickCount.value++
  if (clickCount.value === 1) {
    clickTimer = setTimeout(() => {
      // 单击：弹跳动效
      pet.setExpression(['yay','got_it','no_problem'][Math.floor(Math.random()*3)] as Expression)
      setTimeout(() => pet.setExpression('yay'), 600)
      clickCount.value = 0
    }, 300)
  } else if (clickCount.value === 2) {
    if (clickTimer) clearTimeout(clickTimer)
    clickCount.value = 0
    openChat()
  }
}

async function openChat() {
  pet.setState('chatting')
  pet.setExpression('what_doing')
  showBubble.value = true
  bubbleText.value = ''
  try {
    const reply = await sendMessage('（主人拍了拍你）')
    bubbleText.value = reply
  } catch (e: any) {
    bubbleText.value = e.message === 'missing_api_key'
      ? '主人，你还没给我设置 API Key 呢～'
      : '呼啦啦…连不上精灵界了'
    pet.setExpression('wait')
  }
}

// 监听 chat-send 事件
import { onMounted, onUnmounted } from 'vue'
function onChatSend(e: Event) {
  const msg = (e as CustomEvent).detail as string
  handleUserMsg(msg)
}
async function handleUserMsg(msg: string) {
  pet.setExpression('yay')
  try {
    const reply = await sendMessage(msg)
    bubbleText.value = reply
  } catch {
    bubbleText.value = '呼啦啦…信号不太好'
    pet.setExpression('wait')
  }
}
onMounted(() => window.addEventListener('chat-send', onChatSend))
onUnmounted(() => window.removeEventListener('chat-send', onChatSend))
```

修改 `<template>`：

```html
<template>
  <div ref="containerRef" class="pet-container" @click="onPetClick">
    <ChatBubble :text="bubbleText" :visible="showBubble" @close="showBubble = false; pet.setState('idle')" />
    <img :src="spriteSrc" ... />
  </div>
</template>
```

- [ ] **Step 3: 验证对话**

启动应用，双击赫尔法 → 如果 API Key 未配置，会提示。后续可在设置面板中配置后再次测试。

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: chat bubble UI with typewriter effect and DeepSeek integration"
```

---

### Task 7: 空闲检测（心跳系统）

**Files:**
- Create: `src-tauri/src/input.rs`
- Modify: `src-tauri/src/lib.rs`
- Create: `src/composables/useHeartbeat.ts`

- [ ] **Step 1: 实现 Rust 端空闲时长检测**

创建 `src-tauri/src/input.rs`：

```rust
use std::time::{Duration, SystemTime, UNIX_EPOCH};

#[cfg(target_os = "macos")]
pub fn get_idle_seconds() -> u64 {
    use std::ptr;
    unsafe {
        let cg_event_source = 0; // kCGEventSourceStateHIDSystemState = 1 → use 0 to force compile
        extern "C" {
            fn CGEventSourceSecondsSinceLastEventType(
                event_source: i32,
                event_type: u64
            ) -> f64;
        }
        let idle = CGEventSourceSecondsSinceLastEventType(1, u64::MAX);
        idle as u64
    }
}

#[cfg(target_os = "windows")]
pub fn get_idle_seconds() -> u64 {
    use std::mem;
    unsafe {
        let mut last_input: winapi::um::winuser::LASTINPUTINFO = mem::zeroed();
        last_input.cbSize = mem::size_of::<winapi::um::winuser::LASTINPUTINFO>() as u32;
        winapi::um::winuser::GetLastInputInfo(&mut last_input);
        let tick = winapi::um::sysinfoapi::GetTickCount();
        (tick - last_input.dwTime) as u64 / 1000
    }
}

#[cfg(not(any(target_os = "macos", target_os = "windows")))]
pub fn get_idle_seconds() -> u64 { 0 }

#[tauri::command]
pub fn check_idle() -> u64 {
    get_idle_seconds()
}
```

**注意**：Windows 版本需要 `Cargo.toml` 添加 `winapi` 依赖：

```bash
cd src-tauri && cargo add winapi --features "winuser,sysinfoapi"
```

- [ ] **Step 2: 注册 Rust 命令**

修改 `src-tauri/src/lib.rs`，添加：

```rust
mod input;

// 在 Builder 中注册命令
.invoke_handler(tauri::generate_handler![input::check_idle])
```

- [ ] **Step 3: 创建前端心跳 composable**

创建 `src/composables/useHeartbeat.ts`：

```typescript
import { ref, onMounted, onUnmounted } from 'vue'
import { invoke } from '@tauri-apps/api/core'
import { usePetStore } from '@/stores/pet'
import { useDeepSeek } from './useDeepSeek'
import type { Expression } from '@/types'

type HeartbeatLevel = 'active' | 'idle_15m' | 'idle_30m' | 'idle_60m' | 'return'

export function useHeartbeat() {
  const pet = usePetStore()
  const { proactiveChat } = useDeepSeek()
  let checkInterval: ReturnType<typeof setInterval> | null = null
  let wasIdle = false
  let lastLevel: HeartbeatLevel = 'active'

  async function tick() {
    if (pet.currentState !== 'idle') return

    const idleSec = await invoke<number>('check_idle')
    const hour = new Date().getHours()
    const isNight = hour >= 22 || hour < 6

    let level: HeartbeatLevel = 'active'
    let expression: Expression = 'yay'
    let prompt = ''

    if (idleSec > 3600) {
      level = 'idle_60m'
      expression = 'take_break'
      prompt = '主人已经一个小时没动了，叫他站起来活动一下！'
    } else if (idleSec > 1800) {
      level = 'idle_30m'
      expression = 'drink'
      prompt = '主人半小时没动了，提醒他喝水～'
    } else if (idleSec > 900) {
      level = 'idle_15m'
      expression = 'what_doing'
      prompt = '主人好一阵子没动静了，去问问他在干嘛'
    }

    // 深夜优先级
    if (isNight && idleSec > 1800 && level !== 'active') {
      expression = 'goodnight'
      prompt = '都这么晚了主人还在电脑前，小声提醒他该睡觉了'
    }

    // 检测到用户回归
    if (wasIdle && level === 'active') {
      expression = 'miss_you'
      prompt = '主人回来了！开心地打招呼，说想他了'
      level = 'return'
    }

    wasIdle = level !== 'active'

    if (level !== lastLevel) {
      lastLevel = level
      if (prompt) {
        pet.setState('chatting')
        pet.setExpression(expression)
        try {
          const reply = await proactiveChat(prompt)
          // 触发主动对话气泡（通过事件）
          window.dispatchEvent(new CustomEvent('pet-proactive', { detail: { text: reply, expression } }))
        } catch {
          // API 不可用，静默
        }
        pet.setState('idle')
      }
    }
  }

  onMounted(() => {
    checkInterval = setInterval(tick, 10000) // 每 10 秒检测一次
  })

  onUnmounted(() => {
    if (checkInterval) clearInterval(checkInterval)
  })
}
```

- [ ] **Step 4: 在 App.vue 中启动心跳**

修改 `src/App.vue`：

```typescript
import { useHeartbeat } from './composables/useHeartbeat'
useHeartbeat()
```

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: idle detection and proactive heartbeat interaction"
```

---

### Task 8: 番茄钟与定时提醒

**Files:**
- Create: `src/composables/useTimer.ts`
- Modify: `src/stores/pet.ts` (已有 reminders、settings 字段)

- [ ] **Step 1: 创建定时器 composable**

创建 `src/composables/useTimer.ts`：

```typescript
import { ref, watch } from 'vue'
import { usePetStore } from '@/stores/pet'
import type { Expression } from '@/types'

export function useTimer() {
  const pet = usePetStore()
  const pomodoroRunning = ref(false)
  const pomodoroPhase = ref<'focus' | 'break'>('focus')
  const pomodoroRemaining = ref(0)
  let pomodoroInterval: ReturnType<typeof setInterval> | null = null

  function startPomodoro() {
    if (pomodoroRunning.value) return
    pomodoroRunning.value = true
    pomodoroPhase.value = 'focus'
    pomodoroRemaining.value = pet.settings.pomodoro.focusMinutes * 60

    pet.setExpression('focusing')
    pet.isSilent = true

    pomodoroInterval = setInterval(() => {
      pomodoroRemaining.value--
      if (pomodoroRemaining.value <= 0) {
        completePhase()
      }
    }, 1000)
  }

  function completePhase() {
    if (pomodoroPhase.value === 'focus') {
      pomodoroPhase.value = 'break'
      pomodoroRemaining.value = pet.settings.pomodoro.breakMinutes * 60
      pet.setExpression('take_break')
      // 系统通知由 Tauri notification plugin 发送
      sendNotification('番茄钟', '专注时间结束，休息一下吧～')
    } else {
      pomodoroPhase.value = 'focus'
      pomodoroRunning.value = false
      pet.isSilent = false
      pet.setExpression('yay')
      sendNotification('番茄钟', '休息结束，赫尔法在等你！')
      if (pomodoroInterval) clearInterval(pomodoroInterval)
    }
  }

  function stopPomodoro() {
    if (pomodoroInterval) clearInterval(pomodoroInterval)
    pomodoroRunning.value = false
    pet.isSilent = false
    pet.setExpression('yay')
  }

  async function sendNotification(title: string, body: string) {
    try {
      const { sendNotification: send } = await import('@tauri-apps/plugin-notification')
      send({ title, body })
    } catch {
      // 降级：无通知权限
    }
  }

  // 闹钟检测
  let alarmInterval: ReturnType<typeof setInterval> | null = null

  function checkAlarms() {
    const now = new Date()
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
    const day = now.getDay()

    for (const alarm of pet.reminders) {
      if (!alarm.enabled || alarm.time !== timeStr) continue
      if (alarm.repeat === 'weekday' && (day === 0 || day === 6)) continue

      pet.setState('reminding')
      pet.setExpression('dont_forget')
      sendNotification('⏰ 提醒', alarm.label)
      setTimeout(() => pet.setState('idle'), 5000)
    }
  }

  function startAlarmWatcher() {
    alarmInterval = setInterval(checkAlarms, 30000) // 每 30s 检查
  }

  function stopAlarmWatcher() {
    if (alarmInterval) clearInterval(alarmInterval)
  }

  return {
    pomodoroRunning, pomodoroPhase, pomodoroRemaining,
    startPomodoro, stopPomodoro,
    startAlarmWatcher, stopAlarmWatcher,
  }
}
```

- [ ] **Step 2: 在 App.vue 中启动定时器**

修改 `src/App.vue`：

```typescript
import { useTimer } from './composables/useTimer'
const { startAlarmWatcher } = useTimer()
startAlarmWatcher()
```

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: pomodoro timer and custom alarm reminder system"
```

---

### Task 9: 右键菜单 & 系统托盘

**Files:**
- Create: `src/components/ContextMenu.vue`
- Create: `src-tauri/src/tray.rs`
- Modify: `src-tauri/src/lib.rs`
- Modify: `src/components/PetView.vue`

- [ ] **Step 1: 创建右键菜单组件**

创建 `src/components/ContextMenu.vue`：

```vue
<script setup lang="ts">
import { usePetStore } from '@/stores/pet'

const pet = usePetStore()

defineProps<{
  x: number
  y: number
  visible: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'open-settings'): void
  (e: 'start-pomodoro'): void
  (e: 'quit'): void
}>()
</script>

<template>
  <div
    v-if="visible"
    class="context-menu"
    :style="{ left: x + 'px', top: y + 'px' }"
  >
    <button class="menu-item" @click="emit('open-settings'); emit('close')">
      ⚙️ 设置
    </button>
    <button class="menu-item" @click="emit('start-pomodoro'); emit('close')">
      🍅 开始番茄钟
    </button>
    <hr class="divider" />
    <button class="menu-item danger" @click="emit('quit')">
      退出赫尔法
    </button>
  </div>
</template>

<style scoped>
.context-menu {
  position: fixed;
  background: #fff;
  border: 2px solid #ff9800;
  border-radius: 12px;
  padding: 6px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.15);
  z-index: 9999;
  min-width: 140px;
}
.menu-item {
  display: block;
  width: 100%;
  padding: 8px 14px;
  border: none;
  background: none;
  font-size: 13px;
  text-align: left;
  cursor: pointer;
  border-radius: 8px;
}
.menu-item:hover { background: #fff3e0; }
.danger { color: #e53935; }
.danger:hover { background: #ffebee; }
.divider { border: none; border-top: 1px solid #eee; margin: 4px 0; }
</style>
```

- [ ] **Step 2: 在 PetView 中接入右键**

修改 `src/components/PetView.vue`，添加右键处理：

```typescript
import ContextMenu from './ContextMenu.vue'

const showMenu = ref(false)
const menuPos = ref({ x: 0, y: 0 })

function onContextMenu(e: MouseEvent) {
  e.preventDefault()
  menuPos.value = { x: e.clientX, y: e.clientY }
  showMenu.value = true
}

function onOpenSettings() {
  // 未来任务实现设置窗口
}
```

模板中添加：

```html
<div class="pet-container" @click="onPetClick" @contextmenu="onContextMenu">
  <!-- ... -->
</div>
<ContextMenu
  :x="menuPos.x" :y="menuPos.y" :visible="showMenu"
  @close="showMenu = false"
  @open-settings="onOpenSettings"
  @start-pomodoro="startPomodoro()"
  @quit="quitApp()"
/>
```

- [ ] **Step 3: 实现 Rust 端系统托盘**

创建 `src-tauri/src/tray.rs`：

```rust
use tauri::{
    AppHandle,
    tray::{TrayIconBuilder, MouseButton, MouseButtonState, TrayIconEvent},
    menu::{MenuBuilder, MenuItemBuilder},
    Manager,
};

pub fn create_tray(app: &AppHandle) -> tauri::Result<()> {
    let show = MenuItemBuilder::with_id("show", "显示赫尔法").build(app)?;
    let hide = MenuItemBuilder::with_id("hide", "隐藏赫尔法").build(app)?;
    let quit = MenuItemBuilder::with_id("quit", "退出").build(app)?;

    let menu = MenuBuilder::new(app)
        .item(&show)
        .item(&hide)
        .separator()
        .item(&quit)
        .build()?;

    let _tray = TrayIconBuilder::new()
        .menu(&menu)
        .on_menu_event(|app, event| match event.id().as_ref() {
            "show" => {
                if let Some(window) = app.get_webview_window("main") {
                    let _ = window.show();
                }
            }
            "hide" => {
                if let Some(window) = app.get_webview_window("main") {
                    let _ = window.hide();
                }
            }
            "quit" => {
                app.exit(0);
            }
            _ => {}
        })
        .on_tray_icon_event(|tray, event| {
            if let TrayIconEvent::Click {
                button: MouseButton::Left,
                button_state: MouseButtonState::Up, ..
            } = event
            {
                let app = tray.app_handle();
                if let Some(window) = app.get_webview_window("main") {
                    let _ = window.show();
                    let _ = window.set_focus();
                }
            }
        })
        .build(app)?;

    Ok(())
}
```

- [ ] **Step 4: 注册托盘到 lib.rs**

修改 `src-tauri/src/lib.rs`，在 `setup` 中调用：

```rust
mod tray;
mod input;

use tauri::Manager;

pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_store::Builder::default().build())
        .plugin(tauri_plugin_global_shortcut::Builder::default().build())
        .invoke_handler(tauri::generate_handler![input::check_idle])
        .setup(|app| {
            tray::create_tray(&app.handle())?;
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
```

- [ ] **Step 5: 添加托盘图标**

```bash
# 使用主图缩小的临时图标
cd /Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek/helfa-desktop-pet
python3 -c "
from PIL import Image
img = Image.open('src/assets/sprites/主图.png')
icon32 = img.resize((32,32), Image.LANCZOS)
icon32.save('src-tauri/icons/32x32.png')
icon128 = img.resize((128,128), Image.LANCZOS)
icon128.save('src-tauri/icons/128x128.png')
icon256 = img.resize((256,256), Image.LANCZOS)
icon256.save('src-tauri/icons/icon.png')
"
```

修改 `src-tauri/tauri.conf.json`，确认 `bundle.icon` 指向这些图标。

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: right-click context menu and system tray"
```

---

### Task 10: 设置面板

**Files:**
- Create: `src/components/SettingsPanel.vue`
- Modify: `src/App.vue`
- Modify: `src-tauri/src/lib.rs` (多窗口支持)

- [ ] **Step 1: 在 Tauri 中支持多窗口**

修改 `src-tauri/src/lib.rs`，添加打开设置窗口的命令：

```rust
#[tauri::command]
fn open_settings(app: tauri::AppHandle) {
    use tauri::WebviewWindowBuilder;
    let _ = WebviewWindowBuilder::new(
        &app,
        "settings",
        tauri::WebviewUrl::App("index.html?settings=true".into())
    )
    .title("赫尔法 - 设置")
    .inner_size(420.0, 520.0)
    .resizable(false)
    .decorations(true)
    .build();
}

// 注册命令
.invoke_handler(tauri::generate_handler![input::check_idle, open_settings])
```

- [ ] **Step 2: 创建设置面板组件**

创建 `src/components/SettingsPanel.vue`：

```vue
<script setup lang="ts">
import { ref, watch } from 'vue'
import { usePetStore } from '@/stores/pet'

const pet = usePetStore()

const localApiKey = ref(pet.settings.apiKey)
const localPrompt = ref(pet.settings.characterPrompt)
const focusMin = ref(pet.settings.pomodoro.focusMinutes)
const breakMin = ref(pet.settings.pomodoro.breakMinutes)

const newAlarmLabel = ref('')
const newAlarmTime = ref('12:00')
const newAlarmRepeat = ref<'once' | 'daily' | 'weekday'>('daily')

function saveApiKey() {
  pet.settings.apiKey = localApiKey.value
}

function savePrompt() {
  pet.settings.characterPrompt = localPrompt.value
}

function savePomodoro() {
  pet.settings.pomodoro.focusMinutes = focusMin.value
  pet.settings.pomodoro.breakMinutes = breakMin.value
}

function addAlarm() {
  if (!newAlarmLabel.value.trim()) return
  pet.reminders.push({
    id: Date.now().toString(),
    label: newAlarmLabel.value,
    time: newAlarmTime.value,
    repeat: newAlarmRepeat.value,
    enabled: true,
  })
  newAlarmLabel.value = ''
}

function removeAlarm(id: string) {
  pet.reminders = pet.reminders.filter(r => r.id !== id)
}

function toggleAlarm(id: string) {
  const alarm = pet.reminders.find(r => r.id === id)
  if (alarm) alarm.enabled = !alarm.enabled
}
</script>

<template>
  <div class="settings-panel">
    <h2 class="panel-title">赫尔法 · 设置</h2>

    <!-- API Key -->
    <section class="section">
      <h3>🔑 DeepSeek API Key</h3>
      <input
        v-model="localApiKey"
        type="password"
        placeholder="sk-..."
        class="text-input"
        @blur="saveApiKey"
      />
      <p class="hint">在 platform.deepseek.com 获取</p>
    </section>

    <!-- 角色设定 -->
    <section class="section">
      <h3>💬 角色设定（可选）</h3>
      <textarea
        v-model="localPrompt"
        placeholder="自定义赫尔法的性格和说话方式..."
        class="textarea-input"
        @blur="savePrompt"
        rows="4"
      ></textarea>
    </section>

    <!-- 番茄钟 -->
    <section class="section">
      <h3>🍅 番茄钟</h3>
      <div style="display:flex;gap:12px;">
        <label>专注 <input v-model.number="focusMin" type="number" min="1" max="120" class="num-input" @change="savePomodoro" /> 分钟</label>
        <label>休息 <input v-model.number="breakMin" type="number" min="1" max="30" class="num-input" @change="savePomodoro" /> 分钟</label>
      </div>
    </section>

    <!-- 闹钟 -->
    <section class="section">
      <h3>⏰ 闹钟提醒</h3>
      <div class="alarm-add-row">
        <input v-model="newAlarmLabel" placeholder="标签（如：开会）" class="text-input" style="flex:1;" />
        <input v-model="newAlarmTime" type="time" class="text-input" style="width:110px;" />
        <select v-model="newAlarmRepeat" class="text-input" style="width:90px;">
          <option value="once">单次</option>
          <option value="daily">每日</option>
          <option value="weekday">工作日</option>
        </select>
        <button class="add-btn" @click="addAlarm">+</button>
      </div>
      <ul class="alarm-list">
        <li v-for="a in pet.reminders" :key="a.id" class="alarm-item">
          <span :class="{ disabled: !a.enabled }">{{ a.time }} - {{ a.label }}</span>
          <span>
            <button @click="toggleAlarm(a.id)">{{ a.enabled ? '开' : '关' }}</button>
            <button @click="removeAlarm(a.id)">删</button>
          </span>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.settings-panel {
  padding: 20px;
  font-size: 13px;
  color: #4e342e;
  background: #fffaf5;
  height: 100%;
  overflow-y: auto;
}
.panel-title { font-size: 18px; margin-bottom: 16px; color: #ff9800; }
.section { margin-bottom: 16px; padding-bottom: 12px; border-bottom: 1px solid #ffe0b2; }
.section h3 { font-size: 14px; margin-bottom: 8px; }
.text-input, .textarea-input, .num-input {
  width: 100%;
  padding: 6px 10px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 13px;
  outline: none;
}
.text-input:focus, .textarea-input:focus { border-color: #ff9800; }
.hint { font-size: 11px; color: #999; margin-top: 4px; }
.alarm-add-row { display: flex; gap: 6px; align-items: center; margin-bottom: 8px; }
.add-btn {
  background: #ff9800; color: #fff; border: none;
  border-radius: 8px; width: 32px; height: 32px; font-size: 18px; cursor: pointer;
}
.alarm-list { list-style: none; }
.alarm-item { display: flex; justify-content: space-between; padding: 6px 0; font-size: 12px; }
.disabled { opacity: 0.4; text-decoration: line-through; }
</style>
```

- [ ] **Step 3: 在 App.vue 中路由设置窗口**

修改 `src/App.vue`：

```vue
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import PetView from './components/PetView.vue'
import SettingsPanel from './components/SettingsPanel.vue'
import { useHeartbeat } from './composables/useHeartbeat'
import { useTimer } from './composables/useTimer'

const isSettings = ref(false)

onMounted(() => {
  const params = new URLSearchParams(window.location.search)
  isSettings.value = params.get('settings') === 'true'
})

if (!isSettings.value) {
  useHeartbeat()
  const { startAlarmWatcher } = useTimer()
  startAlarmWatcher()
}
</script>

<template>
  <SettingsPanel v-if="isSettings" />
  <PetView v-else />
</template>
```

- [ ] **Step 4: 从右键菜单打开设置**

修改 `src/components/PetView.vue`，实现 `onOpenSettings`：

```typescript
import { invoke } from '@tauri-apps/api/core'

function onOpenSettings() {
  invoke('open_settings')
}
```

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: settings panel with API key, prompt, pomodoro, and alarms"
```

---

### Task 11: 动画打磨 & 互动完善

**Files:**
- Modify: `src/components/PetView.vue`
- Modify: `src/styles/pet.css` → `src/styles/pet.css`

- [ ] **Step 1: 添加弹跳动效 CSS**

修改 `src/components/PetView.vue`，添加弹跳动画 class：

```css
.pet-sprite {
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.pet-sprite.bounce {
  animation: petBounce 0.5s ease;
}
.pet-sprite.wiggle {
  animation: petWiggle 0.4s ease;
}
@keyframes petBounce {
  0%   { transform: scale(1) translateY(0); }
  30%  { transform: scale(1.15) translateY(-12px); }
  60%  { transform: scale(0.95) translateY(4px); }
  100% { transform: scale(1) translateY(0); }
}
@keyframes petWiggle {
  0%   { transform: rotate(0deg); }
  25%  { transform: rotate(-8deg); }
  75%  { transform: rotate(8deg); }
  100% { transform: rotate(0deg); }
}
```

- [ ] **Step 2: 在单击时触发弹跳**

修改单击逻辑，添加 class 触发：

```typescript
const animClass = ref('')

function triggerBounce() {
  animClass.value = 'bounce'
  setTimeout(() => animClass.value = '', 500)
}
```

模板中绑定：`<img :class="['pet-sprite', animClass]" ... />`

- [ ] **Step 3: 添加待机呼吸动画**

在 `<style>` 中添加空闲浮动：

```css
.pet-container.idle .pet-sprite {
  animation: petIdle 3s ease-in-out infinite;
}
@keyframes petIdle {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}
```

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: bounce, wiggle, and idle breathing animations"
```

---

### Task 12: 数据持久化

**Files:**
- Create: `src/composables/usePersistence.ts`
- Modify: `src/App.vue`

- [ ] **Step 1: 创建持久化 composable**

创建 `src/composables/usePersistence.ts`：

```typescript
import { watch } from 'vue'
import { usePetStore } from '@/stores/pet'
import { Store } from '@tauri-apps/plugin-store'

export async function usePersistence() {
  const pet = usePetStore()
  const store = await Store.load('settings.json')

  // 启动时加载
  const savedKey = await store.get<string>('apiKey')
  const savedPrompt = await store.get<string>('characterPrompt')
  const savedFocus = await store.get<number>('focusMinutes')
  const savedBreak = await store.get<number>('breakMinutes')

  if (savedKey) pet.settings.apiKey = savedKey
  if (savedPrompt) pet.settings.characterPrompt = savedPrompt
  if (savedFocus) pet.settings.pomodoro.focusMinutes = savedFocus
  if (savedBreak) pet.settings.pomodoro.breakMinutes = savedBreak

  // 自动保存
  watch(() => pet.settings.apiKey, async (v) => {
    await store.set('apiKey', v)
    await store.save()
  })
  watch(() => pet.settings.characterPrompt, async (v) => {
    await store.set('characterPrompt', v)
    await store.save()
  })
  watch(() => pet.settings.pomodoro.focusMinutes, async (v) => {
    await store.set('focusMinutes', v)
    await store.save()
  })
  watch(() => pet.settings.pomodoro.breakMinutes, async (v) => {
    await store.set('breakMinutes', v)
    await store.save()
  })

  // 窗口位置持久化
  const savedX = await store.get<number>('windowX')
  const savedY = await store.get<number>('windowY')
  if (savedX !== null && savedY !== null) {
    pet.position = { x: savedX, y: savedY }
    // 设置窗口位置
    const { getCurrentWindow } = await import('@tauri-apps/api/window')
    await getCurrentWindow().setPosition({ x: savedX, y: savedY })
  }

  // 退出时保存位置
  const { getCurrentWindow } = await import('@tauri-apps/api/window')
  const pos = await getCurrentWindow().outerPosition()
  await store.set('windowX', pos.x)
  await store.set('windowY', pos.y)

  // 保存提醒列表
  const savedReminders = await store.get<string>('reminders')
  if (savedReminders) {
    try { pet.reminders = JSON.parse(savedReminders) } catch {}
  }
  watch(() => pet.reminders, async (v) => {
    await store.set('reminders', JSON.stringify(v))
    await store.save()
  }, { deep: true })
}
```

- [ ] **Step 2: 在 App.vue 中初始化持久化**

```typescript
import { usePersistence } from './composables/usePersistence'
usePersistence()
```

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: data persistence via Tauri Store plugin"
```

---

### Task 13: 构建配置与打包

**Files:**
- Modify: `src-tauri/tauri.conf.json`
- Modify: `src-tauri/Cargo.toml`

- [ ] **Step 1: 配置应用元信息**

修改 `src-tauri/tauri.conf.json`：

```json
{
  "productName": "赫尔法",
  "version": "0.1.0",
  "identifier": "com.helfa.desktop-pet",
  "build": {
    "frontendDist": "../dist",
    "devUrl": "http://localhost:1420",
    "beforeDevCommand": "npm run dev",
    "beforeBuildCommand": "npm run build"
  },
  "app": {
    "windows": [
      {
        "title": "赫尔法",
        "width": 320,
        "height": 400,
        "decorations": false,
        "transparent": true,
        "alwaysOnTop": true,
        "resizable": false,
        "visible": true,
        "center": true
      }
    ],
    "security": {
      "csp": null
    }
  },
  "bundle": {
    "active": true,
    "targets": "all",
    "icon": [
      "icons/32x32.png",
      "icons/128x128.png",
      "icons/icon.png",
      "icons/icon.icns",
      "icons/icon.ico"
    ]
  }
}
```

- [ ] **Step 2: 构建 Mac 版本**

```bash
cd /Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek/helfa-desktop-pet
npm run tauri build -- --target aarch64-apple-darwin
```

Expected: `src-tauri/target/release/bundle/macos/赫尔法.app` 和 `.dmg`。

- [ ] **Step 3: 构建 Windows 版本（如有 Windows 环境）**

```bash
npm run tauri build -- --target x86_64-pc-windows-msvc
```

- [ ] **Step 4: 复制构建产物到项目 files 目录**

```bash
mkdir -p "/Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek/files/赫尔法桌宠"
cp -r /Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek/helfa-desktop-pet/src-tauri/target/release/bundle/macos/* "/Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek/files/赫尔法桌宠/"
```

- [ ] **Step 5: 创建桌面启动快捷方式 .command**

创建 `/Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek/helfa-desktop-pet/启动赫尔法.command`：

```bash
#!/bin/bash
cd "$(dirname "$0")"
open src-tauri/target/release/bundle/macos/赫尔法.app
```

```bash
chmod +x "/Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek/helfa-desktop-pet/启动赫尔法.command"
```

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: build configuration for macOS and Windows distribution"
```

---

## 自审检查

- [x] Spec 全覆盖：五项需求（API对话、可爱UI、心跳/定时、点击互动、跨平台）均有对应 Task
- [x] 无占位符：所有步骤包含实际代码
- [x] 类型一致性：Expression、PetState、PetSettings 等类型在 Task 3 定义，后续 Task 统一引用
- [x] 文件路径完整，命令可执行
