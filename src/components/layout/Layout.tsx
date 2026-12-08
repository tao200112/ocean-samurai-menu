import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { TopNav, BottomNav, SiteFooter } from "./Navigation";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";

const ROUTE_TITLES: Record<string, string> = {
  "/": "Ocean Samurai | Choose Your Location (Christiansburg, Blacksburg & Greensboro)",
  "/christiansburg": "Ocean Samurai Christiansburg | AYCE Sushi & Hibachi",
  "/blacksburg": "Ocean Samurai Blacksburg | Sushi Bar, Hibachi & Takeout",
  "/express": "Ocean Samurai Express — Greensboro, NC | Bowls, Sushi Tacos & Aburi Nigiri",
  "/greensboro": "Ocean Samurai Express — Greensboro, NC | Bowls, Sushi Tacos & Aburi Nigiri",
  "/menu": "Menu | Ocean Samurai",
  "/locations": "Locations & Hours | Ocean Samurai",
  "/guide": "All You Can Eat Guide & Pricing | Ocean Samurai",
  "/hiring": "Hiring & Careers | Ocean Samurai",
};

function PageFallback() {
  return (
    <div className="flex min-h-[55vh] items-center justify-center bg-[#f6fcfd] px-6 text-sm font-bold text-ocean-700">
      Loading...
    </div>
  );
}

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
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background text-surface-foreground">
      <ScrollProgressBar />
      <TopNav />
      <main className="flex-1 pb-24 md:pb-0">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <SiteFooter />
      <BottomNav />
    </div>
  );
}
