import routeSeoData from "./routeSeoData.json";
import type { MenuItemSchemaInput } from "./structuredData";

export const SITE_URL = "https://www.oceansam.net";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og/home.jpg`;

export type RouteSeo = {
  title: string;
  description: string;
  canonical: string;
  ogImage?: string;
  preloadImage?: string;
  robots?: string;
  isNotFound?: boolean;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type CustomerReview = {
  id: string;
  quote: string;
  author: string;
  storeTag: "Christiansburg Guest" | "Blacksburg Guest";
  highlight: string;
};

export const ROUTE_SEO: Record<string, RouteSeo> = routeSeoData;

export function getNotFoundSeo(pathname: string): RouteSeo {
  return {
    title: "Page Not Found | Ocean Samurai",
    description:
      "The requested page could not be found. Explore Ocean Samurai locations in Christiansburg & Blacksburg, VA and Greensboro, NC.",
    canonical: `${SITE_URL}${pathname}`,
    ogImage: DEFAULT_OG_IMAGE,
    robots: "noindex, follow",
    isNotFound: true,
  };
}

export function getItemSeo(item: MenuItemSchemaInput): RouteSeo {
  const rawTitle = `${item.name} — ${item.category} | Ocean Samurai`;
  const title = rawTitle.length <= 64 ? rawTitle : `${item.name} | Ocean Samurai`;
  const baseDesc =
    item.description_short ||
    item.description_long ||
    `${item.name} (${item.category}) made fresh to order.`;
  const suffix = " Available at Ocean Samurai in Christiansburg & Blacksburg, VA.";
  const combined = `${baseDesc.replace(/\.*$/, ".")}${suffix}`;
  const description =
    combined.length <= 160 ? combined : `${combined.slice(0, 157).trimEnd()}...`;
  const ogImage = item.image?.main
    ? `${SITE_URL}${item.image.main}`
    : `${SITE_URL}/og/menu.jpg`;

  return {
    title,
    description,
    canonical: `${SITE_URL}/menu/${item.id}`,
    ogImage,
    preloadImage: item.image?.main,
    robots: "index, follow",
  };
}

export function getRouteSeo(pathname: string): RouteSeo {
  const normalized = pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";
  if (ROUTE_SEO[normalized]) {
    return {
      robots: "index, follow",
      ...ROUTE_SEO[normalized],
    };
  }
  if (normalized.startsWith("/menu/")) {
    return {
      ...ROUTE_SEO["/menu"],
      canonical: `${SITE_URL}${normalized}`,
      robots: "index, follow",
    };
  }
  return getNotFoundSeo(normalized);
}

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

function upsertStructuredData(data: Record<string, unknown> | null) {
  const existing = document.head.querySelector<HTMLScriptElement>(
    'script[type="application/ld+json"]'
  );
  if (!data) {
    existing?.remove();
    return;
  }
  const json = JSON.stringify(data);
  if (existing) {
    existing.textContent = json;
  } else {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "route-structured-data";
    script.textContent = json;
    document.head.appendChild(script);
  }
}

export function applyDocumentSeo(
  seo: RouteSeo,
  structuredData?: Record<string, unknown> | null
) {
  const ogImage = seo.ogImage || DEFAULT_OG_IMAGE;

  document.title = seo.title;
  upsertMetaTag("name", "description", seo.description);
  upsertMetaTag("name", "robots", seo.robots || "index, follow");
  upsertCanonical(seo.canonical);
  upsertMetaTag("property", "og:title", seo.title);
  upsertMetaTag("property", "og:description", seo.description);
  upsertMetaTag("property", "og:url", seo.canonical);
  upsertMetaTag("property", "og:image", ogImage);
  upsertMetaTag("name", "twitter:title", seo.title);
  upsertMetaTag("name", "twitter:description", seo.description);
  upsertMetaTag("name", "twitter:image", ogImage);

  if (structuredData !== undefined) {
    upsertStructuredData(structuredData);
  }
}

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    id: "blacksburg-ayce",
    question: "Does the Blacksburg location offer All-You-Can-Eat (AYCE)?",
    answer:
      "Blacksburg currently offers regular À La Carte dining and fast online pickup only. Full All-You-Can-Eat Lunch ($17.99) and Dinner ($25.99) is available at our Christiansburg location (1635 N Franklin St, Suite A).",
  },
  {
    id: "open-tuesdays",
    question: "Are you open on Tuesdays?",
    answer:
      "Yes — both our Blacksburg location (11:00 AM–3:00 PM and 4:30 PM–9:30 PM) and Ocean Samurai Express in Greensboro (11:00 AM–10:00 PM) are open on Tuesdays. Christiansburg is closed on Tuesdays, while Blacksburg and Greensboro Express are closed on Mondays.",
  },
  {
    id: "greensboro-difference",
    question:
      "How is Ocean Samurai Express in Greensboro different from the Virginia restaurants?",
    answer:
      "Ocean Samurai Express (948B Walker Ave, Greensboro, NC near UNCG) is our dedicated fast-casual Mongolian grill & sushi taco concept featuring build-your-own stir-fry bowls starting at $9.99, 10 Signature Sushi Tacos, flame-seared Aburi Nigiri, and $10/$15 Tue–Fri lunch combos — with online pickup ordering available now.",
  },
  {
    id: "large-groups",
    question: "Do you accommodate large groups or birthday celebrations?",
    answer:
      "Yes! We love hosting family gatherings, Virginia Tech & UNCG group dinners, and birthday celebrations. For larger parties, we recommend calling Christiansburg at (540) 757-0888, Blacksburg at (540) 951-0068, or Greensboro Express at (336) 285-7957 ahead of time so we can prepare for your group.",
  },
  {
    id: "allergies-dietary",
    question: "Can you accommodate food allergies or dietary preferences?",
    answer:
      "We offer cooked hibachi entrées, vegetarian rolls, gluten-friendly options, and customizable bowls. Please inform your server of any allergies before ordering—or leave a note in your online pickup order—so our kitchen can take extra care.",
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: "ayce-value",
    quote:
      "Hands down the best All-You-Can-Eat sushi value in the New River Valley. Every roll and piece of sashimi comes out freshly prepared to order, and the Christiansburg staff is always warm and attentive.",
    author: "Verified Google Reviewer",
    storeTag: "Christiansburg Guest",
    highlight: "AYCE Sushi & Value",
  },
  {
    id: "fresh-sushi-blacksburg",
    quote:
      "Our go-to spot in Blacksburg whenever we crave salmon sashimi or specialty rolls. Everything tastes clean and super fresh, and online pickup is consistently quick and well-packed.",
    author: "Verified Google Reviewer",
    storeTag: "Blacksburg Guest",
    highlight: "Fresh Sushi & Sashimi",
  },
  {
    id: "hibachi-hospitality",
    quote:
      "The hibachi steak and shrimp are cooked just right with generous portions and delicious yum yum sauce. Great atmosphere for date nights or celebrating with family and friends.",
    author: "Verified Google Reviewer",
    storeTag: "Christiansburg Guest",
    highlight: "Hibachi & Friendly Service",
  },
];

export const OCEAN_RAIL_PHOTOS = [
  {
    src: "/home/hero-ocean-samurai.webp",
    title: "Signature Sushi Boat",
    subtitle: "Made-to-Order",
  },
  {
    src: "/home/category-sushi-rolls.webp",
    title: "Specialty Maki Rolls",
    subtitle: "Christiansburg & Blacksburg",
  },
  {
    src: "/home/category-nigiri-sashimi.webp",
    title: "Fresh Nigiri & Sashimi",
    subtitle: "Hand-Cut Daily",
  },
  {
    src: "/home/category-hibachi-teriyaki.webp",
    title: "Sizzling Hibachi Grill",
    subtitle: "Steak, Chicken & Shrimp",
  },
  {
    src: "/home/ayce-spread.webp",
    title: "All-You-Can-Eat Spread",
    subtitle: "Christiansburg Only",
  },
  {
    src: "/home/express-sushi-tacos.webp",
    title: "Crispy Nori Sushi Tacos",
    subtitle: "Greensboro Express · 948B Walker Ave",
  },
  {
    src: "/home/express-aburi-nigiri.webp",
    title: "Flame-Seared Aburi",
    subtitle: "Greensboro Express · 948B Walker Ave",
  },
];
