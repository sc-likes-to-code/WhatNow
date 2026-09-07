export interface GoogleCalendarEventParams {
  title: string;
  description: string;
  startDate: Date;            // Local Date object
  durationMinutes?: number;   // Default 30 minutes
  allDay?: boolean;
}

/**
 * Formats a Date object to UTC string format YYYYMMDDTHHmmSSZ required by Google Calendar URL endpoint.
 */
export function formatGoogleCalendarUtcDate(d: Date): string {
  const year = d.getUTCFullYear();
  const month = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  const hours = String(d.getUTCHours()).padStart(2, '0');
  const minutes = String(d.getUTCMinutes()).padStart(2, '0');
  const seconds = String(d.getUTCSeconds()).padStart(2, '0');
  return `${year}${month}${day}T${hours}${minutes}${seconds}Z`;
}

/**
 * Formats a Date object to all-day date format YYYYMMDD.
 */
export function formatGoogleCalendarAllDayDate(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}${month}${day}`;
}

/**
 * Generates a pre-populated Google Calendar event URL.
 */
export function createGoogleCalendarUrl(params: GoogleCalendarEventParams): string {
  const { title, description, startDate, durationMinutes = 30, allDay = false } = params;

  let datesParam: string;

  if (allDay) {
    const startStr = formatGoogleCalendarAllDayDate(startDate);
    const endDate = new Date(startDate.getTime() + 86400000); // +1 day
    const endStr = formatGoogleCalendarAllDayDate(endDate);
    datesParam = `${startStr}/${endStr}`;
  } else {
    const startStr = formatGoogleCalendarUtcDate(startDate);
    const endDate = new Date(startDate.getTime() + durationMinutes * 60000);
    const endStr = formatGoogleCalendarUtcDate(endDate);
    datesParam = `${startStr}/${endStr}`;
  }

  const baseUrl = 'https://calendar.google.com/calendar/render';
  const query = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: datesParam,
    details: description,
  });

  return `${baseUrl}?${query.toString()}`;
}

/**
 * Helper to build clean, non-sensitive event descriptions for WhatNow reminders.
 */
export function buildGoogleCalendarDescription(params: {
  actionTitle: string;
  scenarioTitle?: string;
  scenarioSlug?: string;
  note?: string;
}): string {
  const lines: string[] = [
    `WhatNow? Emergency Action Reminder`,
    ``,
    `Action: ${params.actionTitle}`,
  ];

  if (params.scenarioTitle) {
    lines.push(`Scenario: ${params.scenarioTitle}`);
  }

  if (params.scenarioSlug) {
    lines.push(``, `Open WhatNow Guide: https://whatnow.app/emergencies/${params.scenarioSlug}`);
  }

  if (params.note) {
    lines.push(``, `Details: ${params.note}`);
  }

  lines.push(``, `Important: Verify current requirements with official verified sources before taking action.`);

  return lines.join('\n');
}
