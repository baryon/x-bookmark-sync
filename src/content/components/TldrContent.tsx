import type { ReactNode } from 'react';
import CredibilityBadge from './CredibilityBadge';

interface TldrContentProps {
  text: string;
}

interface ParsedLine {
  type: 'heading' | 'score' | 'bullet' | 'numbered' | 'paragraph' | 'empty';
  content: string;
  // score-specific
  scoreValue?: number;
  scoreLabel?: string;
  scoreJustification?: string;
}

function parseLines(text: string): ParsedLine[] {
  return text.split('\n').map((line): ParsedLine => {
    const trimmed = line.trim();
    if (!trimmed) return { type: 'empty', content: '' };

    const headingMatch = trimmed.match(/^\*\*(.+?)\*\*\s*[-:]?\s*$/);
    if (headingMatch) return { type: 'heading', content: headingMatch[1] };

    const scoreMatch = trimmed.match(/^(Credibility|可信度|信頼度)\s*[:：]\s*(\d+)\s*\/\s*10/i);
    if (scoreMatch) {
      const justification = trimmed.slice(trimmed.indexOf('/10') + 3).replace(/^\s*[-\u2014]\s*/, '');
      return {
        type: 'score',
        content: trimmed,
        scoreLabel: scoreMatch[1],
        scoreValue: parseInt(scoreMatch[2], 10),
        scoreJustification: justification,
      };
    }

    const bulletMatch = trimmed.match(/^[-\u2022*]\s+(.*)/);
    if (bulletMatch) return { type: 'bullet', content: bulletMatch[1] };

    const numMatch = trimmed.match(/^\d+[.)]\s+(.*)/);
    if (numMatch) return { type: 'numbered', content: numMatch[1] };

    return { type: 'paragraph', content: trimmed };
  });
}

function InlineText({ text }: { text: string }) {
  const pattern = /(\*\*(.+?)\*\*|\*(.+?)\*)/g;
  const parts: ReactNode[] = [];
  let cursor = 0;
  let key = 0;

  for (const m of text.matchAll(pattern)) {
    if (m.index! > cursor) {
      parts.push(text.slice(cursor, m.index));
    }
    if (m[2]) {
      parts.push(<strong key={key++} className="font-bold text-x-text dark:text-white">{m[2]}</strong>);
    } else if (m[3]) {
      parts.push(<em key={key++}>{m[3]}</em>);
    }
    cursor = m.index! + m[0].length;
  }
  if (cursor < text.length) parts.push(text.slice(cursor));

  return <>{parts}</>;
}

export default function TldrContent({ text }: TldrContentProps) {
  const lines = parseLines(text);
  const elements: ReactNode[] = [];
  let currentList: { type: 'ul' | 'ol'; items: string[] } | null = null;
  let key = 0;

  function flushList() {
    if (!currentList) return;
    const Tag = currentList.type;
    const cls = currentList.type === 'ul'
      ? 'my-1.5 pl-[18px] list-disc marker:text-x-blue'
      : 'my-1.5 pl-5';
    elements.push(
      <Tag key={key++} className={cls}>
        {currentList.items.map((item, i) => (
          <li key={i} className="mb-1 pl-0.5 last:mb-0">
            <InlineText text={item} />
          </li>
        ))}
      </Tag>,
    );
    currentList = null;
  }

  for (const line of lines) {
    if (line.type === 'empty') { flushList(); continue; }

    if (line.type === 'heading') {
      flushList();
      elements.push(
        <div key={key++} className="text-xs font-bold uppercase tracking-wide text-x-blue mt-3 mb-1 pb-0.5 border-b border-x-blue/15 dark:border-x-blue/25 first:mt-0">
          {line.content}
        </div>,
      );
      continue;
    }

    if (line.type === 'score') {
      flushList();
      elements.push(
        <CredibilityBadge
          key={key++}
          score={line.scoreValue!}
          label={line.scoreLabel!}
          justification={line.scoreJustification!}
        />,
      );
      continue;
    }

    if (line.type === 'bullet') {
      if (currentList?.type !== 'ul') { flushList(); currentList = { type: 'ul', items: [] }; }
      currentList!.items.push(line.content);
      continue;
    }

    if (line.type === 'numbered') {
      if (currentList?.type !== 'ol') { flushList(); currentList = { type: 'ol', items: [] }; }
      currentList!.items.push(line.content);
      continue;
    }

    // paragraph
    flushList();
    elements.push(
      <p key={key++} className="m-0 mb-2 last:mb-0">
        <InlineText text={line.content} />
      </p>,
    );
  }
  flushList();

  return (
    <div className="text-[13px] leading-[1.65] text-x-text dark:text-x-text-dark">
      {elements}
    </div>
  );
}
