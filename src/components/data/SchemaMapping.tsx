import { useState } from 'react';
import { Pencil, Check, X } from 'lucide-react';
import type { SchemaColumn } from '@/types';

interface SchemaMappingProps {
  columns: SchemaColumn[];
  onSave?: (updated: SchemaColumn[]) => void;
}

function ConfidenceBadge({ value }: { value: number }) {
  const color =
    value >= 95 ? 'bg-emerald-100 text-emerald-700' :
    value >= 80 ? 'bg-amber-100 text-amber-700'     :
    'bg-red-100 text-red-700';
  return (
    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${color}`}>
      {value}%
    </span>
  );
}

/**
 * SchemaMapping
 * Shows AI-detected column → field name mappings with editable overrides.
 */
export function SchemaMapping({ columns, onSave }: SchemaMappingProps) {
  const [editing, setEditing] = useState<Record<string, string>>({});
  const [draft, setDraft] = useState<SchemaColumn[]>(columns);

  const startEdit = (col: SchemaColumn) => {
    setEditing((e) => ({ ...e, [col.originalName]: col.mappedName }));
  };

  const cancelEdit = (originalName: string) => {
    setEditing((e) => {
      const next = { ...e };
      delete next[originalName];
      return next;
    });
  };

  const saveEdit = (originalName: string) => {
    const newName = editing[originalName];
    setDraft((d) => d.map((c) => c.originalName === originalName ? { ...c, mappedName: newName } : c));
    cancelEdit(originalName);
    onSave?.(draft.map((c) => c.originalName === originalName ? { ...c, mappedName: newName } : c));
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">AI Schema Understanding</h3>
          <p className="text-xs text-slate-500 mt-0.5">Detected column mappings — edit to override</p>
        </div>
        <span className="text-xs px-2 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100 font-medium">
          {draft.length} columns
        </span>
      </div>

      <div className="divide-y divide-slate-100">
        {draft.map((col) => {
          const isEditing = editing[col.originalName] !== undefined;
          return (
            <div key={col.originalName} className="flex items-center gap-4 px-5 py-3 hover:bg-slate-50 transition-colors">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                    {col.originalName}
                  </span>
                  <span className="text-slate-300">→</span>
                  {isEditing ? (
                    <input
                      value={editing[col.originalName]}
                      onChange={(e) => setEditing((prev) => ({ ...prev, [col.originalName]: e.target.value }))}
                      className="text-sm border border-indigo-300 rounded px-2 py-0.5 focus:outline-none focus:ring-2 focus:ring-indigo-400 w-40"
                      autoFocus
                    />
                  ) : (
                    <span className="text-sm font-medium text-slate-800">{col.mappedName}</span>
                  )}
                </div>
                <span className="text-[10px] text-slate-400 mt-0.5">{col.type}</span>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <ConfidenceBadge value={col.confidence} />
                {isEditing ? (
                  <>
                    <button onClick={() => saveEdit(col.originalName)} className="text-emerald-600 hover:text-emerald-700">
                      <Check className="w-4 h-4" />
                    </button>
                    <button onClick={() => cancelEdit(col.originalName)} className="text-slate-400 hover:text-red-500">
                      <X className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <button onClick={() => startEdit(col)} className="text-slate-400 hover:text-indigo-600">
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
