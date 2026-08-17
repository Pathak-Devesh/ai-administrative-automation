import { User, Mail, Hash } from 'lucide-react';
import type { Student } from '@/types';

interface RecipientListProps {
  students: Student[];
  maxVisible?: number;
}

/**
 * RecipientList
 * Compact display of matched recipients for email campaigns.
 */
export function RecipientList({ students, maxVisible = 5 }: RecipientListProps) {
  const visible = students.slice(0, maxVisible);
  const remaining = students.length - maxVisible;

  if (students.length === 0) {
    return (
      <div className="text-sm text-slate-400 py-4 text-center">No recipients found.</div>
    );
  }

  return (
    <div className="space-y-2">
      {visible.map((s) => (
        <div key={s.id} className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
          <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
            <User className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-800 truncate">{s.name}</p>
            <div className="flex items-center gap-3 mt-0.5">
              <span className="flex items-center gap-1 text-xs text-slate-500">
                <Mail className="w-3 h-3" />{s.email}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium">{s.branch}</span>
            <span className="text-xs bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-semibold">{s.cgpa}</span>
          </div>
        </div>
      ))}

      {remaining > 0 && (
        <div className="text-center py-2">
          <span className="text-xs text-slate-500 font-medium">+{remaining} more recipients</span>
        </div>
      )}

      <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
        <Hash className="w-3.5 h-3.5 text-slate-400" />
        <p className="text-xs font-semibold text-slate-700">
          {students.length} total recipients
        </p>
      </div>
    </div>
  );
}
