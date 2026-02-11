import { useState, useCallback } from 'react';
import type { HistoryEntry } from '@shared/types';

interface UseHistoryReturn {
  history: HistoryEntry[];
  load: () => Promise<void>;
  clear: () => Promise<void>;
}

export function useHistory(): UseHistoryReturn {
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const load = useCallback(async () => {
    const result = await chrome.storage.local.get({ history: [] });
    setHistory(result.history);
  }, []);

  const clear = useCallback(async () => {
    await chrome.storage.local.set({ history: [] });
    setHistory([]);
  }, []);

  return { history, load, clear };
}

export function formatRelativeTime(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) return '刚刚';
  if (minutes < 60) return minutes + ' 分钟前';
  if (hours < 24) return hours + ' 小时前';
  if (days < 30) return days + ' 天前';

  const d = new Date(timestamp);
  return (d.getMonth() + 1) + '/' + d.getDate();
}
