# Local Development Workflow

This guide explains how to build and test the extension locally on your machine.

## Prerequisites

- **Node.js**: v18+ recommended.
- **npm**: v9+ recommended.
- **Google Chrome**: For loading and testing the extension.

## 1. Installation

Run this to install all project dependencies:
```bash
npm install
```
*Why it exists:* We rely on Vite, TypeScript, and ESLint which are distributed as Node packages. This downloads them into `node_modules/`.

## 2. Running in Development Mode

```bash
npm run dev
```
*What it does:* This starts Vite in watch mode. It instantly recompiles TypeScript and CSS into the `dist/` directory whenever you save a file.

## 3. Loading the Extension in Chrome

Browsers cannot run raw TypeScript. They run the compiled output.

1. Open Chrome and navigate to `chrome://extensions`.
2. Toggle **Developer mode** in the top right corner.
3. Click **Load unpacked** in the top left.
4. Select the `dist/` folder in this repository.

*Result:* You should now see the Vidhan Extension in your browser toolbar!

## 4. Reloading Changes

When you make changes to your code while `npm run dev` is running:

- **Popup UI (`src/popup.html`, `src/popup.css`, `src/popup.ts`)**: Changes apply immediately. Just close and reopen the extension popup to see them.
- **Manifest / Service Workers**: If you modify `public/manifest.json` or add a background script, you must click the **Reload (↻)** icon on the extension card in `chrome://extensions`.

## 5. Debugging

### Popup Debugging
Right-click the extension icon in your Chrome toolbar and select **Inspect popup**. This opens a dedicated Chrome DevTools window for your popup's DOM and console logs.

### Service Worker Debugging (If applicable)
On the `chrome://extensions` page, find your extension and click the **service worker** link next to "Inspect views".

### Content Script Debugging (If applicable)
Open DevTools on the actual web page your script is injected into (e.g., F12 on the target webpage).

## 6. Code Quality Checks

Before committing code, ensure it meets our quality standards:

```bash
npm run lint       # Checks for code style and best practices
npm run typecheck  # Checks for TypeScript type errors
```
