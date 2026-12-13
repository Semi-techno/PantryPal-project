import {
  Apple,
  Leaf,
  Milk,
  Egg,
  Croissant,
  Bean,
  Droplets,
  Snowflake,
  Sprout,
  Package,
  Minus,
  Plus,
  BookmarkCheck,
  Trash2,
  Bookmark,
} from 'lucide-react';

const TONE_STYLES = {
  fresh: {
    card: 'bg-fresh-bg border-light-outline',
    iconBg: 'bg-lime text-on-lime',
    text: 'text-on-fresh',
  },
  good: {
    card: 'bg-good-bg border-light-outline',
    iconBg: 'bg-good text-on-good',
    text: 'text-on-good',
  },
  expiring: {
    card: 'bg-expiring-bg border-light-outline',
    iconBg: 'bg-expiring text-on-lime',
    text: 'text-on-expiring',
  },
  frozen: {
    card: 'bg-light-surface-variant border-light-outline',
    iconBg: 'bg-light-surface text-light-on-surface border border-light-outline',
    text: 'text-light-on-surface',
  },
};

function pickIcon(name = '', zone = '') {
  const n = name.toLowerCase();
  if (zone === 'Freezer' || n.includes('frozen') || n.includes('pastry')) return Snowflake;
  if (n.includes('apple') || n.includes('berry') || n.includes('fruit')) return Apple;
  if (n.includes('spinach') || n.includes('lettuce') || n.includes('herb') || n.includes('rosemary')) return Leaf;
  if (n.includes('milk') || n.includes('cream') || n.includes('yogurt')) return Milk;
  if (n.includes('egg')) return Egg;
  if (n.includes('bread') || n.includes('sourdough') || n.includes('rice')) return Croissant;
  if (n.includes('bean') || n.includes('lentil')) return Bean;
  if (n.includes('oil') || n.includes('sauce')) return Droplets;
  if (n.includes('mushroom') || n.includes('garlic') || n.includes('carrot')) return Sprout;
  return Package;
}

export default function IngredientRow({
  item,
  statusTone = 'fresh',
  reservedAmount = 0,
  onDecrement,
  onIncrement,
  onReserve,
  onRemove,
  displayExpiry,
  embedded = false,
}) {
  const styles = TONE_STYLES[statusTone] ?? TONE_STYLES.fresh;
  const IconComp = pickIcon(item.name, item.zone);
  const qtyDisplay = item.totalQty ?? item.qtyValue ?? 0;

  return (
    <article
      className={
        embedded
          ? 'flex flex-col gap-gutter-sm h-full justify-between'
          : `rounded-xl border p-gutter-md flex flex-col gap-gutter-sm transition-all duration-state-change hover:shadow-sm ${styles.card}`
      }
    >
      <div className="flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-md min-w-0">
          <div className={`w-12 h-12 rounded-md flex items-center justify-center shrink-0 ${styles.iconBg}`}>
            <IconComp className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h3 className={`font-title text-title-md truncate ${styles.text}`}>{item.name}</h3>
            <p className={`font-body text-body-sm opacity-90 truncate ${styles.text}`}>
              {displayExpiry || item.status || item.zone}
              {item.qtyUnit ? ` · ${qtyDisplay}${item.qtyUnit === 'pcs' || item.qtyUnit === 'can' || item.qtyUnit === 'pack' ? ` ${item.qtyUnit}` : item.qtyUnit}` : ''}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-gutter-xs shrink-0">
          <button
            type="button"
            aria-label={`Decrease ${item.name}`}
            onClick={() => onDecrement?.(item)}
            className="w-9 h-9 rounded-full bg-light-surface border border-light-outline text-light-on-surface inline-flex items-center justify-center hover:bg-light-surface-variant transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Minus className="w-4 h-4" aria-hidden="true" />
          </button>
          <span className={`font-title text-title-md min-w-[2.25rem] text-center tabular-nums ${styles.text}`}>
            {qtyDisplay}
          </span>
          <button
            type="button"
            aria-label={`Increase ${item.name}`}
            onClick={() => onIncrement?.(item)}
            className="w-9 h-9 rounded-full bg-light-surface border border-light-outline text-light-on-surface inline-flex items-center justify-center hover:bg-light-surface-variant transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Optional footer metadata + quick actions */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-gutter-xs border-t border-black/5">
        <div className="flex flex-wrap items-center gap-1.5 text-label-sm">
          <span className={`px-2 py-0.5 rounded-full bg-light-surface/70 text-light-on-surface font-label`}>
            {item.zone}
          </span>
          {reservedAmount > 0 && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-light-surface/85 text-light-on-surface font-label">
              <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
              {reservedAmount}{item.qtyUnit || ''} reserved{item.reservedNote ? ` · ${item.reservedNote}` : ''}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {onReserve && (
            <button
              type="button"
              onClick={() => onReserve(item)}
              aria-label={`Reserve ${item.name}`}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface/80 hover:bg-light-surface border border-light-outline text-light-on-surface text-body-sm font-label transition-colors"
            >
              <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reserve</span>
            </button>
          )}
          {onRemove && (
            <button
              type="button"
              onClick={() => onRemove(item.id)}
              aria-label={`Remove ${item.name}`}
              className="w-7 h-7 rounded-full bg-light-surface/80 hover:bg-expiring hover:text-on-lime text-light-on-surface-variant inline-flex items-center justify-center transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
