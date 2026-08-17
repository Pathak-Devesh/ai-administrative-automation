import { CalendarClock, Tag, AlertTriangle, Plus } from 'lucide-react';
import type { Deadline } from '@/types';

interface DeadlineCardProps {
  deadline: Deadline;
  onAddToCalendar?: (id: string) => void;
}

const priorityConfig = {
  high:   { label: 'High',   style: 'bg-red-50 text-red-700 border-red-200'      },
  medium: { label: 'Medium', style: 'bg-amber-50 text-amber-700 border-amber-200' },
  low:    { label: 'Low',    style: 'bg-slate-100 text-slate-500 border-slate-200' },
};

const categoryColors: Record<Deadline['category'], string> = {
  internship: 'bg-blue-50 text-blue-700',
  scholarship: 'bg-purple-50 text-purple-700',
  event: 'bg-emerald-50 text-emerald-700',
  exam: 'bg-red-50 text-red-700',
  other: 'bg-slate-100 text-slate-600',
};

function daysUntil(dateStr: string): number {
  const diff = new Date(dateStr).getTime() - Date.now();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

/**
 * DeadlineCard
 * Shows a deadline with date, source, priority, and "Add to Calendar" action.
 */
export function DeadlineCard({ deadline, onAddToCalendar }: DeadlineCardProps) {
  const days = daysUntil(deadline.date);
  const isUrgent = days <= 3 && days >= 0;
  const isPast = days < 0;
  const pCfg = priorityConfig[deadline.priority];
  const dateLabel = new Date(deadline.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <div className={`bg-white rounded-xl border p-4 shadow-sm transition-shadow hover:shadow-md ${isUrgent ? 'border-red-200' : 'border-slate-200'}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${categoryColors[deadline.category]}`}>
              {deadline.category}
            </span>
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${pCfg.style}`}>
              {pCfg.label}
            </span>
          </div>
          <h3 className="text-sm font-semibold text-slate-900">{deadline.title}</h3>
          {deadline.description && (
            <p className="text-xs text-slate-500 mt-1 line-clamp-2">{deadline.description}</p>
          )}
        </div>

        {isUrgent && (
          <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
        )}
      </div>

      <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
        <div className="flex items-center gap-2">
          <CalendarClock className="w-4 h-4 text-slate-400 flex-shrink-0" />
          <div>
            <p className="text-xs font-semibold text-slate-700">{dateLabel}</p>
            <p className={`text-[10px] mt-0.5 font-medium ${
              isPast ? 'text-slate-400' : isUrgent ? 'text-red-500' : 'text-slate-500'
            }`}>
              {isPast ? 'Passed' : days === 0 ? 'Today!' : `${days} day${days !== 1 ? 's' : ''} left`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {deadline.sourceLabel && (
            <span className="flex items-center gap-1 text-[10px] text-slate-400">
              <Tag className="w-3 h-3" />
              {deadline.sourceLabel}
            </span>
          )}
          {!deadline.addedToCalendar && (
            <button
              onClick={() => onAddToCalendar?.(deadline.id)}
              id={`add-calendar-${deadline.id}`}
              className="flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700 transition-colors ml-1"
            >
              <Plus className="w-3.5 h-3.5" />
              Add
            </button>
          )}
          {deadline.addedToCalendar && (
            <span className="text-[10px] text-emerald-600 font-medium">✓ In Calendar</span>
          )}
        </div>
      </div>
    </div>
  );
}
