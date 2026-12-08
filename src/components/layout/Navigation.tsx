import { Link, NavLink, useLocation } from "react-router-dom";
import {
  BookOpen,
  MapPin,
  ShoppingBag,
  Users,
  Instagram,
  Facebook,
  UtensilsCrossed,
  Sparkles,
  Store,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SOCIAL_LINKS } from "@/lib/siteLinks";
import { OrderLocationMenu } from "@/components/OrderLocationMenu";
import { STORES } from "@/lib/stores";

const NAV_LINKS = [
  { to: "/", label: "Locations", end: true, matchPrefixes: ["/"] },
  {
    to: "/locations/christiansburg",
    label: "Christiansburg",
    matchPrefixes: ["/christiansburg", "/locations/christiansburg"],
  },
  {
    to: "/locations/blacksburg",
    label: "Blacksburg",
    matchPrefixes: ["/blacksburg", "/locations/blacksburg"],
  },
  {
    to: "/locations/greensboro",
    label: "Greensboro",
    badge: "Soon",
    matchPrefixes: ["/express", "/greensboro", "/locations/greensboro"],
  },
  { to: "/menu", label: "Menu", matchPrefixes: ["/menu"] },
  { to: "/hiring", label: "Hiring", matchPrefixes: ["/hiring"] },
] as const;

export function TopNav() {
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-50 h-[68px] border-b border-ocean-900/10 bg-white/92 shadow-sm shadow-ocean-900/5 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link to="/" className="group flex min-w-0 items-center gap-3 focus-visible:outline-none">
          <img
            src="/logo.png"
            alt="Ocean Samurai Logo"
            className="h-10 w-10 rounded-full object-contain shadow-[0_0_18px_rgba(24,167,201,0.22)] transition-transform group-hover:scale-105"
          />
          <div className="min-w-0">
            <span className="block truncate text-lg font-black uppercase tracking-[0.12em] text-ocean-950 sm:text-xl">
              Ocean Samurai
            </span>
            <span className="hidden text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-700 sm:block">
              Hibachi &amp; Sushi Bar · Since 2021
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Bar (top) — Direct Separate Store Tabs */}
        <div className="hidden items-center gap-2 md:flex">
          <nav aria-label="Main navigation" className="flex items-center gap-0.5 lg:gap-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                "end" in link && link.end
                  ? pathname === "/"
                  : link.matchPrefixes.some(
                      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
                    );

              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={"end" in link ? link.end : false}
                  className={cn(
                    "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-xs font-bold transition-colors lg:px-3.5 lg:text-sm",
                    isActive
                      ? "bg-ocean-100 text-ocean-950"
                      : "text-ocean-800 hover:bg-ocean-50 hover:text-ocean-950"
                  )}
                >
                  <span>{link.label}</span>
                  {"badge" in link && link.badge && (
                    <span className="rounded-full bg-coral px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-white">
                      {link.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
          <OrderLocationMenu compact />
        </div>
      </div>
    </header>
  );
}

export function BottomNav() {
  const location = useLocation();

  const navItems = [
    { name: "Stores", path: "/", icon: Store },
    { name: "Menu", path: "/menu", icon: BookOpen },
    { name: "Order", path: "order", icon: ShoppingBag },
    { name: "Express", path: "/express", icon: Sparkles },
    { name: "AYCE", path: "/guide", icon: UtensilsCrossed },
    { name: "Map", path: "/locations", icon: MapPin },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-ocean-900/10 bg-white/95 pb-safe pt-2 shadow-[0_-12px_32px_rgba(5,35,51,0.08)] backdrop-blur-md md:hidden"
    >
      <div className="flex h-16 items-center justify-around px-1">
        {navItems.map((item) => {
          const isActive =
            item.path === "/"
              ? location.pathname === "/"
              : item.path !== "order" && location.pathname.startsWith(item.path);
          const Icon = item.icon;
          const classes = cn(
            "flex flex-1 flex-col items-center justify-center gap-1 transition-colors",
            isActive ? "text-ocean-950" : "text-ocean-700 hover:text-ocean-950"
          );

          return item.name === "Order" ? (
            <div key={item.name} className="flex flex-1 justify-center">
              <OrderLocationMenu
                compact
                label="Order"
                menuAlign="center"
                menuPlacement="top"
                buttonClassName="h-auto flex-col gap-1 overflow-visible bg-transparent px-0 py-1 text-[9px] font-black uppercase leading-tight tracking-wider text-coral shadow-none hover:bg-transparent hover:text-coral/90 after:hidden"
              />
            </div>
          ) : (
            <NavLink key={item.name} to={item.path} className={classes}>
              <Icon className="h-5 w-5" strokeWidth={isActive ? 2.5 : 2} />
              <span className={cn("text-[9px] uppercase tracking-wider", isActive ? "font-black" : "font-bold")}>
                {item.name}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-ocean-900/10 bg-ocean-950 px-6 pb-28 pt-12 text-white md:pb-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_1.2fr_1fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <img src="/logo.png" alt="Ocean Samurai Logo" className="h-10 w-10 rounded-full object-contain" />
              <div>
                <p className="font-serif text-2xl font-extrabold tracking-tight text-white">Ocean Samurai</p>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-200/80">
                  Japanese Hibachi &amp; Sushi Bar · Since 2021
                </p>
              </div>
            </Link>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-cyan-50/75">
              <Link to="/" className="transition hover:text-white">All 3 Stores</Link>
              <Link to="/locations/christiansburg" className="transition hover:text-white">Christiansburg</Link>
              <Link to="/locations/blacksburg" className="transition hover:text-white">Blacksburg</Link>
              <Link to="/locations/greensboro" className="text-cyan-200 transition hover:text-white">Greensboro Express</Link>
              <Link to="/guide" className="transition hover:text-white">AYCE Guide</Link>
              <Link to="/hiring" className="transition hover:text-white">Hiring</Link>
            </div>
          </div>

          <div className="space-y-4 text-sm">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-200">Locations &amp; Hours</p>

            {/* Christiansburg, VA */}
            <div className="space-y-1 border-b border-white/10 pb-3">
              <div className="flex flex-wrap items-center gap-2">
                <Link to="/locations/christiansburg" className="font-bold text-white hover:text-cyan-200">
                  Christiansburg, VA · AYCE &amp; À La Carte
                </Link>
                {STORES.christiansburg.closedDayLabel && (
                  <span className="rounded-full bg-coral/20 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-[#ff9b7d]">
                    {STORES.christiansburg.closedDayLabel}
                  </span>
                )}
              </div>
              <p className="text-xs text-cyan-50/75">
                {STORES.christiansburg.address} ·{" "}
                <a href={STORES.christiansburg.callUrl} className="font-semibold text-cyan-200 hover:underline">
                  {STORES.christiansburg.phone}
                </a>
              </p>
              <div className="space-y-0.5 pt-0.5 text-[11px] leading-relaxed text-cyan-50/65">
                {STORES.christiansburg.compactHours?.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>

            {/* Blacksburg, VA */}
            <div className="space-y-1 border-b border-white/10 pb-3">
              <div className="flex flex-wrap items-center gap-2">
                <Link to="/locations/blacksburg" className="font-bold text-white hover:text-cyan-200">
                  Blacksburg, VA · À La Carte &amp; Pickup
                </Link>
                {STORES.blacksburg.closedDayLabel && (
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-cyan-200">
                    {STORES.blacksburg.closedDayLabel}
                  </span>
                )}
              </div>
              <p className="text-xs text-cyan-50/75">
                {STORES.blacksburg.address} ·{" "}
                <a href={STORES.blacksburg.callUrl} className="font-semibold text-cyan-200 hover:underline">
                  {STORES.blacksburg.phone}
                </a>
              </p>
              <div className="space-y-0.5 pt-0.5 text-[11px] leading-relaxed text-cyan-50/65">
                {STORES.blacksburg.compactHours?.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>

            {/* Greensboro, NC — Ocean Samurai Express */}
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <Link to="/locations/greensboro" className="font-bold text-cyan-200 hover:underline">
                  Greensboro, NC · Ocean Samurai Express
                </Link>
                <span className="rounded-full bg-coral/20 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-[#ff9b7d]">
                  Coming Soon
                </span>
              </div>
              <p className="text-xs text-cyan-50/75">
                {STORES.greensboro.address}
                {STORES.greensboro.phone && STORES.greensboro.callUrl ? (
                  <>
                    {" "}·{" "}
                    <a href={STORES.greensboro.callUrl} className="font-semibold text-cyan-200 hover:underline">
                      {STORES.greensboro.phone}
                    </a>
                  </>
                ) : null}
              </p>
              {/* TODO: Greensboro phone & daily hours will automatically render here once added in src/lib/stores.ts */}
              {STORES.greensboro.compactHours && STORES.greensboro.compactHours.length > 0 ? (
                <div className="space-y-0.5 pt-0.5 text-[11px] leading-relaxed text-cyan-50/65">
                  {STORES.greensboro.compactHours.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              ) : (
                <p className="text-[11px] text-cyan-50/55">
                  Phone, daily hours &amp; online ordering coming soon.
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap content-start items-center gap-2.5">
            <a
              href={SOCIAL_LINKS.instagramBlacksburg}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-xs font-bold text-cyan-50/85 transition hover:border-cyan-200/40 hover:bg-white/10 hover:text-white"
            >
              <Instagram className="h-4 w-4" />
              Blacksburg IG
            </a>
            <a
              href={SOCIAL_LINKS.instagramChristiansburg}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-xs font-bold text-cyan-50/85 transition hover:border-cyan-200/40 hover:bg-white/10 hover:text-white"
            >
              <Instagram className="h-4 w-4" />
              Christiansburg IG
            </a>
            <a
              href={SOCIAL_LINKS.facebookBlacksburg}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-xs font-bold text-cyan-50/85 transition hover:border-cyan-200/40 hover:bg-white/10 hover:text-white"
            >
              <Facebook className="h-4 w-4" />
              Blacksburg FB
            </a>
            <a
              href={SOCIAL_LINKS.facebookChristiansburg}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-xs font-bold text-cyan-50/85 transition hover:border-cyan-200/40 hover:bg-white/10 hover:text-white"
            >
              <Facebook className="h-4 w-4" />
              Christiansburg FB
            </a>
            <NavLink
              to="/hiring"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-coral px-4 text-xs font-extrabold text-white transition hover:bg-coral/90"
            >
              <Users className="h-4 w-4" />
              Hiring
            </NavLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
