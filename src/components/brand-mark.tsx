export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span className={`brand-wordmark ${className}`}>
      <span className="text-foreground">Chimichurr</span>
      <span className="text-accent">IA</span>
    </span>
  );
}
