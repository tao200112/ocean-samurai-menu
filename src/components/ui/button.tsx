import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "secondary";
  size?: "default" | "sm" | "lg" | "icon";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-[2px] font-sans text-xs font-medium uppercase tracking-[0.2em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
          {
            "bg-gold text-obsidian hover:bg-gold-light shadow-[0_8px_28px_rgba(201,162,90,0.18)]":
              variant === "default",
            "border border-gold/55 bg-transparent text-ivory hover:border-gold-light hover:bg-gold/12 hover:text-gold-light":
              variant === "outline",
            "bg-transparent text-ivory-soft hover:bg-gold/10 hover:text-gold-light":
              variant === "ghost",
            "border border-gold/25 bg-surface-elevated text-ivory hover:border-gold/50 hover:text-gold-light":
              variant === "secondary",
            "h-11 px-6": size === "default",
            "h-9 px-4 text-[11px]": size === "sm",
            "h-13 px-8 text-[13px]": size === "lg",
            "h-10 w-10": size === "icon",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
