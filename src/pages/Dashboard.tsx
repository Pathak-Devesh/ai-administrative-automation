import { useState } from 'react';
import {
  Mail, Database, FileText, MessageSquare, Calendar, GitBranch,
  TrendingUp, Clock, CheckCircle2, AlertTriangle, ArrowRight,
  Activity, Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AICommandBox } from '@/components/ai/AICommandBox';
import { ProcessingIndicator } from '@/components/ai/ProcessingIndicator';
import { mockWorkflows } from '@/mock/workflows';
import { mockDeadlines } from '@/mock/deadlines';
import { mockNotifications } from '@/mock/notifications';

// --- Quick Actions ---
const quickActions = [
  { label: 'Send Emails',      icon: Mail,         path: '/emails/send',    color: 'text-blue-600',   bg: 'bg-blue-50'   },
  { label: 'Analyze Data',     icon: Database,     path: '/data',           color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { label: 'Process Document', icon: FileText,     path: '/documents',      color: 'text-purple-600', bg: 'bg-purple-50' },
  { label: 'Auto Reply',       icon: MessageSquare, path: '/emails/auto-reply', color: 'text-amber-600', bg: 'bg-amber-50' },
  { label: 'Schedule Event',   icon: Calendar,     path: '/calendar',       color: 'text-red-600',    bg: 'bg-red-50'    },
  { label: 'Create Workflow',  icon: GitBranch,    path: '/workflows',      color: 'text-indigo-600', bg: 'bg-indigo-50' },
];

// --- Stats ---
const stats = [
  { label: 'Emails Sent',         value: '1,247', delta: '+84 today',   icon: Mail,          color: 'text-blue-600',    bg: 'bg-blue-50'    },
  { label: 'Active Workflows',     value: '4',     delta: '2 running',  icon: GitBranch,     color: 'text-indigo-600',  bg: 'bg-indigo-50'  },
  { label: 'Pending Approvals',    value: '84',    delta: 'Needs action', icon: AlertTriangle, color: 'text-amber-600',  bg: 'bg-amber-50'   },
  { label: 'Upcoming Deadlines',   value: '6',     delta: '2 this week', icon: Clock,         color: 'text-red-600',    bg: 'bg-red-50'     },
];

// --- Recent Activity ---
const recentActivity = [
  { id: 1, icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50', text: '84 emails sent for TCS Internship Campaign',          time: '2h ago' },
  { id: 2, icon: FileText,     color: 'text-purple-500',  bg: 'bg-purple-50',  text: 'AI Hackathon poster processed and data extracted',   time: '4h ago' },
  { id: 3, icon: Database,     color: 'text-blue-500',    bg: 'bg-blue-50',    text: 'Student dataset synced from Google Sheets (340 rows)', time: '6h ago' },
  { id: 4, icon: Activity,     color: 'text-indigo-500',  bg: 'bg-indigo-50',  text: 'Scholarship Reminder workflow triggered automatically', time: '8h ago' },
  { id: 5, icon: Mail,         color: 'text-amber-500',   bg: 'bg-amber-50',   text: '8 auto-reply drafts generated for placement queries',  time: '1d ago' },
];

export function Dashboard() {
  const [loading, setLoading] = useState(false);
  const [showWorkflow, setShowWorkflow] = useState(false);

  const handleAISubmit = (prompt: string) => {
    console.log('AI Prompt:', prompt);
    setLoading(true);
    setShowWorkflow(false);
    setTimeout(() => {
      setLoading(false);
      setShowWorkflow(true);
    }, 2000);
  };

  const upcomingDeadlines = mockDeadlines
    .filter((d) => new Date(d.date) >= new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 4);

  const recentWorkflows = mockWorkflows.slice(0, 3);
  const unreadNotif = mockNotifications.filter((n) => !n.isRead);

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Good evening, Admin 👋</h2>
        <p className="text-slate-500 mt-1">What would you like to automate today?</p>
      </div>

      {/* Pending alerts */}
      {unreadNotif.filter((n) => n.priority === 'critical' || n.priority === 'high').length > 0 && (
        <div className="flex items-start gap-3 p-4 rounded-xl border border-amber-200 bg-amber-50">
          <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-amber-900">
              {unreadNotif.filter((n) => n.priority === 'critical' || n.priority === 'high').length} items need your attention
            </p>
            <p className="text-xs text-amber-700 mt-0.5">
              84 emails pending approval · 2 deadlines approaching · 8 auto-reply drafts ready
            </p>
          </div>
          <Link to="/notifications" className="text-xs font-medium text-amber-700 hover:text-amber-800 flex items-center gap-1 flex-shrink-0">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      {/* AI Command Box */}
      <AICommandBox
        placeholder="Send the internship form to AI and CSE students with CGPA above 9..."
        onSubmit={handleAISubmit}
        loading={loading}
        buttonLabel="Generate Workflow"
      />

      {loading && <ProcessingIndicator message="Analyzing your request and building workflow..." />}

      {showWorkflow && !loading && (
        <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50">
          <p className="text-sm font-semibold text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Workflow generated! Found 84 eligible students.
          </p>
          <p className="text-xs text-emerald-700 mt-1">
            Head to <Link to="/emails" className="underline font-medium">Emails</Link> or <Link to="/workflows" className="underline font-medium">Workflows</Link> to review and send.
          </p>
        </div>
      )}

      {/* Quick Actions */}
      <div>
        <h3 className="text-sm font-semibold text-slate-700 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {quickActions.map(({ label, icon: Icon, path, color, bg }) => (
            <Link
              key={label}
              to={path}
              id={`quick-action-${label.toLowerCase().replace(/\s+/g, '-')}`}
              className="flex flex-col items-center gap-2.5 p-4 rounded-xl bg-white border border-slate-200 hover:border-indigo-200 hover:shadow-md transition-all group"
            >
              <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <Icon className={`w-5 h-5 ${color}`} />
              </div>
              <span className="text-xs font-semibold text-slate-700 text-center leading-tight">{label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, delta, icon: Icon, color, bg }) => (
          <div key={label} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{label}</p>
              <div className={`w-8 h-8 rounded-lg ${bg} flex items-center justify-center`}>
                <Icon className={`w-4 h-4 ${color}`} />
              </div>
            </div>
            <p className="text-2xl font-bold text-slate-900">{value}</p>
            <p className="text-xs text-slate-400 mt-1">{delta}</p>
          </div>
        ))}
      </div>

      {/* Lower grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Deadlines */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <h3 className="text-sm font-semibold text-slate-900">Upcoming Deadlines</h3>
            <Link to="/calendar" className="text-xs text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="p-5 space-y-3">
            {upcomingDeadlines.map((d) => {
              const date = new Date(d.date);
              const days = Math.ceil((date.getTime() - Date.now()) / 86400000);
              return (
                <div key={d.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className={`w-10 h-10 rounded-lg border flex flex-col items-center justify-center flex-shrink-0 ${
                    days <= 3 ? 'border-red-200 bg-red-50' : 'border-slate-200 bg-slate-50'
                  }`}>
                    <span className="text-[10px] font-bold text-slate-500 uppercase">
                      {date.toLocaleDateString('en', { month: 'short' })}
                    </span>
                    <span className={`text-lg font-bold leading-none ${days <= 3 ? 'text-red-600' : 'text-slate-800'}`}>
                      {date.getDate()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{d.title}</p>
                    <p className={`text-xs mt-0.5 font-medium ${days <= 3 ? 'text-red-500' : 'text-slate-400'}`}>
                      {days} day{days !== 1 ? 's' : ''} left
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Workflows */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <h3 className="text-sm font-semibold text-slate-900">Recent Workflows</h3>
            <Link to="/workflows" className="text-xs text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="p-5 space-y-3">
            {recentWorkflows.map((wf) => {
              const statusColors = {
                active: 'bg-emerald-50 text-emerald-700',
                completed: 'bg-blue-50 text-blue-700',
                draft: 'bg-slate-100 text-slate-600',
                paused: 'bg-amber-50 text-amber-700',
                failed: 'bg-red-50 text-red-700',
              };
              return (
                <Link
                  key={wf.id}
                  to={`/workflows/${wf.id}`}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate group-hover:text-indigo-700 transition-colors">{wf.name}</p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {wf.lastRunAt ? new Date(wf.lastRunAt).toLocaleDateString() : 'Never run'}
                    </p>
                  </div>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${statusColors[wf.status]}`}>
                    {wf.status}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="px-5 py-4 border-b border-slate-100">
            <h3 className="text-sm font-semibold text-slate-900">Recent Activity</h3>
          </div>
          <div className="p-5 space-y-4">
            {recentActivity.map(({ id, icon: Icon, color, bg, text, time }) => (
              <div key={id} className="flex items-start gap-3">
                <div className={`w-7 h-7 rounded-full ${bg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                  <Icon className={`w-3.5 h-3.5 ${color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-700 leading-relaxed">{text}</p>
                  <p className="text-[10px] text-slate-400 mt-1">{time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* System status */}
      <div className="flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-200 bg-white">
        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <p className="text-xs text-slate-500">
          All systems operational · Last sync 6 minutes ago · Gmail: Connected · Google Sheets: Connected
        </p>
      </div>
    </div>
  );
}
