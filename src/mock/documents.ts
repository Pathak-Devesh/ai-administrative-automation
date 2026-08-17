import type { Document, KBDocument } from '@/types';

export const mockDocuments: Document[] = [
  {
    id: 'doc1',
    name: 'TCS_Internship_Poster.jpg',
    type: 'image',
    uploadedAt: '2026-08-10T09:00:00Z',
    size: '2.4 MB',
    processed: true,
  },
  {
    id: 'doc2',
    name: 'AI_Hackathon_2026.pdf',
    type: 'pdf',
    uploadedAt: '2026-08-05T10:00:00Z',
    size: '1.8 MB',
    processed: true,
  },
  {
    id: 'doc3',
    name: 'Student_Dataset_Aug2026.xlsx',
    type: 'excel',
    uploadedAt: '2026-08-15T08:30:00Z',
    size: '486 KB',
    processed: true,
  },
  {
    id: 'doc4',
    name: 'Scholarship_Circular.pdf',
    type: 'pdf',
    uploadedAt: '2026-08-12T11:00:00Z',
    size: '320 KB',
    processed: false,
  },
];

export const mockKBDocuments: KBDocument[] = [
  {
    id: 'kb1',
    name: 'Placement Policy 2026.pdf',
    type: 'pdf',
    size: '1.2 MB',
    uploadedAt: '2026-06-01T10:00:00Z',
    tags: ['placement', 'policy', 'official'],
    description: 'Official placement cell policy document including eligibility, process, and code of conduct.',
  },
  {
    id: 'kb2',
    name: 'Scholarship Guidelines.pdf',
    type: 'pdf',
    size: '890 KB',
    uploadedAt: '2026-06-15T10:00:00Z',
    tags: ['scholarship', 'guidelines', 'financial'],
    description: 'Comprehensive guide for all scholarship programs offered by the institution and government.',
  },
  {
    id: 'kb3',
    name: 'Academic Regulations 2024-25.pdf',
    type: 'pdf',
    size: '2.1 MB',
    uploadedAt: '2026-07-01T10:00:00Z',
    tags: ['academics', 'regulations', 'official'],
    description: 'University academic regulations covering examinations, attendance, and grading policies.',
  },
  {
    id: 'kb4',
    name: 'Internship Guidelines.pdf',
    type: 'pdf',
    size: '650 KB',
    uploadedAt: '2026-07-10T10:00:00Z',
    tags: ['internship', 'guidelines', 'industry'],
    description: 'Guidelines for students pursuing internships, including approval process and credit requirements.',
  },
  {
    id: 'kb5',
    name: 'Fee Structure 2026-27.pdf',
    type: 'pdf',
    size: '420 KB',
    uploadedAt: '2026-08-01T10:00:00Z',
    tags: ['fees', 'finance', 'official'],
    description: 'Updated fee structure for all programs for the academic year 2026-27.',
  },
];
