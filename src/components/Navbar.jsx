import Button from './Button.jsx';

function Navbar({ theme, onToggleTheme, onToggleSidebar }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/60 bg-surface-light/80 backdrop-blur-md dark:border-slate-800/70 dark:bg-surface-dark/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6 lg:px-10">
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 md:hidden"
          >
            <span className="sr-only">Toggle navigation</span>
            <span className="h-[1.5px] w-5 bg-current" />
          </button>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
              University Presentation
            </p>
            <h1 className="text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-50 md:text-base">
              Data Structures &amp; Algorithms Dashboard
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-2 md:gap-3">
          <div className="hidden items-center gap-2 md:flex">
            <span className="pill">DSA Visualizations</span>
            <span className="pill">React • TailwindCSS</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            ariaLabel="Toggle theme"
            onClick={onToggleTheme}
            className="ml-1"
          >
            {theme === 'dark' ? (
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-yellow-400 text-[10px] font-bold text-slate-900 shadow">
                ☼
              </span>
            ) : (
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-slate-900 text-[10px] font-bold text-yellow-300 shadow">
                ☾
              </span>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
