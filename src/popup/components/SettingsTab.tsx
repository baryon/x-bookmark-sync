import { useState, useCallback } from 'react';
import type { AIProvider, Language } from '@shared/types';
import { DEFAULT_MODELS, DEFAULT_BASE_URLS } from '@shared/constants';
import StatusMessage from './StatusMessage';

const INPUT_CLS = 'w-full py-2 px-2.5 border-[1.5px] border-[#cfd9de] rounded-lg text-[13px] outline-none bg-white text-x-text focus:border-x-blue transition-colors';

interface SettingsTabProps {
  provider: AIProvider;
  baseUrl: string;
  model: string;
  apiKey: string;
  language: Language;
  autoDownloadMd: boolean;
  onProviderChange: (v: AIProvider) => void;
  onBaseUrlChange: (v: string) => void;
  onModelChange: (v: string) => void;
  onApiKeyChange: (v: string) => void;
  onLanguageChange: (v: Language) => void;
  onAutoDownloadMdChange: (v: boolean) => void;
  onSave: () => Promise<{ ok: boolean; error?: string }>;
}

export default function SettingsTab({
  provider, baseUrl, model, apiKey, language, autoDownloadMd,
  onProviderChange, onBaseUrlChange, onModelChange, onApiKeyChange,
  onLanguageChange, onAutoDownloadMdChange, onSave,
}: SettingsTabProps) {
  const [showKey, setShowKey] = useState(false);
  const [status, setStatus] = useState<{ message: string; type: 'success' | 'error' | '' }>({ message: '', type: '' });

  const handleSave = useCallback(async () => {
    const result = await onSave();
    if (result.ok) {
      setStatus({ message: '设置已保存', type: 'success' });
    } else {
      setStatus({ message: result.error || '保存失败', type: 'error' });
    }
  }, [onSave]);

  return (
    <div>
      {/* Provider */}
      <div className="mb-3.5">
        <label className="block text-xs font-semibold mb-1 text-x-text-secondary">接口方式</label>
        <select
          value={provider}
          onChange={(e) => onProviderChange(e.target.value as AIProvider)}
          className={INPUT_CLS}
        >
          <option value="openai">OpenAI</option>
          <option value="claude">Claude (Anthropic)</option>
        </select>
      </div>

      {/* Base URL */}
      <div className="mb-3.5">
        <label className="block text-xs font-semibold mb-1 text-x-text-secondary">Base URL</label>
        <input
          type="text"
          value={baseUrl}
          onChange={(e) => onBaseUrlChange(e.target.value)}
          placeholder={DEFAULT_BASE_URLS[provider]}
          className={INPUT_CLS}
        />
        <div className="text-[11px] text-x-text-muted mt-0.5">
          默认: {DEFAULT_BASE_URLS[provider]}
        </div>
      </div>

      {/* API Key */}
      <div className="mb-3.5">
        <label className="block text-xs font-semibold mb-1 text-x-text-secondary">API Key</label>
        <div className="relative">
          <input
            type={showKey ? 'text' : 'password'}
            value={apiKey}
            onChange={(e) => onApiKeyChange(e.target.value)}
            placeholder="输入你的 API Key"
            className={INPUT_CLS + ' pr-9'}
          />
          <button
            onClick={() => setShowKey(!showKey)}
            className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer text-sm py-0.5 px-1 opacity-50 hover:opacity-100 transition-opacity"
            title="显示/隐藏"
          >
            👁
          </button>
        </div>
      </div>

      {/* Model */}
      <div className="mb-3.5">
        <label className="block text-xs font-semibold mb-1 text-x-text-secondary">
          Model <span className="font-normal text-x-text-muted">(可选)</span>
        </label>
        <input
          type="text"
          value={model}
          onChange={(e) => onModelChange(e.target.value)}
          placeholder="留空使用默认模型"
          className={INPUT_CLS}
        />
        <div className="text-[11px] text-x-text-muted mt-0.5">
          默认: {DEFAULT_MODELS[provider]}
        </div>
      </div>

      {/* Language */}
      <div className="mb-3.5">
        <label className="block text-xs font-semibold mb-1 text-x-text-secondary">摘要语言</label>
        <select
          value={language}
          onChange={(e) => onLanguageChange(e.target.value as Language)}
          className={INPUT_CLS}
        >
          <option value="zh-CN">简体中文</option>
          <option value="zh-TW">繁體中文</option>
          <option value="en">English</option>
          <option value="ja">日本語</option>
          <option value="ko">한국어</option>
        </select>
      </div>

      {/* Auto download Markdown */}
      <div className="mb-4">
        <label className="flex items-center gap-2 cursor-pointer text-[13px] font-medium text-x-text">
          <input
            type="checkbox"
            checked={autoDownloadMd}
            onChange={(e) => onAutoDownloadMdChange(e.target.checked)}
            className="w-4 h-4 accent-x-blue cursor-pointer"
          />
          <span>自动下载 Markdown 文件</span>
        </label>
        <div className="text-[11px] text-x-text-muted mt-0.5 ml-6">
          收藏时自动保存 .md 文件到本地
        </div>
      </div>

      {/* Save */}
      <button
        onClick={handleSave}
        className="w-full py-2.5 bg-x-blue text-white border-none rounded-full text-[13px] font-bold cursor-pointer hover:bg-x-blue-hover active:bg-x-blue-active transition-colors"
      >
        保存设置
      </button>

      <StatusMessage message={status.message} type={status.type} />
    </div>
  );
}
