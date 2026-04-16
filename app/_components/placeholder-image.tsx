type PlaceholderImageProps = {
  title: string;
  subtitle?: string;
  accent?: "brand" | "light";
  className?: string;
};

export function PlaceholderImage({
  title,
  subtitle,
  accent = "brand",
  className = "",
}: PlaceholderImageProps) {
  const accentClass =
    accent === "light"
      ? "border-white/25 bg-white/8 text-white/75"
      : "border-[var(--accent)] bg-[var(--accent-soft)] text-white";

  return (
    <div className={`placeholder-panel ${className}`}>
      <div className="placeholder-grid" />
      <div className="placeholder-wash" />
      <div className={`placeholder-chip ${accentClass}`}>
        <span>{title}</span>
        {subtitle ? <small>{subtitle}</small> : null}
      </div>
      <div className="placeholder-bracket" />
    </div>
  );
}
