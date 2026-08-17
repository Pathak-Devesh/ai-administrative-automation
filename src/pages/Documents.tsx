import { useState } from 'react';
import { FileText, Loader2, Upload } from 'lucide-react';
import { FileUpload } from '@/components/data/FileUpload';
import { ExtractedInformation } from '@/components/documents/ExtractedInformation';
import { ProcessingIndicator } from '@/components/ai/ProcessingIndicator';
import { mockDocuments } from '@/mock/documents';
import type { ExtractedInfo, DetectedAction } from '@/types';

const mockExtracted: ExtractedInfo = {
  eventName: 'AI Hackathon 2026',
  date: '20 September 2026',
  registrationDeadline: '15 September 2026',
  eligibleBranches: ['CSE', 'AI', 'IT'],
  registrationLink: 'hackathon2026.iitb.ac.in/register',
  organizer: 'IIT Bombay — AI Research Lab',
  venue: 'IIT Bombay Campus, Mumbai',
  description: 'National-level AI/ML hackathon for undergraduate students.',
};

const mockActions: DetectedAction[] = [
  { id: 'a1', label: 'Generate Email to Eligible Students',   enabled: true,  icon: 'mail'     },
  { id: 'a2', label: 'Find Eligible Students (CSE, AI, IT)', enabled: true,  icon: 'users'    },
  { id: 'a3', label: 'Create Calendar Event',                enabled: true,  icon: 'calendar' },
  { id: 'a4', label: 'Send Notification',                    enabled: false, icon: 'bell'     },
];

type DocStatus = 'idle' | 'uploading' | 'processing' | 'done';

const docTypeIcon: Record<string, string> = {
  pdf:   '📄',
  image: '🖼️',
  excel: '📊',
  word:  '📝',
  poster:'🖼️',
};

export function Documents() {
  const [status, setStatus] = useState<DocStatus>('idle');
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  const handleFileSelect = (file: File) => {
    setUploadedFile(file.name);
    setStatus('uploading');
    setTimeout(() => {
      setStatus('processing');
      setTimeout(() => setStatus('done'), 1800);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Document Intelligence</h2>
        <p className="text-slate-500 text-sm mt-0.5">Upload posters, PDFs, or images — AI extracts information automatically</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* Left: Upload + Recent */}
        <div className="xl:col-span-2 space-y-5">
          {/* Upload area */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-800 mb-4">Upload Document</h3>

            {status === 'idle' && (
              <FileUpload
                label="Upload PDF, Image, Poster or Document"
                accept=".pdf,.jpg,.jpeg,.png,.xlsx,.docx"
                onFileSelect={handleFileSelect}
              />
            )}

            {status === 'uploading' && (
              <div className="flex flex-col items-center gap-3 py-10">
                <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
                <p className="text-sm font-medium text-slate-700">Uploading {uploadedFile}...</p>
              </div>
            )}

            {status === 'processing' && (
              <ProcessingIndicator message="AI is extracting information..." subMessage="Reading document content and structure" />
            )}

            {status === 'done' && (
              <div className="flex flex-col items-center gap-3 py-6">
                <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-emerald-600" />
                </div>
                <p className="text-sm font-semibold text-emerald-700">Extraction Complete!</p>
                <p className="text-xs text-slate-400">{uploadedFile}</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="flex items-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-700 font-medium mt-1"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Upload Another
                </button>
              </div>
            )}
          </div>

          {/* Recent Documents */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100">
              <h3 className="text-sm font-semibold text-slate-900">Recent Documents</h3>
            </div>
            <div className="divide-y divide-slate-100">
              {mockDocuments.map((doc) => (
                <div key={doc.id} className="flex items-center gap-3 px-5 py-3 hover:bg-slate-50 transition-colors cursor-pointer">
                  <span className="text-xl flex-shrink-0">{docTypeIcon[doc.type] ?? '📄'}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{doc.name}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] text-slate-400">{doc.size}</span>
                      <span className="text-[10px] text-slate-300">·</span>
                      <span className="text-[10px] text-slate-400">{new Date(doc.uploadedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${
                    doc.processed ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                  }`}>
                    {doc.processed ? '✓ Processed' : 'Pending'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Extracted Info */}
        <div className="xl:col-span-3">
          {status === 'done' ? (
            <ExtractedInformation
              extractedInfo={mockExtracted}
              detectedActions={mockActions}
              onCreateWorkflow={(actions) => console.log('Create workflow:', actions)}
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full min-h-80 text-center py-16 bg-white rounded-xl border border-dashed border-slate-200">
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                <FileText className="w-7 h-7 text-slate-300" />
              </div>
              <p className="text-sm font-medium text-slate-500">Upload a document to see extracted info</p>
              <p className="text-xs text-slate-400 mt-1">AI will read posters, PDFs, and images</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
