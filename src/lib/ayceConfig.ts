export const AYCE_PRICING = [
  { label: "Adult", price: "$25.99", note: "Full All-You-Can-Eat menu" },
  { label: "Age 4–10", price: "$11.99", note: "Kids AYCE pricing" },
  { label: "Age 3 & Under", price: "FREE", note: "Dines free with adult AYCE" },
] as const;

export const AYCE_SURCHARGES = [
  {
    title: "Roll Add-ons",
    price: "+$1",
    detail: "$1 extra per add-on, per roll (soy wrap, cream cheese, avocado, mango, fish roe, and more).",
  },
  {
    title: "Sashimi Orders",
    price: "+$1",
    detail: "$1 extra per 2 pieces of sashimi.",
  },
] as const;

export const AYCE_SUMMARY = {
  itemCountLabel: "Over 90 items",
  timeLimitLabel: "100 MIN Time Limit",
  adultPrice: "$25.99",
  kidsPrice: "$11.99",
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
    highlight: "20 minutes before",
  },
  {
    title: "Ordering Limit",
    description:
      "Guests may order up to 4 regular items per person per round, plus up to 4 orders of sashimi or nigiri per person per round.",
    highlight: "4 regular + 4 sashimi/nigiri",
  },
  {
    title: "Dining Option Per Table",
    description:
      "Each table may choose either All-You-Can-Eat or À La Carte. Both dining options cannot be combined at the same table.",
    highlight: "Cannot be combined",
  },
  {
    title: "Food Waste Policy",
    description:
      "To help reduce food waste, please order only what you can enjoy. Additional charges may apply to excessive unfinished food.",
    highlight: "Order what you can enjoy",
  },
  {
    title: "Gratuity",
    description: "18% gratuity will be added to parties of 5 or more.",
    highlight: "18% for parties of 5+",
  },
] as const;
