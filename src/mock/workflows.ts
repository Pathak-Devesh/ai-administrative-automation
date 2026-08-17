import type { Workflow, WorkflowStep } from '@/types';

const internshipSteps: WorkflowStep[] = [
  { id: 'w1s1', label: 'Trigger: New Dataset Uploaded',    type: 'trigger',   status: 'done',    description: 'Student dataset uploaded to system' },
  { id: 'w1s2', label: 'Read Student Dataset',             type: 'action',    status: 'done',    description: 'Parse Excel/CSV with student records', duration: '1.2s' },
  { id: 'w1s3', label: 'Identify Relevant Columns',        type: 'action',    status: 'done',    description: 'AI maps columns: Name, Email, CGPA, Branch, Backlogs', duration: '0.8s' },
  { id: 'w1s4', label: 'Apply Eligibility Criteria',       type: 'condition', status: 'done',    description: 'CSE or AI branch, CGPA ≥ 9.0, No active backlogs' },
  { id: 'w1s5', label: 'Found 84 Matching Students',       type: 'action',    status: 'done',    description: '84 of 340 students meet the criteria' },
  { id: 'w1s6', label: 'Generate Personalized Emails',     type: 'action',    status: 'done',    description: 'AI generates unique email for each student', duration: '4.3s' },
  { id: 'w1s7', label: 'Preview & Approval',               type: 'condition', status: 'done',    description: 'Admin reviewed and approved 84 emails' },
  { id: 'w1s8', label: 'Send Emails',                      type: 'action',    status: 'done',    description: 'All 84 emails sent via Gmail API', duration: '12.1s' },
  { id: 'w1s9', label: 'Wait 3 Days',                      type: 'wait',      status: 'done',    description: 'Monitoring for responses' },
  { id: 'w1s10', label: 'Check Responses',                 type: 'condition', status: 'done',    description: '43 responses received (51%)' },
  { id: 'w1s11', label: 'Send Reminder to Non-Responders', type: 'action',    status: 'done',    description: '41 reminder emails sent' },
  { id: 'w1s12', label: 'Generate Report',                 type: 'end',       status: 'done',    description: 'Campaign report generated and saved' },
];

const feedbackSteps: WorkflowStep[] = [
  { id: 'w2s1', label: 'Trigger: Scheduled (Weekly)',      type: 'trigger',   status: 'done' },
  { id: 'w2s2', label: 'Read Student Database',            type: 'action',    status: 'done' },
  { id: 'w2s3', label: 'Filter: All Enrolled Students',    type: 'condition', status: 'done' },
  { id: 'w2s4', label: 'Generate Feedback Form Links',     type: 'action',    status: 'done' },
  { id: 'w2s5', label: 'Send Personalized Emails',         type: 'action',    status: 'done' },
  { id: 'w2s6', label: 'Wait 7 Days',                      type: 'wait',      status: 'running' },
  { id: 'w2s7', label: 'Compile Response Report',          type: 'action',    status: 'pending' },
  { id: 'w2s8', label: 'Send Summary to HOD',              type: 'end',       status: 'pending' },
];

const hackathonSteps: WorkflowStep[] = [
  { id: 'w3s1', label: 'Trigger: Document Uploaded (Poster)', type: 'trigger',   status: 'done' },
  { id: 'w3s2', label: 'Extract Poster Information',           type: 'action',    status: 'done' },
  { id: 'w3s3', label: 'AI Detects: Event, Deadline, Link',   type: 'action',    status: 'done' },
  { id: 'w3s4', label: 'Find Eligible Students (CSE, AI)',     type: 'condition', status: 'done' },
  { id: 'w3s5', label: 'Generate Announcement Email',          type: 'action',    status: 'done' },
  { id: 'w3s6', label: 'Admin Approval',                       type: 'condition', status: 'done' },
  { id: 'w3s7', label: 'Send to 120 Students',                 type: 'action',    status: 'done' },
  { id: 'w3s8', label: 'Create Calendar Event',                type: 'action',    status: 'done' },
  { id: 'w3s9', label: 'Set Deadline Reminder',                type: 'end',       status: 'done' },
];

const scholarshipSteps: WorkflowStep[] = [
  { id: 'w4s1', label: 'Trigger: Deadline Approaching',    type: 'trigger',   status: 'done' },
  { id: 'w4s2', label: 'Read Student Records',             type: 'action',    status: 'done' },
  { id: 'w4s3', label: 'Filter Eligible Students',         type: 'condition', status: 'done' },
  { id: 'w4s4', label: 'Check Who Has Not Applied',        type: 'condition', status: 'running' },
  { id: 'w4s5', label: 'Generate Reminder Emails',         type: 'action',    status: 'pending' },
  { id: 'w4s6', label: 'Send Reminders',                   type: 'action',    status: 'pending' },
  { id: 'w4s7', label: 'Log Completion',                   type: 'end',       status: 'pending' },
];

export const mockWorkflows: Workflow[] = [
  {
    id: 'wf1',
    name: 'Internship Campaign — TCS 2026',
    description: 'Sends personalized internship opportunity emails to eligible CSE and AI students with CGPA ≥ 9.0.',
    status: 'completed',
    createdBy: 'Admin',
    createdAt: '2026-08-10T08:00:00Z',
    lastRunAt: '2026-08-10T09:30:00Z',
    tags: ['internship', 'email', 'automated'],
    steps: internshipSteps,
  },
  {
    id: 'wf2',
    name: 'Student Feedback Collection',
    description: 'Weekly automated collection of course and faculty feedback from all enrolled students.',
    status: 'active',
    createdBy: 'Admin',
    createdAt: '2026-08-01T10:00:00Z',
    lastRunAt: '2026-08-14T08:00:00Z',
    nextRunAt: '2026-08-21T08:00:00Z',
    tags: ['feedback', 'scheduled'],
    steps: feedbackSteps,
  },
  {
    id: 'wf3',
    name: 'Hackathon Announcement',
    description: 'Extracted AI Hackathon poster details and sent announcement to eligible students.',
    status: 'completed',
    createdBy: 'Admin',
    createdAt: '2026-08-05T09:00:00Z',
    lastRunAt: '2026-08-05T09:15:00Z',
    tags: ['event', 'poster', 'calendar'],
    steps: hackathonSteps,
  },
  {
    id: 'wf4',
    name: 'Scholarship Reminder',
    description: 'Sends automated reminders to students who haven\'t applied for scholarships before the deadline.',
    status: 'active',
    createdBy: 'Admin',
    createdAt: '2026-08-12T07:00:00Z',
    lastRunAt: '2026-08-15T07:00:00Z',
    nextRunAt: '2026-08-20T07:00:00Z',
    tags: ['scholarship', 'reminder', 'deadline'],
    steps: scholarshipSteps,
  },
];
