import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Home, BookOpen, MapPin, ShoppingBag, Users, Instagram, Facebook, UtensilsCrossed } from "lucide-react";
import { cn } from "@/lib/utils";
import { SOCIAL_LINKS } from "@/lib/siteLinks";
import { OrderLocationMenu } from "@/components/OrderLocationMenu";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/guide", label: "AYCE" },
  { to: "/locations", label: "Locations" },
  { to: "/hiring", label: "Careers" },
] as const;

export function TopNav() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = !isHome || scrolled;

  return (
    <header
      className={cn(
        "z-50 transition-all duration-300",
        isHome ? "fixed inset-x-0 top-0" : "sticky top-0",
        solid
          ? "border-b border-gold/20 bg-obsidian/92 py-2.5 shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-obsidian/80 via-obsidian/35 to-transparent py-4"
      )}
    >
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" className="group flex min-w-0 items-center gap-3 focus-visible:outline-none">
          <img
            src="/logo.png"
            alt="Ocean Samurai Logo"
            className={cn(
              "rounded-full object-contain ring-1 ring-gold/30 transition-all duration-300 group-hover:ring-gold/70",
              solid ? "h-9 w-9 sm:h-10 sm:w-10" : "h-10 w-10 sm:h-12 sm:w-12"
            )}
          />
          <div className="min-w-0">
            <span className="block truncate font-serif text-xl font-medium tracking-[0.06em] text-ivory sm:text-2xl">
              Ocean Samurai
            </span>
            <span className="hidden text-[10px] font-normal uppercase tracking-[0.26em] text-gold/85 sm:block">
              Hibachi &amp; Sushi · Since 2021
            </span>
          </div>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                cn(
                  "nav-sweep py-1 text-[12px] font-normal uppercase tracking-[0.22em]",
                  isActive ? "text-gold-light opacity-100" : "text-ivory/85 hover:text-ivory"
                )
              }
            >
              {({ isActive }) => <span data-active={isActive}>{link.label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="tel:+15407570888"
            className="hidden text-xs font-normal tracking-[0.14em] text-ivory-soft/85 transition-colors hover:text-gold-light xl:inline-block"
          >
            (540) 757-0888
          </a>
          <OrderLocationMenu compact label="Order Now" className="hidden sm:block" />
        </div>
      </div>
    </header>
  );
}

export function BottomNav() {
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/", icon: Home },
    { name: "Menu", path: "/menu", icon: BookOpen },
    { name: "Order", path: "order", icon: ShoppingBag },
    { name: "AYCE", path: "/guide", icon: UtensilsCrossed },
    { name: "Locations", path: "/locations", icon: MapPin },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-gold/20 bg-obsidian/96 pb-safe pt-1.5 shadow-[0_-12px_32px_rgba(0,0,0,0.5)] backdrop-blur-md md:hidden"
    >
      <div className="flex h-16 items-center justify-around px-2">
        {navItems.map((item) => {
          const isActive =
            item.path === "/"
              ? location.pathname === "/"
              : item.path !== "order" && location.pathname.startsWith(item.path);
          const Icon = item.icon;
          const classes = cn(
            "flex flex-1 flex-col items-center justify-center gap-1 transition-colors",
            isActive ? "text-gold-light" : "text-muted-foreground hover:text-ivory"
          );

          return item.name === "Order" ? (
            <div key={item.name} className="flex flex-1 justify-center">
              <OrderLocationMenu
                compact
                label="Order"
                menuAlign="center"
                menuPlacement="top"
                buttonClassName="h-auto flex-col gap-1 border-none bg-transparent px-0 py-0 text-[10px] font-medium uppercase tracking-[0.16em] text-gold shadow-none hover:bg-transparent hover:text-gold-light"
              />
            </div>
          ) : (
            <NavLink key={item.name} to={item.path} className={classes}>
              <Icon className="h-5 w-5" strokeWidth={isActive ? 2.2 : 1.7} />
              <span className="text-[10px] font-normal uppercase tracking-[0.14em]">{item.name}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-gold/18 bg-obsidian-deep px-6 pb-28 pt-16 text-ivory md:pb-14">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.9fr_1fr]">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3.5">
              <img
                src="/logo.png"
                alt="Ocean Samurai Logo"
                className="h-11 w-11 rounded-full object-contain ring-1 ring-gold/30"
              />
              <div>
                <p className="font-serif text-2xl font-medium tracking-[0.05em] text-ivory">Ocean Samurai</p>
                <p className="text-[10px] font-normal uppercase tracking-[0.26em] text-gold">
                  Japanese Hibachi &amp; Sushi Bar
                </p>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Fresh, made-to-order Japanese sushi, sashimi, rolls, and hibachi serving the New River Valley since 2021.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.2em] text-ivory-soft/80">
              <Link to="/menu" className="transition hover:text-gold-light">Menu</Link>
              <Link to="/guide" className="transition hover:text-gold-light">AYCE Guide</Link>
              <Link to="/locations" className="transition hover:text-gold-light">Locations</Link>
              <Link to="/hiring" className="transition hover:text-gold-light">Careers</Link>
            </div>
          </div>

          {/* Locations Column */}
          <div className="space-y-4 text-sm">
            <p className="editorial-eyebrow">Our Locations</p>
            <div>
              <p className="font-medium text-ivory">Christiansburg · AYCE &amp; À La Carte</p>
              <p className="mt-0.5 text-xs text-muted-foreground">1635 N Franklin St, Christiansburg, VA 24073</p>
              <a href="tel:+15407570888" className="mt-0.5 inline-block text-xs text-gold-light hover:underline">
                (540) 757-0888
              </a>
            </div>
            <div>
              <p className="font-medium text-ivory">Blacksburg · À La Carte</p>
              <p className="mt-0.5 text-xs text-muted-foreground">1560 S Main St #116, Blacksburg, VA 24060</p>
              <a href="tel:+15409510068" className="mt-0.5 inline-block text-xs text-gold-light hover:underline">
                (540) 951-0068
              </a>
            </div>
          </div>

          {/* Social & Hiring Column */}
          <div>
            <p className="editorial-eyebrow">Connect</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={SOCIAL_LINKS.instagramBlacksburg}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-2 rounded-[2px] border border-gold/25 px-3.5 text-[11px] uppercase tracking-[0.14em] text-ivory-soft transition hover:border-gold hover:bg-gold/10 hover:text-gold-light"
              >
                <Instagram className="h-3.5 w-3.5 text-gold" />
                Blacksburg IG
              </a>
              <a
                href={SOCIAL_LINKS.instagramChristiansburg}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-2 rounded-[2px] border border-gold/25 px-3.5 text-[11px] uppercase tracking-[0.14em] text-ivory-soft transition hover:border-gold hover:bg-gold/10 hover:text-gold-light"
              >
                <Instagram className="h-3.5 w-3.5 text-gold" />
                Christiansburg IG
              </a>
              <a
                href={SOCIAL_LINKS.facebookBlacksburg}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-2 rounded-[2px] border border-gold/25 px-3.5 text-[11px] uppercase tracking-[0.14em] text-ivory-soft transition hover:border-gold hover:bg-gold/10 hover:text-gold-light"
              >
                <Facebook className="h-3.5 w-3.5 text-gold" />
                Blacksburg FB
              </a>
              <a
                href={SOCIAL_LINKS.facebookChristiansburg}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-2 rounded-[2px] border border-gold/25 px-3.5 text-[11px] uppercase tracking-[0.14em] text-ivory-soft transition hover:border-gold hover:bg-gold/10 hover:text-gold-light"
              >
                <Facebook className="h-3.5 w-3.5 text-gold" />
                Christiansburg FB
              </a>
              <NavLink
                to="/hiring"
                className="inline-flex h-9 items-center gap-2 rounded-[2px] bg-gold px-4 text-[11px] font-medium uppercase tracking-[0.18em] text-obsidian transition hover:bg-gold-light"
              >
                <Users className="h-3.5 w-3.5" />
                We&apos;re Hiring
              </NavLink>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-gold/12 pt-6 text-xs tracking-[0.08em] text-muted-foreground sm:flex-row">
          <p>Copyright &copy; {new Date().getFullYear()} Ocean Samurai · All Rights Reserved</p>
          <p className="text-gold/75">Lunch $17.99 (Mon–Fri) · Dinner $25.99</p>
        </div>
      </div>
    </footer>
  );
}
