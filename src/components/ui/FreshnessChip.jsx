import { SlidersHorizontal } from 'lucide-react';

const TONE_STYLES = {
  all: {
    base: 'bg-light-surface border border-light-outline text-light-on-surface',
    active: 'ring-2 ring-light-primary bg-light-surface-variant',
    badge: 'bg-light-surface-variant text-light-on-surface',
  },
  fresh: {
    base: 'bg-fresh-bg border border-light-outline text-on-fresh',
    active: 'ring-2 ring-on-fresh/40',
    badge: 'bg-fresh text-on-lime',
  },
  good: {
    base: 'bg-good-bg border border-light-outline text-on-good',
    active: 'ring-2 ring-on-good/40',
    badge: 'bg-good text-on-good',
  },
  expiring: {
    base: 'bg-expiring-bg border border-light-outline text-on-expiring',
    active: 'ring-2 ring-on-expiring/40',
    badge: 'bg-expiring text-on-lime',
  },
};

export default function FreshnessChip({
  tone = 'all',
  label,
  count,
  active = false,
  onClick,
  showFilterIcon = false,
}) {
  const styles = TONE_STYLES[tone] ?? TONE_STYLES.all;
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex items-center gap-gutter-xs pl-gutter-xs pr-gutter-md py-gutter-xs rounded-full font-label text-label-md shrink-0 transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${styles.base} ${active ? styles.active : 'opacity-85 hover:opacity-100'}`}
    >
      <span
        className={`w-5 h-5 rounded-full inline-flex items-center justify-center font-label text-label-sm tabular-nums ${styles.badge}`}
      >
        {count}
      </span>
      {showFilterIcon && <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
}
