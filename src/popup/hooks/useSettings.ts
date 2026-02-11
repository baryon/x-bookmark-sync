import { useState, useEffect, useCallback } from 'react';
import type { Language, Settings } from '@shared/types';
import { parseXHandle } from '@shared/constants';

export function useSettings() {
  const [settings, setSettings] = useState<Settings>({ language: 'zh-CN', xHandle: '' });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    chrome.storage.sync.get({ language: 'zh-CN', xHandle: '' }, (data) => {
      setSettings({ language: data.language as Language, xHandle: data.xHandle as string });
      setLoaded(true);
    });
  }, []);

  const setLanguage = useCallback((v: Language) => {
    setSettings((s) => ({ ...s, language: v }));
  }, []);

  const setXHandle = useCallback((v: string) => {
    setSettings((s) => ({ ...s, xHandle: v }));
  }, []);

  const save = useCallback(async () => {
    const normalizedHandle = parseXHandle(settings.xHandle);
    setSettings((s) => ({ ...s, xHandle: normalizedHandle }));
    await chrome.storage.sync.set({ language: settings.language, xHandle: normalizedHandle });
    return { ok: true };
  }, [settings]);

  return { settings, loaded, setLanguage, setXHandle, save };
}
