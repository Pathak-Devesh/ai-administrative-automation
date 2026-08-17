import { useLocation, Link } from 'react-router-dom';
import { Bell, Search, UserCircle, ChevronRight } from 'lucide-react';
import { mockNotifications } from '@/mock/notifications';

const pageTitles: Record<string, string> = {
  '/dashboard':     'Dashboard',
  '/emails':        'Email Management',
  '/emails/send':   'Send Emails',
  '/emails/auto-reply': 'Auto Reply',
  '/data':          'Data Sources',
  '/documents':     'Documents',
  '/calendar':      'Calendar',
  '/workflows':     'Workflows',
  '/reports':       'Reports',
  '/knowledge':     'Knowledge Base',
  '/notifications': 'Notifications',
  '/settings':      'Settings',
};

function getPageTitle(pathname: string): string {
  // Exact match first
  if (pageTitles[pathname]) return pageTitles[pathname];
  // Workflow detail page
  if (pathname.startsWith('/workflows/')) return 'Workflow Detail';
  // Partial match
  const prefix = Object.keys(pageTitles).find((k) => pathname.startsWith(k) && k !== '/dashboard');
  return prefix ? pageTitles[prefix] : 'Dashboard';
}

function getBreadcrumbs(pathname: string): { label: string; path: string }[] {
  const crumbs: { label: string; path: string }[] = [{ label: 'Home', path: '/dashboard' }];
  if (pathname === '/dashboard' || pathname === '/') return crumbs;
  const title = getPageTitle(pathname);
  crumbs.push({ label: title, path: pathname });
  return crumbs;
}

interface TopbarProps {
  sidebarCollapsed: boolean;
}

export function Topbar({ sidebarCollapsed }: TopbarProps) {
  const location = useLocation();
  const unreadCount = mockNotifications.filter((n) => !n.isRead).length;
  const breadcrumbs = getBreadcrumbs(location.pathname);
  const pageTitle = getPageTitle(location.pathname);

  return (
    <header
      className={`
        fixed top-0 right-0 z-30 h-16 bg-white border-b border-slate-200
        flex items-center px-6 gap-4 transition-all duration-300
        ${sidebarCollapsed ? 'left-16' : 'left-64'}
      `}
    >
      {/* Page title + breadcrumbs */}
      <div className="flex-1 min-w-0">
        <h1 className="text-lg font-semibold text-slate-900 leading-none">{pageTitle}</h1>
        {breadcrumbs.length > 1 && (
          <nav className="flex items-center gap-1 mt-0.5">
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb.path} className="flex items-center gap-1">
                {i > 0 && <ChevronRight className="w-3 h-3 text-slate-400" />}
                <Link
                  to={crumb.path}
                  className={`text-xs transition-colors ${
                    i === breadcrumbs.length - 1
                      ? 'text-slate-500 cursor-default pointer-events-none'
                      : 'text-indigo-600 hover:text-indigo-700'
                  }`}
                >
                  {crumb.label}
                </Link>
              </span>
            ))}
          </nav>
        )}
      </div>

      {/* Search */}
      <div className="relative hidden md:block">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search anything..."
          className="
            pl-9 pr-4 py-2 text-sm rounded-lg border border-slate-200
            bg-slate-50 text-slate-900 placeholder:text-slate-400
            w-56 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
            focus:bg-white transition-all
          "
        />
      </div>

      {/* Notifications */}
      <Link
        to="/notifications"
        className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
        aria-label="Notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-semibold flex items-center justify-center leading-none">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </Link>

      {/* Avatar */}
      <div className="flex items-center gap-2 cursor-pointer group">
        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center">
          <UserCircle className="w-5 h-5 text-indigo-600" />
        </div>
        <div className="hidden md:block">
          <p className="text-sm font-medium text-slate-900 leading-none">Admin</p>
          <p className="text-xs text-slate-400 mt-0.5">admin@vcet.edu</p>
        </div>
      </div>
    </header>
  );
}
