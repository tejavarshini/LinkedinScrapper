document.getElementById('start').addEventListener('click', async () => {
  const status = document.getElementById('status');
  status.textContent = 'Starting...';
  const urls = document.getElementById('urls').value
    .split('\n')
    .map(u => u.trim())
    .filter(u => u);
  if (!urls.length) {
    status.textContent = 'Please enter at least one LinkedIn profile URL.';
    return;
  }
  chrome.storage.local.set({ profileUrls: urls, scraping: true }, () => {
    chrome.runtime.sendMessage({ action: 'startScraping' });
    status.textContent = 'Scraping started! Please keep this window open.';
  });
});
