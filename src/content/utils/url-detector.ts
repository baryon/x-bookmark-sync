export function detectArticleUrl(article: Element): string | null {
  const links = article.querySelectorAll('a[href]');
  for (const link of links) {
    const href = (link as HTMLAnchorElement).href || link.getAttribute('href') || '';
    if (/\/(articles?)\//i.test(href)) {
      return href.startsWith('/') ? 'https://x.com' + href : href;
    }
  }
  const ac = article.querySelector('[data-testid*="article" i], [data-testid*="Article"]');
  if (ac) {
    const cl = ac.closest('a[href]') || ac.querySelector('a[href]');
    if (cl) {
      const h = (cl as HTMLAnchorElement).href || cl.getAttribute('href') || '';
      if (h) return h.startsWith('/') ? 'https://x.com' + h : h;
    }
  }
  return null;
}

export function detectQuotedTweetUrl(article: Element): string | null {
  const qt = article.querySelector('[data-testid="quoteTweet"]');
  if (!qt) return null;
  const links = qt.querySelectorAll('a[href]');
  for (const link of links) {
    const href = (link as HTMLAnchorElement).href || link.getAttribute('href') || '';
    if (/\/status\/\d+/.test(href)) return href.startsWith('/') ? 'https://x.com' + href : href;
  }
  return null;
}
