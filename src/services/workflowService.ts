/**
 * workflowService.ts
 * ------------------
 * Returns mock workflow data. Replace with API calls when backend is ready.
 */

import type { Workflow } from '@/types';
import { mockWorkflows } from '@/mock/workflows';

export const workflowService = {
  getAll: async (): Promise<Workflow[]> => {
    return Promise.resolve(mockWorkflows);
  },

  getById: async (id: string): Promise<Workflow | undefined> => {
    return Promise.resolve(mockWorkflows.find((w) => w.id === id));
  },

  create: async (prompt: string): Promise<{ success: boolean; workflowId: string }> => {
    console.log('[workflowService.create] prompt:', prompt);
    await new Promise((r) => setTimeout(r, 2000));
    return Promise.resolve({ success: true, workflowId: 'wf_new_' + Date.now() });
  },

  run: async (id: string): Promise<{ success: boolean }> => {
    console.log('[workflowService.run] id:', id);
    return Promise.resolve({ success: true });
  },

  pause: async (id: string): Promise<{ success: boolean }> => {
    console.log('[workflowService.pause] id:', id);
    return Promise.resolve({ success: true });
  },
};
