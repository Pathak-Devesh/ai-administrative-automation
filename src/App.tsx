import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';

// Pages
import { Dashboard }    from '@/pages/Dashboard';
import { Emails }       from '@/pages/Emails';
import { DataSources }  from '@/pages/DataSources';
import { Documents }    from '@/pages/Documents';
import { CalendarPage } from '@/pages/Calendar';
import { Workflows }    from '@/pages/Workflows';
import { WorkflowDetail } from '@/pages/WorkflowDetail';
import { Reports }      from '@/pages/Reports';
import { KnowledgeBase } from '@/pages/KnowledgeBase';
import { Notifications } from '@/pages/Notifications';
import { Settings }     from '@/pages/Settings';

/**
 * App.tsx — Root router
 * All routes are wrapped in AppLayout which provides the sidebar + topbar.
 * Add new feature routes here; no other file needs to change.
 */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect root → dashboard */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        <Route
          path="/*"
          element={
            <AppLayout>
              <Routes>
                <Route path="/dashboard"       element={<Dashboard />}    />
                <Route path="/emails"           element={<Emails />}       />
                <Route path="/emails/send"      element={<Emails />}       />
                <Route path="/emails/auto-reply" element={<Emails />}      />
                <Route path="/data"             element={<DataSources />}  />
                <Route path="/documents"        element={<Documents />}    />
                <Route path="/calendar"         element={<CalendarPage />} />
                <Route path="/workflows"        element={<Workflows />}    />
                <Route path="/workflows/:id"    element={<WorkflowDetail />} />
                <Route path="/reports"          element={<Reports />}      />
                <Route path="/knowledge"        element={<KnowledgeBase />} />
                <Route path="/notifications"    element={<Notifications />} />
                <Route path="/settings"         element={<Settings />}     />
                {/* Fallback */}
                <Route path="*"                 element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </AppLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
