const NEW_TAB = "chrome://start-page/";

const isChat = (tab) =>
  tab.url?.startsWith("chrome://assistant/") || tab.title === "Dia chat";

chrome.tabs.onActivated.addListener(async ({ tabId, windowId }) => {
  const newTabs = await chrome.tabs.query({ windowId, url: NEW_TAB + "*" });

  for (const tab of newTabs) {
    if (tab.id === tabId) continue;
    if (tab.pinned) continue;
    if (isChat(tab)) continue;

    chrome.tabs.remove(tab.id).catch(() => {});
  }
});
