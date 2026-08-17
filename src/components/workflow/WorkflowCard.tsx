import { Link, useNavigate } from 'react-router-dom';
import { Play, Pause, Eye, MoreVertical } from 'lucide-react';
import type { Workflow } from '@/types';

interface WorkflowCardProps {
  workflow: Workflow;
  onRun?: (id: string) => void;
  onPause?: (id: string) => void;
}

const statusConfig = {
  active:    { label: 'Active',     style: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  draft:     { label: 'Draft',      style: 'bg-slate-100 text-slate-600 border-slate-200'      },
  completed: { label: 'Completed',  style: 'bg-blue-50 text-blue-700 border-blue-200'          },
  paused:    { label: 'Paused',     style: 'bg-amber-50 text-amber-700 border-amber-200'       },
  failed:    { label: 'Failed',     style: 'bg-red-50 text-red-700 border-red-200'             },
};

/**
 * WorkflowCard
 * Compact card for the Workflows list page.
 */
export function WorkflowCard({ workflow, onRun, onPause }: WorkflowCardProps) {
  const navigate = useNavigate();
  const cfg = statusConfig[workflow.status];
  const doneCount = workflow.steps.filter((s) => s.status === 'done').length;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-sm font-semibold text-slate-900 truncate">{workflow.name}</h3>
            <span className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${cfg.style}`}>
              {cfg.label}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1 line-clamp-2">{workflow.description}</p>
        </div>
        <button className="text-slate-400 hover:text-slate-600 flex-shrink-0 p-1">
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mt-3">
        {workflow.tags.map((tag) => (
          <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 font-medium">
            #{tag}
          </span>
        ))}
      </div>

      {/* Meta */}
      <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-slate-100 text-xs">
        <div>
          <p className="text-slate-400">Steps</p>
          <p className="font-semibold text-slate-700 mt-0.5">{doneCount}/{workflow.steps.length}</p>
        </div>
        <div>
          <p className="text-slate-400">Last Run</p>
          <p className="font-semibold text-slate-700 mt-0.5">
            {workflow.lastRunAt ? new Date(workflow.lastRunAt).toLocaleDateString() : '—'}
          </p>
        </div>
        <div>
          <p className="text-slate-400">Created By</p>
          <p className="font-semibold text-slate-700 mt-0.5">{workflow.createdBy}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 mt-4">
        <button
          onClick={() => navigate(`/workflows/${workflow.id}`)}
          className="flex items-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
        >
          <Eye className="w-3.5 h-3.5" />
          View Details
        </button>

        <div className="flex-1" />

        {workflow.status === 'active' || workflow.status === 'draft' ? (
          <button
            onClick={() => onRun?.(workflow.id)}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
          >
            <Play className="w-3 h-3" />
            Run
          </button>
        ) : null}

        {workflow.status === 'active' && (
          <button
            onClick={() => onPause?.(workflow.id)}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <Pause className="w-3 h-3" />
            Pause
          </button>
        )}
      </div>
    </div>
  );
}
