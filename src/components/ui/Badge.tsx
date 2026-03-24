import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "outline" | "primary";
}

export function Badge({ children, variant = "default" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variant === "default" && "bg-bg-tertiary text-text-secondary",
        variant === "outline" && "border border-border text-text-secondary",
        variant === "primary" && "bg-primary-light text-primary"
      )}
    >
      {children}
    </span>
  );
}
