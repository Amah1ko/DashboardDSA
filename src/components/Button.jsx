function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ariaLabel,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center rounded-xl font-medium tracking-tight transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background-light dark:focus-visible:ring-offset-background-dark disabled:cursor-not-allowed disabled:opacity-60';

  const variants = {
    primary:
      'bg-primary text-white shadow-sm hover:bg-primary-dark dark:bg-primary dark:hover:bg-primary-dark',
    outline:
      'border border-slate-300 bg-transparent text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-100 dark:hover:bg-slate-800/80',
    ghost:
      'bg-transparent text-slate-600 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/80'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-2.5 text-sm',
    icon: 'h-9 w-9 text-sm'
  };

  return (
    <button
      aria-label={ariaLabel}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
