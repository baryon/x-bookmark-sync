import type { TweetData, PageContent } from '@shared/types';

export async function saveMarkdownFile(
  tweetData: TweetData,
  tldr: string,
  articleContent: PageContent | null,
  quotedFullContent: PageContent | null,
  isArticle: boolean,
): Promise<void> {
  try {
    const author = tweetData.author || 'unknown';
    const tweetUrl = tweetData.tweetUrl || tweetData.url || '';
    const now = new Date();
    const dateStr = now.getFullYear() + '-'
      + String(now.getMonth() + 1).padStart(2, '0') + '-'
      + String(now.getDate()).padStart(2, '0') + ' '
      + String(now.getHours()).padStart(2, '0') + ':'
      + String(now.getMinutes()).padStart(2, '0');

    const lines: string[] = [];

    // Title
    const title = isArticle && articleContent?.title
      ? articleContent.title
      : author;
    lines.push('# ' + title);
    lines.push('');

    // Metadata block
    lines.push('> **Author**: ' + author);
    lines.push('> **Source**: ' + tweetUrl);
    lines.push('> **Date**: ' + dateStr);
    lines.push('');
    lines.push('---');
    lines.push('');

    // TLDR section
    lines.push('## TLDR');
    lines.push('');
    lines.push(tldr);
    lines.push('');
    lines.push('---');
    lines.push('');

    // Original content section
    lines.push('## Original Content');
    lines.push('');

    if (isArticle && articleContent) {
      if (articleContent.title) {
        lines.push('### ' + articleContent.title);
        lines.push('');
      }
      lines.push(articleContent.body);
    } else if (tweetData.text) {
      lines.push(tweetData.text);
    } else if (tweetData.cardText) {
      lines.push(tweetData.cardText);
    } else if (tweetData.fallbackText) {
      lines.push(tweetData.fallbackText);
    }
    lines.push('');

    // Quoted content
    const quotedBody = quotedFullContent?.body
      ? quotedFullContent.body
      : (tweetData.quotedText || '');
    if (quotedBody) {
      const quotedBy = tweetData.quotedAuthor || 'unknown';
      lines.push('### Quoted Content (by ' + quotedBy + ')');
      lines.push('');
      lines.push(quotedBody);
      lines.push('');
    }

    // Card text (if separate from main text)
    if (!isArticle && tweetData.text && tweetData.cardText) {
      lines.push('### Attached Card');
      lines.push('');
      lines.push(tweetData.cardText);
      lines.push('');
    }

    const markdown = lines.join('\n');

    // Sanitize author name for filename
    const safeAuthor = author.replace(/[\n\r]/g, ' ').replace(/[\\/:*?"<>|]/g, '_').trim().slice(0, 40);
    const timeStamp = now.getFullYear()
      + String(now.getMonth() + 1).padStart(2, '0')
      + String(now.getDate()).padStart(2, '0')
      + '-' + String(now.getHours()).padStart(2, '0')
      + String(now.getMinutes()).padStart(2, '0')
      + String(now.getSeconds()).padStart(2, '0');
    const filename = 'bookmark-is-learned/' + safeAuthor + '-' + timeStamp + '.md';

    const dataUrl = 'data:text/markdown;charset=utf-8,' + encodeURIComponent(markdown);
    await chrome.downloads.download({
      url: dataUrl,
      filename,
      saveAs: false,
      conflictAction: 'uniquify',
    });
  } catch {
    // Markdown download failure is non-critical
  }
}
