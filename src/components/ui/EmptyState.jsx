import Button from './Button.jsx';

export default function EmptyState({
  icon: IconComponent,
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  className = '',
}) {
  return (
    <div
      className={`rounded-xl bg-light-surface-variant border border-light-outline p-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-md ${className}`}
    >
      {IconComponent && (
        <div className="w-16 h-16 rounded-full bg-light-surface border border-light-outline flex items-center justify-center text-light-on-surface-variant shadow-sm">
          <IconComponent className="w-8 h-8" aria-hidden="true" />
        </div>
      )}
      <div className="flex flex-col gap-gutter-xs max-w-sm">
        <h2 className="font-headline text-headline-md text-light-on-surface">{title}</h2>
        <p className="font-body text-body-md text-light-on-surface-variant">{description}</p>
      </div>
      {(actionLabel || secondaryActionLabel) && (
        <div className="flex flex-wrap items-center justify-center gap-gutter-sm pt-gutter-xs">
          {actionLabel && onAction && (
            <Button variant="primary" size="md" onClick={onAction}>
              {actionLabel}
            </Button>
          )}
          {secondaryActionLabel && onSecondaryAction && (
            <Button variant="secondary" size="md" onClick={onSecondaryAction}>
              {secondaryActionLabel}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
