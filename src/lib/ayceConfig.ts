export type PricingBracket = {
  label: string;
  price: string;
  note?: string;
};

export const LUNCH_AYCE = {
  id: "lunch",
  eyebrow: "All You Can Eat",
  title: "Lunch",
  schedule: "Monday – Friday · 11:00 AM – 3:00 PM",
  scheduleShort: "Mon – Fri",
  disclaimer: "May not be offered on holidays or game days.",
  adultPrice: "$17.99",
  brackets: [
    { label: "Adult", price: "$17.99" },
    { label: "Kids (Age 4–10)", price: "$9.99" },
    { label: "Age 3 & Under", price: "FREE" },
  ] as readonly PricingBracket[],
} as const;

export const DINNER_AYCE = {
  id: "dinner",
  eyebrow: "All You Can Eat",
  title: "Dinner",
  schedule: "Weeknights & All Day Saturday – Sunday",
  scheduleShort: "Nights & Weekends",
  disclaimer: "Over 90 items made fresh to order · 100-minute dining limit.",
  adultPrice: "$25.99",
  brackets: [
    { label: "Adult", price: "$25.99" },
    { label: "Kids (Age 4–10)", price: "$11.99" },
    { label: "Age 3 & Under", price: "FREE" },
  ] as readonly PricingBracket[],
} as const;

export const AYCE_PRICING = DINNER_AYCE.brackets;

export const AYCE_SURCHARGES = [
  {
    title: "Roll Add-Ons",
    price: "+$1",
    detail: "$1 extra per add-on, per roll (soy wrap, cream cheese, avocado, mango, fish roe, crunch, and more).",
  },
  {
    title: "Sashimi Orders",
    price: "+$1",
    detail: "$1 extra per 2 pieces of sashimi.",
  },
] as const;

export const AYCE_SUMMARY = {
  itemCountLabel: "Over 90 Items",
  timeLimitLabel: "100 MIN Time Limit",
  lunchAdultPrice: "$17.99",
  adultPrice: "$25.99",
  kidsPrice: "$11.99",
  lunchKidsPrice: "$9.99",
  toddlerPrice: "FREE",
  sinceYear: "2021",
} as const;

export const AYCE_RULES = [
  {
    title: "Time Limit: 100 Minutes",
    description: "Dining time begins when the first order is placed.",
    highlight: "100 Minutes",
  },
  {
    title: "Last Call",
    description: "Final orders will be taken 20 minutes before the end of the dining period.",
    highlight: "20 Min Prior",
  },
  {
    title: "Ordering Limit",
    description:
      "Guests may order up to 4 regular items per person per round, plus up to 4 orders of sashimi or nigiri per person per round.",
    highlight: "4 Regular + 4 Sushi",
  },
  {
    title: "Dining Option Per Table",
    description:
      "Each table may choose either All-You-Can-Eat or À La Carte. Both dining options cannot be combined at the same table.",
    highlight: "One Option / Table",
  },
  {
    title: "Food Waste Policy",
    description:
      "To help reduce food waste, please order only what you can enjoy. Additional charges may apply to excessive unfinished food.",
    highlight: "No Food Waste",
  },
  {
    title: "Gratuity",
    description: "18% gratuity will be added to parties of 5 or more.",
    highlight: "18% · Parties of 5+",
  },
  {
    title: "Last Seating",
    description: "Last AYCE seating is 90 minutes before closing time so every guest enjoys a full dining window.",
    highlight: "90 Min Before Close",
  },
  {
    title: "Substitutions & Requests",
    description: "Some custom substitutions may carry a surcharge. Please ask your server or manager before making requests.",
    highlight: "Ask Server",
  },
] as const;
