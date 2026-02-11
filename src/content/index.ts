import type { ExtensionMessage, MessageResponse } from '@shared/types';
import { startExtraction, stopExtraction } from './extractor/scroll-controller';

chrome.runtime.onMessage.addListener(
  (message: ExtensionMessage, _sender: chrome.runtime.MessageSender, sendResponse: (r: MessageResponse) => void) => {
    switch (message.type) {
      case 'BEGIN_EXTRACTION':
        startExtraction(message.source);
        sendResponse({ success: true });
        break;

      case 'STOP_EXTRACTION':
        stopExtraction();
        sendResponse({ success: true });
        break;
    }
  },
);
