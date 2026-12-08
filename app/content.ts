/**
 * Rawa & Yahya — client invitation on the Arabic Luxury template.
 *
 * Arabic only, no RSVP. The client gave names, a date, a time and the venue.
 * The countdown derives from this config; the calendar links in this file and
 * `public/invitations/rawa/rawa-yahya.ics` repeat the date (18:00–23:00 Beirut).
 */
export const invitationConfig = {
  /** Arabic initials for the wax seal, right to left: Marwa, then Yahya. */
  sealInitials: ["م", "ي"],
  /** 18:00 Asia/Beirut — Lebanon is on UTC+2 in December. */
  start: "2026-12-25T18:00:00+02:00",
} as const;

/** The client's own share link to the venue's Maps pin (33.7975, 35.4851). */
export const venueMapsHref = "https://maps.app.goo.gl/LWzQiM4FjeSpVwUF9";

const venueLocation = "Vera Wedding Venue, Choueifat, Lebanon";

/** Same event as the .ics: Google wants UTC stamps without separators. */
export function googleCalendarHref(pageUrl: string) {
  return `https://calendar.google.com/calendar/render?${new URLSearchParams({
    action: "TEMPLATE",
    text: "زفاف مروى ويحيى",
    dates: "20261225T160000Z/20261225T210000Z",
    details: pageUrl
      ? `بمشيئة الله، نتشرّف بدعوتكم لمشاركتنا فرحتنا.\n${pageUrl}`
      : "بمشيئة الله، نتشرّف بدعوتكم لمشاركتنا فرحتنا.",
    location: venueLocation,
    ctz: "Asia/Beirut",
  })}`;
}

/** Static, so it carries a fixed UID (no duplicates) and a day-before alarm.
 * Keep it in step with `invitationConfig` if the date or time ever changes. */
export const icsHref = "/invitations/rawa/rawa-yahya.ics";

/** In words, not "٢٥ · ١٢ · ٢٠٢٦": the Arabic zero (٠) is a dot, so dotted
 * separators read as zeros and the date as one long number. */
export const sealDate = "٢٥ كانون الأول ٢٠٢٦";

export const heroImage = "/invitations/rawa/garden-bench.jpg";

/** Rawa's graduation, from the client's camera original (source/IMG_1655). */
export const closingImage = {
  src: "/invitations/rawa/graduation.jpg",
  width: 1200,
  height: 1295,
};

/** Faculty steps, bouquet. The scooter and its plate are cropped out. */
export const facultyImage = {
  src: "/invitations/rawa/faculty.jpg",
  width: 1400,
  height: 1867,
  alt: "مروى تحمل باقة ورد، ويحيى إلى جانبها، أمام كلية طب الأسنان",
};

/** Birthday, sparklers, the blue 23. */
export const birthdayImage = {
  src: "/invitations/rawa/birthday.jpg",
  width: 1400,
  height: 1789,
  alt: "مروى ويحيى يمسكان بشموع متلألئة أمام بالونات",
};

/** Starts when the seal is opened. */
export const themeSrc = "/invitations/rawa/theme.mp3";

export const copy = {
  gate: {
    overline: "دعوة",
    hint: "اضغطوا لفتح الدعوة",
  },
  // The first screen is the photo, the names and the date — nothing else.
  hero: {
    first: { name: "مروى", lineage: "غسان شري" },
    second: { name: "يحيى", lineage: "رياض صبرا" },
    and: "و",
    date: "الجمعة، ٢٥ كانون الأول ٢٠٢٦",
    imageAlt: "مروى ويحيى في الحديقة",
  },
  welcome: {
    label: "دعوة خطبة",
    line: "بمشيئة الله، نتشرّف بدعوتكم لمشاركتنا فرحتنا",
  },
  // Countdown, when, where, and both actions in one block, said once.
  details: {
    label: "التفاصيل",
    completed: "بدأ الاحتفال.",
    units: {
      days: "يوم",
      hours: "ساعة",
      minutes: "دقيقة",
      seconds: "ثانية",
      ariaLabel: "الوقت المتبقي حتى حفل الزفاف",
    },
    rows: [
      { term: "اليوم", value: "الجمعة، ٢٥ كانون الأول ٢٠٢٦" },
      { term: "الساعة", value: "السادسة مساءً" },
      { term: "المكان", value: "فيرا", note: "الشويفات، قبل مفرق عرمون" },
    ],
    directions: "الاتجاهات",
    calendar: "أضيفوا إلى التقويم",
    googleAlt: "أو عبر تقويم Google",
    appleAlt: "أو عبر تقويم Apple أو Outlook",
  },
  closing: {
    imageAlt: "مروى بثوب التخرّج تحمل باقة ورد، ويحيى إلى جانبها",
    line: "بشوقٍ ننتظر لقاءكم",
    signature: "مروى ويحيى",
  },
} as const;
