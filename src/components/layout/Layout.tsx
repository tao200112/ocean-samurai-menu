import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { TopNav, BottomNav, SiteFooter } from "./Navigation";

const ROUTE_TITLES: Record<string, string> = {
  "/": "Ocean Samurai | Japanese Hibachi & Sushi Bar",
  "/menu": "Menu | Ocean Samurai",
  "/locations": "Locations & Hours | Ocean Samurai",
  "/guide": "All You Can Eat Guide & Pricing | Ocean Samurai",
  "/hiring": "Careers | Ocean Samurai",
};

function PageFallback() {
  return (
    <div className="flex min-h-[55vh] items-center justify-center bg-obsidian px-6 text-xs uppercase tracking-[0.26em] text-gold-light">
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
    <div className="flex min-h-screen flex-col overflow-x-clip bg-obsidian text-ivory">
      <TopNav />
      <main className="flex-1 pb-20 md:pb-0">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <SiteFooter />
      <BottomNav />
    </div>
  );
}
