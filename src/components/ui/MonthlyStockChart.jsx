const DEFAULT_DATA = [
  { month: 'Jul', used: 110, remaining: 90 },
  { month: 'Aug', used: 145, remaining: 70 },
  { month: 'Sep', used: 130, remaining: 85 },
  { month: 'Oct', used: 95, remaining: 120 },
  { month: 'Nov', used: 160, remaining: 105 },
  { month: 'Dec', used: 124, remaining: 182 },
];

export default function MonthlyStockChart({ data = DEFAULT_DATA }) {
  const maxVal = Math.max(200, ...data.flatMap((d) => [d.used, d.remaining]));
  const baseline = 192;
  const chartHeight = 176;
  const scale = chartHeight / maxVal;

  return (
    <div className="w-full overflow-x-auto" role="img" aria-label="Bar chart of used versus remaining stock from July to December">
      <svg viewBox="0 0 880 230" className="w-full min-w-[420px] h-auto overflow-visible">
        {[200, 150, 100, 50, 0].map((tick) => {
          const y = baseline - (tick / 200) * chartHeight;
          return (
            <g key={tick}>
              <line
                x1="48"
                y1={y}
                x2="860"
                y2={y}
                stroke="currentColor"
                strokeWidth="1"
                className="text-light-outline"
              />
              <text
                x="36"
                y={y + 4}
                textAnchor="end"
                fill="currentColor"
                className="font-label text-label-sm text-light-on-surface-variant tabular-nums"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {data.map((entry, idx) => {
          const groupX = 86 + idx * 130;
          const usedH = Math.max(4, Math.round(entry.used * scale));
          const remH = Math.max(4, Math.round(entry.remaining * scale));
          return (
            <g key={entry.month}>
              <rect
                x={groupX}
                y={baseline - usedH}
                width="32"
                height={usedH}
                rx="6"
                fill="currentColor"
                className="text-lime transition-all duration-300"
              />
              <rect
                x={groupX + 38}
                y={baseline - remH}
                width="32"
                height={remH}
                rx="6"
                fill="currentColor"
                className="text-good transition-all duration-300"
              />
              <text
                x={groupX + 35}
                y="218"
                textAnchor="middle"
                fill="currentColor"
                className="font-label text-label-md text-light-on-surface-variant"
              >
                {entry.month}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
