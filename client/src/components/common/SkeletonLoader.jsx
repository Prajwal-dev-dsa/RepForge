export default function SkeletonLoader({ rows = 3, className = '' }) {
  return (
    <div className={`space-y-3 animate-pulse ${className}`} aria-busy="true" aria-label="Loading content">
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="h-14 rounded-lg bg-surface-container-high border border-outline-variant/50"
        />
      ))}
    </div>
  );
}
