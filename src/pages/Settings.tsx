import { useState } from 'react';
import { CheckCircle2, XCircle, ExternalLink } from 'lucide-react';

type SettingsSection =
  | 'account' | 'organization' | 'ai' | 'email' | 'calendar' | 'datasources' | 'security' | 'approval';

const sections: { id: SettingsSection; label: string }[] = [
  { id: 'account',      label: 'Account'           },
  { id: 'organization', label: 'Organization'      },
  { id: 'ai',           label: 'AI Preferences'    },
  { id: 'email',        label: 'Email Integrations'},
  { id: 'calendar',     label: 'Calendar'          },
  { id: 'datasources',  label: 'Data Sources'      },
  { id: 'security',     label: 'Security'          },
  { id: 'approval',     label: 'Approval Rules'    },
];

const integrations = [
  { id: 'gmail',       name: 'Gmail',          desc: 'Send and monitor emails via Google Gmail',         connected: true,  account: 'admin@vcet.edu',  category: 'email'    },
  { id: 'gcal',        name: 'Google Calendar', desc: 'Create and manage calendar events automatically',  connected: true,  account: 'admin@vcet.edu',  category: 'calendar' },
  { id: 'gsheets',     name: 'Google Sheets',  desc: 'Sync student data from Google Sheets in real-time', connected: true,  account: 'admin@vcet.edu',  category: 'spreadsheet' },
  { id: 'gforms',      name: 'Google Forms',   desc: 'Create and manage forms for data collection',       connected: false, account: undefined,          category: 'forms'    },
  { id: 'postgresql',  name: 'PostgreSQL',     desc: 'Connect to primary relational database',            connected: false, account: undefined,          category: 'database' },
  { id: 'mysql',       name: 'MySQL',          desc: 'Connect to legacy student management system',       connected: false, account: undefined,          category: 'database' },
];

function IntegrationCard({ integration }: { integration: typeof integrations[0] }) {
  const [connected, setConnected] = useState(integration.connected);
  const icons: Record<string, string> = {
    gmail: '✉️', gcal: '📅', gsheets: '📊', gforms: '📝', postgresql: '🐘', mysql: '🐬',
  };
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center text-xl">
            {icons[integration.id]}
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900">{integration.name}</h4>
            <p className="text-xs text-slate-400">{integration.desc}</p>
          </div>
        </div>
        {connected
          ? <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
          : <XCircle     className="w-5 h-5 text-slate-300  flex-shrink-0 mt-0.5" />
        }
      </div>
      {connected && integration.account && (
        <p className="text-xs text-slate-500 mt-3 flex items-center gap-1">
          Connected as <span className="font-medium text-slate-700">{integration.account}</span>
        </p>
      )}
      <div className="mt-4 pt-4 border-t border-slate-100 flex gap-2">
        {connected ? (
          <>
            <button className="text-xs text-slate-500 hover:text-slate-700 font-medium transition-colors">Manage</button>
            <button
              onClick={() => setConnected(false)}
              className="text-xs text-red-500 hover:text-red-600 font-medium transition-colors ml-auto"
            >
              Disconnect
            </button>
          </>
        ) : (
          <button
            onClick={() => setConnected(true)}
            className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
          >
            <ExternalLink className="w-3 h-3" />
            Connect
          </button>
        )}
      </div>
    </div>
  );
}

function AccountSection() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
        <h3 className="text-sm font-semibold text-slate-900">Profile Information</h3>
        {[
          { label: 'Full Name',     value: 'Admin User',        type: 'text'  },
          { label: 'Email Address', value: 'admin@vcet.edu',    type: 'email' },
          { label: 'Role',          value: 'Administrator',     type: 'text'  },
          { label: 'Phone',         value: '+91 98765 43210',   type: 'tel'   },
        ].map(({ label, value, type }) => (
          <div key={label} className="grid grid-cols-3 gap-4 items-center">
            <label className="text-sm font-medium text-slate-600">{label}</label>
            <input
              defaultValue={value}
              type={type}
              className="col-span-2 px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
            />
          </div>
        ))}
        <div className="pt-2">
          <button className="text-sm font-medium px-5 py-2.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

function OrgSection() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
      <h3 className="text-sm font-semibold text-slate-900">Organization Settings</h3>
      {[
        { label: 'Organization Name', value: 'Vivekanandha College of Engineering for Women' },
        { label: 'Short Name',        value: 'VCET'                                          },
        { label: 'Domain',            value: 'vcet.edu.in'                                   },
        { label: 'Admin Email',       value: 'placement@vcet.edu.in'                         },
        { label: 'Location',          value: 'Tiruchengode, Tamil Nadu'                      },
      ].map(({ label, value }) => (
        <div key={label} className="grid grid-cols-3 gap-4 items-center">
          <label className="text-sm font-medium text-slate-600">{label}</label>
          <input
            defaultValue={value}
            className="col-span-2 px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
          />
        </div>
      ))}
      <div className="pt-2">
        <button className="text-sm font-medium px-5 py-2.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors">
          Save Changes
        </button>
      </div>
    </div>
  );
}

function AISection() {
  const [prefs, setPrefs] = useState({
    autoGenerate: true,
    requireApproval: true,
    confidenceThreshold: 80,
    language: 'English',
  });
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-6">
      <h3 className="text-sm font-semibold text-slate-900">AI Preferences</h3>
      <div className="space-y-5">
        {[
          { key: 'autoGenerate'    as const, label: 'Auto-generate workflows from uploads', desc: 'AI will automatically suggest workflows when documents or data are uploaded' },
          { key: 'requireApproval' as const, label: 'Require approval before sending',      desc: 'Emails and notifications must be manually approved before being sent' },
        ].map(({ key, label, desc }) => (
          <div key={key} className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-800">{label}</p>
              <p className="text-xs text-slate-400 mt-0.5">{desc}</p>
            </div>
            <button
              onClick={() => setPrefs((p) => ({ ...p, [key]: !p[key] }))}
              className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${prefs[key] ? 'bg-indigo-600' : 'bg-slate-200'}`}
            >
              <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-all ${prefs[key] ? 'left-6' : 'left-1'}`} />
            </button>
          </div>
        ))}

        <div>
          <p className="text-sm font-medium text-slate-800 mb-2">Confidence Threshold: {prefs.confidenceThreshold}%</p>
          <p className="text-xs text-slate-400 mb-3">Minimum AI confidence required before auto-executing actions</p>
          <input
            type="range" min={50} max={100} step={5}
            value={prefs.confidenceThreshold}
            onChange={(e) => setPrefs((p) => ({ ...p, confidenceThreshold: Number(e.target.value) }))}
            className="w-full accent-indigo-600"
          />
        </div>
      </div>
    </div>
  );
}

function IntegrationsSection() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {integrations.map((i) => <IntegrationCard key={i.id} integration={i} />)}
      </div>
    </div>
  );
}

function ApprovalSection() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-5">
      <h3 className="text-sm font-semibold text-slate-900">Approval Rules</h3>
      <p className="text-sm text-slate-500">Configure when AI actions require manual approval before executing.</p>
      {[
        { rule: 'Bulk email campaigns (> 10 recipients)',    required: true  },
        { rule: 'Auto-reply to student queries',             required: true  },
        { rule: 'Creating calendar events',                  required: false },
        { rule: 'Generating reports',                        required: false },
        { rule: 'Sending single emails',                     required: true  },
        { rule: 'Uploading documents to Knowledge Base',     required: false },
      ].map(({ rule, required }) => {
        const [req, setReq] = useState(required);
        return (
          <div key={rule} className="flex items-center justify-between gap-4">
            <p className="text-sm text-slate-700">{rule}</p>
            <button
              onClick={() => setReq((r) => !r)}
              className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${req ? 'bg-indigo-600' : 'bg-slate-200'}`}
            >
              <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-all ${req ? 'left-6' : 'left-1'}`} />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function Settings() {
  const [activeSection, setActiveSection] = useState<SettingsSection>('account');

  const renderContent = () => {
    switch (activeSection) {
      case 'account':      return <AccountSection />;
      case 'organization': return <OrgSection />;
      case 'ai':           return <AISection />;
      case 'email':
      case 'calendar':
      case 'datasources':  return <IntegrationsSection />;
      case 'security':     return (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-semibold text-slate-900">Security Settings</h3>
          <p className="text-sm text-slate-500">Password management, two-factor authentication, and session settings.</p>
          {['Change Password', 'Enable Two-Factor Authentication', 'Active Sessions', 'API Keys'].map((item) => (
            <div key={item} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
              <p className="text-sm font-medium text-slate-700">{item}</p>
              <button className="text-xs text-indigo-600 hover:text-indigo-700 font-medium">Manage</button>
            </div>
          ))}
        </div>
      );
      case 'approval':     return <ApprovalSection />;
      default:             return null;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Sidebar nav */}
      <nav className="lg:col-span-1">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Settings</p>
          </div>
          <ul className="py-2">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <button
                  id={`settings-nav-${id}`}
                  onClick={() => setActiveSection(id)}
                  className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors ${
                    activeSection === id
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Content */}
      <div className="lg:col-span-3">
        {renderContent()}
      </div>
    </div>
  );
}
