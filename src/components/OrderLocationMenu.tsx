import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, MapPin, ShoppingBag, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { ONLINE_ORDER_LINKS } from "@/lib/onlineOrder";
import { EXPRESS_LOCATION } from "@/lib/expressMenu";
import { cn } from "@/lib/utils";

type OrderLocationMenuProps = {
  className?: string;
  buttonClassName?: string;
  compact?: boolean;
  fullWidth?: boolean;
  menuAlign?: "left" | "right" | "center";
  menuPlacement?: "top" | "bottom";
  label?: string;
};

const ORDER_LOCATIONS = [
  {
    name: "Christiansburg, VA",
    address: "1635 N Franklin St, Suite A",
    note: "AYCE (Lunch $17.99 / Dinner $25.99) & À La Carte",
    url: ONLINE_ORDER_LINKS.christiansburg,
  },
  {
    name: "Blacksburg, VA",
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
  label = "Order Online",
}: OrderLocationMenuProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{ top: number; left: number; width: number }>({
    top: 0,
    left: 0,
    width: 360,
  });

  const updatePosition = () => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const margin = 12;
    const gap = 10;
    const width = Math.min(368, vw - margin * 2);
    const estimatedHeight = menuRef.current?.offsetHeight || 420;

    let left: number;
    if (menuAlign === "left") {
      left = rect.left;
    } else if (menuAlign === "center") {
      left = rect.left + rect.width / 2 - width / 2;
    } else {
      left = rect.right - width;
    }
    left = Math.max(margin, Math.min(left, vw - width - margin));

    const spaceBelow = vh - rect.bottom - margin;
    const spaceAbove = rect.top - margin;
    const openAbove =
      menuPlacement === "top" || (spaceBelow < estimatedHeight + gap && spaceAbove > spaceBelow);

    let top = openAbove ? rect.top - estimatedHeight - gap : rect.bottom + gap;
    top = Math.max(margin, Math.min(top, vh - estimatedHeight - margin));

    setCoords({ top, left, width });
  };

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
    const raf = window.requestAnimationFrame(updatePosition);
    return () => window.cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, menuAlign, menuPlacement]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onReposition = () => updatePosition();
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onReposition);
    window.addEventListener("scroll", onReposition, true);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onReposition);
      window.removeEventListener("scroll", onReposition, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <div className={cn("relative", fullWidth && "w-full", className)}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "btn-ocean-sheen inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ocean-900 px-7 text-base font-black text-white shadow-xl shadow-ocean-900/20 transition hover:bg-ocean-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/40 active:scale-[0.98]",
          compact && "h-10 px-4 text-sm",
          fullWidth && "w-full",
          buttonClassName
        )}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <ShoppingBag className={compact ? "h-4 w-4 shrink-0" : "h-5 w-5 shrink-0"} />
        <span>{label}</span>
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <>
            <button
              type="button"
              aria-label="Close order location menu"
              className="fixed inset-0 z-[80] cursor-default bg-ocean-950/15 backdrop-blur-[1px]"
              onClick={() => setOpen(false)}
            />
            <div
              ref={menuRef}
              style={{
                top: `${coords.top}px`,
                left: `${coords.left}px`,
                width: `${coords.width}px`,
              }}
              className="fixed z-[90] max-h-[calc(100vh-24px)] overflow-y-auto rounded-[1.5rem] border border-ocean-900/12 bg-white p-2.5 shadow-2xl shadow-ocean-900/25"
              role="menu"
            >
              <p className="px-3 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-cyan-700">
                Choose location
              </p>
              <div className="grid gap-2">
                {ORDER_LOCATIONS.map((location) => (
                  <a
                    key={location.name}
                    href={location.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-[1.1rem] border border-ocean-900/10 bg-[#f6fcfd] p-4 text-left transition hover:-translate-y-0.5 hover:border-cyan-500/40 hover:bg-cyan-50"
                    role="menuitem"
                    onClick={() => setOpen(false)}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-black text-ocean-950">{location.name}</h3>
                        <p className="mt-1 flex items-center gap-1.5 text-xs font-bold text-ocean-700">
                          <MapPin className="h-3.5 w-3.5 text-cyan-700" />
                          {location.address}
                        </p>
                      </div>
                      <span className="rounded-full bg-ocean-900 px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-white">
                        Order
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs font-bold text-cyan-700">{location.note}</p>
                  </a>
                ))}

                {ONLINE_ORDER_LINKS.greensboro ? (
                  <a
                    href={ONLINE_ORDER_LINKS.greensboro}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    role="menuitem"
                    className="group rounded-[1.1rem] border border-coral/25 bg-gradient-to-r from-ocean-950 to-ocean-900 p-4 text-left text-white transition hover:-translate-y-0.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.16em] text-coral">
                          <Sparkles className="h-3 w-3" />
                          Greensboro, NC
                        </p>
                        <h3 className="mt-0.5 text-lg font-black text-white">Ocean Samurai Express</h3>
                        <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-cyan-100/80">
                          <MapPin className="h-3.5 w-3.5 text-cyan-300" />
                          {EXPRESS_LOCATION.shortAddress}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-coral px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-white">
                        Order
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs font-semibold text-cyan-100/85">
                      Separate Express menu: Bowls, Sushi Tacos &amp; Aburi Nigiri.
                    </p>
                  </a>
                ) : (
                  <Link
                    to="/locations/greensboro"
                    onClick={() => setOpen(false)}
                    role="menuitem"
                    className="group rounded-[1.1rem] border border-coral/25 bg-gradient-to-r from-ocean-950 to-ocean-900 p-4 text-left text-white transition hover:-translate-y-0.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.16em] text-[#ff9b7d]">
                          <Sparkles className="h-3 w-3" />
                          Coming Soon · Greensboro, NC
                        </p>
                        <h3 className="mt-0.5 text-lg font-black text-white">Ocean Samurai Express</h3>
                        <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-cyan-100/80">
                          <MapPin className="h-3.5 w-3.5 text-cyan-300" />
                          {EXPRESS_LOCATION.shortAddress}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-cyan-100">
                        Preview
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs font-semibold text-cyan-100/80">
                      Online ordering coming soon · Preview Express menu &amp; location.
                    </p>
                  </Link>
                )}
              </div>
            </div>
          </>,
          document.body
        )}
    </div>
  );
}
