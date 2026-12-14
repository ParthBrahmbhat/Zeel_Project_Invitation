export function OrnamentalDivider({ className = '' }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 my-4 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 max-w-20 bg-gradient-to-r from-transparent to-gold" />
      <span className="inline-block size-2 rotate-45 border border-gold bg-maroon/80" />
      <span className="inline-block size-1.5 rounded-full bg-gold" />
      <span className="inline-block size-2 rotate-45 border border-gold bg-maroon/80" />
      <span className="h-px flex-1 max-w-20 bg-gradient-to-l from-transparent to-gold" />
    </div>
  );
}
