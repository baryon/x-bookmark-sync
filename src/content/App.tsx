import TldrCard from './components/TldrCard';
import { useCardManager } from './hooks/useCardManager';
import { useBookmarkDetector } from './hooks/useBookmarkDetector';

export default function App() {
  const { cards, createCard, updateCard, dismissCard } = useCardManager();

  useBookmarkDetector({ createCard, updateCard });

  return (
    <div className="fixed bottom-6 right-6 z-[10001] flex flex-col gap-3 pointer-events-none font-[-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif]">
      {cards.map((card) => (
        <TldrCard key={card.id} card={card} onDismiss={dismissCard} />
      ))}
    </div>
  );
}
