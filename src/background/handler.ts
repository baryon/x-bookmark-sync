import type { TweetData, TLDRResult, AIProvider, Language } from '@shared/types';
import { decryptApiKey } from '@shared/encryption';
import { fetchPageContent } from './content-fetcher';
import { buildPrompt } from './prompt';
import { callLLM } from './llm';

export async function handleTLDRRequest(
  tweetData: TweetData,
  articleUrl: string | null,
  quotedTweetUrl: string | null,
): Promise<TLDRResult> {
  const settings = await chrome.storage.sync.get({
    provider: 'openai',
    baseUrl: '',
    model: '',
    language: 'zh-CN',
  });

  const localData = await chrome.storage.local.get('encryptedApiKey');
  if (!localData.encryptedApiKey) {
    throw new Error('请先在插件设置中填写 API Key');
  }

  let apiKey: string;
  try {
    apiKey = await decryptApiKey(localData.encryptedApiKey);
  } catch {
    throw new Error('API Key 解密失败，请重新保存 API Key');
  }
  if (!apiKey) {
    throw new Error('请先在插件设置中填写 API Key');
  }

  let articleContent = articleUrl ? await fetchPageContent(articleUrl) : null;

  let quotedFullContent = null;
  if (quotedTweetUrl) {
    const inlineLen = (tweetData.quotedText || '').length;
    if (inlineLen < 500) {
      quotedFullContent = await fetchPageContent(quotedTweetUrl);
    }
  }

  const isArticle = !!(articleContent?.body);
  const hasQuotedFull = !!(quotedFullContent?.body);
  const prompt = buildPrompt(tweetData, articleContent, quotedFullContent, settings.language as Language, isArticle, hasQuotedFull);
  const maxTokens = (isArticle || hasQuotedFull) ? 2000 : 1000;

  const tldr = await callLLM(
    settings.provider as AIProvider,
    settings.baseUrl as string,
    apiKey,
    settings.model as string,
    prompt,
    maxTokens,
  );

  return { tldr, articleContent, quotedFullContent, isArticle };
}
