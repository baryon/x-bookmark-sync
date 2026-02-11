export function findAncestorByTestId(el: Element | null, testId: string): Element | null {
  let current = el;
  while (current && current !== document.body) {
    if (current.getAttribute?.('data-testid') === testId) return current;
    current = current.parentElement;
  }
  return null;
}

export async function expandShowMore(article: Element): Promise<void> {
  const links = article.querySelectorAll('[data-testid="tweet-text-show-more-link"]');
  if (links.length === 0) return;
  links.forEach((l) => (l as HTMLElement).click());
  await new Promise<void>((resolve) => {
    const obs = new MutationObserver(() => {
      if (!article.querySelector('[data-testid="tweet-text-show-more-link"]')) {
        obs.disconnect();
        resolve();
      }
    });
    obs.observe(article, { childList: true, subtree: true });
    setTimeout(() => { obs.disconnect(); resolve(); }, 3000);
  });
}
