import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Mail,
  Database,
  FileText,
  Calendar,
  GitBranch,
  BarChart3,
  BookOpen,
  Bell,
  Settings,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Building2,
  UserCircle,
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const navItems = [
  { path: '/dashboard',     label: 'Dashboard',      icon: LayoutDashboard },
  { path: '/emails',        label: 'Emails',         icon: Mail },
  { path: '/data',          label: 'Data Sources',   icon: Database },
  { path: '/documents',     label: 'Documents',      icon: FileText },
  { path: '/calendar',      label: 'Calendar',       icon: Calendar },
  { path: '/workflows',     label: 'Workflows',      icon: GitBranch },
  { path: '/reports',       label: 'Reports',        icon: BarChart3 },
  { path: '/knowledge',     label: 'Knowledge Base', icon: BookOpen },
  { path: '/notifications', label: 'Notifications',  icon: Bell },
  { path: '/settings',      label: 'Settings',       icon: Settings },
];

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/dashboard') return location.pathname === '/' || location.pathname.startsWith('/dashboard');
    return location.pathname.startsWith(path);
  };

  return (
    <aside
      className={`
        fixed left-0 top-0 h-full bg-white border-r border-slate-200 z-40
        flex flex-col transition-all duration-300 ease-in-out
        ${collapsed ? 'w-16' : 'w-64'}
      `}
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-slate-200 flex-shrink-0">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600 flex-shrink-0">
          <Cpu className="w-4 h-4 text-white" />
        </div>
        {!collapsed && (
          <div className="ml-3 overflow-hidden">
            <p className="text-sm font-700 text-slate-900 leading-none truncate">AdminAI</p>
            <p className="text-xs text-slate-400 mt-0.5 truncate">Workflow Automation</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2">
        <ul className="space-y-0.5">
          {navItems.map(({ path, label, icon: Icon }) => (
            <li key={path}>
              <NavLink
                to={path}
                title={collapsed ? label : undefined}
                className={() =>
                  `
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                  transition-colors duration-150
                  ${isActive(path)
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }
                  ${collapsed ? 'justify-center' : ''}
                `
                }
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                {!collapsed && <span className="truncate">{label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* User / Org section */}
      <div className="border-t border-slate-200 p-3 flex-shrink-0">
        {!collapsed ? (
          <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-slate-50 cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
              <UserCircle className="w-5 h-5 text-indigo-600" />
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-slate-900 truncate">Admin User</p>
              <div className="flex items-center gap-1">
                <Building2 className="w-3 h-3 text-slate-400" />
                <p className="text-xs text-slate-400 truncate">VCET Placement Cell</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex justify-center py-2">
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center cursor-pointer">
              <UserCircle className="w-5 h-5 text-indigo-600" />
            </div>
          </div>
        )}
      </div>

      {/* Collapse toggle */}
      <button
        onClick={onToggle}
        className="
          absolute -right-3 top-20
          w-6 h-6 rounded-full bg-white border border-slate-200 shadow-sm
          flex items-center justify-center
          hover:bg-slate-50 transition-colors z-50
        "
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed
          ? <ChevronRight className="w-3 h-3 text-slate-500" />
          : <ChevronLeft  className="w-3 h-3 text-slate-500" />
        }
      </button>
    </aside>
  );
}
