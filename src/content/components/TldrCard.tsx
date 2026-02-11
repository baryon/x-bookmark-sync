import { useState, useEffect, useRef } from 'react';
import type { CardState } from '@shared/types';
import LoadingState from './LoadingState';
import TldrContent from './TldrContent';
import OriginalLink from './OriginalLink';

interface TldrCardProps {
  card: CardState;
  onDismiss: (id: string) => void;
}

export default function TldrCard({ card, onDismiss }: TldrCardProps) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!card.isLoading && card.content) {
      timerRef.current = setTimeout(() => onDismiss(card.id), 60000);
    }
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [card.isLoading, card.content, card.id, onDismiss]);

  const [fading, setFading] = useState(false);

  const handleDismiss = () => {
    setFading(true);
    setTimeout(() => onDismiss(card.id), 300);
  };

  return (
    <div className={`w-[420px] max-h-[55vh] bg-white dark:bg-x-bg-dark rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.16),0_2px_8px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)] overflow-hidden pointer-events-auto font-[-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif] ${
      fading ? 'animate-fade-out' : 'animate-slide-in'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between py-2.5 px-3.5 border-b border-x-border dark:border-x-border-dark">
        <span className="text-sm font-bold text-x-text dark:text-x-text-dark">
          {'\u{1F4DA}'} 收藏到就是学到
        </span>
        <button
          onClick={handleDismiss}
          className="bg-transparent border-none text-xl cursor-pointer text-x-text-secondary dark:text-x-text-dark-secondary p-0.5 px-1.5 rounded-full leading-none hover:bg-black/[.06] dark:hover:bg-white/[.08] hover:text-x-text dark:hover:text-x-text-dark transition-colors"
        >
          ×
        </button>
      </div>

      {/* Body */}
      <div className="p-3 px-3.5 max-h-[calc(55vh-44px)] overflow-y-auto scrollbar-thin">
        {card.isLoading ? (
          <LoadingState />
        ) : (
          <>
            <div className={card.isError ? 'text-x-error' : ''}>
              <TldrContent text={card.content || ''} />
            </div>
            {!card.isError && card.tweetUrl && (
              <OriginalLink url={card.tweetUrl} />
            )}
          </>
        )}
      </div>
    </div>
  );
}
