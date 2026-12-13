const VARIANT_CLASSES = {
  default: 'bg-light-surface-variant border border-light-outline text-light-on-surface shadow-sm',
  surface: 'bg-light-surface border border-light-outline text-light-on-surface shadow-sm',
  glass: 'bg-light-surface/80 backdrop-blur-md border border-light-outline text-light-on-surface shadow-sm',
  lime: 'bg-lime text-on-lime shadow-sm',
  fresh: 'bg-fresh-bg border border-light-outline text-on-fresh shadow-sm',
  good: 'bg-good-bg border border-light-outline text-on-good shadow-sm',
  expiring: 'bg-expiring-bg border border-light-outline text-on-expiring shadow-sm',
};

export default function Card({
  children,
  variant = 'default',
  className = '',
  as: Component = 'article',
  ...props
}) {
  return (
    <Component
      className={`rounded-xl p-gutter-md sm:p-gutter-lg ${VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.default} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
