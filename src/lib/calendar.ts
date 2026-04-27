// Hardcoded Google Calendar snapshot for April 21, 2026 (Monday)
// A realistic knowledge-worker workday

export interface CalendarEvent {
  id: string;
  title: string;
  start: Date; // April 21, 2026
  end: Date;
  isMeeting: boolean; // meetings suppress nudges the whole time
  color: string;
}

const D = "2026-04-21";

function t(time: string): Date {
  return new Date(`${D}T${time}:00`);
}

export const APRIL_21_EVENTS: CalendarEvent[] = [
  {
    id: "standup",
    title: "Daily Standup",
    start: t("09:00"),
    end: t("09:30"),
    isMeeting: true,
    color: "bg-sky-100 text-sky-700 border-sky-200",
  },
  {
    id: "product-review",
    title: "Product Review",
    start: t("10:00"),
    end: t("11:30"),
    isMeeting: true,
    color: "bg-violet-100 text-violet-700 border-violet-200",
  },
  {
    id: "lunch",
    title: "Team Lunch",
    start: t("12:00"),
    end: t("13:00"),
    isMeeting: false,
    color: "bg-amber-100 text-amber-700 border-amber-200",
  },
  {
    id: "one-on-one",
    title: "1:1 with Manager",
    start: t("14:00"),
    end: t("15:00"),
    isMeeting: true,
    color: "bg-emerald-100 text-emerald-700 border-emerald-200",
  },
  {
    id: "design-review",
    title: "Design Review",
    start: t("15:30"),
    end: t("16:00"),
    isMeeting: true,
    color: "bg-rose-100 text-rose-700 border-rose-200",
  },
  {
    id: "eod",
    title: "EOD Wrap-up",
    start: t("17:00"),
    end: t("17:30"),
    isMeeting: false,
    color: "bg-slate-100 text-slate-600 border-slate-200",
  },
];

// Buffer in milliseconds (10 minutes)
const BUFFER_MS = 10 * 60 * 1000;

/**
 * Returns true if the given timestamp falls within a quiet zone:
 * - During any calendar event
 * - Within 10 min before or after any event
 */
export function isQuietZone(now: Date): boolean {
  return APRIL_21_EVENTS.some((event) => {
    const bufferStart = new Date(event.start.getTime() - BUFFER_MS);
    const bufferEnd = new Date(event.end.getTime() + BUFFER_MS);
    return now >= bufferStart && now <= bufferEnd;
  });
}

/**
 * Returns the reason string for why a nudge is suppressed, or null if it isn't.
 */
export function getQuietZoneReason(now: Date): string | null {
  for (const event of APRIL_21_EVENTS) {
    const bufferStart = new Date(event.start.getTime() - BUFFER_MS);
    const bufferEnd = new Date(event.end.getTime() + BUFFER_MS);
    if (now >= bufferStart && now <= bufferEnd) {
      if (now >= event.start && now <= event.end) {
        return `During "${event.title}"`;
      } else if (now < event.start) {
        return `"${event.title}" starts soon`;
      } else {
        return `"${event.title}" just ended`;
      }
    }
  }
  return null;
}

/**
 * Returns the next upcoming event from now, or null if none left today.
 */
export function getNextEvent(now: Date): CalendarEvent | null {
  return (
    APRIL_21_EVENTS.find((e) => e.start > now) ?? null
  );
}

/**
 * Returns the currently active event, or null.
 */
export function getCurrentEvent(now: Date): CalendarEvent | null {
  return (
    APRIL_21_EVENTS.find((e) => now >= e.start && now <= e.end) ?? null
  );
}

export function formatEventTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}
