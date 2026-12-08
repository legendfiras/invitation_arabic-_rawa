"use client";

import { CalendarPlus } from "lucide-react";
import { useSyncExternalStore } from "react";

interface CalendarLinksProps {
  /** Served from `public/` as `text/calendar`, so Apple devices open it in Calendar. */
  icsHref: string;
  googleHref: string;
  label: string;
  /** Secondary link shown on Apple devices. */
  googleAlt: string;
  /** Secondary link shown everywhere else. */
  appleAlt: string;
  className?: string;
  altClassName?: string;
}

// The shared AddToCalendarButton builds a blob and downloads it. On a phone
// that lands in Files (iOS) or Downloads (Android, where Google Calendar does
// not open .ics files at all), and WhatsApp's in-app browser often blocks the
// download outright. Guests open this invitation from WhatsApp, so each
// platform gets the route its own calendar actually accepts.
function isApple() {
  // iPadOS reports itself as a Mac; both open a served .ics in Calendar.
  return /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
}

const subscribe = () => () => {};

export function CalendarLinks({
  icsHref,
  googleHref,
  label,
  googleAlt,
  appleAlt,
  className = "",
  altClassName = "",
}: CalendarLinksProps) {
  // Server render assumes Google; Apple devices swap after hydration.
  const apple = useSyncExternalStore(subscribe, isApple, () => false);

  const primary = apple ? icsHref : googleHref;
  const secondary = apple ? googleHref : icsHref;
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <>
      <a
        href={primary}
        className={`inline-flex items-center gap-2 ${className}`}
        {...(apple ? {} : external)}
      >
        <CalendarPlus aria-hidden="true" className="size-4" strokeWidth={1.5} />
        {label}
      </a>
      <a
        href={secondary}
        className={altClassName}
        {...(apple ? external : {})}
      >
        {apple ? googleAlt : appleAlt}
      </a>
    </>
  );
}
