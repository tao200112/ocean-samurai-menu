import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { TopNav, BottomNav, SiteFooter } from "./Navigation";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { DEFAULT_OG_IMAGE, getRouteSeo } from "@/lib/seo";

function upsertMetaTag(attr: "name" | "property", key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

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
    const seo = getRouteSeo(pathname);
    const ogImage = seo.ogImage || DEFAULT_OG_IMAGE;

    document.title = seo.title;
    upsertMetaTag("name", "description", seo.description);
    upsertCanonical(seo.canonical);
    upsertMetaTag("property", "og:title", seo.title);
    upsertMetaTag("property", "og:description", seo.description);
    upsertMetaTag("property", "og:url", seo.canonical);
    upsertMetaTag("property", "og:image", ogImage);
    upsertMetaTag("name", "twitter:title", seo.title);
    upsertMetaTag("name", "twitter:description", seo.description);
    upsertMetaTag("name", "twitter:image", ogImage);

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
