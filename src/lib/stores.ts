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
  seoPath: string;
  menuPath: string;
  heroImage: string;
  highlights: string[];
  instagramUrl?: string;
  facebookUrl?: string;
  hours?: StoreHour[];
  compactHours?: string[];
  closedDayLabel?: string;
  scheduleNote: string;
  isComingSoon?: boolean;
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
    address: "1635 N Franklin St, Suite A, Christiansburg, VA 24073",
    streetAddress: "1635 N Franklin St, Suite A",
    phone: "+1 (540) 757-0888",
    callUrl: "tel:+15407570888",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=1635+N+Franklin+St+Suite+A,+Christiansburg,+VA+24073",
    mapEmbedUrl:
      "https://www.google.com/maps?q=1635+N+Franklin+St+Suite+A,+Christiansburg,+VA+24073&output=embed",
    orderUrl: ONLINE_ORDER_LINKS.christiansburg,
    path: "/locations/christiansburg",
    seoPath: "/locations/christiansburg",
    menuPath: "/menu?store=christiansburg",
    heroImage: "/home/hero-ocean-samurai.webp",
    highlights: [
      `Lunch AYCE ${LUNCH_AYCE.adultPrice} (Mon–Fri 11AM–3PM)`,
      `Dinner AYCE ${DINNER_AYCE.adultPrice} (Over 90 items)`,
      "Full À La Carte & Online Pickup",
    ],
    instagramUrl: SOCIAL_LINKS.instagramChristiansburg,
    facebookUrl: SOCIAL_LINKS.facebookChristiansburg,
    closedDayLabel: "Tue: Closed",
    compactHours: [
      "Mon, Wed–Thu: 11:00 AM–3:00 PM & 4:30–9:30 PM",
      "Fri: 11:00 AM–3:00 PM & 4:30–10:00 PM",
      "Sat: 12:00–10:00 PM · Sun: 12:00–9:30 PM",
    ],
    scheduleNote: "Tue: Closed · AYCE Lunch Mon, Wed–Fri 11AM–3PM",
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
    path: "/locations/blacksburg",
    seoPath: "/locations/blacksburg",
    menuPath: "/menu?store=blacksburg",
    heroImage: "/home/category-sushi-rolls.webp",
    highlights: [
      "Full Sushi, Sashimi & Hibachi Menu",
      "Fast Online Pickup Ordering",
      "AYCE temporarily unavailable here",
    ],
    instagramUrl: SOCIAL_LINKS.instagramBlacksburg,
    facebookUrl: SOCIAL_LINKS.facebookBlacksburg,
    closedDayLabel: "Mon: Closed",
    compactHours: [
      "Tue–Thu: 11:00 AM–3:00 PM & 4:30–9:30 PM",
      "Fri: 11:00 AM–3:00 PM & 4:30–10:00 PM",
      "Sat: 12:00–10:00 PM · Sun: 12:00–9:30 PM",
    ],
    scheduleNote: "Mon: Closed · Dine-In À La Carte & Pickup",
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
    tagline: "Mongolian Grill & Sushi Taco",
    description:
      "Our Greensboro fast-casual concept near UNCG with its own exclusive menu: Build-Your-Own Bowls, Signature Sushi Tacos, and Aburi Nigiri.",
    address: EXPRESS_LOCATION.address,
    streetAddress: "948B Walker Ave",
    phone: EXPRESS_LOCATION.phone,
    callUrl: EXPRESS_LOCATION.callUrl,
    mapUrl: EXPRESS_LOCATION.mapUrl,
    mapEmbedUrl: EXPRESS_LOCATION.mapEmbedUrl,
    orderUrl: ONLINE_ORDER_LINKS.greensboro,
    path: "/locations/greensboro",
    seoPath: "/locations/greensboro",
    menuPath: "/locations/greensboro",
    heroImage: "/home/express-greensboro-hero.jpg",
    highlights: [
      "Build-Your-Own Stir-Fry Bowls from $9.99",
      "10 Crispy Nori Signature Sushi Tacos",
      "Aburi Nigiri & $10/$15 Lunch Combos",
    ],
    closedDayLabel: "Mon: Closed",
    compactHours: [
      "Tue–Sun: 11:00 AM–10:00 PM",
    ],
    scheduleNote: "Mon: Closed · Lunch Combos Tue–Fri 11AM–4PM",
    isComingSoon: false,
    hours: [
      { day: "Sunday", time: "11:00 AM – 10:00 PM" },
      { day: "Monday", time: "Closed" },
      { day: "Tuesday", time: "11:00 AM – 10:00 PM" },
      { day: "Wednesday", time: "11:00 AM – 10:00 PM" },
      { day: "Thursday", time: "11:00 AM – 10:00 PM" },
      { day: "Friday", time: "11:00 AM – 10:00 PM" },
      { day: "Saturday", time: "11:00 AM – 10:00 PM" },
    ],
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
