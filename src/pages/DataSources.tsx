import { useState } from 'react';
import { Plus } from 'lucide-react';
import { DataSourceCard } from '@/components/data/DataSourceCard';
import { DataTable } from '@/components/data/DataTable';
import { SchemaMapping } from '@/components/data/SchemaMapping';
import { mockStudents } from '@/mock/students';
import type { DataSource, SchemaColumn, Student } from '@/types';

const mockSources: DataSource[] = [
  { id: 'ds1', name: 'Student Master Sheet',  type: 'google_sheets', status: 'connected',    lastSyncAt: '2026-08-15T08:00:00Z', rowCount: 340, description: 'Main student database from Google Sheets' },
  { id: 'ds2', name: 'Aug 2026 Dataset',      type: 'excel_csv',     status: 'connected',    lastSyncAt: '2026-08-15T08:30:00Z', rowCount: 340, description: 'Uploaded Excel with student records' },
  { id: 'ds3', name: 'PostgreSQL (Main DB)',  type: 'postgresql',    status: 'disconnected', description: 'Primary relational database' },
  { id: 'ds4', name: 'MySQL (Legacy)',         type: 'mysql',         status: 'disconnected', description: 'Legacy student management system' },
];

const mockSchema: SchemaColumn[] = [
  { originalName: 'Email',    mappedName: 'Email Address',    type: 'email',  confidence: 99 },
  { originalName: 'CGPA',     mappedName: 'GPA',              type: 'number', confidence: 97 },
  { originalName: 'Dept',     mappedName: 'Department',       type: 'string', confidence: 92 },
  { originalName: 'Name',     mappedName: 'Full Name',        type: 'string', confidence: 98 },
  { originalName: 'Rollno',   mappedName: 'Roll Number',      type: 'string', confidence: 95 },
  { originalName: 'Yr',       mappedName: 'Year',             type: 'number', confidence: 88 },
  { originalName: 'Backlogs', mappedName: 'Active Backlogs',  type: 'number', confidence: 94 },
  { originalName: 'Phone',    mappedName: 'Phone Number',     type: 'string', confidence: 96 },
];

const studentColumns = [
  { key: 'rollNo' as keyof Student,  header: 'Roll No',  sortable: true },
  { key: 'name'   as keyof Student,  header: 'Name',     sortable: true },
  { key: 'email'  as keyof Student,  header: 'Email',    sortable: false },
  {
    key: 'cgpa' as keyof Student,
    header: 'CGPA',
    sortable: true,
    render: (v: unknown) => (
      <span className={`font-semibold ${Number(v) >= 9 ? 'text-emerald-600' : Number(v) >= 7.5 ? 'text-amber-600' : 'text-red-600'}`}>
        {String(v)}
      </span>
    ),
  },
  { key: 'branch' as keyof Student,  header: 'Branch', sortable: true,
    render: (v: unknown) => (
      <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded text-xs font-semibold">{String(v)}</span>
    )
  },
  { key: 'year'   as keyof Student,  header: 'Year',   sortable: true },
  {
    key: 'backlogs' as keyof Student,
    header: 'Backlogs',
    sortable: true,
    render: (v: unknown) => (
      <span className={Number(v) > 0 ? 'text-red-600 font-semibold' : 'text-emerald-600'}>{String(v)}</span>
    ),
  },
];

export function DataSources() {
  const [selectedSource, setSelectedSource] = useState<string | null>('ds1');
  const [sources, setSources] = useState(mockSources);

  const handleConnect = (id: string) => {
    setSources((s) => s.map((src) => src.id === id ? { ...src, status: 'connected' as const, lastSyncAt: new Date().toISOString() } : src));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Data Sources</h2>
          <p className="text-slate-500 text-sm mt-0.5">Connect and manage your data sources</p>
        </div>
        <button
          id="add-data-source-btn"
          className="flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Data Source
        </button>
      </div>

      {/* Source Cards */}
      <div>
        <h3 className="text-sm font-semibold text-slate-700 mb-3">Connected Data Sources</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {sources.map((src) => (
            <div
              key={src.id}
              onClick={() => src.status === 'connected' && setSelectedSource(src.id)}
              className={`cursor-pointer transition-all ${selectedSource === src.id ? 'ring-2 ring-indigo-500 ring-offset-2 rounded-xl' : ''}`}
            >
              <DataSourceCard
                source={src}
                onConnect={handleConnect}
                onSync={(id) => console.log('sync', id)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Data Preview */}
      {selectedSource && (
        <div className="space-y-5">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-slate-700">
                Data Preview — {sources.find((s) => s.id === selectedSource)?.name}
              </h3>
              <span className="text-xs text-slate-400">{mockStudents.length} rows</span>
            </div>
            <DataTable
              columns={studentColumns}
              data={mockStudents as unknown as Record<string, unknown>[]}
              keyField="id"
              maxHeight="360px"
            />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-700 mb-3">AI Schema Understanding</h3>
            <SchemaMapping columns={mockSchema} onSave={(updated) => console.log('saved', updated)} />
          </div>
        </div>
      )}
    </div>
  );
}
