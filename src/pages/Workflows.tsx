import { Plus } from 'lucide-react';
import { WorkflowCard } from '@/components/workflow/WorkflowCard';
import { mockWorkflows } from '@/mock/workflows';
import { AICommandBox } from '@/components/ai/AICommandBox';
import { useState } from 'react';
import { ProcessingIndicator } from '@/components/ai/ProcessingIndicator';

export function Workflows() {
  const [loading, setLoading] = useState(false);
  const [showCreate, setShowCreate] = useState(false);

  const handleCreate = (_prompt: string) => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  const statusSummary = {
    active: mockWorkflows.filter((w) => w.status === 'active').length,
    completed: mockWorkflows.filter((w) => w.status === 'completed').length,
    draft: mockWorkflows.filter((w) => w.status === 'draft').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Workflows</h2>
          <p className="text-slate-500 text-sm mt-0.5">Automated multi-step task pipelines</p>
        </div>
        <button
          id="create-workflow-btn"
          onClick={() => setShowCreate(!showCreate)}
          className="flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Create Workflow
        </button>
      </div>

      {/* Create Workflow Panel */}
      {showCreate && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
          <h3 className="text-sm font-semibold text-slate-800">Create New Workflow</h3>
          <AICommandBox
            placeholder="Describe your workflow... e.g. 'Send scholarship reminders to eligible students 3 days before deadline'"
            onSubmit={handleCreate}
            loading={loading}
            buttonLabel="Generate Workflow"
          />
          {loading && <ProcessingIndicator message="Building your workflow..." />}
        </div>
      )}

      {/* Summary stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Active',    value: statusSummary.active,    color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-200' },
          { label: 'Completed', value: statusSummary.completed, color: 'text-blue-600',    bg: 'bg-blue-50 border-blue-200'       },
          { label: 'Draft',     value: statusSummary.draft,     color: 'text-slate-600',   bg: 'bg-slate-50 border-slate-200'     },
        ].map(({ label, value, color, bg }) => (
          <div key={label} className={`rounded-xl border px-5 py-4 ${bg}`}>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{label}</p>
            <p className={`text-3xl font-bold mt-1 ${color}`}>{value}</p>
          </div>
        ))}
      </div>

      {/* Workflow grid */}
      <div>
        <h3 className="text-sm font-semibold text-slate-700 mb-3">All Workflows ({mockWorkflows.length})</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockWorkflows.map((wf) => (
            <WorkflowCard
              key={wf.id}
              workflow={wf}
              onRun={(id) => console.log('run', id)}
              onPause={(id) => console.log('pause', id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
