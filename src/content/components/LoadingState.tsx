
export default function LoadingState() {
  return (
    <div className="flex items-center gap-2.5 py-1.5">
      <div className="w-[18px] h-[18px] border-[2.5px] border-x-border border-t-x-blue rounded-full animate-spin" />
      <span className="text-x-text-secondary dark:text-x-text-dark-secondary text-[13px]">
        正在生成摘要...
      </span>
    </div>
  );
}
