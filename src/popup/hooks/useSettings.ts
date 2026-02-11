import { useState, useEffect, useCallback } from 'react';
import type { AIProvider, Language, Settings } from '@shared/types';
import { DEFAULT_BASE_URLS } from '@shared/constants';
import { encryptApiKey, decryptApiKey } from '@shared/encryption';

interface UseSettingsReturn {
  settings: Settings;
  apiKey: string;
  setProvider: (v: AIProvider) => void;
  setBaseUrl: (v: string) => void;
  setModel: (v: string) => void;
  setApiKey: (v: string) => void;
  setLanguage: (v: Language) => void;
  setAutoDownloadMd: (v: boolean) => void;
  save: () => Promise<{ ok: boolean; error?: string }>;
  loaded: boolean;
}

export function useSettings(): UseSettingsReturn {
  const [settings, setSettings] = useState<Settings>({
    provider: 'openai',
    baseUrl: '',
    model: '',
    language: 'zh-CN',
    autoDownloadMd: true,
  });
  const [apiKey, setApiKey] = useState('');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const syncData = await chrome.storage.sync.get({
        provider: 'openai',
        baseUrl: '',
        model: '',
        apiKey: '',
        language: 'zh-CN',
        autoDownloadMd: true,
      });

      // Migrate plaintext key from sync → encrypted local
      if (syncData.apiKey) {
        const encrypted = await encryptApiKey(syncData.apiKey);
        await chrome.storage.local.set({ encryptedApiKey: encrypted });
        await chrome.storage.sync.remove('apiKey');
      }

      let apiKeyPlain = '';
      const localData = await chrome.storage.local.get('encryptedApiKey');
      if (localData.encryptedApiKey) {
        try {
          apiKeyPlain = await decryptApiKey(localData.encryptedApiKey);
        } catch {
          // Decryption failed — user will re-enter
        }
      }

      setSettings({
        provider: syncData.provider as AIProvider,
        baseUrl: syncData.baseUrl as string,
        model: syncData.model as string,
        language: syncData.language as Language,
        autoDownloadMd: syncData.autoDownloadMd as boolean,
      });
      setApiKey(apiKeyPlain);
      setLoaded(true);
    })();
  }, []);

  // When provider changes, reset baseUrl to the new provider's default
  const setProvider = useCallback((v: AIProvider) => {
    setSettings((s) => ({
      ...s,
      provider: v,
      baseUrl: DEFAULT_BASE_URLS[v],
      model: '',
    }));
  }, []);

  const save = useCallback(async () => {
    const trimmed = apiKey.trim();
    if (!trimmed) return { ok: false, error: '请填写 API Key' };

    const encrypted = await encryptApiKey(trimmed);
    await chrome.storage.local.set({ encryptedApiKey: encrypted });

    await chrome.storage.sync.set({
      provider: settings.provider,
      baseUrl: settings.baseUrl.trim(),
      model: settings.model.trim(),
      language: settings.language,
      autoDownloadMd: settings.autoDownloadMd,
    });

    return { ok: true };
  }, [apiKey, settings]);

  return {
    settings,
    apiKey,
    setProvider,
    setBaseUrl: (v) => setSettings((s) => ({ ...s, baseUrl: v })),
    setModel: (v) => setSettings((s) => ({ ...s, model: v })),
    setApiKey,
    setLanguage: (v) => setSettings((s) => ({ ...s, language: v })),
    setAutoDownloadMd: (v) => setSettings((s) => ({ ...s, autoDownloadMd: v })),
    save,
    loaded,
  };
}
