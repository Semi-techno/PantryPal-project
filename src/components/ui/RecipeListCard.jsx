import { Heart, UtensilsCrossed } from 'lucide-react';

export default function RecipeListCard({
  recipe,
  saved = false,
  onToggleSave,
  onOpen,
  embedded = false,
}) {
  const isReady = (recipe.missingCount ?? 0) === 0;

  return (
    <article
      className={
        embedded
          ? 'flex items-center justify-between gap-gutter-md h-full'
          : 'rounded-xl bg-light-surface-variant border border-light-outline p-gutter-sm flex items-center justify-between gap-gutter-md transition-colors duration-state-change hover:bg-light-surface'
      }
    >
      <button
        type="button"
        onClick={() => onOpen?.(recipe)}
        className="flex items-center gap-gutter-md flex-1 min-w-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-lg"
      >
        {recipe.image ? (
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-16 h-16 rounded-md object-cover shrink-0 border border-light-outline"
            loading="lazy"
          />
        ) : (
          <div className="w-16 h-16 rounded-md bg-lime-tint text-on-fresh flex items-center justify-center shrink-0">
            <UtensilsCrossed className="w-6 h-6" aria-hidden="true" />
          </div>
        )}
        <div className="flex flex-col gap-gutter-xs min-w-0">
          <h3 className="font-title text-title-md text-light-on-surface truncate">
            {recipe.title}
          </h3>
          <div className="flex flex-wrap items-center gap-gutter-xs">
            <span
              className={`px-gutter-sm py-0.5 rounded-full font-label text-label-sm shrink-0 ${
                isReady
                  ? 'bg-lime text-on-lime'
                  : 'bg-expiring-bg text-on-expiring'
              }`}
            >
              {isReady ? 'Ready' : `Missing ${recipe.missingCount} item${recipe.missingCount === 1 ? '' : 's'}`}
            </span>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {recipe.time} · {recipe.servings}
            </p>
          </div>
        </div>
      </button>

      {onToggleSave && (
        <button
          type="button"
          aria-label={saved ? `Remove ${recipe.title} from saved` : `Save ${recipe.title}`}
          aria-pressed={saved}
          onClick={() => onToggleSave(recipe.id)}
          className={`w-10 h-10 rounded-full inline-flex items-center justify-center shrink-0 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
            saved
              ? 'text-danger hover:bg-light-surface'
              : 'text-light-on-surface-variant hover:bg-light-surface hover:text-light-on-surface'
          }`}
        >
          <Heart className={`w-5 h-5 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
        </button>
      )}
    </article>
  );
}
