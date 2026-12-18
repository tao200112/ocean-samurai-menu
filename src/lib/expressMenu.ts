export type ExpressTag = "spicy" | "raw" | "veg";

export type ExpressMenuItem = {
  name: string;
  price?: string;
  description?: string;
  tags?: ExpressTag[];
  image?: string;
};

export const EXPRESS_LOCATION = {
  brand: "Ocean Samurai Express",
  googleName: "Ocean Samurai Express (Mongolian Grill & Sushi Taco)",
  tagline: "Fresh, Fast, Customizable",
  address: "948B Walker Ave, Greensboro, NC 27403",
  shortAddress: "948B Walker Ave · Greensboro, NC",
  phone: "+1 (336) 285-7957",
  callUrl: "tel:+13362857957",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Ocean+Samurai+Express+948B+Walker+Ave,+Greensboro,+NC+27403",
  mapEmbedUrl:
    "https://www.google.com/maps?q=948B+Walker+Ave,+Greensboro,+NC+27403&output=embed",
  lunchSchedule: "Tuesday – Friday | 11:00 AM – 4:00 PM",
  disclaimer:
    "Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness.",
} as const;

export const EXPRESS_BOWL_PROTEINS = [
  { id: "chicken", name: "Chicken Bowl", price: 9.99, image: "/menu/express/bowls/chicken-bowl.jpg" },
  { id: "veggie", name: "Veggie Bowl", price: 11.99, image: "/menu/express/bowls/veggie-bowl.jpg" },
  { id: "steak", name: "Steak Bowl", price: 13.99, image: "/menu/express/bowls/steak-bowl.jpg" },
  { id: "shrimp", name: "Shrimp Bowl", price: 13.99, image: "/menu/express/bowls/shrimp-bowl.jpg" },
] as const;

export const EXPRESS_STIR_FRY_SAUCES = [
  { id: "mongolian", name: "Signature Mongolian BBQ", spicy: false },
  { id: "hibachi", name: "Hibachi", spicy: false },
  { id: "teriyaki", name: "Teriyaki", spicy: false },
] as const;

export const EXPRESS_VEGETABLES = [
  "Broccoli",
  "Mushrooms",
  "Onions",
  "Carrots",
  "Zucchini",
  "Edamame",
  "Green Bell Peppers",
  "Cabbage",
  "Jalapeños",
] as const;

export const EXPRESS_BASES = [
  { id: "white-rice", name: "White Rice", extra: 0, label: "Included" },
  { id: "fried-rice", name: "Fried Rice", extra: 1, label: "+$1" },
  { id: "noodles", name: "Noodles", extra: 1, label: "+$1" },
] as const;

export const EXPRESS_FINISHERS = [
  { id: "yum-yum", name: "Yum Yum Sauce", spicy: false },
  { id: "spicy-mayo", name: "Spicy Mayo Sauce", spicy: true },
  { id: "sriracha", name: "Sriracha Sauce", spicy: true },
  { id: "nori-sesame", name: "Nori & Sesame", spicy: false },
  { id: "crispy-onions", name: "Crispy Fried Onions", spicy: false },
] as const;

export const EXPRESS_EXTRAS = [
  { id: "extra-sauce", name: "Extra Sauce", price: 1 },
  { id: "pan-fried-egg", name: "Pan-Fried Egg", price: 2 },
  { id: "extra-chicken", name: "Extra Chicken", price: 4 },
  { id: "extra-steak", name: "Extra Steak", price: 5 },
  { id: "extra-shrimp", name: "Extra Shrimp", price: 5 },
] as const;

export const EXPRESS_SUSHI_TACOS: ExpressMenuItem[] = [
  {
    name: "Greensboro Taco",
    price: "$5.49",
    description: "Crab, cucumber, avocado, cream cheese & eel sauce.",
    image: "/menu/express/tacos/greensboro-taco.jpg",
  },
  {
    name: "Spicy Crab Taco",
    price: "$5.49",
    description: "Spicy crab, cucumber, avocado, tempura crisps & spicy mayo.",
    tags: ["spicy"],
    image: "/menu/express/tacos/spicy-crab-taco.jpg",
  },
  {
    name: "Vegetable Taco",
    price: "$4.99",
    description: "Cucumber, avocado & Japanese pickled radish.",
    tags: ["veg"],
    image: "/menu/express/tacos/vegetable-taco.jpg",
  },
  {
    name: "Crab Rangoon Taco",
    price: "$5.49",
    description: "Crab, cream cheese, tempura crisps & eel sauce.",
    image: "/menu/express/tacos/crab-rangoon-taco.jpg",
  },
  {
    name: "Shrimp Tempura Taco",
    price: "$5.99",
    description: "Shrimp tempura, cucumber, avocado & eel sauce.",
    image: "/menu/express/tacos/shrimp-tempura-taco.jpg",
  },
  {
    name: "Salmon Taco",
    price: "$5.99",
    description: "Salmon, cucumber & avocado.",
    tags: ["raw"],
    image: "/menu/express/tacos/salmon-taco.jpg",
  },
  {
    name: "Spicy Salmon Taco",
    price: "$6.49",
    description: "Spicy salmon, cucumber, avocado & spicy mayo.",
    tags: ["spicy", "raw"],
    image: "/menu/express/tacos/spicy-salmon-taco.jpg",
  },
  {
    name: "Tuna Taco",
    price: "$5.99",
    description: "Tuna, cucumber & avocado.",
    tags: ["raw"],
    image: "/menu/express/tacos/tuna-taco.jpg",
  },
  {
    name: "Spicy Tuna Taco",
    price: "$6.49",
    description: "Spicy tuna, cucumber, avocado & spicy mayo.",
    tags: ["spicy", "raw"],
    image: "/menu/express/tacos/spicy-tuna-taco.jpg",
  },
  {
    name: "Eel Taco",
    price: "$5.99",
    description: "Eel, cucumber, avocado & eel sauce.",
    image: "/menu/express/tacos/eel-taco.jpg",
  },
];

export const EXPRESS_ABURI_NIGIRI: ExpressMenuItem[] = [
  {
    name: "Aburi Salmon",
    price: "$5.99",
    tags: ["raw"],
    image: "/menu/express/aburi-nigiri/aburi-salmon.jpg",
  },
  {
    name: "Aburi Tuna",
    price: "$6.49",
    tags: ["raw"],
    image: "/menu/express/aburi-nigiri/aburi-tuna.jpg",
  },
  {
    name: "Aburi Kani (Crab Stick)",
    price: "$4.99",
    image: "/menu/express/aburi-nigiri/aburi-kani.jpg",
  },
  {
    name: "Aburi Eel",
    price: "$6.49",
    image: "/menu/express/aburi-nigiri/aburi-eel.jpg",
  },
];

export const EXPRESS_APPETIZERS: ExpressMenuItem[] = [
  {
    name: "Beef Dumplings (3 pcs)",
    price: "$3.99",
    image: "/menu/express/appetizers/beef-dumplings.jpg",
  },
  {
    name: "Spring Rolls (2 pcs)",
    price: "$2.99",
    tags: ["veg"],
    image: "/menu/express/appetizers/spring-rolls.jpg",
  },
  {
    name: "Edamame",
    price: "$4.99",
    tags: ["veg"],
    image: "/menu/express/appetizers/edamame.jpg",
  },
  {
    name: "Shrimp Shumai (3 pcs)",
    price: "$3.99",
    image: "/menu/express/appetizers/shrimp-shumai.jpg",
  },
  {
    name: "Shrimp Tempura (2 pcs)",
    price: "$4.99",
    image: "/menu/express/appetizers/shrimp-tempura.jpg",
  },
  {
    name: "Crab Rangoon (3 pcs)",
    price: "$3.99",
    image: "/menu/express/appetizers/crab-rangoon.jpg",
  },
];

export const EXPRESS_SALADS: ExpressMenuItem[] = [
  {
    name: "Seaweed Salad",
    price: "$4.99",
    tags: ["veg"],
    image: "/menu/express/salads/seaweed-salad.jpg",
  },
  {
    name: "Avocado Salad",
    price: "$5.99",
    tags: ["veg"],
    image: "/menu/express/salads/avocado-salad.jpg",
  },
  {
    name: "Spicy Octopus Salad",
    price: "$6.49",
    tags: ["spicy"],
    image: "/menu/express/salads/spicy-octopus-salad.jpg",
  },
  {
    name: "Squid Salad",
    price: "$6.49",
    image: "/menu/express/salads/squid-salad.jpg",
  },
];

export const EXPRESS_BEVERAGES: ExpressMenuItem[] = [
  {
    name: "Japanese Ramune Soda",
    price: "$3.49",
    image: "/menu/express/beverages/ramune-soda.jpg",
  },
  {
    name: "Gold Peak Sweet Tea",
    description: "16.9 fl oz bottle · Real Brewed Tea",
    image: "/menu/express/beverages/gold-peak-sweet-tea.jpg",
  },
  {
    name: "Pepsi Can",
    price: "$1.99",
    image: "/menu/express/beverages/pepsi-can.jpg",
  },
  {
    name: "Coke Can",
    price: "$1.99",
    image: "/menu/express/beverages/coke-can.jpg",
  },
  {
    name: "Diet Coke Can",
    price: "$1.99",
    image: "/menu/express/beverages/diet-coke-can.jpg",
  },
  {
    name: "Sprite Can",
    price: "$1.99",
    image: "/menu/express/beverages/sprite-can.jpg",
  },
  {
    name: "Dr Pepper Can",
    price: "$1.99",
    image: "/menu/express/beverages/dr-pepper-can.jpg",
  },
  {
    name: "Bottled Water",
    image: "/menu/express/beverages/bottled-water.jpg",
  },
];

export const EXPRESS_LUNCH_SPECIALS = [
  {
    name: "Samurai Bowl Combo",
    price: "$10",
    description: "Chicken Bowl + Canned Soda",
    image: "/menu/express/lunch-specials/samurai-bowl-combo.jpg",
  },
  {
    name: "Samurai Signature Combo",
    price: "$15",
    description: "Chicken Bowl + Any 1 Sushi Taco + Canned Soda",
    featured: true,
    image: "/menu/express/lunch-specials/samurai-signature-combo.jpg",
  },
  {
    name: "Taco Duo",
    price: "$10",
    description: "Any 2 Sushi Tacos + Canned Soda",
    image: "/menu/express/lunch-specials/taco-duo.jpg",
  },
  {
    name: "Taco Trio",
    price: "$15",
    description: "Any 3 Sushi Tacos + Canned Soda",
    image: "/menu/express/lunch-specials/taco-trio.jpg",
  },
] as const;
