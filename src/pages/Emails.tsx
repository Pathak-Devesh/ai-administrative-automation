import { useState } from 'react';
import { Send, Inbox, MessageSquare, Layout, History, Filter, Users, CheckCircle2 } from 'lucide-react';
import { AICommandBox } from '@/components/ai/AICommandBox';
import { WorkflowPreview } from '@/components/ai/WorkflowPreview';
import { ProcessingIndicator } from '@/components/ai/ProcessingIndicator';
import { FileUpload } from '@/components/data/FileUpload';
import { RecipientList } from '@/components/email/RecipientList';
import { EmailPreview } from '@/components/email/EmailPreview';
import { filterStudents, mockStudents } from '@/mock/students';
import { mockInboxEmails, mockAutoReplyRules, mockEmailTemplates } from '@/mock/emails';
import { mockWorkflows } from '@/mock/workflows';
import type { WorkflowStep } from '@/types';

type Tab = 'send' | 'inbox' | 'autoreply' | 'templates' | 'history';

// ─── Send Tab ────────────────────────────────────────────────────────────────
const sendWorkflowSteps: WorkflowStep[] = [
  { id: 'e1', label: 'Read Student Dataset',          type: 'action',    status: 'done',    description: '340 students loaded' },
  { id: 'e2', label: 'Identify Relevant Columns',     type: 'action',    status: 'done',    description: 'Name, Email, CGPA, Branch, Backlogs' },
  { id: 'e3', label: 'Apply Eligibility Criteria',    type: 'condition', status: 'done',    description: 'CSE/AI, CGPA ≥ 9.0, No backlogs' },
  { id: 'e4', label: 'Find Matching Students',         type: 'action',    status: 'done',    description: '84 students matched' },
  { id: 'e5', label: 'Generate Personalized Emails',  type: 'action',    status: 'running', description: 'AI personalizing each email' },
  { id: 'e6', label: 'Preview Emails',                type: 'condition', status: 'pending' },
  { id: 'e7', label: 'Send After Approval',           type: 'end',       status: 'pending' },
];

function SendTab() {
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);

  const handleSubmit = (_prompt: string) => {
    setLoading(true);
    setGenerated(false);
    setTimeout(() => { setLoading(false); setGenerated(true); }, 2000);
  };

  const eligibleStudents = filterStudents(mockStudents, 9.0, ['CSE', 'AI'], 0);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
      {/* Left: Input */}
      <div className="xl:col-span-3 space-y-5">
        <div>
          <h3 className="text-sm font-semibold text-slate-700 mb-3">Select Data Source</h3>
          <FileUpload label="Upload Student Dataset" onFileSelect={(f) => console.log('File:', f.name)} />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-700 mb-2">Describe What You Want</h3>
          <AICommandBox
            placeholder="Send the internship opportunity to CSE and AI students with CGPA above 9 and no active backlogs..."
            onSubmit={handleSubmit}
            loading={loading}
            buttonLabel="Generate Workflow"
          />
        </div>

        {loading && <ProcessingIndicator message="Analyzing dataset and generating workflow..." />}
      </div>

      {/* Right: Preview */}
      <div className="xl:col-span-2 space-y-4">
        {generated && !loading && (
          <>
            {/* Summary */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-3">
              <h3 className="text-sm font-semibold text-slate-900">Campaign Summary</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Recipients Found', value: eligibleStudents.length, icon: Users,        color: 'text-indigo-600', bg: 'bg-indigo-50' },
                  { label: 'Filters Applied',  value: '3',                    icon: Filter,       color: 'text-amber-600',  bg: 'bg-amber-50'  },
                  { label: 'Emails Ready',     value: eligibleStudents.length, icon: Send,         color: 'text-blue-600',   bg: 'bg-blue-50'   },
                  { label: 'Status',           value: 'Pending Approval',     icon: CheckCircle2, color: 'text-slate-600',  bg: 'bg-slate-50'  },
                ].map(({ label, value, icon: Icon, color, bg }) => (
                  <div key={label} className={`${bg} rounded-lg p-3`}>
                    <div className="flex items-center gap-2 mb-1">
                      <Icon className={`w-3.5 h-3.5 ${color}`} />
                      <span className="text-[10px] font-semibold text-slate-500 uppercase">{label}</span>
                    </div>
                    <p className={`text-sm font-bold ${color}`}>{value}</p>
                  </div>
                ))}
              </div>
            </div>

            <WorkflowPreview
              title="AI Generated Email Workflow"
              steps={sendWorkflowSteps}
              onPreview={() => console.log('preview')}
              onApprove={() => console.log('approve')}
            />

            <RecipientList students={eligibleStudents} maxVisible={4} />
          </>
        )}

        {!generated && !loading && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
              <Send className="w-7 h-7 text-slate-300" />
            </div>
            <p className="text-sm font-medium text-slate-500">Describe your email campaign above</p>
            <p className="text-xs text-slate-400 mt-1">AI will find recipients and generate emails</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Inbox Tab ───────────────────────────────────────────────────────────────
function InboxTab() {
  const priorityDot = { high: 'bg-red-500', medium: 'bg-amber-500', low: 'bg-slate-300' };
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-900">Inbox</h3>
        <span className="text-xs text-slate-500">{mockInboxEmails.filter(e => !e.isRead).length} unread</span>
      </div>
      <div className="divide-y divide-slate-100">
        {mockInboxEmails.map((email) => (
          <div key={email.id} className={`px-5 py-4 hover:bg-slate-50 transition-colors cursor-pointer ${!email.isRead ? 'bg-indigo-50/30' : ''}`}>
            <div className="flex items-start gap-3">
              <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${priorityDot[email.priority]}`} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className={`text-sm truncate ${!email.isRead ? 'font-semibold text-slate-900' : 'font-medium text-slate-700'}`}>
                    {email.fromName}
                  </p>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-xs px-2 py-0.5 bg-slate-100 text-slate-500 rounded-full">{email.category}</span>
                    <span className="text-xs text-slate-400 whitespace-nowrap">
                      {new Date(email.receivedAt).toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
                <p className={`text-sm ${!email.isRead ? 'font-medium text-slate-800' : 'text-slate-600'} truncate mt-0.5`}>
                  {email.subject}
                </p>
                <p className="text-xs text-slate-400 truncate mt-0.5">{email.preview}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Auto Reply Tab ───────────────────────────────────────────────────────────
function AutoReplyTab() {
  const [rules, setRules] = useState(mockAutoReplyRules);

  const toggle = (id: string) => {
    setRules((r) => r.map((rule) => rule.id === id ? { ...rule, enabled: !rule.enabled } : rule));
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3 p-4 rounded-xl border border-emerald-200 bg-emerald-50">
        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
        <p className="text-sm font-semibold text-emerald-800">Auto Reply is Active</p>
        <p className="text-xs text-emerald-700 ml-auto">Monitoring inbox for new emails</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-900">Email Categories</h3>
          <p className="text-xs text-slate-500 mt-0.5">Configure automatic responses for each email type</p>
        </div>
        <div className="divide-y divide-slate-100">
          {rules.map((rule) => (
            <div key={rule.id} className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50 transition-colors">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800">{rule.category}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                    rule.responseMode === 'automatic' ? 'bg-blue-50 text-blue-700' : 'bg-amber-50 text-amber-700'
                  }`}>
                    {rule.responseMode === 'automatic' ? 'Automatic' : 'Draft for Approval'}
                  </span>
                  <span className="text-[10px] text-slate-400">{rule.matchCount} matched emails</span>
                </div>
              </div>
              <button
                onClick={() => toggle(rule.id)}
                className={`
                  relative w-11 h-6 rounded-full transition-colors flex-shrink-0
                  ${rule.enabled ? 'bg-indigo-600' : 'bg-slate-200'}
                `}
              >
                <span className={`
                  absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-all
                  ${rule.enabled ? 'left-6' : 'left-1'}
                `} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Recent classified emails */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-900">Recently Classified</h3>
        </div>
        <div className="divide-y divide-slate-100">
          {mockInboxEmails.slice(0, 4).map((email) => (
            <div key={email.id} className="flex items-center gap-4 px-5 py-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-700 truncate">{email.subject}</p>
                <p className="text-xs text-slate-400 mt-0.5">From: {email.fromName}</p>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100 flex-shrink-0">
                {email.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Templates Tab ────────────────────────────────────────────────────────────
function TemplatesTab() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {mockEmailTemplates.map((tpl) => (
        <div key={tpl.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-sm font-semibold text-slate-900">{tpl.name}</h3>
            <button className="text-xs text-indigo-600 hover:text-indigo-700 font-medium flex-shrink-0">Use</button>
          </div>
          <p className="text-xs text-slate-600 mb-3 font-medium">{tpl.subject}</p>
          <p className="text-xs text-slate-400 line-clamp-3">{tpl.body}</p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {tpl.tags.map((tag) => (
              <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 font-medium">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── History Tab ──────────────────────────────────────────────────────────────
function HistoryTab() {
  const campaigns = mockWorkflows.map((wf) => wf);
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100">
        <h3 className="text-sm font-semibold text-slate-900">Email Campaign History</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              {['Campaign', 'Status', 'Recipients', 'Last Run', 'Actions'].map((h) => (
                <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {campaigns.map((wf) => {
              const statusColor = {
                active: 'text-emerald-700 bg-emerald-50', completed: 'text-blue-700 bg-blue-50',
                draft: 'text-slate-600 bg-slate-100', paused: 'text-amber-700 bg-amber-50', failed: 'text-red-700 bg-red-50',
              };
              return (
                <tr key={wf.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-800">{wf.name}</p>
                    <p className="text-xs text-slate-400">{wf.createdBy}</p>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColor[wf.status]}`}>
                      {wf.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{wf.steps.filter(s => s.status === 'done').length} steps</td>
                  <td className="px-5 py-4 text-slate-500 text-xs">
                    {wf.lastRunAt ? new Date(wf.lastRunAt).toLocaleString() : '—'}
                  </td>
                  <td className="px-5 py-4">
                    <button className="text-xs text-indigo-600 hover:text-indigo-700 font-medium">View Report</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Email Preview Demo ────────────────────────────────────────────────────────
const sampleEmail = {
  subject: 'Internship Opportunity at TCS — Apply Before August 25th',
  toName: 'Aanya Sharma',
  toEmail: 'aanya.sharma@college.edu',
  body: `Dear Aanya,

We are pleased to inform you about an exciting internship opportunity at Tata Consultancy Services (TCS) for the 2026 batch.

You have been shortlisted based on:
  ✓ Branch: Computer Science Engineering
  ✓ CGPA: 9.4 (above required 9.0)
  ✓ No active backlogs

Internship Details:
  • Company: TCS NQT Program 2026
  • Duration: 6 months (January – June 2027)
  • Stipend: ₹15,000/month
  • Location: Multiple Cities

Application Deadline: August 25, 2026

To apply, visit: tcs.com/careers/internship2026

Best regards,
Placement Cell
VCET`,
};

// ─── Main Emails Page ─────────────────────────────────────────────────────────
const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: 'send',      label: 'Send',       icon: Send         },
  { id: 'inbox',     label: 'Inbox',      icon: Inbox        },
  { id: 'autoreply', label: 'Auto Reply', icon: MessageSquare },
  { id: 'templates', label: 'Templates',  icon: Layout       },
  { id: 'history',   label: 'History',    icon: History      },
];

export function Emails() {
  const [activeTab, setActiveTab] = useState<Tab>('send');
  const [showPreview, setShowPreview] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Email Management</h2>
          <p className="text-slate-500 text-sm mt-0.5">AI-powered bulk email automation</p>
        </div>
        <button
          onClick={() => setShowPreview(!showPreview)}
          className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
        >
          <Send className="w-4 h-4 text-slate-500" />
          {showPreview ? 'Hide Preview' : 'Email Preview'}
        </button>
      </div>

      {showPreview && (
        <div className="max-w-2xl">
          <EmailPreview {...sampleEmail} />
        </div>
      )}

      {/* Tab bar */}
      <div className="flex gap-0.5 border-b border-slate-200">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            id={`email-tab-${id}`}
            onClick={() => setActiveTab(id)}
            className={`
              flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors
              ${activeTab === id
                ? 'border-indigo-600 text-indigo-700'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              }
            `}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === 'send'      && <SendTab />}
      {activeTab === 'inbox'     && <InboxTab />}
      {activeTab === 'autoreply' && <AutoReplyTab />}
      {activeTab === 'templates' && <TemplatesTab />}
      {activeTab === 'history'   && <HistoryTab />}
    </div>
  );
}
