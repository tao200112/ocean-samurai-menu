import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { TopNav, BottomNav, SiteFooter } from "./Navigation";

const ROUTE_TITLES: Record<string, string> = {
  "/": "Ocean Samurai | Japanese Hibachi & Sushi Bar",
  "/menu": "Menu | Ocean Samurai",
  "/locations": "Locations & Online Ordering | Ocean Samurai",
  "/guide": "All You Can Eat Guide & Rules | Ocean Samurai",
  "/hiring": "Careers & Hiring | Ocean Samurai",
};

export default function Layout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const matchedTitle = ROUTE_TITLES[pathname];
    if (matchedTitle) {
      document.title = matchedTitle;
    }

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-background text-foreground">
      <TopNav />
      <main className="flex-1 pb-24 md:pb-0">
        <Outlet />
      </main>
      <SiteFooter />
      <BottomNav />
    </div>
  );
}
