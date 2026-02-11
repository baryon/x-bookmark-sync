import type { TweetData } from '@shared/types';

export function extractTweetContent(article: Element): TweetData {
  const tweetTextEl = article.querySelector('[data-testid="tweetText"]') as HTMLElement | null;
  const text = tweetTextEl ? tweetTextEl.innerText : '';

  const authorEl = article.querySelector('[data-testid="User-Name"]') as HTMLElement | null;
  const author = authorEl ? authorEl.innerText.split('\n')[0] : '';

  const quotedTweet = article.querySelector('[data-testid="quoteTweet"]');
  const quotedText = quotedTweet
    ? ((quotedTweet.querySelector('[data-testid="tweetText"]') as HTMLElement | null)?.innerText || '')
    : '';
  const quotedAuthorEl = quotedTweet
    ? quotedTweet.querySelector('[data-testid="User-Name"]') as HTMLElement | null
    : null;
  const quotedAuthor = quotedAuthorEl ? quotedAuthorEl.innerText.split('\n')[0] : '';

  const cardEl = article.querySelector('[data-testid="card.wrapper"]') as HTMLElement | null;
  const cardText = cardEl ? cardEl.innerText : '';

  let fallbackText = '';
  if (!text && !cardText) {
    const clone = article.cloneNode(true) as HTMLElement;
    const bar = clone.querySelector('[role="group"]');
    if (bar) bar.remove();
    fallbackText = clone.innerText.trim();
  }

  let tweetUrl = window.location.href;
  const allStatusLinks = article.querySelectorAll('a[href*="/status/"]');
  for (const link of allStatusLinks) {
    if (quotedTweet && quotedTweet.contains(link)) continue;
    if (link.querySelector('time')) {
      const href = link.getAttribute('href') || '';
      tweetUrl = href.startsWith('/') ? 'https://x.com' + href : (href || tweetUrl);
      break;
    }
  }

  return {
    text, author, quotedText, quotedAuthor, cardText, fallbackText,
    tweetUrl, url: window.location.href,
  };
}
