import { useState } from 'react';
import { CheckSquare, Square, ExternalLink, Sparkles } from 'lucide-react';
import type { ExtractedInfo, DetectedAction } from '@/types';

interface ExtractedInformationProps {
  extractedInfo: ExtractedInfo;
  detectedActions: DetectedAction[];
  onCreateWorkflow?: (enabledActions: string[]) => void;
}

function InfoRow({ label, value }: { label: string; value: string | string[] | undefined }) {
  if (!value) return null;
  return (
    <div className="grid grid-cols-5 gap-2 py-3 border-b border-slate-100 last:border-0">
      <dt className="col-span-2 text-xs font-semibold text-slate-500 pt-0.5">{label}</dt>
      <dd className="col-span-3 text-sm text-slate-800 font-medium">
        {Array.isArray(value) ? (
          <div className="flex flex-wrap gap-1.5">
            {value.map((v) => (
              <span key={v} className="px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded text-xs font-semibold">{v}</span>
            ))}
          </div>
        ) : value}
      </dd>
    </div>
  );
}

/**
 * ExtractedInformation
 * Shows AI-extracted fields from an uploaded document with toggleable detected actions.
 */
export function ExtractedInformation({ extractedInfo: info, detectedActions, onCreateWorkflow }: ExtractedInformationProps) {
  const [actions, setActions] = useState(detectedActions);

  const toggle = (id: string) => {
    setActions((prev) => prev.map((a) => a.id === id ? { ...a, enabled: !a.enabled } : a));
  };

  const enabledActions = actions.filter((a) => a.enabled).map((a) => a.id);

  return (
    <div className="space-y-4">
      {/* Extracted info card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 bg-emerald-50 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-emerald-900">Extracted Information</h3>
            <p className="text-xs text-emerald-700 mt-0.5">AI-detected fields from document</p>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200 font-medium">
            ✓ Processed
          </span>
        </div>
        <dl className="px-5 py-2">
          <InfoRow label="Event Name"             value={info.eventName} />
          <InfoRow label="Date"                   value={info.date} />
          <InfoRow label="Registration Deadline"  value={info.registrationDeadline} />
          <InfoRow label="Eligible Branches"      value={info.eligibleBranches} />
          <InfoRow label="Organizer"              value={info.organizer} />
          <InfoRow label="Venue"                  value={info.venue} />
          <InfoRow label="Registration Link"      value={info.registrationLink} />
          {info.registrationLink && (
            <div className="py-2">
              <a
                href={`https://${info.registrationLink}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-700 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Open Registration Link
              </a>
            </div>
          )}
        </dl>
      </div>

      {/* Detected actions */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-900">Detected Actions</h3>
          <p className="text-xs text-slate-500 mt-0.5">Select which actions to include in the workflow</p>
        </div>
        <div className="px-5 py-3 space-y-2">
          {actions.map((action) => (
            <button
              key={action.id}
              onClick={() => toggle(action.id)}
              className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors text-left"
            >
              {action.enabled
                ? <CheckSquare className="w-5 h-5 text-indigo-600 flex-shrink-0" />
                : <Square className="w-5 h-5 text-slate-300 flex-shrink-0" />
              }
              <span className={`text-sm font-medium ${action.enabled ? 'text-slate-900' : 'text-slate-400'}`}>
                {action.label}
              </span>
            </button>
          ))}
        </div>
        <div className="px-5 pb-4">
          <button
            onClick={() => onCreateWorkflow?.(enabledActions)}
            disabled={enabledActions.length === 0}
            className="
              w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium
              bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed
              transition-colors
            "
          >
            <Sparkles className="w-4 h-4" />
            Create Workflow ({enabledActions.length} actions)
          </button>
        </div>
      </div>
    </div>
  );
}
