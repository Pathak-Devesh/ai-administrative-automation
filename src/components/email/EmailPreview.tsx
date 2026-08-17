import { CheckCircle2, XCircle, Mail, ExternalLink } from 'lucide-react';

interface EmailPreviewProps {
  subject: string;
  toName: string;
  toEmail: string;
  body: string;
  approved?: boolean | null;
  onApprove?: () => void;
  onReject?: () => void;
}

/**
 * EmailPreview
 * Shows a formatted email preview with approve/reject actions.
 * Used in the email workflow approval flow.
 */
export function EmailPreview({ subject, toName, toEmail, body, approved = null, onApprove, onReject }: EmailPreviewProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Email header */}
      <div className="px-5 py-4 border-b border-slate-100 bg-slate-50">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-slate-400" />
            <p className="text-sm font-semibold text-slate-900">{subject}</p>
          </div>
          {approved === true && (
            <span className="flex items-center gap-1 text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              <CheckCircle2 className="w-3 h-3" /> Approved
            </span>
          )}
          {approved === false && (
            <span className="flex items-center gap-1 text-xs text-red-700 bg-red-50 px-2.5 py-1 rounded-full border border-red-200">
              <XCircle className="w-3 h-3" /> Rejected
            </span>
          )}
        </div>
        <div className="mt-2 space-y-1">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="text-slate-400 w-6">To:</span>
            <span className="font-medium text-slate-700">{toName}</span>
            <span className="text-slate-400">&lt;{toEmail}&gt;</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="text-slate-400 w-6">From:</span>
            <span className="font-medium text-slate-700">Placement Cell</span>
            <span className="text-slate-400">&lt;placements@vcet.edu&gt;</span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="px-5 py-4">
        <pre className="text-sm text-slate-700 whitespace-pre-wrap font-sans leading-relaxed">{body}</pre>
      </div>

      {/* Actions */}
      {approved === null && (
        <div className="flex items-center gap-3 px-5 py-4 border-t border-slate-100 bg-slate-50">
          <button
            onClick={onApprove}
            className="flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Approve
          </button>
          <button
            onClick={onReject}
            className="flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <XCircle className="w-3.5 h-3.5" />
            Reject
          </button>
          <button className="flex items-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-700 transition-colors ml-auto">
            <ExternalLink className="w-3.5 h-3.5" />
            Edit
          </button>
        </div>
      )}
    </div>
  );
}
