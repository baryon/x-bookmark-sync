import { useState, useCallback } from 'react';
import type { CardState } from '@shared/types';
import { MAX_VISIBLE_CARDS } from '@shared/constants';

export function useCardManager() {
  const [cards, setCards] = useState<CardState[]>([]);

  const createCard = useCallback((id: string) => {
    setCards((prev) => {
      let next = [...prev];
      // Auto-dismiss oldest if at capacity
      while (next.length >= MAX_VISIBLE_CARDS) {
        next = next.slice(1);
      }
      next.push({ id, content: null, isError: false, isLoading: true, tweetUrl: null });
      return next;
    });
  }, []);

  const updateCard = useCallback((id: string, content: string, isError: boolean, tweetUrl?: string) => {
    setCards((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, content, isError, isLoading: false, tweetUrl: tweetUrl ?? null }
          : c,
      ),
    );
  }, []);

  const dismissCard = useCallback((id: string) => {
    setCards((prev) => prev.filter((c) => c.id !== id));
  }, []);

  return { cards, createCard, updateCard, dismissCard };
}
