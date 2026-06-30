# Troubleshooting & Edge Cases

When developing extensions, you will run into issues that are unique to the Chrome ecosystem.

## 1. Missing Permissions
If you try to use an API (like `chrome.tabs.query`) without the required permission in `manifest.json`, the extension will fail silently or throw a vague error. Always double-check `manifest.json`.

## 2. Uncaught (in promise) Error: Could not establish connection.
This usually happens when you try to send a message to a content script in a tab where the script hasn't been injected, or the page hasn't finished loading.

## 3. Chrome Web Store Rejections
Common reasons for rejection:
- **Broad Host Permissions:** Requesting `<all_urls>` when you only need a specific domain. Reviewers hate this.
- **Minified Code / Obfuscation:** The store must be able to read your code. While Vite minifies (removes whitespace), ensure you configure it *not* to aggressively mangle variable names.
- **Keyword Spam:** Putting too many tags in the description.

## 4. Updates Taking Too Long
Even after you publish an update and it passes review, users won't get it instantly. Browsers poll the Web Store every few hours. If a user needs it immediately, they must go to `chrome://extensions` and click "Update".

## 5. Build Pipeline Failures
- **Vite Cache Issues:** Sometimes Vite aggressively caches. If things act weird, delete `node_modules/.vite` or the `dist/` directory and rebuild.
- **Node APIs in Browser:** Do not use `fs`, `path`, or `crypto` in your extension source code. They are Node.js APIs and will fail when compiled for the browser.
