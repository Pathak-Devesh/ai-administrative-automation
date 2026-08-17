import { useState } from 'react';
import { Plus, Brain, CheckCircle2 } from 'lucide-react';
import { CalendarView } from '@/components/calendar/CalendarView';
import { DeadlineCard } from '@/components/calendar/DeadlineCard';
import { mockDeadlines } from '@/mock/deadlines';
import type { Deadline } from '@/types';

const aiDetectedDeadlines = mockDeadlines.filter((d) => d.source === 'ai_detected');

export function CalendarPage() {
  const [deadlines, setDeadlines] = useState<Deadline[]>(mockDeadlines);

  const handleAddToCalendar = (id: string) => {
    setDeadlines((prev) =>
      prev.map((d) => d.id === id ? { ...d, addedToCalendar: true } : d)
    );
  };

  const upcoming = deadlines
    .filter((d) => new Date(d.date) >= new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Calendar</h2>
          <p className="text-slate-500 text-sm mt-0.5">Deadlines, events, and AI-detected dates</p>
        </div>
        <button
          id="create-event-btn"
          className="flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Event
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2 space-y-5">
          <CalendarView deadlines={deadlines} onDayClick={(d) => console.log('clicked', d)} />

          {/* Legend */}
          <div className="flex flex-wrap gap-4 px-2">
            {[
              { color: 'bg-blue-400',   label: 'Internship' },
              { color: 'bg-purple-400', label: 'Scholarship' },
              { color: 'bg-emerald-400', label: 'Event'      },
              { color: 'bg-red-400',    label: 'Exam'        },
              { color: 'bg-slate-400',  label: 'Other'       },
            ].map(({ color, label }) => (
              <div key={label} className="flex items-center gap-1.5">
                <span className={`w-2.5 h-2.5 rounded-full ${color}`} />
                <span className="text-xs text-slate-500">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* AI Detected */}
          <div className="bg-white rounded-xl border border-indigo-100 shadow-sm overflow-hidden">
            <div className="flex items-center gap-2 px-5 py-4 border-b border-indigo-100 bg-indigo-50">
              <Brain className="w-4 h-4 text-indigo-600" />
              <h3 className="text-sm font-semibold text-indigo-900">AI Detected Deadlines</h3>
            </div>
            <div className="p-4 space-y-3">
              {aiDetectedDeadlines.map((d) => (
                <div key={d.id} className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase">{d.sourceLabel}</p>
                      <p className="text-sm font-medium text-slate-800 mt-0.5">{d.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {new Date(d.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long' })}
                      </p>
                    </div>
                  </div>
                  {!d.addedToCalendar ? (
                    <button
                      onClick={() => handleAddToCalendar(d.id)}
                      className="mt-2 w-full flex items-center justify-center gap-1.5 text-xs font-medium py-1.5 rounded-lg border border-indigo-200 text-indigo-700 hover:bg-indigo-50 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add to Calendar
                    </button>
                  ) : (
                    <div className="mt-2 flex items-center gap-1.5 text-xs text-emerald-600 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Added to Calendar
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming deadlines */}
          <div>
            <h3 className="text-sm font-semibold text-slate-700 mb-3">
              Upcoming ({upcoming.length})
            </h3>
            <div className="space-y-3">
              {upcoming.map((d) => (
                <DeadlineCard
                  key={d.id}
                  deadline={d}
                  onAddToCalendar={handleAddToCalendar}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
