import type { ExtensionMessage, TLDRResponse } from './types';

export function sendMessage(message: ExtensionMessage): Promise<TLDRResponse> {
  return new Promise((resolve) => {
    chrome.runtime.sendMessage(message, (response: TLDRResponse) => {
      if (chrome.runtime.lastError) {
        resolve({ success: false, error: '扩展连接失败，请刷新页面' });
        return;
      }
      resolve(response);
    });
  });
}

export function onMessage(
  handler: (
    message: ExtensionMessage,
    sender: chrome.runtime.MessageSender,
    sendResponse: (response: TLDRResponse) => void,
  ) => boolean | void,
): void {
  chrome.runtime.onMessage.addListener(handler);
}
