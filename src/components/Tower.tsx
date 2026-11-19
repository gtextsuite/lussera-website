type TowerProps = {
  variant?: "dark" | "light";
  className?: string;
  title?: string;
};

const palettes = {
  /** For forest green or deep backgrounds */
  dark: { top: "#E8D9B5", left: "#C9A96E", right: "#9C7F48", line: "#0F3B2E" },
  /** For ivory or white backgrounds */
  light: { top: "#C9A96E", left: "#0F3B2E", right: "#2F5D4C", line: "#F7F3EA" },
};

/** The Lussera tower mark. Geometry taken from the brand guidelines. */
export default function Tower({ variant = "dark", className, title }: TowerProps) {
  const c = palettes[variant];
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <polygon points="50,6 78,20 50,34 22,20" fill={c.top} />
      <polygon points="22,20 50,34 50,96 22,82" fill={c.left} />
      <polygon points="50,34 78,20 78,82 50,96" fill={c.right} />
      <g stroke={c.line} strokeWidth="1.6">
        <line x1="22" y1="36" x2="50" y2="50" />
        <line x1="22" y1="52" x2="50" y2="66" />
        <line x1="22" y1="68" x2="50" y2="82" />
        <line x1="50" y1="50" x2="78" y2="36" />
        <line x1="50" y1="66" x2="78" y2="52" />
        <line x1="50" y1="82" x2="78" y2="68" />
        <line x1="50" y1="34" x2="50" y2="96" />
      </g>
    </svg>
  );
}
