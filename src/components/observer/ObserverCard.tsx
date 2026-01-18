import { cn } from "@/lib/utils";
import { ReactNode } from "react";

type ObserverVariant = "cart" | "sidebar" | "notification" | "subject";

interface ObserverCardProps {
  variant: ObserverVariant;
  title: string;
  icon: string;
  children: ReactNode;
  isActive?: boolean;
  className?: string;
}

const variantStyles: Record<ObserverVariant, string> = {
  cart: "border-observer-cart/30 bg-observer-cart/5",
  sidebar: "border-observer-sidebar/30 bg-observer-sidebar/5",
  notification: "border-observer-notification/30 bg-observer-notification/5",
  subject: "border-observer-subject/30 bg-observer-subject/5",
};

const variantGlow: Record<ObserverVariant, string> = {
  cart: "shadow-[var(--glow-cart)]",
  sidebar: "shadow-[var(--glow-sidebar)]",
  notification: "shadow-[var(--glow-notification)]",
  subject: "shadow-[var(--glow-subject)]",
};

const variantText: Record<ObserverVariant, string> = {
  cart: "text-observer-cart",
  sidebar: "text-observer-sidebar",
  notification: "text-observer-notification",
  subject: "text-observer-subject",
};

export function ObserverCard({
  variant,
  title,
  icon,
  children,
  isActive,
  className,
}: ObserverCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border-2 p-4 transition-all duration-300",
        variantStyles[variant],
        isActive && variantGlow[variant],
        isActive && "animate-pop",
        className
      )}
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xl">{icon}</span>
        <h3 className={cn("font-mono font-semibold text-sm", variantText[variant])}>
          {title}
        </h3>
      </div>
      <div className="text-foreground">{children}</div>
    </div>
  );
}
