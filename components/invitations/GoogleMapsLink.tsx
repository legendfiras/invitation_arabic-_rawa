import { MapPinned } from "lucide-react";

interface GoogleMapsLinkProps {
  href: string;
  label?: string;
  className?: string;
}

export function GoogleMapsLink({
  href,
  label = "Open in Google Maps",
  className = "",
}: GoogleMapsLinkProps) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      <MapPinned aria-hidden="true" size={18} strokeWidth={1.5} />
      {label}
    </a>
  );
}
