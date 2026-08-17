import { Bot, BookOpen } from 'lucide-react';
import type { KBAnswer } from '@/types';

interface AIResponseProps {
  query: string;
  answer: KBAnswer;
}

/**
 * AIResponse
 * Displays an AI-generated answer with source document references.
 * Used in the Knowledge Base page.
 */
export function AIResponse({ query, answer }: AIResponseProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Query echo */}
      <div className="px-5 py-4 border-b border-slate-100 bg-slate-50">
        <p className="text-xs text-slate-500 mb-1">Your question</p>
        <p className="text-sm font-medium text-slate-800">"{query}"</p>
      </div>

      {/* Answer */}
      <div className="px-5 py-4">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Bot className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold text-indigo-700">AdminAI</span>
              <span className="text-xs text-slate-400">•</span>
              <span className="text-xs text-slate-400">{answer.confidence}% confidence</span>
            </div>
            <p className="text-sm text-slate-800 leading-relaxed">{answer.answer}</p>
          </div>
        </div>
      </div>

      {/* Sources */}
      {answer.sources.length > 0 && (
        <div className="px-5 pb-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Sources</p>
          <div className="space-y-2">
            {answer.sources.map((source, i) => (
              <div key={i} className="flex items-start gap-2 p-3 rounded-lg bg-slate-50 border border-slate-100">
                <BookOpen className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-slate-700">
                    {source.docName}
                    {source.page && <span className="text-slate-400 font-normal"> — Page {source.page}</span>}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5 italic">"{source.excerpt}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
