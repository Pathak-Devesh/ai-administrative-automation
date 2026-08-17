import { CheckCircle2, XCircle, AlertCircle, Loader2, RefreshCw, Plus } from 'lucide-react';
import type { DataSource } from '@/types';

interface DataSourceCardProps {
  source: DataSource;
  onConnect?: (id: string) => void;
  onSync?: (id: string) => void;
}

const statusConfig = {
  connected:    { icon: CheckCircle2, color: 'text-emerald-500', label: 'Connected',    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200'  },
  disconnected: { icon: XCircle,      color: 'text-slate-400',   label: 'Not Connected', badge: 'bg-slate-50 text-slate-500 border-slate-200'        },
  error:        { icon: AlertCircle,  color: 'text-red-500',     label: 'Error',         badge: 'bg-red-50 text-red-700 border-red-200'             },
  pending:      { icon: Loader2,      color: 'text-amber-500',   label: 'Connecting...',  badge: 'bg-amber-50 text-amber-700 border-amber-200'       },
};

const typeLabels: Record<DataSource['type'], string> = {
  excel_csv:     'Excel / CSV',
  google_sheets: 'Google Sheets',
  postgresql:    'PostgreSQL',
  mysql:         'MySQL',
  api:           'REST API',
};

const typeIcons: Record<DataSource['type'], string> = {
  excel_csv:     '📊',
  google_sheets: '📋',
  postgresql:    '🐘',
  mysql:         '🐬',
  api:           '🔌',
};

/**
 * DataSourceCard
 * Shows a connected/disconnected data source with action buttons.
 */
export function DataSourceCard({ source, onConnect, onSync }: DataSourceCardProps) {
  const cfg = statusConfig[source.status];
  const StatusIcon = cfg.icon;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center text-xl">
            {typeIcons[source.type]}
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">{source.name}</h3>
            <p className="text-xs text-slate-400">{typeLabels[source.type]}</p>
          </div>
        </div>

        <span className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${cfg.badge}`}>
          <StatusIcon className={`w-3.5 h-3.5 ${cfg.color} ${source.status === 'pending' ? 'animate-spin' : ''}`} />
          {cfg.label}
        </span>
      </div>

      {source.description && (
        <p className="text-xs text-slate-500 mt-3">{source.description}</p>
      )}

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
        <div>
          {source.status === 'connected' && (
            <div className="text-xs text-slate-400 space-y-0.5">
              {source.rowCount && <p>{source.rowCount.toLocaleString()} rows</p>}
              {source.lastSyncAt && (
                <p>Synced {new Date(source.lastSyncAt).toLocaleDateString()}</p>
              )}
            </div>
          )}
        </div>

        {source.status === 'connected' ? (
          <button
            onClick={() => onSync?.(source.id)}
            className="flex items-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Sync Now
          </button>
        ) : (
          <button
            onClick={() => onConnect?.(source.id)}
            className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Connect
          </button>
        )}
      </div>
    </div>
  );
}
