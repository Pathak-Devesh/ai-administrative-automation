import { UploadCloud, FileSpreadsheet, Link as LinkIcon, Database, X } from 'lucide-react';
import { useRef } from 'react';

type SourceType = 'excel_csv' | 'google_sheets' | 'database' | 'contacts';

interface FileUploadProps {
  onFileSelect?: (file: File) => void;
  onSourceSelect?: (source: SourceType) => void;
  accept?: string;
  label?: string;
}

const sourceOptions: { id: SourceType; label: string; icon: React.ElementType; description: string }[] = [
  { id: 'excel_csv',     label: 'Excel / CSV',          icon: FileSpreadsheet, description: 'Upload a spreadsheet file' },
  { id: 'google_sheets', label: 'Google Sheets',         icon: LinkIcon,        description: 'Connect a Google Sheet' },
  { id: 'database',      label: 'Database',              icon: Database,        description: 'Query your SQL database' },
  { id: 'contacts',      label: 'Existing Contacts',     icon: Database,        description: 'Use saved contact lists' },
];

/**
 * FileUpload
 * Drag-and-drop upload zone with data source type selector.
 */
export function FileUpload({ onFileSelect, onSourceSelect, accept = '.xlsx,.csv,.pdf,.jpg,.png', label = 'Upload File' }: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) onFileSelect?.(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onFileSelect?.(file);
  };

  return (
    <div className="space-y-4">
      {/* Source type selector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {sourceOptions.map(({ id, label: srcLabel, icon: Icon, description }) => (
          <button
            key={id}
            onClick={() => onSourceSelect?.(id)}
            id={`data-source-${id}`}
            className="
              flex flex-col items-center gap-2 p-4 rounded-xl border-2 border-dashed border-slate-200
              hover:border-indigo-300 hover:bg-indigo-50 transition-all text-center group
            "
          >
            <Icon className="w-6 h-6 text-slate-400 group-hover:text-indigo-500 transition-colors" />
            <div>
              <p className="text-xs font-semibold text-slate-700">{srcLabel}</p>
              <p className="text-[10px] text-slate-400 mt-0.5">{description}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Dropzone */}
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => inputRef.current?.click()}
        className="
          flex flex-col items-center justify-center gap-3
          border-2 border-dashed border-slate-200 rounded-xl p-10
          hover:border-indigo-300 hover:bg-indigo-50/50 cursor-pointer
          transition-all group
        "
      >
        <div className="w-12 h-12 rounded-full bg-slate-100 group-hover:bg-indigo-100 flex items-center justify-center transition-colors">
          <UploadCloud className="w-6 h-6 text-slate-400 group-hover:text-indigo-500 transition-colors" />
        </div>
        <div className="text-center">
          <p className="text-sm font-medium text-slate-700">{label}</p>
          <p className="text-xs text-slate-400 mt-1">Drag and drop, or click to browse</p>
          <p className="text-[10px] text-slate-300 mt-1">Supports Excel, CSV, PDF, Images</p>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={handleFileChange}
        />
      </div>
    </div>
  );
}

interface UploadedFileProps {
  file: { name: string; size: string };
  onRemove?: () => void;
}

export function UploadedFilePill({ file, onRemove }: UploadedFileProps) {
  return (
    <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 w-fit">
      <FileSpreadsheet className="w-4 h-4 text-indigo-500 flex-shrink-0" />
      <span className="text-sm text-slate-700 font-medium">{file.name}</span>
      <span className="text-xs text-slate-400">{file.size}</span>
      {onRemove && (
        <button onClick={onRemove} className="ml-1 text-slate-400 hover:text-red-500 transition-colors">
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
