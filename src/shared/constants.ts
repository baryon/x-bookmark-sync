import type { AIProvider } from './types';

export const DEFAULT_MODELS: Record<AIProvider, string> = {
  openai: 'gpt-5.2',
  claude: 'claude-sonnet-4-20250514',
};

export const DEFAULT_BASE_URLS: Record<AIProvider, string> = {
  openai: 'https://api.openai.com/v1',
  claude: 'https://api.anthropic.com',
};

export const MAX_HISTORY = 200;

export const MAX_VISIBLE_CARDS = 3;

export const ALLOWED_FETCH_HOSTS = ['x.com', 'twitter.com', 'mobile.twitter.com'];

export const LANG_MAP: Record<string, string> = {
  'zh-CN': '简体中文',
  'zh-TW': '繁體中文',
  en: 'English',
  ja: '日本語',
  ko: '한국어',
};
