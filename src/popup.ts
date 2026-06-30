/**
 * Popup Script
 * 
 * This script runs in the context of the extension popup.
 * It interacts with the Chrome Tabs API to get the active tab URL.
 */

const showUrlBtn = document.getElementById('show-url-btn');
const urlDisplay = document.getElementById('url-display');

if (showUrlBtn && urlDisplay) {
  showUrlBtn.addEventListener('click', async () => {
    try {
      // Query for the active tab in the current window
      const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true,
      });

      if (tab?.url) {
        urlDisplay.textContent = tab.url;
        urlDisplay.classList.remove('hidden');
      } else {
        urlDisplay.textContent = 'Unable to get URL (might be a restricted page)';
        urlDisplay.classList.remove('hidden');
      }
    } catch (error) {
      console.error('Error fetching tab URL:', error);
      urlDisplay.textContent = 'An error occurred';
      urlDisplay.classList.remove('hidden');
    }
  });
}
