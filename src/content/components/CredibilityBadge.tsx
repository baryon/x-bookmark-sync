
interface CredibilityBadgeProps {
  score: number;
  label: string;
  justification: string;
}

export default function CredibilityBadge({ score, label, justification }: CredibilityBadgeProps) {
  let badgeClass: string;
  if (score >= 7) {
    badgeClass = 'bg-score-high-bg text-score-high-text dark:bg-score-high-bg-dark dark:text-score-high-text-dark';
  } else if (score >= 4) {
    badgeClass = 'bg-score-mid-bg text-score-mid-text dark:bg-score-mid-bg-dark dark:text-score-mid-text-dark';
  } else {
    badgeClass = 'bg-score-low-bg text-score-low-text dark:bg-score-low-bg-dark dark:text-score-low-text-dark';
  }

  return (
    <div className="mt-2.5 p-1.5 px-2.5 rounded-lg bg-black/[.03] dark:bg-white/[.05] text-xs leading-6">
      {label}:{' '}
      <span className={`inline-block font-extrabold py-px px-[7px] rounded-md text-[13px] ${badgeClass}`}>
        {score}/10
      </span>
      {justification && <span> — {justification}</span>}
    </div>
  );
}
