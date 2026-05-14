interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  centered = false,
  className = "",
}: SectionTitleProps) {
  return (
    <div className={`${centered ? "text-center" : ""} ${className}`}>
      {eyebrow && (
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-primary mb-2">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl md:text-4xl font-medium text-foreground leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-muted-foreground leading-relaxed max-w-xl">
          {subtitle}
        </p>
      )}
      <div
        className={`mt-4 h-px w-12 bg-primary ${centered ? "mx-auto" : ""}`}
      />
    </div>
  );
}
