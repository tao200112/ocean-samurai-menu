import { ONLINE_ORDER_LINKS } from "@/lib/onlineOrder";
import { SOCIAL_LINKS } from "@/lib/siteLinks";
import { DINNER_AYCE, LUNCH_AYCE } from "@/lib/ayceConfig";
import {
  EXPRESS_ABURI_NIGIRI,
  EXPRESS_BOWL_PROTEINS,
  EXPRESS_SUSHI_TACOS,
} from "@/lib/expressMenu";

export const SITE_URL = "https://www.oceansam.net";

export type FaqSchemaItem = {
  question: string;
  answer: string;
};

export type MenuItemSchemaInput = {
  id: string;
  name: string;
  category: string;
  description_short?: string;
  description_long?: string;
  image?: { main?: string };
  dietary_flags?: string[];
  is_raw?: boolean;
};

const ORDER_PLATFORMS = [
  "https://schema.org/DesktopWebPlatform",
  "https://schema.org/MobileWebPlatform",
];

const PICKUP_METHOD = ["https://purl.org/goodrelations/v1#DeliveryModePickUp"];

export const ORGANIZATION_SCHEMA = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Ocean Samurai",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png`,
  foundingDate: "2021",
  sameAs: [
    SOCIAL_LINKS.instagramChristiansburg,
    SOCIAL_LINKS.facebookChristiansburg,
    SOCIAL_LINKS.instagramBlacksburg,
    SOCIAL_LINKS.facebookBlacksburg,
  ],
};

export const WEBSITE_SCHEMA = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: "Ocean Samurai",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export const CHRISTIANSBURG_RESTAURANT_SCHEMA = {
  "@type": "Restaurant",
  "@id": `${SITE_URL}/#christiansburg`,
  name: "Ocean Samurai Christiansburg",
  description:
    "Full-service Japanese hibachi, sushi, sashimi, and All-You-Can-Eat restaurant in Christiansburg, VA.",
  url: `${SITE_URL}/locations/christiansburg`,
  image: `${SITE_URL}/home/hero-ocean-samurai.webp`,
  logo: `${SITE_URL}/logo.png`,
  telephone: "+1-540-757-0888",
  priceRange: "$$",
  servesCuisine: ["Japanese", "Sushi", "Sashimi", "Hibachi", "All You Can Eat"],
  areaServed: ["Christiansburg, VA", "New River Valley, VA", "Blacksburg, VA"],
  hasMap:
    "https://www.google.com/maps/search/?api=1&query=1635+N+Franklin+St+Suite+A,+Christiansburg,+VA+24073",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1635 N Franklin St, Suite A",
    addressLocality: "Christiansburg",
    addressRegion: "VA",
    postalCode: "24073",
    addressCountry: "US",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Wednesday", "Thursday"],
      opens: "11:00",
      closes: "15:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Wednesday", "Thursday"],
      opens: "16:30",
      closes: "21:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Friday",
      opens: "11:00",
      closes: "15:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Friday",
      opens: "16:30",
      closes: "22:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "12:00",
      closes: "22:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "12:00",
      closes: "21:30",
    },
  ],
  hasMenu: `${SITE_URL}/menu?store=christiansburg`,
  acceptsReservations: true,
  sameAs: [
    SOCIAL_LINKS.instagramChristiansburg,
    SOCIAL_LINKS.facebookChristiansburg,
  ],
  potentialAction: {
    "@type": "OrderAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: ONLINE_ORDER_LINKS.christiansburg,
      actionPlatform: ORDER_PLATFORMS,
    },
    deliveryMethod: PICKUP_METHOD,
  },
};

export const BLACKSBURG_RESTAURANT_SCHEMA = {
  "@type": "Restaurant",
  "@id": `${SITE_URL}/#blacksburg`,
  name: "Ocean Samurai Blacksburg",
  description:
    "Fresh made-to-order Japanese sushi rolls, sashimi, hibachi, and online pickup near Virginia Tech in Blacksburg, VA.",
  url: `${SITE_URL}/locations/blacksburg`,
  image: `${SITE_URL}/home/category-sushi-rolls.webp`,
  logo: `${SITE_URL}/logo.png`,
  telephone: "+1-540-951-0068",
  priceRange: "$$",
  servesCuisine: ["Japanese", "Sushi", "Sashimi", "Hibachi"],
  areaServed: ["Blacksburg, VA", "Virginia Tech", "New River Valley, VA"],
  hasMap:
    "https://www.google.com/maps/search/?api=1&query=1560+S+Main+St+%23116,+Blacksburg,+VA+24060",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1560 S Main St #116",
    addressLocality: "Blacksburg",
    addressRegion: "VA",
    postalCode: "24060",
    addressCountry: "US",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday"],
      opens: "11:00",
      closes: "15:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday"],
      opens: "16:30",
      closes: "21:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Friday",
      opens: "11:00",
      closes: "15:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Friday",
      opens: "16:30",
      closes: "22:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "12:00",
      closes: "22:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "12:00",
      closes: "21:30",
    },
  ],
  hasMenu: `${SITE_URL}/menu?store=blacksburg`,
  acceptsReservations: true,
  sameAs: [
    SOCIAL_LINKS.instagramBlacksburg,
    SOCIAL_LINKS.facebookBlacksburg,
  ],
  potentialAction: {
    "@type": "OrderAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: ONLINE_ORDER_LINKS.blacksburg,
      actionPlatform: ORDER_PLATFORMS,
    },
    deliveryMethod: PICKUP_METHOD,
  },
};

export const GREENSBORO_RESTAURANT_SCHEMA = {
  "@type": "Restaurant",
  "@id": `${SITE_URL}/#greensboro-express`,
  name: "Ocean Samurai Express (Mongolian Grill & Sushi Taco)",
  description:
    "Fast-casual Japanese concept near UNCG in Greensboro, NC featuring build-your-own Mongolian grill & stir-fry bowls, 10 signature sushi tacos, and flame-seared aburi nigiri.",
  url: `${SITE_URL}/locations/greensboro`,
  image: `${SITE_URL}/home/express-greensboro-hero.jpg`,
  logo: `${SITE_URL}/logo.png`,
  telephone: "+1-336-285-7957",
  priceRange: "$",
  servesCuisine: [
    "Japanese",
    "Mongolian Grill",
    "Sushi Tacos",
    "Stir-Fry Bowls",
    "Aburi Nigiri",
  ],
  areaServed: ["Greensboro, NC", "UNCG", "Triad, NC"],
  hasMap:
    "https://www.google.com/maps/search/?api=1&query=Ocean+Samurai+Express+948B+Walker+Ave,+Greensboro,+NC+27403",
  address: {
    "@type": "PostalAddress",
    streetAddress: "948B Walker Ave",
    addressLocality: "Greensboro",
    addressRegion: "NC",
    postalCode: "27403",
    addressCountry: "US",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "11:00",
      closes: "22:00",
    },
  ],
  hasMenu: `${SITE_URL}/locations/greensboro`,
  potentialAction: {
    "@type": "OrderAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: ONLINE_ORDER_LINKS.greensboro,
      actionPlatform: ORDER_PLATFORMS,
    },
    deliveryMethod: PICKUP_METHOD,
  },
};

export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
}

export function buildFaqSchema(faqs: FaqSchemaItem[]) {
  return {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

function buildExpressMenuSchema() {
  return {
    "@type": "Menu",
    "@id": `${SITE_URL}/locations/greensboro#menu`,
    name: "Ocean Samurai Express Greensboro Menu",
    url: `${SITE_URL}/locations/greensboro`,
    hasMenuSection: [
      {
        "@type": "MenuSection",
        name: "Build-Your-Own Mongolian Grill & Stir-Fry Bowls",
        hasMenuItem: EXPRESS_BOWL_PROTEINS.map((bowl) => ({
          "@type": "MenuItem",
          name: bowl.name,
          offers: {
            "@type": "Offer",
            price: bowl.price.toFixed(2),
            priceCurrency: "USD",
          },
        })),
      },
      {
        "@type": "MenuSection",
        name: "10 Signature Crispy Nori Sushi Tacos",
        hasMenuItem: EXPRESS_SUSHI_TACOS.map((taco) => ({
          "@type": "MenuItem",
          name: taco.name,
          description: taco.description,
          ...(taco.price
            ? {
                offers: {
                  "@type": "Offer",
                  price: taco.price.replace(/[^0-9.]/g, ""),
                  priceCurrency: "USD",
                },
              }
            : {}),
        })),
      },
      {
        "@type": "MenuSection",
        name: "Flame-Seared Aburi Nigiri",
        hasMenuItem: EXPRESS_ABURI_NIGIRI.map((item) => ({
          "@type": "MenuItem",
          name: item.name,
          description: item.description,
          ...(item.price
            ? {
                offers: {
                  "@type": "Offer",
                  price: item.price.replace(/[^0-9.]/g, ""),
                  priceCurrency: "USD",
                },
              }
            : {}),
        })),
      },
    ],
  };
}

export function buildMenuItemSchema(item: MenuItemSchemaInput) {
  const diets: string[] = [];
  if (item.dietary_flags?.includes("gluten_free")) {
    diets.push("https://schema.org/GlutenFreeDiet");
  }
  if (item.dietary_flags?.includes("vegetarian")) {
    diets.push("https://schema.org/VegetarianDiet");
  }

  return {
    "@type": "MenuItem",
    "@id": `${SITE_URL}/menu/${item.id}#item`,
    name: item.name,
    description: item.description_long || item.description_short || `${item.name} at Ocean Samurai.`,
    url: `${SITE_URL}/menu/${item.id}`,
    image: item.image?.main ? `${SITE_URL}${item.image.main}` : `${SITE_URL}/og/menu.jpg`,
    ...(diets.length > 0 ? { suitableForDiet: diets } : {}),
    isPartOf: {
      "@type": "Menu",
      name: "Ocean Samurai Japanese Hibachi & Sushi Menu",
      url: `${SITE_URL}/menu`,
    },
  };
}

export function getStructuredDataForRoute(
  pathname: string,
  options?: { faqs?: FaqSchemaItem[]; menuItem?: MenuItemSchemaInput }
): Record<string, unknown> | null {
  const normalized = pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";

  if (normalized === "/") {
    const graph: Record<string, unknown>[] = [
      ORGANIZATION_SCHEMA,
      WEBSITE_SCHEMA,
      CHRISTIANSBURG_RESTAURANT_SCHEMA,
      BLACKSBURG_RESTAURANT_SCHEMA,
      GREENSBORO_RESTAURANT_SCHEMA,
    ];
    if (options?.faqs && options.faqs.length > 0) {
      graph.push(buildFaqSchema(options.faqs));
    }
    return { "@context": "https://schema.org", "@graph": graph };
  }

  if (normalized === "/locations/christiansburg" || normalized === "/christiansburg") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        CHRISTIANSBURG_RESTAURANT_SCHEMA,
        buildBreadcrumbSchema([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Locations", url: `${SITE_URL}/locations` },
          { name: "Christiansburg, VA", url: `${SITE_URL}/locations/christiansburg` },
        ]),
      ],
    };
  }

  if (normalized === "/locations/blacksburg" || normalized === "/blacksburg") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        BLACKSBURG_RESTAURANT_SCHEMA,
        buildBreadcrumbSchema([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Locations", url: `${SITE_URL}/locations` },
          { name: "Blacksburg, VA", url: `${SITE_URL}/locations/blacksburg` },
        ]),
      ],
    };
  }

  if (
    normalized === "/locations/greensboro" ||
    normalized === "/express" ||
    normalized === "/greensboro"
  ) {
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          ...GREENSBORO_RESTAURANT_SCHEMA,
          hasMenu: buildExpressMenuSchema(),
        },
        buildBreadcrumbSchema([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Locations", url: `${SITE_URL}/locations` },
          { name: "Greensboro Express, NC", url: `${SITE_URL}/locations/greensboro` },
        ]),
      ],
    };
  }

  if (normalized === "/locations") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        CHRISTIANSBURG_RESTAURANT_SCHEMA,
        BLACKSBURG_RESTAURANT_SCHEMA,
        GREENSBORO_RESTAURANT_SCHEMA,
        buildBreadcrumbSchema([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Locations & Hours", url: `${SITE_URL}/locations` },
        ]),
      ],
    };
  }

  if (normalized === "/menu") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Menu",
          "@id": `${SITE_URL}/menu#menu`,
          name: "Ocean Samurai Japanese Hibachi, Sushi & AYCE Menu",
          url: `${SITE_URL}/menu`,
          inLanguage: "en-US",
          mainEntityOfPage: `${SITE_URL}/menu`,
        },
        buildBreadcrumbSchema([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Menu", url: `${SITE_URL}/menu` },
        ]),
      ],
    };
  }

  if (normalized.startsWith("/menu/") && options?.menuItem) {
    return {
      "@context": "https://schema.org",
      "@graph": [
        buildMenuItemSchema(options.menuItem),
        buildBreadcrumbSchema([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Menu", url: `${SITE_URL}/menu` },
          {
            name: options.menuItem.name,
            url: `${SITE_URL}/menu/${options.menuItem.id}`,
          },
        ]),
      ],
    };
  }

  if (normalized === "/guide") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${SITE_URL}/guide#webpage`,
          name: "All-You-Can-Eat Sushi & Hibachi Guide | Ocean Samurai Christiansburg",
          url: `${SITE_URL}/guide`,
          about: { "@id": `${SITE_URL}/#christiansburg` },
          offers: [
            {
              "@type": "Offer",
              name: "Lunch All-You-Can-Eat (Mon, Wed–Fri 11AM–3PM)",
              price: LUNCH_AYCE.adultPrice.replace(/[^0-9.]/g, ""),
              priceCurrency: "USD",
            },
            {
              "@type": "Offer",
              name: "Dinner All-You-Can-Eat (Nights & Weekends)",
              price: DINNER_AYCE.adultPrice.replace(/[^0-9.]/g, ""),
              priceCurrency: "USD",
            },
          ],
        },
        buildBreadcrumbSchema([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "AYCE Dining Guide", url: `${SITE_URL}/guide` },
        ]),
      ],
    };
  }

  if (normalized === "/hiring") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${SITE_URL}/hiring#webpage`,
          name: "Careers & Hiring | Ocean Samurai in VA & NC",
          url: `${SITE_URL}/hiring`,
          publisher: { "@id": `${SITE_URL}/#organization` },
        },
        buildBreadcrumbSchema([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Careers & Hiring", url: `${SITE_URL}/hiring` },
        ]),
      ],
    };
  }

  return null;
}
