import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { TopNav, BottomNav, SiteFooter } from "./Navigation";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { applyDocumentSeo, getRouteSeo, HOMEPAGE_FAQS } from "@/lib/seo";
import { getStructuredDataForRoute } from "@/lib/structuredData";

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
    const normalized = pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";

    if (!normalized.startsWith("/menu/")) {
      const seo = getRouteSeo(normalized);
      const structuredData = getStructuredDataForRoute(normalized, {
        faqs: normalized === "/" ? HOMEPAGE_FAQS : undefined,
      });
      applyDocumentSeo(seo, structuredData);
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
