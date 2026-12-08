"use client";

import { type ReactNode, useEffect } from "react";

interface RevealGateProps {
  /** Whether the invitation behind the gate has been revealed. */
  open: boolean;
  onOpen: () => void;
  /** Accessible name for the opening control, e.g. "Tap to open the invitation". */
  label: string;
  dir?: "rtl" | "ltr";
  className?: string;
  /** The gate artwork — a wax seal, an envelope, a door. */
  children: ReactNode;
}

/**
 * Full-screen "tap to open" gate. Locks scroll while closed, then stays
 * mounted through the fade so the seal animation can finish.
 */
export function RevealGate({
  open,
  onOpen,
  label,
  dir = "ltr",
  className = "",
  children,
}: RevealGateProps) {
  useEffect(() => {
    if (open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <div className={className} data-open={open} dir={dir} inert={open}>
      <button type="button" onClick={onOpen} aria-label={label}>
        {children}
      </button>
    </div>
  );
}
