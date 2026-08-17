/**
 * calendarService.ts
 * ------------------
 * Returns deadline and calendar event data (mocked for Phase 1).
 * Replace with Google Calendar API calls when backend is ready.
 */

import type { Deadline } from '@/types';
import { mockDeadlines } from '@/mock/deadlines';

export const calendarService = {
  getDeadlines: async (): Promise<Deadline[]> => {
    return Promise.resolve(mockDeadlines);
  },

  getUpcoming: async (days = 14): Promise<Deadline[]> => {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() + days);
    return Promise.resolve(
      mockDeadlines.filter((d) => new Date(d.date) <= cutoff)
    );
  },

  addToCalendar: async (deadlineId: string): Promise<{ success: boolean }> => {
    console.log('[calendarService.addToCalendar] deadlineId:', deadlineId);
    return Promise.resolve({ success: true });
  },

  createEvent: async (title: string, date: string): Promise<{ success: boolean }> => {
    console.log('[calendarService.createEvent]', title, date);
    return Promise.resolve({ success: true });
  },
};
