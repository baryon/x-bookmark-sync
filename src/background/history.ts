import type { TweetData, HistoryEntry } from '@shared/types';
import { MAX_HISTORY } from '@shared/constants';

export async function saveToHistory(
  tweetData: TweetData,
  tldr: string,
  isArticle: boolean,
): Promise<void> {
  try {
    const result = await chrome.storage.local.get({ history: [] });
    let history: HistoryEntry[] = result.history;

    const previewSource = tweetData.text || tweetData.cardText
      || tweetData.quotedText || tweetData.fallbackText || '';
    let tweetPreview = previewSource.slice(0, 120);
    if (previewSource.length > 120) tweetPreview += '...';

    const entry: HistoryEntry = {
      id: Date.now() + '-' + Math.random().toString(36).slice(2, 8),
      timestamp: Date.now(),
      author: tweetData.author || '',
      tweetUrl: tweetData.tweetUrl || tweetData.url || '',
      tweetPreview,
      tldr,
      isArticle,
    };

    history.unshift(entry);
    if (history.length > MAX_HISTORY) {
      history = history.slice(0, MAX_HISTORY);
    }

    await chrome.storage.local.set({ history });
  } catch {
    // History save failure is non-critical
  }
}
