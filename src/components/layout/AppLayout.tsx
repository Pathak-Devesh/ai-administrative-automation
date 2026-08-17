import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

interface AppLayoutProps {
  children: React.ReactNode;
}

/**
 * AppLayout
 * Wraps every page with the persistent sidebar + topbar.
 * The main content area adjusts its left offset based on sidebar state.
 */
export function AppLayout({ children }: AppLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      <Topbar sidebarCollapsed={collapsed} />

      {/* Main content */}
      <main
        className={`
          pt-16 min-h-screen transition-all duration-300
          ${collapsed ? 'pl-16' : 'pl-64'}
        `}
      >
        <div className="p-6 max-w-screen-2xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
