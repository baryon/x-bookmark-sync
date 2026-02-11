# X Bookmark Sync

A Chrome extension that syncs your X (Twitter) bookmarks and likes to local storage, with a full-page search interface for browsing your saved tweets.

[English](#english) | [中文](#中文)

---

<a name="english"></a>

## Features

- **One-click sync** — Sync your X bookmarks or likes with a single click
- **Full-page search** — Search all synced tweets by content, author, or handle in a dedicated full-screen page
- **Rich content extraction** — Captures tweet text, quoted tweets, article cards (title + cover image + description), and media images
- **Real-time updates** — Open the search page during sync and watch tweets appear as they're extracted
- **Offline browsing** — All data is stored locally in `chrome.storage`, no server required

## Installation

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [pnpm](https://pnpm.io/)

### Build from source

```bash
git clone https://github.com/nicekid1/bookmark-is-learned.git
cd bookmark-is-learned
pnpm install
pnpm run build
```

### Load in Chrome

1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer mode** (top-right toggle)
3. Click **Load unpacked** and select the `dist/` folder
4. Pin the extension icon in the toolbar

## Usage

### 1. Set your X handle

Click the extension icon → **Settings** tab → enter your X username (e.g. `lilong`, `@lilong`, or `https://x.com/lilong` — all formats work) → click **Save**.

> The handle is required for syncing likes. Bookmarks don't need it.

### 2. Sync

Click the extension icon → **Sync** tab → choose **Bookmarks** or **Likes** → click the sync button.

The extension will open the corresponding X page, scroll through it, and extract tweets automatically. You can close the popup while syncing — reopen it to check progress.

### 3. Search and browse

After syncing, you can:

- **Quick search** — Type a keyword in the popup and click "Search" to open the full-page search view
- **Browse all** — Click "View all" to open the full-page view without a search filter
- **Click any tweet** to open the original post on X

### 4. Clear data

Settings tab → **Clear all synced data** to start fresh.

## Tech Stack

- TypeScript + React + Tailwind CSS
- Vite + [@crxjs/vite-plugin](https://crxjs.dev/vite-plugin) (Chrome Extension MV3)
- `chrome.storage.local` for tweet data
- `chrome.storage.sync` for settings

## Project Structure

```
src/
├── background/          # Service worker (sync coordinator, storage)
├── content/             # Content script (tweet extraction on x.com)
│   └── extractor/       # DOM-based tweet/article/card extractors
├── page/                # Full-page search view (extension page)
├── popup/               # Popup UI (sync controls, settings)
└── shared/              # Shared types, constants, messaging
```

## License

MIT

---

<a name="中文"></a>

## 中文说明

一个 Chrome 浏览器扩展，将你在 X (Twitter) 上的书签和喜欢同步到本地，并提供全页面搜索界面浏览已保存的推文。

### 安装

```bash
git clone https://github.com/nicekid1/bookmark-is-learned.git
cd bookmark-is-learned
pnpm install
pnpm run build
```

1. 打开 Chrome，进入 `chrome://extensions/`
2. 开启右上角 **开发者模式**
3. 点击 **加载已解压的扩展程序**，选择 `dist/` 文件夹

### 使用

1. **设置用户名** — 点击扩展图标 → 设置 → 输入你的 X 用户名（支持 `lilong`、`@lilong`、`https://x.com/lilong` 等格式）→ 保存
2. **同步** — 点击扩展图标 → 同步 → 选择「书签」或「喜欢」→ 点击同步按钮
3. **搜索** — 同步完成后，在输入框输入关键词点「搜索」打开全页面搜索；或点「查看全部」浏览所有推文
4. **清除数据** — 设置 → 清除所有同步数据
