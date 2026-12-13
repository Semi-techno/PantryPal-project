const VARIANT_CLASSES = {
  primary:
    'bg-lime text-on-lime hover:brightness-95 shadow-sm active:-translate-y-px',
  secondary:
    'bg-light-surface text-light-primary border border-light-outline hover:bg-light-surface-variant active:-translate-y-px',
  ghost:
    'bg-transparent text-light-on-surface-variant hover:bg-light-surface-variant hover:text-light-on-surface',
  danger:
    'bg-expiring-bg text-on-expiring border border-expiring/30 hover:brightness-95',
};

const SIZE_CLASSES = {
  sm: 'px-3 py-1.5 text-label-md gap-1.5 rounded-lg',
  md: 'px-4 py-2 text-title-md gap-1.5 rounded-xl',
  lg: 'px-6 py-3 text-title-md gap-2 rounded-full',
  icon: 'w-10 h-10 p-0 rounded-full',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  disabled = false,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center font-title transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed shrink-0 ${VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary} ${SIZE_CLASSES[size] ?? SIZE_CLASSES.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
