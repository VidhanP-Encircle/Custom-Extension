# Architecture Guide

This extension is built using modern web development practices tailored for the constraints of Chrome's **Manifest V3**.

## Technology Stack

- **Manifest V3:** The latest extension architecture mandated by Google. It enforces stricter security, removes background pages in favor of Service Workers, and limits certain network intercept capabilities.
- **TypeScript:** Adds static typing to JavaScript, catching errors at compile time rather than runtime.
- **Vite:** A lightning-fast build tool that replaces Webpack/Rollup for our use case. It handles TypeScript compilation and asset bundling.

## Directory Structure

```text
├── .github/workflows/   # CI/CD automation pipelines
├── docs/                # Project documentation
├── public/              # Static assets (copied as-is to dist/)
│   ├── icons/           # Extension icons (16, 48, 128)
│   └── manifest.json    # The core configuration file for Chrome
├── scripts/             # Build scripts (e.g., zip packaging)
├── src/                 # Application source code
│   ├── popup.html       # The HTML for the popup UI
│   ├── popup.css        # Styling for the popup
│   └── popup.ts         # Logic for the popup
├── package.json         # Node dependencies and npm scripts
├── tsconfig.json        # TypeScript configuration
└── vite.config.ts       # Build configuration
```

## How the Build Pipeline Works

Browsers cannot natively execute TypeScript or resolve Node.js style `import` statements natively within the extension context without a bundler.

1. **Vite** takes our `src/popup.html` as the entry point.
2. It parses the `<script type="module" src="./popup.ts">`.
3. It transpiles `popup.ts` to plain JavaScript.
4. It outputs everything into a `dist/` directory.
5. In `vite.config.ts`, we specifically disable file hashing (e.g., outputting `popup.js` instead of `popup-8a4f9b.js`) because `manifest.json` requires static, predictable filenames.

## Permissions

Currently, we only request the `activeTab` permission.
- **Why?** It grants temporary access to the currently active tab when the user explicitly clicks the extension icon. It is considered a safe permission by reviewers and does not trigger scary warnings for users.
