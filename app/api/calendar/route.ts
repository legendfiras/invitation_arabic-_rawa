import { getPageUrl } from "@/lib/site";

/** Served at /invitations/rawa/rawa-yahya.ics so Apple Calendar opens it. */
export function GET() {
  const pageUrl = getPageUrl();
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Roy Tech Solutions//Invitation//AR",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:rawa-yahya-wedding-20261225@roytech.solutions",
    "DTSTAMP:20261208T000000Z",
    "DTSTART:20261225T160000Z",
    "DTEND:20261225T210000Z",
    "LOCATION:Vera Wedding Venue\\, Choueifat\\, Lebanon",
    "GEO:33.7975278;35.4850833",
    "SUMMARY:زفاف روى ويحيى",
    `DESCRIPTION:بمشيئة الله، نتشرّف بدعوتكم لمشاركتنا فرحتنا.\\n${pageUrl}`,
    `URL:${pageUrl}`,
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    "DESCRIPTION:زفاف روى ويحيى — غدًا",
    "TRIGGER:-P1D",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  return new Response(ics, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'inline; filename="rawa-yahya.ics"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
