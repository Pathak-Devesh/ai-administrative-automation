import { useState } from 'react';
import { Upload, FileText, Search, Send } from 'lucide-react';
import { AIResponse } from '@/components/ai/AIResponse';
import { mockKBDocuments } from '@/mock/documents';
import type { KBAnswer } from '@/types';

const mockAnswer: KBAnswer = {
  answer:
    'To be eligible for the Government Scholarship, students must have a minimum CGPA of 7.0, must belong to a recognized category (SC/ST/OBC), and must not have failed any subject in the previous semester. Applications must be submitted through the college portal before the deadline specified in the circular. Students with arrears are not eligible for this scholarship.',
  sources: [
    {
      docName: 'Scholarship Guidelines.pdf',
      page: 4,
      excerpt: '...students with a minimum CGPA of 7.0 belonging to recognized categories are eligible to apply...',
    },
    {
      docName: 'Academic Regulations 2024-25.pdf',
      page: 12,
      excerpt: '...students with active arrears are not eligible for government-sponsored scholarships...',
    },
  ],
  confidence: 94,
};

export function KnowledgeBase() {
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState<KBAnswer | null>(null);
  const [loading, setLoading] = useState(false);
  const [submittedQuery, setSubmittedQuery] = useState('');

  const handleAsk = () => {
    if (!query.trim()) return;
    setLoading(true);
    setSubmittedQuery(query);
    setTimeout(() => {
      setAnswer(mockAnswer);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Knowledge Base</h2>
          <p className="text-slate-500 text-sm mt-0.5">Query college documents with AI</p>
        </div>
        <button
          id="upload-kb-doc-btn"
          className="flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-lg border border-slate-200 hover:bg-slate-100 transition-colors"
        >
          <Upload className="w-4 h-4 text-slate-500" />
          Upload Document
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Documents list */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-700">Indexed Documents</h3>
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="divide-y divide-slate-100">
              {mockKBDocuments.map((doc) => (
                <div key={doc.id} className="flex items-start gap-3 px-4 py-3.5 hover:bg-slate-50 transition-colors cursor-pointer">
                  <div className="w-9 h-9 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <FileText className="w-4 h-4 text-red-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{doc.name}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] text-slate-400">{doc.size}</span>
                      <span className="text-[10px] text-slate-300">·</span>
                      <span className="text-[10px] text-slate-400">{new Date(doc.uploadedAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {doc.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="text-[9px] px-1.5 py-0.5 rounded-full bg-indigo-50 text-indigo-600 font-semibold">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Query */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-sm font-semibold text-slate-700">Ask AI About Policies</h3>

          {/* Search box */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
            <div className="flex gap-3">
              <div className="flex-1 flex items-start gap-3 rounded-lg border border-slate-200 px-3 py-2.5 focus-within:ring-2 focus-within:ring-indigo-400 focus-within:border-transparent transition-all">
                <Search className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
                  placeholder="Ask about college policies..."
                  className="flex-1 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none bg-transparent"
                />
              </div>
              <button
                onClick={handleAsk}
                disabled={!query.trim() || loading}
                id="kb-ask-btn"
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="w-4 h-4" />
                Ask
              </button>
            </div>

            {/* Example questions */}
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                'What are the scholarship eligibility requirements?',
                'How many backlogs are allowed for internships?',
                'What is the minimum CGPA for placement?',
              ].map((q) => (
                <button
                  key={q}
                  onClick={() => setQuery(q)}
                  className="text-xs px-3 py-1.5 rounded-lg bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                  ))}
                </div>
                <span className="text-sm text-slate-500">Searching knowledge base...</span>
              </div>
            </div>
          )}

          {/* Answer */}
          {answer && !loading && (
            <AIResponse query={submittedQuery} answer={answer} />
          )}

          {!answer && !loading && (
            <div className="flex flex-col items-center justify-center py-16 text-center bg-white rounded-xl border border-dashed border-slate-200">
              <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                <Search className="w-6 h-6 text-slate-300" />
              </div>
              <p className="text-sm font-medium text-slate-500">Ask any question about college policies</p>
              <p className="text-xs text-slate-400 mt-1">AI will search across all indexed documents</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
