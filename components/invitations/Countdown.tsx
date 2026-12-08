"use client";

import { useEffect, useState } from "react";

interface CountdownProps {
  targetDate: string;
  completedMessage?: string;
  className?: string;
  labels?: {
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    ariaLabel?: string;
  };
  /** Formats each unit. Pass a localizing formatter for Arabic-Indic digits. */
  formatNumber?: (value: number) => string;
  /** Drops built-in utility classes so the invitation stylesheet owns the look. */
  unstyled?: boolean;
  classNames?: { unit?: string; value?: string; label?: string };
}

function getRemaining(targetDate: string) {
  const distance = new Date(targetDate).getTime() - Date.now();
  if (Number.isNaN(distance) || distance <= 0) return null;

  return {
    days: Math.floor(distance / 86_400_000),
    hours: Math.floor((distance / 3_600_000) % 24),
    minutes: Math.floor((distance / 60_000) % 60),
    seconds: Math.floor((distance / 1_000) % 60),
  };
}

export function Countdown({
  targetDate,
  completedMessage = "The celebration has begun.",
  className = "",
  labels,
  formatNumber = (value) => String(value).padStart(2, "0"),
  classNames = {},
}: CountdownProps) {
  const [remaining, setRemaining] = useState<
    ReturnType<typeof getRemaining> | undefined
  >(undefined);

  useEffect(() => {
    const update = () => setRemaining(getRemaining(targetDate));
    update();
    const timer = window.setInterval(update, 1_000);
    return () => window.clearInterval(timer);
  }, [targetDate]);

  if (remaining === null) return <p className={className}>{completedMessage}</p>;

  const values = remaining
    ? ([
        [remaining.days, labels?.days ?? "Days"],
        [remaining.hours, labels?.hours ?? "Hours"],
        [remaining.minutes, labels?.minutes ?? "Minutes"],
        [remaining.seconds, labels?.seconds ?? "Seconds"],
      ] as const)
    : ([
        ["—", labels?.days ?? "Days"],
        ["—", labels?.hours ?? "Hours"],
        ["—", labels?.minutes ?? "Minutes"],
        ["—", labels?.seconds ?? "Seconds"],
      ] as const);

  return (
    <div
      className={className}
      aria-label={labels?.ariaLabel ?? "Countdown to the wedding"}
      aria-live="off"
    >
      {values.map(([value, label]) => (
        <div key={label} className={classNames.unit ?? ""}>
          <span className={classNames.value ?? ""}>
            {typeof value === "number" ? formatNumber(value) : value}
          </span>
          <span className={classNames.label ?? ""}>{label}</span>
        </div>
      ))}
    </div>
  );
}
