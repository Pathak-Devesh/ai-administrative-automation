import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Play, Pause, Download, Calendar, User, Tag } from 'lucide-react';
import { WorkflowPreview } from '@/components/ai/WorkflowPreview';
import { mockWorkflows } from '@/mock/workflows';

export function WorkflowDetail() {
  const { id } = useParams<{ id: string }>();
  const workflow = mockWorkflows.find((w) => w.id === id);

  if (!workflow) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <p className="text-lg font-semibold text-slate-700">Workflow not found</p>
        <Link to="/workflows" className="text-sm text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" />
          Back to Workflows
        </Link>
      </div>
    );
  }

  const statusColors = {
    active:    'bg-emerald-50 text-emerald-700 border-emerald-200',
    completed: 'bg-blue-50 text-blue-700 border-blue-200',
    draft:     'bg-slate-100 text-slate-600 border-slate-200',
    paused:    'bg-amber-50 text-amber-700 border-amber-200',
    failed:    'bg-red-50 text-red-700 border-red-200',
  };

  const doneSteps = workflow.steps.filter((s) => s.status === 'done').length;
  const progress = Math.round((doneSteps / workflow.steps.length) * 100);

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Back link */}
      <Link to="/workflows" className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition-colors w-fit">
        <ArrowLeft className="w-4 h-4" />
        Back to Workflows
      </Link>

      {/* Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-xl font-bold text-slate-900">{workflow.name}</h1>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${statusColors[workflow.status]}`}>
                {workflow.status.charAt(0).toUpperCase() + workflow.status.slice(1)}
              </span>
            </div>
            <p className="text-sm text-slate-500 mt-2">{workflow.description}</p>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {(workflow.status === 'active' || workflow.status === 'draft') && (
              <button className="flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors">
                <Play className="w-3.5 h-3.5" />
                Run Now
              </button>
            )}
            {workflow.status === 'active' && (
              <button className="flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors">
                <Pause className="w-3.5 h-3.5" />
                Pause
              </button>
            )}
            <button className="flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors">
              <Download className="w-3.5 h-3.5" />
              Export
            </button>
          </div>
        </div>

        {/* Meta */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-100">
          {[
            { icon: User,     label: 'Created By',  value: workflow.createdBy },
            { icon: Calendar, label: 'Created',     value: new Date(workflow.createdAt).toLocaleDateString() },
            { icon: Calendar, label: 'Last Run',    value: workflow.lastRunAt ? new Date(workflow.lastRunAt).toLocaleString() : 'Never' },
            { icon: Calendar, label: 'Next Run',    value: workflow.nextRunAt ? new Date(workflow.nextRunAt).toLocaleDateString() : '—' },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label}>
              <div className="flex items-center gap-1.5 mb-1">
                <Icon className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{label}</span>
              </div>
              <p className="text-sm font-medium text-slate-800">{value}</p>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          {workflow.tags.map((tag) => (
            <span key={tag} className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 font-medium">
              <Tag className="w-3 h-3" />
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Progress */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-slate-900">Progress</h3>
          <span className="text-sm font-bold text-indigo-700">{doneSteps}/{workflow.steps.length} steps</span>
        </div>
        <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-700"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-slate-400 mt-2">{progress}% complete</p>
      </div>

      {/* Workflow steps visualization */}
      <WorkflowPreview
        title={`Workflow: ${workflow.name}`}
        steps={workflow.steps}
        readOnly={workflow.status === 'completed'}
        onPreview={() => console.log('preview')}
        onApprove={() => console.log('approve')}
      />
    </div>
  );
}
