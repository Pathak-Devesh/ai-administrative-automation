import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Deadline } from '@/types';

interface CalendarViewProps {
  deadlines: Deadline[];
  onDayClick?: (date: Date) => void;
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const categoryDots: Record<Deadline['category'], string> = {
  internship: 'bg-blue-400',
  scholarship: 'bg-purple-400',
  event: 'bg-emerald-400',
  exam: 'bg-red-400',
  other: 'bg-slate-400',
};

/**
 * CalendarView
 * Monthly calendar grid with deadline dot indicators.
 */
export function CalendarView({ deadlines, onDayClick }: CalendarViewProps) {
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const deadlineMap: Record<string, Deadline[]> = {};
  for (const d of deadlines) {
    const key = d.date; // YYYY-MM-DD
    if (!deadlineMap[key]) deadlineMap[key] = [];
    deadlineMap[key].push(d);
  }

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1));

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <button onClick={prevMonth} className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors">
          <ChevronLeft className="w-4 h-4 text-slate-600" />
        </button>
        <h3 className="text-sm font-semibold text-slate-900">
          {MONTHS[month]} {year}
        </h3>
        <button onClick={nextMonth} className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors">
          <ChevronRight className="w-4 h-4 text-slate-600" />
        </button>
      </div>

      {/* Day labels */}
      <div className="grid grid-cols-7 border-b border-slate-100">
        {DAYS.map((d) => (
          <div key={d} className="py-2 text-center text-[10px] font-semibold text-slate-400 uppercase tracking-wide">
            {d}
          </div>
        ))}
      </div>

      {/* Date grid */}
      <div className="grid grid-cols-7">
        {cells.map((day, idx) => {
          if (!day) return <div key={`empty-${idx}`} className="h-16 border-b border-r border-slate-100" />;

          const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          const dayDeadlines = deadlineMap[dateKey] || [];
          const isToday = today.getDate() === day && today.getMonth() === month && today.getFullYear() === year;

          return (
            <div
              key={`day-${day}`}
              onClick={() => onDayClick?.(new Date(year, month, day))}
              className={`
                h-16 border-b border-r border-slate-100 p-1.5 cursor-pointer
                hover:bg-slate-50 transition-colors group relative
              `}
            >
              <span className={`
                text-xs font-medium w-6 h-6 flex items-center justify-center rounded-full
                ${isToday ? 'bg-indigo-600 text-white' : 'text-slate-700 group-hover:bg-slate-100'}
              `}>
                {day}
              </span>

              <div className="flex flex-wrap gap-0.5 mt-0.5">
                {dayDeadlines.slice(0, 3).map((dl) => (
                  <span
                    key={dl.id}
                    title={dl.title}
                    className={`w-1.5 h-1.5 rounded-full ${categoryDots[dl.category]}`}
                  />
                ))}
              </div>

              {dayDeadlines.length > 0 && (
                <div className="absolute bottom-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                  <div className="bg-slate-900 text-white text-[10px] rounded px-2 py-1 whitespace-nowrap shadow-lg">
                    {dayDeadlines.map((d) => d.title).join(', ')}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
