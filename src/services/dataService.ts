/**
 * dataService.ts
 * --------------
 * Returns mock student and data-source information.
 * Replace with real API calls when backend is available.
 */

import type { Student, DataSource, SchemaColumn } from '@/types';
import { mockStudents, filterStudents } from '@/mock/students';

const mockDataSources: DataSource[] = [
  { id: 'ds1', name: 'Student Master Sheet', type: 'google_sheets', status: 'connected',    lastSyncAt: '2026-08-15T08:00:00Z', rowCount: 340, description: 'Main student database synced from Google Sheets' },
  { id: 'ds2', name: 'Aug 2026 Dataset',     type: 'excel_csv',     status: 'connected',    lastSyncAt: '2026-08-15T08:30:00Z', rowCount: 340, description: 'Uploaded Excel file with latest student records' },
  { id: 'ds3', name: 'PostgreSQL (Main DB)', type: 'postgresql',    status: 'disconnected', description: 'Primary relational database — not yet connected' },
  { id: 'ds4', name: 'MySQL (Legacy)',        type: 'mysql',         status: 'disconnected', description: 'Legacy student management system' },
];

const mockSchema: SchemaColumn[] = [
  { originalName: 'Email',      mappedName: 'Email Address', type: 'email',  confidence: 99 },
  { originalName: 'CGPA',       mappedName: 'GPA',           type: 'number', confidence: 97 },
  { originalName: 'Dept',       mappedName: 'Department',    type: 'string', confidence: 92 },
  { originalName: 'Name',       mappedName: 'Full Name',     type: 'string', confidence: 98 },
  { originalName: 'Rollno',     mappedName: 'Roll Number',   type: 'string', confidence: 95 },
  { originalName: 'Yr',         mappedName: 'Year',          type: 'number', confidence: 88 },
  { originalName: 'Backlogs',   mappedName: 'Active Backlogs', type: 'number', confidence: 94 },
  { originalName: 'Phone',      mappedName: 'Phone Number',  type: 'string', confidence: 96 },
];

export const dataService = {
  getDataSources: async (): Promise<DataSource[]> => {
    return Promise.resolve(mockDataSources);
  },

  getAllStudents: async (): Promise<Student[]> => {
    return Promise.resolve(mockStudents);
  },

  filterStudents: async (minCgpa: number, branches: string[], maxBacklogs = 0): Promise<Student[]> => {
    return Promise.resolve(filterStudents(mockStudents, minCgpa, branches, maxBacklogs));
  },

  getSchemaMapping: async (_sourceId: string): Promise<SchemaColumn[]> => {
    return Promise.resolve(mockSchema);
  },

  connectDataSource: async (type: string): Promise<{ success: boolean }> => {
    console.log('[dataService.connectDataSource] type:', type);
    return Promise.resolve({ success: true });
  },
};
