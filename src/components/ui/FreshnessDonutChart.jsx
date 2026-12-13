export default function FreshnessDonutChart({
  freshPct = 0,
  goodPct = 0,
  expiringPct = 0,
  size = 'md',
}) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius; // ~263.89
  const freshLen = (freshPct / 100) * circumference;
  const goodLen = (goodPct / 100) * circumference;
  const expiringLen = (expiringPct / 100) * circumference;

  const sizeClass = size === 'sm' ? 'w-32 h-32' : 'w-36 h-36 sm:w-40 sm:h-40';

  return (
    <div
      className={`relative shrink-0 flex items-center justify-center ${sizeClass}`}
      role="img"
      aria-label={`Pantry freshness chart: ${freshPct}% fresh, ${goodPct}% good, ${expiringPct}% expiring`}
    >
      <svg viewBox="0 0 110 110" className="w-full h-full -rotate-90">
        {/* Track background */}
        <circle
          cx="55"
          cy="55"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="16"
          className="text-light-outline/50"
        />
        {freshPct > 0 && (
          <circle
            cx="55"
            cy="55"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="16"
            strokeDasharray={`${freshLen} ${circumference}`}
            strokeDashoffset="0"
            className="text-fresh transition-all duration-500"
          />
        )}
        {goodPct > 0 && (
          <circle
            cx="55"
            cy="55"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="16"
            strokeDasharray={`${goodLen} ${circumference}`}
            strokeDashoffset={-freshLen}
            className="text-good transition-all duration-500"
          />
        )}
        {expiringPct > 0 && (
          <circle
            cx="55"
            cy="55"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="16"
            strokeDasharray={`${expiringLen} ${circumference}`}
            strokeDashoffset={-(freshLen + goodLen)}
            className="text-expiring transition-all duration-500"
          />
        )}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
          {freshPct}%
        </span>
        <span className="font-label text-label-sm text-light-on-surface-variant">
          fresh
        </span>
      </div>
    </div>
  );
}
