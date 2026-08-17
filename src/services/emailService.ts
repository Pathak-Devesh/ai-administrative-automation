/**
 * emailService.ts
 * ---------------
 * Currently returns mock data. Replace the function bodies with real API calls
 * when the backend is available. Keep the function signatures unchanged so that
 * UI components don't need modification.
 */

import type { EmailCampaign, EmailTemplate, InboxEmail, AutoReplyRule } from '@/types';
import { mockCampaigns, mockEmailTemplates, mockInboxEmails, mockAutoReplyRules } from '@/mock/emails';

export const emailService = {
  getCampaigns: async (): Promise<EmailCampaign[]> => {
    return Promise.resolve(mockCampaigns);
  },

  getTemplates: async (): Promise<EmailTemplate[]> => {
    return Promise.resolve(mockEmailTemplates);
  },

  getInbox: async (): Promise<InboxEmail[]> => {
    return Promise.resolve(mockInboxEmails);
  },

  getAutoReplyRules: async (): Promise<AutoReplyRule[]> => {
    return Promise.resolve(mockAutoReplyRules);
  },

  /** Generate a workflow from a natural language prompt — stubbed for now */
  generateWorkflow: async (prompt: string): Promise<{ success: boolean; message: string }> => {
    console.log('[emailService.generateWorkflow] prompt:', prompt);
    await new Promise((r) => setTimeout(r, 1500)); // simulate latency
    return Promise.resolve({ success: true, message: 'Workflow generated successfully.' });
  },

  sendCampaign: async (campaignId: string): Promise<{ success: boolean }> => {
    console.log('[emailService.sendCampaign] campaignId:', campaignId);
    return Promise.resolve({ success: true });
  },
};
