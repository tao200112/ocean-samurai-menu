import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  ShipWheel,
  Sparkles,
  Users,
  Waves,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { OrderLocationMenu } from "@/components/OrderLocationMenu";
import { SpotlightCard } from "@/components/SpotlightCard";
import { AYCE_SUMMARY, DINNER_AYCE, LUNCH_AYCE } from "@/lib/ayceConfig";
import { EXPRESS_LOCATION } from "@/lib/expressMenu";
import { useScrollReveal } from "@/lib/useReveal";

const HERO_AUDIENCES = ["Family", "Friends", "Game Day", "Date Night"] as const;

const MENU_CATEGORIES = [
  {
    name: "Sushi & Specialty Rolls",
    note: "Classic rolls, house specialty rolls, sauces, crunch, and fresh toppings.",
    to: "/menu?category=Special%20Rolls",
    image: "/home/category-sushi-rolls.webp",
  },
  {
    name: "Nigiri & Sashimi",
    note: "Raw and cooked selections with clear labels — sashimi +$1 per 2 pieces.",
    to: "/menu?category=Nigiri",
    image: "/home/category-nigiri-sashimi.webp",
  },
  {
    name: "Hibachi & Teriyaki",
    note: "Steak, chicken, shrimp, vegetables, Chicken Katsu, rice, and sauces.",
    to: "/menu?category=Hibachi",
    image: "/home/category-hibachi-teriyaki.webp",
  },
  {
    name: "Appetizers & Salads",
    note: "Tempura, beef & shrimp dumplings, crab rangoon, takoyaki, and salads.",
    to: "/menu?category=Appetizers",
    image: "/home/category-appetizers.webp",
  },
  {
    name: "Noodles, Rice & Dessert",
    note: "Yakisoba, beef/shrimp/chicken/veg fried rice, and Hershey's ice cream.",
    to: "/menu?category=Rice",
    image: "/home/category-noodles-rice-dessert.webp",
  },
];

const RAIL_IMAGES = [
  { src: "/home/category-sushi-rolls.webp", alt: "Ocean Samurai specialty sushi rolls" },
  { src: "/home/category-nigiri-sashimi.webp", alt: "Hand-pressed nigiri and fresh sashimi" },
  { src: "/home/category-hibachi-teriyaki.webp", alt: "Seared hibachi steak and shrimp" },
  { src: "/home/category-appetizers.webp", alt: "Pan-fried dumplings, tempura, and edamame" },
  { src: "/home/category-noodles-rice-dessert.webp", alt: "Yakisoba noodles and hibachi fried rice" },
  { src: "/home/express-sushi-tacos.webp", alt: "Greensboro Express crispy nori sushi tacos" },
  { src: "/home/express-aburi-nigiri.webp", alt: "Flame-seared aburi nigiri" },
];

const GALLERY_ITEMS = [
  {
    src: "/home/ayce-spread.webp",
    title: "All-You-Can-Eat Table",
    caption: "Sushi rolls, nigiri, hibachi steak, crispy tempura, gyoza, and fried rice made to order.",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/home/category-sushi-rolls.webp",
    title: "House Specialty Rolls",
    caption: "Fresh salmon, avocado, tempura crunch, and signature house sauces.",
    span: "",
  },
  {
    src: "/home/category-hibachi-teriyaki.webp",
    title: "Hibachi Steak & Shrimp",
    caption: "Seared tender steak and shrimp with charred broccoli and zucchini.",
    span: "",
  },
  {
    src: "/home/category-nigiri-sashimi.webp",
    title: "Nigiri & Sashimi",
    caption: "Freshly sliced salmon, ruby tuna, and yellowtail served on handmade stoneware.",
    span: "",
  },
  {
    src: "/home/category-appetizers.webp",
    title: "Izakaya Starters",
    caption: "Crispy pan-fried beef dumplings, golden shrimp tempura, and salted edamame.",
    span: "",
  },
  {
    src: "/home/express-sushi-tacos.webp",
    title: "Greensboro Express: Sushi Tacos",
    caption: "Crispy tempura-nori shells stuffed with fresh salmon, tuna, avocado & house glaze.",
    span: "md:col-span-2",
  },
  {
    src: "/home/express-aburi-nigiri.webp",
    title: "Greensboro Express: Aburi Nigiri",
    caption: "Lightly flame-seared salmon, tuna, and eel finished with our signature aburi sauce.",
    span: "",
  },
  {
    src: "/home/category-noodles-rice-dessert.webp",
    title: "Yakisoba & Fried Rice",
    caption: "Wok-tossed savory yakisoba noodles alongside golden hibachi fried rice.",
    span: "",
  },
];

export default function HomePage() {
  useScrollReveal();

  const [audienceIndex, setAudienceIndex] = useState(0);
  const [audienceVisible, setAudienceVisible] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setAudienceVisible(false);
      window.setTimeout(() => {
        setAudienceIndex((prev) => (prev + 1) % HERO_AUDIENCES.length);
        setAudienceVisible(true);
      }, 320);
    }, 3200);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
      }
      if (event.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  return (
    <div className="overflow-hidden bg-[#eaf8fb] text-[#07384e]">
      {/* 1. OCEAN BLUE HERO */}
      <section className="ocean-hero relative isolate min-h-[calc(100vh-72px)] overflow-hidden">
        <div className="wave-field" />
        <div className="mx-auto grid min-h-[calc(100vh-72px)] max-w-7xl items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:py-16">
          <div className="relative z-10 max-w-3xl">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/80 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-ocean-800 shadow-sm backdrop-blur">
                <Waves className="h-4 w-4 text-cyan-600" />
                Dine With Us &middot;{" "}
                <span
                  className="inline-block min-w-[5.2rem] text-ocean-600 transition-all duration-300"
                  style={{
                    opacity: audienceVisible ? 1 : 0,
                    transform: audienceVisible ? "translateY(0)" : "translateY(4px)",
                  }}
                >
                  {HERO_AUDIENCES[audienceIndex]}
                </span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-coral px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-white shadow-lg shadow-coral/25">
                <Sparkles className="h-4 w-4" />
                Since {AYCE_SUMMARY.sinceYear}
              </span>
            </div>

            <h1 className="max-w-4xl font-serif text-[clamp(3.4rem,9.8vw,7.8rem)] font-black leading-[0.96] tracking-[-0.04em] text-ocean-950">
              From the grill.
              <span className="block text-ocean-600">To the roll.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg font-semibold leading-relaxed text-ocean-800 sm:text-2xl">
              Japanese hibachi, fresh sushi, sashimi, and over 90 All-You-Can-Eat favorites made to order across Virginia — plus our new Express concept in Greensboro, NC.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <OrderLocationMenu fullWidth className="sm:w-auto" />
              <Button
                size="lg"
                variant="outline"
                className="h-14 rounded-full border-ocean-700/20 bg-white/80 px-8 text-ocean-900 hover:bg-white"
                asChild
              >
                <Link to="/menu">View Menu</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-14 rounded-full border-ocean-700/20 bg-white/80 px-8 text-ocean-900 hover:bg-white"
                asChild
              >
                <Link to="/locations">3 Locations</Link>
              </Button>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              <SpotlightCard className="rounded-3xl border border-white/70 bg-white/75 p-4 shadow-sm backdrop-blur">
                <Clock className="h-5 w-5 text-cyan-600" />
                <p className="mt-3 text-sm font-black text-ocean-950">AYCE Dining</p>
                <p className="mt-1 text-xs font-semibold text-ocean-700">
                  Lunch {LUNCH_AYCE.adultPrice} (Mon–Fri) · Dinner {DINNER_AYCE.adultPrice}.
                </p>
              </SpotlightCard>
              <SpotlightCard className="rounded-3xl border border-white/70 bg-white/75 p-4 shadow-sm backdrop-blur">
                <ShipWheel className="h-5 w-5 text-cyan-600" />
                <p className="mt-3 text-sm font-black text-ocean-950">Fresh Sushi</p>
                <p className="mt-1 text-xs font-semibold text-ocean-700">
                  Rolls, nigiri, sashimi, and crisp appetizers.
                </p>
              </SpotlightCard>
              <SpotlightCard className="rounded-3xl border border-white/70 bg-white/75 p-4 shadow-sm backdrop-blur">
                <CheckCircle2 className="h-5 w-5 text-cyan-600" />
                <p className="mt-3 text-sm font-black text-ocean-950">Hibachi &amp; Wok</p>
                <p className="mt-1 text-xs font-semibold text-ocean-700">
                  Steak, chicken, shrimp, yakisoba, and fried rice.
                </p>
              </SpotlightCard>
            </div>
          </div>

          <div className="relative flex flex-col gap-4 lg:min-h-[620px] lg:justify-end">
            <div className="relative min-h-[380px] flex-1 lg:min-h-[590px]">
              <div className="absolute inset-x-4 bottom-2 top-8 rounded-[3rem] bg-ocean-900/15 blur-3xl" />
              <img
                src="/home/hero-ocean-samurai.webp"
                alt="Ocean Samurai sushi, sashimi, rolls, seared hibachi steak, and tempura"
                fetchPriority="high"
                className="hero-food-float h-full min-h-[380px] w-full rounded-[2.5rem] object-cover shadow-2xl shadow-ocean-900/25 ring-1 ring-white/80 lg:absolute lg:inset-0"
              />
              <div className="relative mx-3 -mt-12 rounded-[2rem] border border-white/75 bg-white/92 p-5 shadow-xl shadow-ocean-900/12 backdrop-blur lg:absolute lg:bottom-5 lg:left-5 lg:right-5 lg:mx-0 lg:mt-0">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan-700">
                      Christiansburg &middot; Blacksburg &middot; Greensboro
                    </p>
                    <p className="mt-1 text-base font-black text-ocean-950 sm:text-lg">
                      Freshly made sushi, hibachi, and pickup ordering.
                    </p>
                  </div>
                  <Link
                    to="/locations"
                    className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-cyan-50 px-4 py-2 text-sm font-black text-ocean-900 transition hover:bg-cyan-100"
                  >
                    All Locations
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROMINENT NEW LOCATION SPOTLIGHT — OCEAN SAMURAI EXPRESS (GREENSBORO, NC) */}
      <section className="bg-ocean-950 px-5 py-16 text-white sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SpotlightCard className="rv rounded-[2.25rem] border border-white/12 bg-gradient-to-br from-ocean-900 via-ocean-950 to-[#041a26] p-6 shadow-2xl shadow-black/30 sm:p-10">
            <div className="grid items-center gap-10 lg:grid-cols-[1.06fr_0.94fr]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-coral px-4 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-white shadow-lg shadow-coral/25">
                  <Sparkles className="h-3.5 w-3.5" />
                  New Location &middot; Separate Express Menu
                </span>

                <h2 className="mt-5 font-serif text-4xl font-black leading-tight tracking-[-0.03em] text-white sm:text-5xl">
                  Ocean Samurai Express
                </h2>
                <p className="mt-2 flex items-center gap-2 text-sm font-bold text-cyan-200">
                  <MapPin className="h-4 w-4 shrink-0" />
                  {EXPRESS_LOCATION.address}
                </p>

                <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-cyan-50/85">
                  Our brand-new Greensboro concept features its own dedicated fast-casual menu: customize your own stir-fry bowl from <strong className="font-black text-white">$9.99</strong>, enjoy 10 crispy nori <strong className="font-black text-white">Signature Sushi Tacos</strong>, flame-seared <strong className="font-black text-white">Aburi Nigiri</strong>, and <strong className="font-black text-white">$10 / $15</strong> Tue–Fri lunch combos.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { k: "From $9.99", v: "Build Your Bowl" },
                    { k: "10 Varieties", v: "Sushi Tacos" },
                    { k: "Flame-Seared", v: "Aburi Nigiri" },
                    { k: "$10 & $15", v: "Lunch Combos" },
                  ].map((stat) => (
                    <div
                      key={stat.v}
                      className="rounded-2xl border border-white/10 bg-white/6 p-3.5 backdrop-blur"
                    >
                      <p className="text-lg font-black text-cyan-200">{stat.k}</p>
                      <p className="mt-0.5 text-[11px] font-bold text-cyan-50/75">{stat.v}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Button
                    size="lg"
                    className="gap-2 rounded-full bg-coral px-7 text-white hover:bg-coral/90"
                    asChild
                  >
                    <Link to="/express">
                      Explore Greensboro Express
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full border-white/25 bg-white/8 px-7 text-white hover:bg-white/15"
                    asChild
                  >
                    <a href={EXPRESS_LOCATION.mapUrl} target="_blank" rel="noopener noreferrer">
                      Get Directions
                    </a>
                  </Button>
                </div>
              </div>

              <div className="grid gap-4">
                <Link
                  to="/express#sushi-tacos"
                  className="mosaic-tile group relative aspect-[16/10] border border-white/12"
                >
                  <img
                    src="/home/express-sushi-tacos.webp"
                    alt="Signature crispy nori Sushi Tacos at Ocean Samurai Express Greensboro"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ocean-950/92 via-ocean-950/30 to-transparent p-5">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-cyan-200">
                      Greensboro Exclusive
                    </p>
                    <p className="text-xl font-black text-white">Signature Sushi Tacos</p>
                  </div>
                </Link>
                <Link
                  to="/express#aburi-nigiri"
                  className="mosaic-tile group relative aspect-[16/9] border border-white/12"
                >
                  <img
                    src="/home/express-aburi-nigiri.webp"
                    alt="Flame-Seared Aburi Nigiri at Ocean Samurai Express"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ocean-950/92 via-ocean-950/30 to-transparent p-5">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-cyan-200">
                      Torched to Order
                    </p>
                    <p className="text-xl font-black text-white">Flame-Seared Aburi Nigiri</p>
                  </div>
                </Link>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* 3. BROWSE BY CRAVING — MENU CATEGORIES */}
      <section className="bg-white px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rv mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.24em] text-cyan-700">
                Virginia Full-Service Menu
              </p>
              <h2 className="mt-3 max-w-2xl font-serif text-4xl font-black leading-tight tracking-[-0.035em] text-ocean-950 sm:text-6xl">
                Browse by craving, not by tiny menu text.
              </h2>
            </div>
            <Button
              variant="outline"
              className="w-fit rounded-full border-ocean-700/20 px-6 text-ocean-900 hover:bg-cyan-50"
              asChild
            >
              <Link to="/menu">
                Full Menu (119 Items)
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {MENU_CATEGORIES.map((item, index) => (
              <Link
                key={item.name}
                to={item.to}
                className={
                  index === 0
                    ? "rv menu-tide-card group sm:col-span-2 lg:col-span-2 lg:row-span-2"
                    : "rv menu-tide-card group lg:col-span-2"
                }
              >
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/92 via-ocean-950/30 to-transparent" />
                <div className="relative z-10 flex h-full min-h-72 flex-col justify-end p-5 text-white">
                  <span className="mb-3 w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-black uppercase tracking-[0.16em] backdrop-blur">
                    0{index + 1}
                  </span>
                  <h3 className="text-2xl font-black tracking-tight">{item.name}</h3>
                  <p className="mt-2 max-w-sm text-sm font-semibold leading-relaxed text-white/85">
                    {item.note}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ONE PRICE. UNLIMITED FAVORITES — LUNCH, DINNER & TAKE OUT */}
      <section className="relative overflow-hidden bg-[#d8f4fa] px-5 py-20 sm:px-8">
        <div className="wave-field opacity-70" />
        <div className="relative mx-auto max-w-7xl">
          <div className="rv mx-auto max-w-2xl text-center">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-cyan-700">
              All You Can Eat &amp; Take Out
            </p>
            <h2 className="mt-3 font-serif text-4xl font-black leading-tight tracking-[-0.035em] text-ocean-950 sm:text-6xl">
              One price. Unlimited favorites.
            </h2>
            <p className="mt-4 text-base font-semibold leading-relaxed text-ocean-800">
              Choose weekday Lunch or evening/weekend Dinner AYCE in Christiansburg. Blacksburg offers regular à la carte dining and online ordering while AYCE is temporarily unavailable.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {/* Lunch AYCE Card */}
            <SpotlightCard className="rv flex flex-col justify-between rounded-[2rem] border border-white/80 bg-white/92 p-7 shadow-xl shadow-ocean-900/10 backdrop-blur">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black uppercase tracking-[0.18em] text-cyan-700">
                    {LUNCH_AYCE.eyebrow}
                  </span>
                  <span className="rounded-full bg-cyan-50 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-ocean-800">
                    {LUNCH_AYCE.scheduleShort}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-4xl font-black text-ocean-950">{LUNCH_AYCE.title}</h3>
                <p className="mt-1 text-xs font-bold text-ocean-700">{LUNCH_AYCE.schedule}</p>

                <div className="mt-6 space-y-3.5">
                  {LUNCH_AYCE.brackets.map((row) => (
                    <div key={row.label} className="flex items-baseline">
                      <span className="text-sm font-bold text-ocean-800">{row.label}</span>
                      <span className="dotted-leader" />
                      <span className="text-2xl font-black text-ocean-950">{row.price}</span>
                    </div>
                  ))}
                </div>

                <p className="mt-5 border-t border-ocean-900/10 pt-4 text-xs font-semibold leading-relaxed text-ocean-700">
                  {LUNCH_AYCE.disclaimer} Roll add-ons +$1/roll &middot; Sashimi +$1/2 pcs.
                </p>
              </div>

              <div className="mt-7">
                <Button
                  variant="outline"
                  className="w-full rounded-full border-ocean-700/20 text-ocean-900 hover:bg-cyan-50"
                  asChild
                >
                  <Link to="/menu">Browse Menu</Link>
                </Button>
              </div>
            </SpotlightCard>

            {/* Dinner AYCE Card (Featured Ocean-900) */}
            <SpotlightCard className="rv d1 flex flex-col justify-between rounded-[2rem] bg-ocean-900 p-7 text-white shadow-2xl shadow-ocean-900/25">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black uppercase tracking-[0.18em] text-cyan-200">
                    {DINNER_AYCE.eyebrow}
                  </span>
                  <span className="rounded-full bg-coral px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white">
                    Most Popular
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-4xl font-black text-white">{DINNER_AYCE.title}</h3>
                <p className="mt-1 text-xs font-bold text-cyan-100/80">{DINNER_AYCE.schedule}</p>

                <div className="mt-6 space-y-3.5">
                  {DINNER_AYCE.brackets.map((row) => (
                    <div key={row.label} className="flex items-baseline">
                      <span className="text-sm font-bold text-cyan-50">{row.label}</span>
                      <span className="dotted-leader-dark" />
                      <span className="text-2xl font-black text-cyan-200">{row.price}</span>
                    </div>
                  ))}
                </div>

                <p className="mt-5 border-t border-white/12 pt-4 text-xs font-semibold leading-relaxed text-cyan-50/80">
                  {DINNER_AYCE.disclaimer} Up to 4 regular items + 4 sashimi/nigiri orders per person per round.
                </p>
              </div>

              <div className="mt-7">
                <Button
                  className="w-full rounded-full bg-white text-ocean-950 hover:bg-cyan-50"
                  asChild
                >
                  <Link to="/guide">Read AYCE Rules</Link>
                </Button>
              </div>
            </SpotlightCard>

            {/* Take Out Card */}
            <SpotlightCard className="rv d2 flex flex-col justify-between rounded-[2rem] border border-white/80 bg-white/92 p-7 shadow-xl shadow-ocean-900/10 backdrop-blur">
              <div>
                <span className="text-xs font-black uppercase tracking-[0.18em] text-cyan-700">To Go</span>
                <h3 className="mt-3 font-serif text-4xl font-black text-ocean-950">Take Out</h3>
                <p className="mt-1 text-xs font-bold text-ocean-700">Christiansburg &amp; Blacksburg Pickup</p>

                <div className="mt-5 overflow-hidden rounded-2xl">
                  <img
                    src="/home/location-order-table.webp"
                    alt="Ocean Samurai sushi and hibachi takeout spread"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-xl bg-cyan-50 p-2.5">
                    <p className="font-black text-ocean-950">Christiansburg</p>
                    <p className="font-semibold text-ocean-700">AYCE &amp; À La Carte</p>
                  </div>
                  <div className="rounded-xl bg-[#f6fcfd] p-2.5 border border-ocean-900/10">
                    <p className="font-black text-ocean-950">Blacksburg</p>
                    <p className="font-semibold text-ocean-700">À La Carte Only</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-2.5">
                <OrderLocationMenu compact fullWidth menuAlign="center" />
                <Button
                  variant="outline"
                  size="sm"
                  className="h-10 w-full rounded-full border-ocean-700/20 text-ocean-900 hover:bg-cyan-50"
                  asChild
                >
                  <Link to="/locations">Locations &amp; Hours</Link>
                </Button>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* 5. OCEAN RAIL CONTINUOUS SHOWCASE */}
      <section className="bg-ocean-950 py-16 text-white">
        <div className="mb-8 px-5 sm:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.24em] text-cyan-200">Ocean Rail</p>
              <h2 className="mt-3 font-serif text-4xl font-black tracking-[-0.035em] sm:text-5xl">
                A quick look before you dive in.
              </h2>
            </div>
            <p className="max-w-lg text-sm font-semibold leading-relaxed text-cyan-50/75">
              Hover to pause — fresh sushi rolls, seared hibachi favorites, crispy appetizers, and Greensboro Express creations.
            </p>
          </div>
        </div>

        <div className="sushi-rail overflow-hidden">
          <div className="sushi-rail-track flex w-max gap-5 px-5 sm:px-8">
            {[...RAIL_IMAGES, ...RAIL_IMAGES].map((image, index) => (
              <div
                key={`${image.src}-${index}`}
                className="h-60 w-76 shrink-0 overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-xl shadow-black/25 sm:h-64 sm:w-80"
              >
                <img src={image.src} alt={image.alt} loading="lazy" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CLICKABLE GALLERY MOSAIC + LIGHTBOX */}
      <section className="bg-white px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rv mb-10 text-center">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-cyan-700">
              Click Any Photo to Enlarge
            </p>
            <h2 className="mt-3 font-serif text-4xl font-black tracking-[-0.035em] text-ocean-950 sm:text-5xl">
              Fresh from our kitchen &amp; sushi bar.
            </h2>
          </div>

          <div className="grid auto-rows-[210px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[235px] md:grid-cols-4">
            {GALLERY_ITEMS.map((photo, index) => (
              <button
                key={photo.title}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className={`rv mosaic-tile group relative text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${photo.span}`}
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ocean-950/90 via-ocean-950/30 to-transparent p-4">
                  <p className="text-base font-black text-white">{photo.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. NOW HIRING BANNER */}
      <section className="bg-[#d8f4fa] px-5 py-16 sm:px-8">
        <div className="rv mx-auto flex max-w-7xl flex-col gap-5 rounded-[2rem] bg-white/88 p-6 shadow-xl shadow-ocean-900/10 backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <div className="flex items-center gap-2 text-cyan-700">
              <Users className="h-5 w-5" />
              <p className="text-xs font-black uppercase tracking-[0.22em]">Now Hiring</p>
            </div>
            <h2 className="mt-3 text-3xl font-black text-ocean-950">Join the Ocean Samurai team.</h2>
            <p className="mt-1 text-sm font-semibold text-ocean-700">
              Front of house, servers, hosts, kitchen, and sushi bar support across Christiansburg, Blacksburg, and Greensboro.
            </p>
          </div>
          <Button
            variant="outline"
            size="lg"
            className="gap-2 rounded-full border-ocean-700/20 bg-white text-ocean-900 hover:bg-cyan-50"
            asChild
          >
            <Link to="/hiring">
              View Jobs
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* LIGHTBOX MODAL */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={GALLERY_ITEMS[lightboxIndex].title}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ocean-950/95 p-5 backdrop-blur-md"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            aria-label="Close gallery"
            onClick={() => setLightboxIndex(null)}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
            }}
            className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20 sm:left-8"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="max-w-4xl text-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={GALLERY_ITEMS[lightboxIndex].src}
              alt={GALLERY_ITEMS[lightboxIndex].title}
              className="max-h-[74vh] w-auto rounded-[1.5rem] object-contain shadow-2xl ring-1 ring-white/20"
            />
            <h3 className="mt-5 font-serif text-2xl font-black text-white">
              {GALLERY_ITEMS[lightboxIndex].title}
            </h3>
            <p className="mt-1.5 text-sm font-semibold text-cyan-100/80">
              {GALLERY_ITEMS[lightboxIndex].caption}
            </p>
          </div>

          <button
            type="button"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length);
            }}
            className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20 sm:right-8"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
