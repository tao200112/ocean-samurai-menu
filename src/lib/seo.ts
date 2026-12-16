export const SITE_URL = "https://www.oceansam.net";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/home/hero-ocean-samurai.webp`;

export type RouteSeo = {
  title: string;
  description: string;
  canonical: string;
  ogImage?: string;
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

export const ROUTE_SEO: Record<string, RouteSeo> = {
  "/": {
    title: "Ocean Samurai | Japanese Hibachi, Sushi & AYCE in VA & NC",
    description:
      "Fresh Japanese hibachi, sushi, sashimi & AYCE at Ocean Samurai in Christiansburg & Blacksburg, VA, plus Ocean Samurai Express in Greensboro, NC. Order online.",
    canonical: SITE_URL,
    ogImage: `${SITE_URL}/home/hero-ocean-samurai.webp`,
  },
  "/christiansburg": {
    title:
      "Ocean Samurai Christiansburg | AYCE Sushi, Sashimi & Hibachi in Christiansburg, VA",
    description:
      "Visit Ocean Samurai in Christiansburg, VA (1635 N Franklin St) for Lunch ($17.99) & Dinner ($25.99) All-You-Can-Eat sushi, sashimi, hibachi & online pickup.",
    canonical: `${SITE_URL}/locations/christiansburg`,
    ogImage: `${SITE_URL}/home/hero-ocean-samurai.webp`,
  },
  "/locations/christiansburg": {
    title:
      "Ocean Samurai Christiansburg | AYCE Sushi, Sashimi & Hibachi in Christiansburg, VA",
    description:
      "Visit Ocean Samurai in Christiansburg, VA (1635 N Franklin St) for Lunch ($17.99) & Dinner ($25.99) All-You-Can-Eat sushi, sashimi, hibachi & online pickup.",
    canonical: `${SITE_URL}/locations/christiansburg`,
    ogImage: `${SITE_URL}/home/hero-ocean-samurai.webp`,
  },
  "/blacksburg": {
    title:
      "Ocean Samurai Blacksburg | Fresh Sushi, Sashimi & Hibachi in Blacksburg, VA",
    description:
      "Dine in or order online pickup at Ocean Samurai Blacksburg (1560 S Main St #116) near Virginia Tech for fresh sushi rolls, sashimi, and Japanese hibachi.",
    canonical: `${SITE_URL}/locations/blacksburg`,
    ogImage: `${SITE_URL}/home/category-sushi-rolls.webp`,
  },
  "/locations/blacksburg": {
    title:
      "Ocean Samurai Blacksburg | Fresh Sushi, Sashimi & Hibachi in Blacksburg, VA",
    description:
      "Dine in or order online pickup at Ocean Samurai Blacksburg (1560 S Main St #116) near Virginia Tech for fresh sushi rolls, sashimi, and Japanese hibachi.",
    canonical: `${SITE_URL}/locations/blacksburg`,
    ogImage: `${SITE_URL}/home/category-sushi-rolls.webp`,
  },
  "/express": {
    title:
      "Ocean Samurai Express Greensboro | Mongolian Grill Bowls, Sushi Tacos & Aburi in NC",
    description:
      "Order online or visit Ocean Samurai Express at 948B Walker Ave near UNCG in Greensboro, NC for build-your-own bowls, 10 signature sushi tacos & aburi nigiri.",
    canonical: `${SITE_URL}/locations/greensboro`,
    ogImage: `${SITE_URL}/home/express-sushi-tacos.webp`,
  },
  "/greensboro": {
    title:
      "Ocean Samurai Express Greensboro | Mongolian Grill Bowls, Sushi Tacos & Aburi in NC",
    description:
      "Order online or visit Ocean Samurai Express at 948B Walker Ave near UNCG in Greensboro, NC for build-your-own bowls, 10 signature sushi tacos & aburi nigiri.",
    canonical: `${SITE_URL}/locations/greensboro`,
    ogImage: `${SITE_URL}/home/express-sushi-tacos.webp`,
  },
  "/locations/greensboro": {
    title:
      "Ocean Samurai Express Greensboro | Mongolian Grill Bowls, Sushi Tacos & Aburi in NC",
    description:
      "Order online or visit Ocean Samurai Express at 948B Walker Ave near UNCG in Greensboro, NC for build-your-own bowls, 10 signature sushi tacos & aburi nigiri.",
    canonical: `${SITE_URL}/locations/greensboro`,
    ogImage: `${SITE_URL}/home/express-sushi-tacos.webp`,
  },
  "/menu": {
    title: "Menu | Ocean Samurai Japanese Hibachi & Sushi Bar (VA)",
    description:
      "Browse Ocean Samurai's full sushi, sashimi, signature rolls, hibachi, appetizers, and All-You-Can-Eat menu for Christiansburg and Blacksburg, VA.",
    canonical: `${SITE_URL}/menu`,
    ogImage: `${SITE_URL}/home/category-nigiri-sashimi.webp`,
  },
  "/locations": {
    title: "Locations & Hours | Ocean Samurai in Christiansburg, Blacksburg & Greensboro",
    description:
      "Find addresses, daily hours, phone numbers, maps, and online ordering for Ocean Samurai in Christiansburg & Blacksburg, VA and Greensboro Express, NC.",
    canonical: `${SITE_URL}/locations`,
    ogImage: `${SITE_URL}/home/location-order-table.webp`,
  },
  "/guide": {
    title: "All-You-Can-Eat Sushi & Hibachi Guide | Ocean Samurai Christiansburg",
    description:
      "View Lunch ($17.99) and Dinner ($25.99) All-You-Can-Eat pricing, kids rates, and dining guidelines at Ocean Samurai in Christiansburg, VA.",
    canonical: `${SITE_URL}/guide`,
    ogImage: `${SITE_URL}/home/ayce-spread.webp`,
  },
  "/hiring": {
    title: "Careers & Hiring | Ocean Samurai in VA & NC",
    description:
      "Join the Ocean Samurai hospitality team across Christiansburg & Blacksburg, VA and Ocean Samurai Express in Greensboro, NC.",
    canonical: `${SITE_URL}/hiring`,
    ogImage: `${SITE_URL}/home/hiring-team-table.webp`,
  },
};

export function getRouteSeo(pathname: string): RouteSeo {
  if (ROUTE_SEO[pathname]) {
    return ROUTE_SEO[pathname];
  }
  if (pathname.startsWith("/menu/")) {
    return {
      ...ROUTE_SEO["/menu"],
      canonical: `${SITE_URL}${pathname}`,
    };
  }
  return ROUTE_SEO["/"];
}

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    id: "blacksburg-ayce",
    question: "Does the Blacksburg location offer All-You-Can-Eat (AYCE)?",
    answer:
      "Blacksburg currently offers regular À La Carte dining and fast online pickup only. Full All-You-Can-Eat Lunch ($17.99) and Dinner ($25.99) is available at our Christiansburg location (1635 N Franklin St).",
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
