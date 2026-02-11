import { useEffect } from 'react';
import type { HistoryEntry } from '@shared/types';
import HistoryItem from './HistoryItem';

interface HistoryTabProps {
  history: HistoryEntry[];
  onLoad: () => Promise<void>;
  onClear: () => Promise<void>;
  active: boolean;
}

export default function HistoryTab({ history, onLoad, onClear, active }: HistoryTabProps) {
  useEffect(() => {
    if (active) onLoad();
  }, [active, onLoad]);

  const handleClear = () => {
    if (confirm('确定要清空所有历史记录吗？')) {
      onClear();
    }
  };

  if (history.length === 0) {
    return (
      <div>
        <div className="text-center text-x-text-muted text-[13px] py-8">
          还没有收藏记录
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="max-h-[420px] overflow-y-auto scrollbar-thin">
        {history.map((entry) => (
          <HistoryItem key={entry.id} entry={entry} />
        ))}
      </div>
      <button
        onClick={handleClear}
        className="w-full py-2 mt-2.5 bg-transparent text-x-error border-[1.5px] border-x-error rounded-full text-xs font-semibold cursor-pointer hover:bg-x-error hover:text-white transition-colors"
      >
        清空历史记录
      </button>
    </div>
  );
}
