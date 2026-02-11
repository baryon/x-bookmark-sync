// ── AI Provider types ────────────────────────────────────────────────────────

export type AIProvider = 'openai' | 'claude';

export type Language = 'zh-CN' | 'zh-TW' | 'en' | 'ja' | 'ko';

export interface Settings {
  provider: AIProvider;
  baseUrl: string;
  model: string;
  language: Language;
  autoDownloadMd: boolean;
}

// ── Tweet data (extracted from DOM) ──────────────────────────────────────────

export interface TweetData {
  text: string;
  author: string;
  quotedText: string;
  quotedAuthor: string;
  cardText: string;
  fallbackText: string;
  tweetUrl: string;
  url: string;
}

// ── Page content (fetched from background tab) ───────────────────────────────

export interface PageContent {
  title: string;
  body: string;
}

// ── History ──────────────────────────────────────────────────────────────────

export interface HistoryEntry {
  id: string;
  timestamp: number;
  author: string;
  tweetUrl: string;
  tweetPreview: string;
  tldr: string;
  isArticle: boolean;
}

// ── Encryption ───────────────────────────────────────────────────────────────

export interface EncryptedData {
  iv: number[];
  data: number[];
}

// ── LLM prompt ───────────────────────────────────────────────────────────────

export interface LLMPrompt {
  system: string;
  user: string;
}

// ── TLDR result (returned from handler) ──────────────────────────────────────

export interface TLDRResult {
  tldr: string;
  articleContent: PageContent | null;
  quotedFullContent: PageContent | null;
  isArticle: boolean;
}

// ── Card state (content script) ──────────────────────────────────────────────

export interface CardState {
  id: string;
  content: string | null;
  isError: boolean;
  isLoading: boolean;
  tweetUrl: string | null;
}

// ── Chrome messaging ─────────────────────────────────────────────────────────

export interface GenerateTLDRMessage {
  type: 'GENERATE_TLDR';
  tweetData: TweetData;
  articleUrl: string | null;
  quotedTweetUrl: string | null;
}

export type ExtensionMessage = GenerateTLDRMessage;

export interface TLDRResponse {
  success: boolean;
  tldr?: string;
  error?: string;
}
