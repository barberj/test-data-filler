importScripts('lib.js');

chrome.action.onClicked.addListener(async (tab) => {
  const settings = await chrome.storage.sync.get(DEFAULT_SETTINGS);
  const badge = (text) => chrome.action.setBadgeText({ tabId: tab.id, text });
  if (!tab.url || !matchesDomain(new URL(tab.url).hostname, settings.domains)) return badge('off');
  const target = { tabId: tab.id };
  await chrome.scripting.executeScript({ target, files: ['lib.js'] });
  const [{ result }] = await chrome.scripting.executeScript({ target, func: (s) => fillPage(s), args: [settings] });
  badge(String(result));
});
