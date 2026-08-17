import { Loader2, Sparkles } from 'lucide-react';

interface ProcessingIndicatorProps {
  message?: string;
  subMessage?: string;
}

/**
 * ProcessingIndicator
 * Shows while AI is processing a request (generating workflow, extracting info, etc.)
 */
export function ProcessingIndicator({
  message = 'AI is processing your request...',
  subMessage = 'This usually takes a few seconds',
}: ProcessingIndicatorProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-4">
      <div className="relative">
        <div className="w-14 h-14 rounded-full bg-indigo-50 flex items-center justify-center">
          <Sparkles className="w-6 h-6 text-indigo-500" />
        </div>
        <div className="absolute -top-1 -right-1">
          <Loader2 className="w-5 h-5 text-indigo-400 animate-spin" />
        </div>
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-slate-800">{message}</p>
        <p className="text-xs text-slate-400 mt-1">{subMessage}</p>
      </div>
      {/* Animated dots */}
      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-2 h-2 rounded-full bg-indigo-300 animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}
