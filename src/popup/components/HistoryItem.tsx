import { useState } from 'react';
import type { HistoryEntry } from '@shared/types';
import { formatRelativeTime } from '../hooks/useHistory';

interface HistoryItemProps {
  entry: HistoryEntry;
}

export default function HistoryItem({ entry }: HistoryItemProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="py-2.5 border-b border-x-border last:border-b-0">
      {/* Header */}
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs font-bold text-x-text whitespace-nowrap overflow-hidden text-ellipsis max-w-[200px]">
          {entry.author || 'Unknown'}
        </span>
        <span className="text-[11px] text-x-text-muted shrink-0">
          {formatRelativeTime(entry.timestamp)}
        </span>
      </div>

      {/* Preview */}
      <div className="text-xs text-x-text-secondary leading-6 mb-1.5 line-clamp-2">
        {entry.tweetPreview || ''}
      </div>

      {/* TLDR (expandable) */}
      <div className={`overflow-hidden transition-[max-height] duration-300 ease-in-out ${expanded ? 'max-h-[500px]' : 'max-h-0'}`}>
        <div className="text-xs leading-6 text-x-text p-2 px-2.5 bg-[#f7f9f9] rounded-lg mb-1.5 whitespace-pre-wrap break-words">
          {entry.tldr || ''}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2.5">
        {entry.tweetUrl && (
          <a
            href={entry.tweetUrl}
            target="_blank"
            rel="noopener"
            className="text-[11px] text-x-blue no-underline font-medium hover:underline"
          >
            查看原帖 ↗
          </a>
        )}
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-[11px] text-x-blue bg-transparent border-none cursor-pointer p-0 font-medium hover:underline"
        >
          {expanded ? '收起摘要' : '展开摘要'}
        </button>
      </div>
    </div>
  );
}
