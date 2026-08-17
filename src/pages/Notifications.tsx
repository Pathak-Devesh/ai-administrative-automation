import { useState } from 'react';
import { CheckCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockNotifications } from '@/mock/notifications';
import type { Notification } from '@/types';

const priorityConfig = {
  critical: { dot: 'bg-red-500',    badge: 'bg-red-50 text-red-700 border-red-200',       label: 'Critical' },
  high:     { dot: 'bg-amber-500',  badge: 'bg-amber-50 text-amber-700 border-amber-200', label: 'High'     },
  medium:   { dot: 'bg-blue-400',   badge: 'bg-blue-50 text-blue-700 border-blue-200',    label: 'Medium'   },
  low:      { dot: 'bg-slate-300',  badge: 'bg-slate-100 text-slate-500 border-slate-200', label: 'Low'     },
};

const typeIcons: Record<Notification['type'], string> = {
  approval_required: '✉️',
  deadline_alert:    '⏰',
  workflow_complete: '✅',
  email_pending:     '📧',
  system:            '⚙️',
};

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins  = Math.floor(diff / 60000);
  const hours = Math.floor(mins / 60);
  const days  = Math.floor(hours / 24);
  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  return `${mins}m ago`;
}

export function Notifications() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const markAllRead = () => setNotifications((n) => n.map((item) => ({ ...item, isRead: true })));
  const markRead = (id: string) => setNotifications((n) => n.map((item) => item.id === id ? { ...item, isRead: true } : item));

  const displayed = filter === 'unread' ? notifications.filter((n) => !n.isRead) : notifications;
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Notifications</h2>
          <p className="text-slate-500 text-sm mt-0.5">
            {unreadCount > 0 ? `${unreadCount} unread notifications` : 'All caught up!'}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
          >
            <CheckCheck className="w-4 h-4" />
            Mark all read
          </button>
        )}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1">
        {(['all', 'unread'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            id={`notif-filter-${f}`}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              filter === f ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {f === 'all' ? `All (${notifications.length})` : `Unread (${unreadCount})`}
          </button>
        ))}
      </div>

      {/* Notifications list */}
      <div className="space-y-3">
        {displayed.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center bg-white rounded-xl border border-slate-200">
            <CheckCheck className="w-10 h-10 text-slate-200 mb-3" />
            <p className="text-sm font-medium text-slate-500">No unread notifications</p>
          </div>
        )}

        {displayed.map((notif) => {
          const cfg = priorityConfig[notif.priority];
          return (
            <div
              key={notif.id}
              onClick={() => markRead(notif.id)}
              className={`
                bg-white rounded-xl border p-5 shadow-sm cursor-pointer hover:shadow-md transition-all
                ${!notif.isRead ? 'border-indigo-100 bg-indigo-50/20' : 'border-slate-200'}
              `}
            >
              <div className="flex items-start gap-4">
                <div className="relative flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-lg">
                    {typeIcons[notif.type]}
                  </div>
                  {!notif.isRead && (
                    <span className={`absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${cfg.dot}`} />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className={`text-sm font-semibold ${!notif.isRead ? 'text-slate-900' : 'text-slate-700'}`}>
                          {notif.title}
                        </p>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${cfg.badge}`}>
                          {cfg.label}
                        </span>
                      </div>
                      <p className="text-sm text-slate-500 leading-relaxed">{notif.message}</p>
                    </div>
                    <span className="text-xs text-slate-400 whitespace-nowrap flex-shrink-0">
                      {timeAgo(notif.createdAt)}
                    </span>
                  </div>

                  {notif.actionLabel && notif.actionPath && (
                    <div className="mt-3">
                      <Link
                        to={notif.actionPath}
                        className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {notif.actionLabel}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
