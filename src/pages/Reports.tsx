import { Download, Eye, TrendingUp, Mail, Users, Activity } from 'lucide-react';
import { mockCampaigns } from '@/mock/emails';

function ProgressBar({ value, max, color = 'bg-indigo-600' }: { value: number; max: number; color?: string }) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;
  return (
    <div className="w-full h-1.5 rounded-full bg-slate-100">
      <div className={`h-full rounded-full ${color} transition-all duration-500`} style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Reports() {
  const campaigns = mockCampaigns.filter((c) => c.status !== 'draft');

  const totalSent      = campaigns.reduce((s, c) => s + c.sent, 0);
  const totalOpened    = campaigns.reduce((s, c) => s + c.opened, 0);
  const totalResponded = campaigns.reduce((s, c) => s + c.responded, 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Reports</h2>
        <p className="text-slate-500 text-sm mt-0.5">Campaign analytics and workflow reports</p>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Emails Sent', value: totalSent.toLocaleString(),      icon: Mail,     color: 'text-blue-600',    bg: 'bg-blue-50'    },
          { label: 'Total Opened',      value: totalOpened.toLocaleString(),    icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Total Responses',   value: totalResponded.toLocaleString(), icon: Users,    color: 'text-purple-600',  bg: 'bg-purple-50'  },
          { label: 'Avg Response Rate', value: `${Math.round((totalResponded / totalSent) * 100)}%`, icon: Activity, color: 'text-indigo-600', bg: 'bg-indigo-50' },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{label}</p>
              <div className={`w-8 h-8 rounded-lg ${bg} flex items-center justify-center`}>
                <Icon className={`w-4 h-4 ${color}`} />
              </div>
            </div>
            <p className="text-2xl font-bold text-slate-900">{value}</p>
          </div>
        ))}
      </div>

      {/* Campaign reports */}
      <div>
        <h3 className="text-sm font-semibold text-slate-700 mb-3">Email Campaign Reports</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {campaigns.map((c) => {
            const openRate    = c.sent > 0 ? Math.round((c.opened / c.sent) * 100) : 0;
            const respondRate = c.sent > 0 ? Math.round((c.responded / c.sent) * 100) : 0;
            const statusColors = {
              active: 'bg-emerald-50 text-emerald-700',
              completed: 'bg-blue-50 text-blue-700',
              draft: 'bg-slate-100 text-slate-600',
              paused: 'bg-amber-50 text-amber-700',
            };
            return (
              <div key={c.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">{c.name}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {c.lastRunAt ? new Date(c.lastRunAt).toLocaleDateString() : 'Never run'}
                    </p>
                  </div>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${statusColors[c.status as keyof typeof statusColors]}`}>
                    {c.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  {[
                    { label: 'Recipients', value: c.totalRecipients },
                    { label: 'Sent',       value: c.sent            },
                    { label: 'Opened',     value: c.opened          },
                    { label: 'Responses',  value: c.responded       },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <p className="text-xs text-slate-400">{label}</p>
                      <p className="text-lg font-bold text-slate-800">{value}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] text-slate-500">Open Rate</span>
                      <span className="text-[10px] font-semibold text-slate-700">{openRate}%</span>
                    </div>
                    <ProgressBar value={c.opened} max={c.sent} color="bg-blue-500" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] text-slate-500">Response Rate</span>
                      <span className="text-[10px] font-semibold text-slate-700">{respondRate}%</span>
                    </div>
                    <ProgressBar value={c.responded} max={c.sent} color="bg-emerald-500" />
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-100">
                  <button className="flex items-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-700 font-medium">
                    <Eye className="w-3.5 h-3.5" />
                    View Report
                  </button>
                  <div className="flex-1" />
                  <button className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors">
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
