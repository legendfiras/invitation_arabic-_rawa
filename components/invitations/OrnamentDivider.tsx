interface OrnamentDividerProps {
  className?: string;
  /** The centre mark. Demos override it with their own motif. */
  symbol?: string;
}

/**
 * Decorative section divider: a rule, a mark, a rule. Purely presentational —
 * the invitation stylesheet draws the rules on the `span`s and the mark on the `i`.
 */
export function OrnamentDivider({
  className = "",
  symbol = "◆",
}: OrnamentDividerProps) {
  return (
    <div className={className} aria-hidden="true">
      <span />
      <i>{symbol}</i>
      <span />
    </div>
  );
}
