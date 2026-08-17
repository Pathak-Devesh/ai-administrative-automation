import { useState } from 'react';
import { Sparkles, ArrowRight, Loader2 } from 'lucide-react';

interface AICommandBoxProps {
  placeholder?: string;
  onSubmit?: (prompt: string) => void;
  loading?: boolean;
  buttonLabel?: string;
}

/**
 * AICommandBox
 * The primary natural-language input for all AI-driven features.
 * Used on Dashboard, Emails, Documents, and Workflows pages.
 */
export function AICommandBox({
  placeholder = 'Tell me what you want to do...',
  onSubmit,
  loading = false,
  buttonLabel = 'Generate Workflow',
}: AICommandBoxProps) {
  const [value, setValue] = useState('');

  const handleSubmit = () => {
    if (!value.trim() || loading) return;
    onSubmit?.(value.trim());
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleSubmit();
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="flex items-start gap-3 p-4">
        <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-indigo-600" />
        </div>
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          rows={3}
          className="
            flex-1 resize-none text-sm text-slate-900 placeholder:text-slate-400
            focus:outline-none leading-relaxed bg-transparent
          "
          disabled={loading}
        />
      </div>

      <div className="flex items-center justify-between px-4 pb-4 gap-4">
        <p className="text-xs text-slate-400 hidden sm:block">
          Press <kbd className="px-1.5 py-0.5 text-xs bg-slate-100 rounded border border-slate-200 font-mono">⌘ Enter</kbd> to submit
        </p>
        <button
          onClick={handleSubmit}
          disabled={!value.trim() || loading}
          id="ai-command-submit"
          className="
            flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium
            bg-indigo-600 text-white
            hover:bg-indigo-700 active:bg-indigo-800
            disabled:opacity-50 disabled:cursor-not-allowed
            transition-colors
          "
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              {buttonLabel}
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
