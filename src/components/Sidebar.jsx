import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Overview' },
  { to: '/searching', label: 'Searching' },
  { to: '/sorting', label: 'Sorting' },
  { to: '/stack', label: 'Stack' },
  { to: '/queue', label: 'Queue' },
  { to: '/linked-list', label: 'Linked List' },
  { to: '/hashing', label: 'Hashing' }
];

function Sidebar({ isOpen }) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 w-60 border-r border-slate-200/60 bg-surface-light/90 px-4 py-5 text-sm font-medium text-slate-500 backdrop-blur-md transition-transform duration-300 dark:border-slate-800/70 dark:bg-surface-dark/95 md:static md:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="hidden items-center gap-2 pb-4 md:flex">
        <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-primary to-accent shadow-md" />
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">
            CS Dashboard
          </p>
          <p className="text-xs font-medium text-slate-200">DSA Modules</p>
        </div>
      </div>
      <nav className="mt-2 space-y-1 md:mt-4">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) =>
              `flex items-center justify-between rounded-xl px-3 py-2.5 text-xs tracking-tight transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800/80 dark:hover:text-slate-50 ${
                isActive
                  ? 'bg-slate-900 text-slate-50 shadow-sm ring-1 ring-slate-800 dark:bg-slate-50 dark:text-slate-900 dark:ring-slate-200'
                  : ''
              }`
            }
          >
            <span>{link.label}</span>
            <span className="text-[10px] text-slate-400">DSA</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
