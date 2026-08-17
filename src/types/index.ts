// ============================================================
// Core domain types for the AI Admin Platform
// All types are defined here to ensure consistency across features.
// Backend developers: replace these shapes to match your API responses.
// ============================================================

// ---- User & Org ----
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'staff' | 'viewer';
  avatar?: string;
}

export interface Organization {
  id: string;
  name: string;
  domain: string;
  logoUrl?: string;
}

// ---- Students / Contacts ----
export interface Student {
  id: string;
  name: string;
  email: string;
  cgpa: number;
  branch: string;
  year: number;
  backlogs: number;
  rollNo: string;
  phone?: string;
}

// ---- Email ----
export type EmailStatus = 'draft' | 'queued' | 'sent' | 'failed' | 'approved' | 'pending_approval';

export interface Email {
  id: string;
  subject: string;
  body: string;
  recipients: string[];
  status: EmailStatus;
  sentAt?: string;
  createdAt: string;
  campaignId?: string;
}

export interface EmailCampaign {
  id: string;
  name: string;
  subject: string;
  totalRecipients: number;
  sent: number;
  opened: number;
  responded: number;
  status: 'active' | 'completed' | 'draft' | 'paused';
  createdAt: string;
  lastRunAt?: string;
}

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  tags: string[];
  createdAt: string;
}

export interface InboxEmail {
  id: string;
  from: string;
  fromName: string;
  subject: string;
  preview: string;
  receivedAt: string;
  isRead: boolean;
  category: EmailCategory;
  priority: 'high' | 'medium' | 'low';
}

// ---- Auto Reply ----
export type EmailCategory =
  | 'Internship Queries'
  | 'Placement Queries'
  | 'Event Queries'
  | 'General Queries'
  | 'Complaints'
  | 'Other';

export interface AutoReplyRule {
  id: string;
  category: EmailCategory;
  enabled: boolean;
  responseMode: 'automatic' | 'draft_for_approval';
  templateId?: string;
  matchCount: number;
}

// ---- Workflow ----
export type WorkflowStatus = 'active' | 'draft' | 'completed' | 'paused' | 'failed';

export interface WorkflowStep {
  id: string;
  label: string;
  type: 'trigger' | 'action' | 'condition' | 'wait' | 'end';
  status: 'pending' | 'running' | 'done' | 'skipped' | 'error';
  description?: string;
  duration?: string;
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  status: WorkflowStatus;
  lastRunAt?: string;
  nextRunAt?: string;
  createdBy: string;
  createdAt: string;
  steps: WorkflowStep[];
  tags: string[];
}

// ---- Data Sources ----
export type DataSourceType = 'excel_csv' | 'google_sheets' | 'postgresql' | 'mysql' | 'api';
export type ConnectionStatus = 'connected' | 'disconnected' | 'error' | 'pending';

export interface DataSource {
  id: string;
  name: string;
  type: DataSourceType;
  status: ConnectionStatus;
  lastSyncAt?: string;
  rowCount?: number;
  description?: string;
}

export interface SchemaColumn {
  originalName: string;
  mappedName: string;
  type: 'string' | 'number' | 'date' | 'boolean' | 'email';
  confidence: number; // 0–100
}

// ---- Documents ----
export type DocumentType = 'pdf' | 'image' | 'poster' | 'excel' | 'word';

export interface Document {
  id: string;
  name: string;
  type: DocumentType;
  uploadedAt: string;
  size: string;
  processed: boolean;
}

export interface ExtractedInfo {
  eventName?: string;
  date?: string;
  registrationDeadline?: string;
  eligibleBranches?: string[];
  registrationLink?: string;
  organizer?: string;
  venue?: string;
  description?: string;
  rawText?: string;
}

export interface DetectedAction {
  id: string;
  label: string;
  enabled: boolean;
  icon: string;
}

// ---- Calendar / Deadlines ----
export interface Deadline {
  id: string;
  title: string;
  date: string; // ISO date string
  description?: string;
  source: 'manual' | 'ai_detected' | 'email' | 'document';
  sourceLabel?: string;
  priority: 'high' | 'medium' | 'low';
  category: 'internship' | 'scholarship' | 'event' | 'exam' | 'other';
  addedToCalendar: boolean;
}

// ---- Notifications ----
export type NotificationPriority = 'critical' | 'high' | 'medium' | 'low';
export type NotificationType =
  | 'approval_required'
  | 'deadline_alert'
  | 'workflow_complete'
  | 'email_pending'
  | 'system';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  priority: NotificationPriority;
  isRead: boolean;
  createdAt: string;
  actionLabel?: string;
  actionPath?: string;
}

// ---- Reports ----
export interface Report {
  id: string;
  name: string;
  type: 'email_campaign' | 'workflow' | 'participation' | 'deadline';
  generatedAt: string;
  data: ReportSummary;
}

export interface ReportSummary {
  recipients?: number;
  sent?: number;
  opened?: number;
  responded?: number;
  responseRate?: number;
  completedSteps?: number;
  totalSteps?: number;
  [key: string]: number | string | undefined;
}

// ---- Knowledge Base ----
export interface KBDocument {
  id: string;
  name: string;
  type: DocumentType;
  size: string;
  uploadedAt: string;
  tags: string[];
  description?: string;
}

export interface KBAnswer {
  answer: string;
  sources: { docName: string; page?: number; excerpt: string }[];
  confidence: number;
}

// ---- Integration / Settings ----
export type IntegrationStatus = 'connected' | 'disconnected' | 'error';

export interface Integration {
  id: string;
  name: string;
  description: string;
  status: IntegrationStatus;
  icon: string;
  category: 'email' | 'calendar' | 'spreadsheet' | 'database' | 'forms';
  connectedAccount?: string;
}
