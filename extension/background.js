
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action === 'startScraping') {
    openAllProfiles();
  }
});

function openAllProfiles() {
  chrome.storage.local.get(['profileUrls'], (result) => {
    const urls = result.profileUrls || [];
    urls.forEach((url) => {
      chrome.tabs.create({ url, active: false }, (tab) => {
        chrome.scripting.executeScript({
          target: { tabId: tab.id },
          files: ['content.js']
        }, () => {
          chrome.tabs.sendMessage(tab.id, { action: 'scrapeNextProfile' });
        });
      });
    });
  });
}
