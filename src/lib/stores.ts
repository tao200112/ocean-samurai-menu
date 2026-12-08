import { ONLINE_ORDER_LINKS } from "@/lib/onlineOrder";
import { SOCIAL_LINKS } from "@/lib/siteLinks";
import { DINNER_AYCE, LUNCH_AYCE } from "@/lib/ayceConfig";
import { EXPRESS_LOCATION } from "@/lib/expressMenu";

export type StoreId = "christiansburg" | "blacksburg" | "greensboro";

export type StoreHour = {
  day: string;
  time: string;
};

export type StoreInfo = {
  id: StoreId;
  name: string;
  shortName: string;
  cityState: string;
  conceptBadge: string;
  badgeTone: "coral" | "ocean" | "teal";
  tagline: string;
  description: string;
  address: string;
  streetAddress: string;
  phone?: string;
  callUrl?: string;
  mapUrl: string;
  mapEmbedUrl: string;
  orderUrl?: string;
  path: string;
  menuPath: string;
  heroImage: string;
  highlights: string[];
  instagramUrl?: string;
  facebookUrl?: string;
  hours?: StoreHour[];
  scheduleNote: string;
};

export const STORES: Record<StoreId, StoreInfo> = {
  christiansburg: {
    id: "christiansburg",
    name: "Ocean Samurai Christiansburg",
    shortName: "Christiansburg",
    cityState: "Christiansburg, VA",
    conceptBadge: "AYCE & À La Carte",
    badgeTone: "coral",
    tagline: "All-You-Can-Eat Sushi & Hibachi",
    description:
      "Our full-service Christiansburg dining room featuring All-You-Can-Eat Lunch & Dinner plus regular à la carte and online pickup.",
    address: "1635 N Franklin St, Christiansburg, VA 24073",
    streetAddress: "1635 N Franklin St",
    phone: "+1 (540) 757-0888",
    callUrl: "tel:+15407570888",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=1635+N+Franklin+St,+Christiansburg,+VA+24073",
    mapEmbedUrl:
      "https://www.google.com/maps?q=1635+N+Franklin+St,+Christiansburg,+VA+24073&output=embed",
    orderUrl: ONLINE_ORDER_LINKS.christiansburg,
    path: "/christiansburg",
    menuPath: "/menu?store=christiansburg",
    heroImage: "/home/hero-ocean-samurai.webp",
    highlights: [
      `Lunch AYCE ${LUNCH_AYCE.adultPrice} (Mon–Fri 11AM–3PM)`,
      `Dinner AYCE ${DINNER_AYCE.adultPrice} (Over 90 items)`,
      "Full À La Carte & Online Pickup",
    ],
    instagramUrl: SOCIAL_LINKS.instagramChristiansburg,
    facebookUrl: SOCIAL_LINKS.facebookChristiansburg,
    scheduleNote: "Closed Tuesdays · AYCE Lunch Mon, Wed–Fri 11AM–3PM",
    hours: [
      { day: "Sunday", time: "12:00 PM – 9:30 PM" },
      { day: "Monday", time: "11:00 AM – 3:00 PM, 4:30 PM – 9:30 PM" },
      { day: "Tuesday", time: "Closed" },
      { day: "Wednesday", time: "11:00 AM – 3:00 PM, 4:30 PM – 9:30 PM" },
      { day: "Thursday", time: "11:00 AM – 3:00 PM, 4:30 PM – 9:30 PM" },
      { day: "Friday", time: "11:00 AM – 3:00 PM, 4:30 PM – 10:00 PM" },
      { day: "Saturday", time: "12:00 PM – 10:00 PM" },
    ],
  },
  blacksburg: {
    id: "blacksburg",
    name: "Ocean Samurai Blacksburg",
    shortName: "Blacksburg",
    cityState: "Blacksburg, VA",
    conceptBadge: "À La Carte Dining",
    badgeTone: "ocean",
    tagline: "Fresh Sushi Bar, Hibachi & Takeout",
    description:
      "Serving Blacksburg & Virginia Tech with fresh made-to-order sushi rolls, nigiri, sashimi, hibachi plates, and fast online pickup.",
    address: "1560 S Main St #116, Blacksburg, VA 24060",
    streetAddress: "1560 S Main St #116",
    phone: "+1 (540) 951-0068",
    callUrl: "tel:+15409510068",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=1560+S+Main+St+%23116,+Blacksburg,+VA+24060",
    mapEmbedUrl:
      "https://www.google.com/maps?q=1560+S+Main+St+%23116,+Blacksburg,+VA+24060&output=embed",
    orderUrl: ONLINE_ORDER_LINKS.blacksburg,
    path: "/blacksburg",
    menuPath: "/menu?store=blacksburg",
    heroImage: "/home/category-sushi-rolls.webp",
    highlights: [
      "Full Sushi, Sashimi & Hibachi Menu",
      "Fast Online Pickup Ordering",
      "AYCE temporarily unavailable here",
    ],
    instagramUrl: SOCIAL_LINKS.instagramBlacksburg,
    facebookUrl: SOCIAL_LINKS.facebookBlacksburg,
    scheduleNote: "Closed Mondays · Dine-In À La Carte & Pickup",
    hours: [
      { day: "Sunday", time: "12:00 PM – 9:30 PM" },
      { day: "Monday", time: "Closed" },
      { day: "Tuesday", time: "11:00 AM – 3:00 PM, 4:30 PM – 9:30 PM" },
      { day: "Wednesday", time: "11:00 AM – 3:00 PM, 4:30 PM – 9:30 PM" },
      { day: "Thursday", time: "11:00 AM – 3:00 PM, 4:30 PM – 9:30 PM" },
      { day: "Friday", time: "11:00 AM – 3:00 PM, 4:30 PM – 10:00 PM" },
      { day: "Saturday", time: "12:00 PM – 10:00 PM" },
    ],
  },
  greensboro: {
    id: "greensboro",
    name: "Ocean Samurai Express",
    shortName: "Greensboro Express",
    cityState: "Greensboro, NC",
    conceptBadge: "New · Express Menu",
    badgeTone: "teal",
    tagline: "Fresh, Fast, Customizable",
    description:
      "Our brand-new Greensboro fast-casual concept with its own exclusive menu: Build-Your-Own Bowls, Signature Sushi Tacos, and Aburi Nigiri.",
    address: EXPRESS_LOCATION.address,
    streetAddress: "948 Walker Ave",
    mapUrl: EXPRESS_LOCATION.mapUrl,
    mapEmbedUrl: EXPRESS_LOCATION.mapEmbedUrl,
    path: "/express",
    menuPath: "/express",
    heroImage: "/home/express-sushi-tacos.webp",
    highlights: [
      "Build-Your-Own Stir-Fry Bowls from $9.99",
      "10 Crispy Nori Signature Sushi Tacos",
      "Aburi Nigiri & $10/$15 Lunch Combos",
    ],
    scheduleNote: "Lunch Specials: Tue – Fri, 11:00 AM – 4:00 PM",
  },
};

export const STORE_LIST: StoreInfo[] = [
  STORES.christiansburg,
  STORES.blacksburg,
  STORES.greensboro,
];

export function getTodayWeekdayET(): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: "America/New_York",
  }).format(new Date());
}

export function getTodayHoursLabel(store: StoreInfo): string {
  if (!store.hours) return store.scheduleNote;
  const today = getTodayWeekdayET();
  return store.hours.find((h) => h.day === today)?.time || store.scheduleNote;
}
