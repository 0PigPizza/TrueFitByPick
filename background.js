const popupWidth = 380;
const popupHeight = 640;

async function getWorkArea(tab) {
  const [window, displays] = await Promise.all([
    chrome.windows.get(tab.windowId),
    chrome.system.display.getInfo()
  ]);
  const centerX = window.left + window.width / 2;
  const centerY = window.top + window.height / 2;
  const display = displays.find(({ bounds }) =>
    centerX >= bounds.left && centerX < bounds.left + bounds.width &&
    centerY >= bounds.top && centerY < bounds.top + bounds.height
  ) ?? displays.find(({ isPrimary }) => isPrimary);
  return display?.workArea;
}

chrome.action.onClicked.addListener(async tab => {
  const workArea = await getWorkArea(tab).catch(() => undefined);
  const width = Math.min(popupWidth, workArea?.width || popupWidth);
  const height = Math.min(popupHeight, workArea?.height || popupHeight);

  await chrome.windows.create({
    url: chrome.runtime.getURL('index.html'),
    type: 'popup',
    width,
    height
  });
});
