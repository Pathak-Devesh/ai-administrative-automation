/**
 * documentService.ts
 * ------------------
 * Handles document uploads and extracted information (mocked for Phase 1).
 */

import type { Document, ExtractedInfo, DetectedAction } from '@/types';
import { mockDocuments } from '@/mock/documents';

const mockExtractedInfo: ExtractedInfo = {
  eventName: 'AI Hackathon 2026',
  date: '20 September 2026',
  registrationDeadline: '15 September 2026',
  eligibleBranches: ['CSE', 'AI', 'IT'],
  registrationLink: 'hackathon2026.iitb.ac.in/register',
  organizer: 'IIT Bombay — AI Research Lab',
  venue: 'IIT Bombay Campus, Mumbai',
  description: 'National-level AI/ML hackathon for undergraduate students.',
};

const mockDetectedActions: DetectedAction[] = [
  { id: 'a1', label: 'Generate Email to Eligible Students', enabled: true,  icon: 'mail' },
  { id: 'a2', label: 'Find Eligible Students (CSE, AI, IT)', enabled: true, icon: 'users' },
  { id: 'a3', label: 'Create Calendar Event',                enabled: true,  icon: 'calendar' },
  { id: 'a4', label: 'Send Notification',                    enabled: false, icon: 'bell' },
];

export const documentService = {
  getDocuments: async (): Promise<Document[]> => {
    return Promise.resolve(mockDocuments);
  },

  uploadDocument: async (_file: File): Promise<{ success: boolean; documentId: string }> => {
    await new Promise((r) => setTimeout(r, 1800));
    return Promise.resolve({ success: true, documentId: 'doc_' + Date.now() });
  },

  getExtractedInfo: async (_documentId: string): Promise<ExtractedInfo> => {
    await new Promise((r) => setTimeout(r, 1200));
    return Promise.resolve(mockExtractedInfo);
  },

  getDetectedActions: async (_documentId: string): Promise<DetectedAction[]> => {
    return Promise.resolve(mockDetectedActions);
  },
};
