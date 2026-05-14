import type { LucideIcon } from "lucide-react";

interface AmenityCardProps {
  icon: LucideIcon;
  label: string;
  description?: string;
}

export function AmenityCard({
  icon: Icon,
  label,
  description,
}: AmenityCardProps) {
  return (
    <div className="flex flex-col items-center text-center p-5 rounded-lg bg-card border border-border/40 hover:border-primary/40 transition-elegant group">
      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-elegant">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <h3 className="font-display text-sm font-medium text-foreground">
        {label}
      </h3>
      {description && (
        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
