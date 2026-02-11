
interface OriginalLinkProps {
  url: string;
}

export default function OriginalLink({ url }: OriginalLinkProps) {
  return (
    <div className="mt-2.5 pt-2 border-t border-x-border dark:border-x-border-dark">
      <a
        href={url}
        target="_blank"
        rel="noopener"
        className="text-xs text-x-blue no-underline font-medium hover:underline"
      >
        查看原帖 ↗
      </a>
    </div>
  );
}
