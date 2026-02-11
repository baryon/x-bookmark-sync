import type { PageContent } from '@shared/types';
import { ALLOWED_FETCH_HOSTS } from '@shared/constants';

function isAllowedFetchUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return ALLOWED_FETCH_HOSTS.includes(parsed.hostname);
  } catch {
    return false;
  }
}

function waitForTabLoad(tabId: number, timeoutMs: number): Promise<void> {
  return new Promise((resolve) => {
    const onUpdated = (id: number, info: chrome.tabs.TabChangeInfo) => {
      if (id === tabId && info.status === 'complete') {
        chrome.tabs.onUpdated.removeListener(onUpdated);
        resolve();
      }
    };
    chrome.tabs.onUpdated.addListener(onUpdated);
    setTimeout(() => { chrome.tabs.onUpdated.removeListener(onUpdated); resolve(); }, timeoutMs);
  });
}

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

/**
 * Injected into the background tab via chrome.scripting.executeScript.
 * Must be fully self-contained — no imports allowed (serialised into the target page).
 */
function extractPageContent(): Promise<PageContent | null> {
  return new Promise((resolve) => {
    let attempts = 0;
    const maxAttempts = 16;

    const timer = setInterval(function () {
      attempts++;

      // Strategy 1: Article-specific containers
      const articleSelectors = [
        '[data-testid="noteBody"]',
        '[data-testid="richTextContainer"]',
        '[data-testid="articleBody"]',
        '[data-testid="article-content"]',
      ];
      for (let i = 0; i < articleSelectors.length; i++) {
        const el = document.querySelector(articleSelectors[i]) as HTMLElement | null;
        if (el && el.innerText.trim().length > 100) {
          clearInterval(timer);
          const h1 = document.querySelector('h1') as HTMLElement | null;
          resolve({
            title: h1 ? h1.innerText : document.title,
            body: el.innerText.trim().slice(0, 15000),
          });
          return;
        }
      }

      // Strategy 2: Tweet text blocks (thread or single tweet)
      const blocks = document.querySelectorAll('[data-testid="tweetText"]') as NodeListOf<HTMLElement>;
      if (blocks.length >= 1) {
        const textParts: string[] = [];
        const limit = Math.min(blocks.length, 10);
        for (let j = 0; j < limit; j++) {
          textParts.push(blocks[j].innerText);
        }
        const combined = textParts.join('\n\n');
        if (combined.length > 50) {
          clearInterval(timer);
          resolve({ title: '', body: combined.slice(0, 15000) });
          return;
        }
      }

      // Strategy 3: Fallback to <main>
      if (attempts >= maxAttempts) {
        clearInterval(timer);
        const main = document.querySelector('main') as HTMLElement | null;
        if (main && main.innerText.length > 200) {
          const heading = document.querySelector('h1') as HTMLElement | null;
          resolve({
            title: heading ? heading.innerText : document.title,
            body: main.innerText.slice(0, 15000),
          });
        } else {
          resolve(null);
        }
      }
    }, 500);
  });
}

export async function fetchPageContent(pageUrl: string): Promise<PageContent | null> {
  if (!isAllowedFetchUrl(pageUrl)) return null;

  let tabId: number | null = null;
  try {
    const tab = await chrome.tabs.create({ url: pageUrl, active: false });
    tabId = tab.id!;

    await waitForTabLoad(tabId, 15000);
    await sleep(4000);

    const results = await chrome.scripting.executeScript({
      target: { tabId },
      func: extractPageContent,
    });

    await chrome.tabs.remove(tabId);
    tabId = null;

    return results?.[0]?.result ?? null;
  } catch {
    if (tabId) { try { await chrome.tabs.remove(tabId); } catch { /* ignore */ } }
    return null;
  }
}
