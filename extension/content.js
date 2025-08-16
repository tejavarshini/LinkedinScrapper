console.log('Content script loaded');

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action === 'scrapeNextProfile') {
    scrapeProfile();
  }
});

async function scrapeProfile() {
  console.log('Scrape profile triggered');
  
  // Wait for page to fully load
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  // Helper to get text content safely
  const getText = (selector) => {
    const el = document.querySelector(selector);
    return el ? el.innerText.trim() : '';
  };

  // ✅ Updated selectors for LinkedIn layout
  const name = getText('.text-heading-xlarge') || getText('h1') || getText('.pv-text-details__left-panel h1');

  // Location - try multiple selectors
  const location = getText('.text-body-small.inline.t-black--light.break-words') || 
                   getText('.pv-text-details__left-panel .text-body-small') ||
                   getText('.pv-top-card--list-bullet .text-body-small') ||
                   getText('.text-body-small.break-words');

  // Bio (current position/summary in top card) - now treated as About
  const bio = getText('.pv-text-details__left-panel') ||
              getText('.text-body-medium.break-words') ||
              getText('.pv-top-card-v2-ctas .text-body-medium') ||
              getText('.pv-top-card .pv-entity__summary-info .text-body-medium');

  // Bio line (headline right under name)
  const bioLine = getText('.text-body-medium.break-words') ||
                  getText('.pv-text-details__left-panel .text-body-medium') ||
                  getText('.text-heading-large + .text-body-medium') ||
                  getText('.pv-top-card .pv-entity__summary-info h2');

  // Enhanced follower and connection counts
  let followerCount = '';
  let connectionCount = '';
  
  // Try specific selectors first
  const followerLink = document.querySelector('a[href*="/followers/"]');
  if (followerLink) {
    const followerSpan = followerLink.querySelector('span');
    if (followerSpan) followerCount = followerSpan.innerText.trim();
  }
  
  const connectionLink = document.querySelector('a[href*="/connections/"]');
  if (connectionLink) {
    const connectionSpan = connectionLink.querySelector('span');
    if (connectionSpan) connectionCount = connectionSpan.innerText.trim();
  }
  
  // Enhanced fallback: search for follower/connection patterns
  if (!followerCount || !connectionCount) {
    const allSpans = Array.from(document.querySelectorAll('span, a'));
    allSpans.forEach(element => {
      const text = element.innerText;
      if (text) {
        // Look for follower patterns
        if (text.match(/\d+.*follower/i) && !followerCount) {
          followerCount = text.trim();
        }
        // Look for connection patterns  
        if (text.match(/\d+.*connection/i) && !connectionCount) {
          connectionCount = text.trim();
        }
        // Handle "500+ connections" format
        if (text.match(/500\+.*connection/i) && !connectionCount) {
          connectionCount = text.trim();
        }
      }
    });
  }
  
  // Clean up connection count to remove "3rd degree" text
  if (connectionCount && connectionCount.includes('3rd degree')) {
    const match = connectionCount.match(/(\d+.*connection)/i);
    if (match) connectionCount = match[1];
  }  const url = window.location.href;
  const data = { name, location, bio, followerCount, connectionCount, bioLine, url };
  console.log('Attempting to POST:', data);

  try {
    const response = await fetch('http://localhost:5000/profiles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) {
      console.error('API responded with error:', response.status, await response.text());
    } else {
      console.log('✅ Profile data sent successfully:', data);
    }
  } catch (err) {
    console.error('❌ Failed to POST data:', err);
  }

  // Notify background to proceed
  chrome.runtime.sendMessage({ action: 'profileScraped' });
}
