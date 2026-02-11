import { useEffect, useRef } from 'react';
import { findAncestorByTestId, expandShowMore } from '../utils/dom-helpers';
import { extractTweetContent } from '../utils/tweet-extractor';
import { detectArticleUrl, detectQuotedTweetUrl } from '../utils/url-detector';
import { sendMessage } from '@shared/messaging';

interface UseBookmarkDetectorOptions {
  createCard: (id: string) => void;
  updateCard: (id: string, content: string, isError: boolean, tweetUrl?: string) => void;
}

export function useBookmarkDetector({ createCard, updateCard }: UseBookmarkDetectorOptions) {
  const seqRef = useRef(0);

  useEffect(() => {
    const handler = async (event: MouseEvent) => {
      const bookmarkBtn = findAncestorByTestId(event.target as Element, 'bookmark');
      if (!bookmarkBtn) return;

      const article = bookmarkBtn.closest('article[data-testid="tweet"]');
      if (!article) return;

      const cardId = 'btl-' + (++seqRef.current);
      createCard(cardId);

      try {
        await expandShowMore(article);
        const tweetData = extractTweetContent(article);
        const articleUrl = detectArticleUrl(article);
        const quotedTweetUrl = detectQuotedTweetUrl(article);

        const hasContent = tweetData.text || tweetData.cardText
          || tweetData.quotedText || tweetData.fallbackText;
        if (!hasContent && !articleUrl && !quotedTweetUrl) {
          updateCard(cardId, '未找到可总结的内容', true);
          return;
        }

        const response = await sendMessage({
          type: 'GENERATE_TLDR',
          tweetData,
          articleUrl,
          quotedTweetUrl,
        });

        if (response.success) {
          updateCard(cardId, response.tldr!, false, tweetData.tweetUrl);
        } else {
          updateCard(cardId, response.error || '生成摘要失败', true);
        }
      } catch (err) {
        updateCard(cardId, '处理出错: ' + (err as Error).message, true);
      }
    };

    document.addEventListener('click', handler, true);
    return () => document.removeEventListener('click', handler, true);
  }, [createCard, updateCard]);
}
