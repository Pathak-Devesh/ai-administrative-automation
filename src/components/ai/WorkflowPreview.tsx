import { CheckCircle2, Circle, Clock, Loader2, AlertCircle, ChevronRight } from 'lucide-react';
import type { WorkflowStep } from '@/types';

interface WorkflowPreviewProps {
  title?: string;
  steps: WorkflowStep[];
  onPreview?: () => void;
  onApprove?: () => void;
  readOnly?: boolean;
}

const statusConfig = {
  done:    { icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50',  label: 'Done'    },
  running: { icon: Loader2,      color: 'text-indigo-500',  bg: 'bg-indigo-50',   label: 'Running' },
  pending: { icon: Circle,       color: 'text-slate-400',   bg: 'bg-slate-50',    label: 'Pending' },
  skipped: { icon: Circle,       color: 'text-slate-300',   bg: 'bg-slate-50',    label: 'Skipped' },
  error:   { icon: AlertCircle,  color: 'text-red-500',     bg: 'bg-red-50',      label: 'Error'   },
};

const typeColors: Record<WorkflowStep['type'], string> = {
  trigger:   'border-indigo-300 bg-indigo-50 text-indigo-700',
  action:    'border-slate-200 bg-white text-slate-700',
  condition: 'border-amber-300 bg-amber-50 text-amber-700',
  wait:      'border-slate-200 bg-slate-50 text-slate-500',
  end:       'border-emerald-300 bg-emerald-50 text-emerald-700',
};

const typeLabels: Record<WorkflowStep['type'], string> = {
  trigger:   'Trigger',
  action:    'Action',
  condition: 'Condition',
  wait:      'Wait',
  end:       'End',
};

/**
 * WorkflowPreview
 * Reusable visual workflow step viewer used on Dashboard, Emails, Workflows detail pages.
 */
export function WorkflowPreview({
  title = 'AI Generated Workflow',
  steps,
  onPreview,
  onApprove,
  readOnly = false,
}: WorkflowPreviewProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
          <p className="text-xs text-slate-500 mt-0.5">{steps.length} steps</p>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 font-medium border border-indigo-100">
          AI Generated
        </span>
      </div>

      {/* Steps */}
      <div className="px-5 py-4 space-y-2 max-h-96 overflow-y-auto">
        {steps.map((step, index) => {
          const cfg = statusConfig[step.status];
          const StatusIcon = cfg.icon;

          return (
            <div key={step.id} className="flex items-start gap-3">
              {/* Connector */}
              <div className="flex flex-col items-center pt-0.5">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${cfg.bg}`}>
                  <StatusIcon
                    className={`w-4 h-4 ${cfg.color} ${step.status === 'running' ? 'animate-spin' : ''}`}
                  />
                </div>
                {index < steps.length - 1 && (
                  <div className="w-px h-4 bg-slate-200 mt-1" />
                )}
              </div>

              {/* Step card */}
              <div className={`flex-1 mb-2 border rounded-lg px-3 py-2.5 ${typeColors[step.type]}`}>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-[10px] font-semibold uppercase tracking-wide opacity-60 flex-shrink-0">
                      {typeLabels[step.type]}
                    </span>
                    <ChevronRight className="w-3 h-3 opacity-40 flex-shrink-0" />
                    <span className="text-sm font-medium truncate">{step.label}</span>
                  </div>
                  {step.duration && (
                    <span className="flex items-center gap-1 text-[10px] text-slate-400 flex-shrink-0">
                      <Clock className="w-3 h-3" />
                      {step.duration}
                    </span>
                  )}
                </div>
                {step.description && (
                  <p className="text-xs opacity-70 mt-1 truncate">{step.description}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Actions */}
      {!readOnly && (
        <div className="flex items-center gap-3 px-5 py-4 border-t border-slate-100 bg-slate-50">
          <button
            onClick={onPreview}
            id="workflow-preview-btn"
            className="
              flex-1 py-2.5 rounded-lg text-sm font-medium border border-slate-200
              bg-white text-slate-700 hover:bg-slate-100 transition-colors
            "
          >
            Preview Emails
          </button>
          <button
            onClick={onApprove}
            id="workflow-approve-btn"
            className="
              flex-1 py-2.5 rounded-lg text-sm font-medium
              bg-indigo-600 text-white hover:bg-indigo-700 transition-colors
            "
          >
            Approve &amp; Send
          </button>
        </div>
      )}
    </div>
  );
}
