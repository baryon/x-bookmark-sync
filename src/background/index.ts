import type { ExtensionMessage, TLDRResponse } from '@shared/types';
import { onMessage } from '@shared/messaging';
import { handleTLDRRequest } from './handler';
import { saveToHistory } from './history';
import { saveMarkdownFile } from './markdown';

onMessage((message: ExtensionMessage, _sender, sendResponse: (r: TLDRResponse) => void) => {
  if (message.type === 'GENERATE_TLDR') {
    handleTLDRRequest(message.tweetData, message.articleUrl, message.quotedTweetUrl)
      .then(async (result) => {
        saveToHistory(message.tweetData, result.tldr, result.isArticle);

        const prefs = await chrome.storage.sync.get({ autoDownloadMd: true });
        if (prefs.autoDownloadMd) {
          saveMarkdownFile(
            message.tweetData,
            result.tldr,
            result.articleContent,
            result.quotedFullContent,
            result.isArticle,
          );
        }

        sendResponse({ success: true, tldr: result.tldr });
      })
      .catch((error: Error) => sendResponse({ success: false, error: error.message }));
    return true; // keep sendResponse channel open for async
  }
});
