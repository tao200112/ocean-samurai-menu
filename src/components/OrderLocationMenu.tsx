import { useEffect, useState } from "react";
import { MapPin, ShoppingBag } from "lucide-react";
import { ONLINE_ORDER_LINKS } from "@/lib/onlineOrder";
import { cn } from "@/lib/utils";

type OrderLocationMenuProps = {
  className?: string;
  buttonClassName?: string;
  compact?: boolean;
  fullWidth?: boolean;
  menuAlign?: "left" | "right" | "center";
  menuPlacement?: "top" | "bottom";
  label?: string;
  variant?: "solid" | "outline";
};

const ORDER_LOCATIONS = [
  {
    name: "Christiansburg",
    address: "1635 N Franklin St",
    note: "AYCE (Lunch $17.99 / Dinner $25.99) & À La Carte",
    url: ONLINE_ORDER_LINKS.christiansburg,
  },
  {
    name: "Blacksburg",
    address: "1560 S Main St #116",
    note: "À La Carte available · AYCE temporarily unavailable",
    url: ONLINE_ORDER_LINKS.blacksburg,
  },
];

export function OrderLocationMenu({
  className,
  buttonClassName,
  compact = false,
  fullWidth = false,
  menuAlign = "right",
  menuPlacement = "bottom",
  label = "Order Now",
  variant = "solid",
}: OrderLocationMenuProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className={cn("relative", fullWidth && "w-full", className)}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "inline-flex h-13 items-center justify-center gap-2.5 rounded-[2px] font-sans text-[13px] font-medium uppercase tracking-[0.22em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold active:scale-[0.98]",
          variant === "solid"
            ? "bg-gold px-8 text-obsidian shadow-[0_10px_30px_rgba(201,162,90,0.2)] hover:bg-gold-light"
            : "border border-gold/55 bg-transparent px-8 text-ivory hover:border-gold-light hover:bg-gold/12 hover:text-gold-light",
          compact && "h-10 px-5 text-[11px] tracking-[0.2em]",
          fullWidth && "w-full",
          buttonClassName
        )}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <ShoppingBag className={compact ? "h-3.5 w-3.5" : "h-4 w-4"} />
        {label}
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close order location menu"
            className="fixed inset-0 z-40 cursor-default bg-transparent"
            onClick={() => setOpen(false)}
          />
          <div
            className={cn(
              "absolute z-50 w-[min(23rem,calc(100vw-2rem))] overflow-hidden rounded-[12px] border border-gold/30 bg-surface p-2.5 shadow-[0_24px_64px_rgba(0,0,0,0.75)] backdrop-blur-xl",
              menuPlacement === "top" ? "bottom-full mb-3" : "top-full mt-3",
              menuAlign === "right" && "right-0",
              menuAlign === "left" && "left-0",
              menuAlign === "center" && "left-1/2 -translate-x-1/2"
            )}
            role="menu"
          >
            <p className="px-3 py-2 text-[10px] font-medium uppercase tracking-[0.26em] text-gold">
              Select Pickup Location
            </p>
            <div className="grid gap-2">
              {ORDER_LOCATIONS.map((location) => (
                <a
                  key={location.name}
                  href={location.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-[8px] border border-gold/18 bg-obsidian/75 p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/55 hover:bg-surface-elevated"
                  role="menuitem"
                  onClick={() => setOpen(false)}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-xl font-medium tracking-[0.03em] text-ivory group-hover:text-gold-light">
                        {location.name}
                      </h3>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5 text-gold" />
                        {location.address}
                      </p>
                    </div>
                    <span className="rounded-[2px] bg-gold px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-obsidian transition group-hover:bg-gold-light">
                      Order
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs text-gold-light/85">{location.note}</p>
                </a>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
