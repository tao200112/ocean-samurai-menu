import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Facebook,
  Instagram,
  MapPin,
  Navigation,
  Phone,
  ShipWheel,
  ShoppingBag,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/SpotlightCard";
import { DINNER_AYCE, LUNCH_AYCE } from "@/lib/ayceConfig";
import { STORES, getTodayWeekdayET } from "@/lib/stores";
import { useScrollReveal } from "@/lib/useReveal";
import { cn } from "@/lib/utils";

const store = STORES.christiansburg;

const MENU_CATEGORIES = [
  {
    name: "Sushi & Specialty Rolls",
    note: "Classic rolls, house specialty rolls, sauces, crunch, and fresh toppings.",
    to: "/menu?store=christiansburg&category=Special%20Rolls",
    image: "/home/category-sushi-rolls.webp",
  },
  {
    name: "Nigiri & Sashimi",
    note: "Raw and cooked selections with clear labels — sashimi +$1 per 2 pieces.",
    to: "/menu?store=christiansburg&category=Nigiri",
    image: "/home/category-nigiri-sashimi.webp",
  },
  {
    name: "Hibachi & Teriyaki",
    note: "Steak, chicken, shrimp, vegetables, Chicken Katsu, rice, and sauces.",
    to: "/menu?store=christiansburg&category=Hibachi",
    image: "/home/category-hibachi-teriyaki.webp",
  },
  {
    name: "Appetizers & Salads",
    note: "Tempura, beef & shrimp dumplings, crab rangoon, takoyaki, and salads.",
    to: "/menu?store=christiansburg&category=Appetizers",
    image: "/home/category-appetizers.webp",
  },
  {
    name: "Noodles, Rice & Dessert",
    note: "Yakisoba, beef/shrimp/chicken/veg fried rice, and Hershey's ice cream.",
    to: "/menu?store=christiansburg&category=Rice",
    image: "/home/category-noodles-rice-dessert.webp",
  },
];

const GALLERY_ITEMS = [
  {
    src: "/home/ayce-spread.webp",
    title: "All-You-Can-Eat Feast",
    caption: "Over 90 sushi, nigiri, hibachi, tempura, and noodle favorites made to order.",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/home/category-sushi-rolls.webp",
    title: "House Specialty Rolls",
    caption: "Fresh salmon, avocado, tempura crunch, and signature house glazes.",
    span: "",
  },
  {
    src: "/home/category-hibachi-teriyaki.webp",
    title: "Hibachi Steak & Shrimp",
    caption: "Tender seared steak and shrimp with charred vegetables.",
    span: "",
  },
  {
    src: "/home/category-nigiri-sashimi.webp",
    title: "Nigiri & Sashimi",
    caption: "Hand-pressed nigiri and fresh rice-free sashimi (+$1 per 2 pcs).",
    span: "",
  },
  {
    src: "/home/category-appetizers.webp",
    title: "Hot Starters",
    caption: "Pan-fried beef dumplings, golden shrimp tempura, and sea-salted edamame.",
    span: "",
  },
  {
    src: "/home/category-noodles-rice-dessert.webp",
    title: "Yakisoba & Fried Rice",
    caption: "Savory wok-tossed noodles and golden hibachi fried rice.",
    span: "md:col-span-2",
  },
];

export default function ChristiansburgPage() {
  useScrollReveal();
  const today = getTodayWeekdayET();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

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
    <div className="overflow-x-clip bg-[#eaf8fb] text-ocean-950">
      {/* 1. CHRISTIANSBURG HERO */}
      <section className="ocean-hero relative isolate overflow-x-clip">
        <div className="wave-field" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[0.98fr_1.02fr] lg:py-16">
          <div className="relative z-10">
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 rounded-full border border-ocean-900/12 bg-white/85 px-3.5 py-1.5 text-xs font-black text-ocean-800 transition hover:bg-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Switch Location
              </Link>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-coral px-3.5 py-1.5 text-xs font-black uppercase tracking-[0.16em] text-white shadow-md shadow-coral/25">
                <Sparkles className="h-3.5 w-3.5" />
                AYCE &amp; À La Carte
              </span>
            </div>

            <h1 className="font-serif text-[clamp(2.8rem,5.8vw,5rem)] font-black leading-[1.04] tracking-[-0.035em] text-ocean-950">
              Ocean Samurai
              <span className="block text-ocean-600">Christiansburg.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base font-semibold leading-relaxed text-ocean-800 sm:text-lg">
              All-You-Can-Eat Japanese sushi &amp; hibachi (Lunch {LUNCH_AYCE.adultPrice} / Dinner {DINNER_AYCE.adultPrice}) plus full à la carte dining and fast pickup.
            </p>

            <div className="mt-4 space-y-1.5 text-sm font-bold text-ocean-900">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-cyan-700" />
                {store.address}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-cyan-700" />
                <a href={store.callUrl} className="hover:underline">
                  {store.phone}
                </a>
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                size="lg"
                className="h-13 gap-2 whitespace-nowrap rounded-full bg-ocean-900 px-7 text-base text-white hover:bg-ocean-800"
                asChild
              >
                <a href={store.orderUrl} target="_blank" rel="noopener noreferrer">
                  <ShoppingBag className="h-4 w-4" />
                  Order Christiansburg
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-13 whitespace-nowrap rounded-full border-ocean-700/20 bg-white/85 px-7 text-base text-ocean-900 hover:bg-white"
                asChild
              >
                <Link to={store.menuPath}>View Full Menu</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-13 whitespace-nowrap rounded-full border-ocean-700/20 bg-white/85 px-7 text-base text-ocean-900 hover:bg-white"
                asChild
              >
                <Link to="/guide">AYCE Rules</Link>
              </Button>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <SpotlightCard className="rounded-3xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur">
                <Clock className="h-5 w-5 text-cyan-600" />
                <p className="mt-2.5 text-sm font-black text-ocean-950">Lunch {LUNCH_AYCE.adultPrice}</p>
                <p className="mt-0.5 text-xs font-semibold text-ocean-700">Mon–Fri, 11AM–3PM</p>
              </SpotlightCard>
              <SpotlightCard className="rounded-3xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur">
                <ShipWheel className="h-5 w-5 text-cyan-600" />
                <p className="mt-2.5 text-sm font-black text-ocean-950">Dinner {DINNER_AYCE.adultPrice}</p>
                <p className="mt-0.5 text-xs font-semibold text-ocean-700">Nights &amp; Weekends</p>
              </SpotlightCard>
              <SpotlightCard className="rounded-3xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur">
                <CheckCircle2 className="h-5 w-5 text-cyan-600" />
                <p className="mt-2.5 text-sm font-black text-ocean-950">Over 90 Items</p>
                <p className="mt-0.5 text-xs font-semibold text-ocean-700">Made fresh to order</p>
              </SpotlightCard>
            </div>
          </div>

          <div className="relative isolate min-h-[380px] lg:min-h-[540px]">
            <div className="pointer-events-none absolute inset-x-4 bottom-2 top-8 -z-10 rounded-[3rem] bg-ocean-900/15 blur-3xl" />
            <img
              src={store.heroImage}
              alt="Ocean Samurai Christiansburg sushi and hibachi dining table"
              fetchPriority="high"
              className="hero-food-float relative z-0 h-full min-h-[380px] w-full rounded-[2.5rem] object-cover shadow-2xl shadow-ocean-900/25 ring-1 ring-white/80 lg:absolute lg:inset-0"
            />
          </div>
        </div>
      </section>

      {/* 2. CHRISTIANSBURG AYCE PRICING */}
      <section className="relative overflow-x-clip bg-[#d8f4fa] px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="rv mx-auto max-w-2xl text-center">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-700">
              Christiansburg AYCE Pricing
            </p>
            <h2 className="mt-2 font-serif text-4xl font-black tracking-tight text-ocean-950 sm:text-5xl">
              One price. Unlimited favorites.
            </h2>
            <p className="mt-3 text-sm font-semibold text-ocean-800 sm:text-base">
              Up to 4 regular items + 4 orders of sashimi or nigiri per person per round · 100-minute dining limit.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <SpotlightCard className="rv flex flex-col justify-between rounded-[2rem] border border-white/80 bg-white/95 p-7 shadow-xl shadow-ocean-900/10">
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
                <p className="mt-5 border-t border-ocean-900/10 pt-4 text-xs font-semibold text-ocean-700">
                  {LUNCH_AYCE.disclaimer} Roll add-ons +$1/roll &middot; Sashimi +$1/2 pcs.
                </p>
              </div>
              <Button
                variant="outline"
                className="mt-6 w-full rounded-full border-ocean-700/20 text-ocean-900 hover:bg-cyan-50"
                asChild
              >
                <Link to={store.menuPath}>Browse Christiansburg Menu</Link>
              </Button>
            </SpotlightCard>

            <SpotlightCard className="rv d1 flex flex-col justify-between rounded-[2rem] bg-ocean-950 p-7 text-white shadow-2xl shadow-ocean-900/20">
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
                <p className="mt-5 border-t border-white/12 pt-4 text-xs font-semibold text-cyan-100/80">
                  {DINNER_AYCE.disclaimer}
                </p>
              </div>
              <Button
                className="mt-6 w-full rounded-full bg-white text-ocean-950 hover:bg-cyan-50"
                asChild
              >
                <Link to="/guide">Read Full AYCE Rules</Link>
              </Button>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* 3. BROWSE BY CRAVING */}
      <section className="bg-white px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="rv mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-700">Menu</p>
              <h2 className="mt-2 font-serif text-4xl font-black text-ocean-950 sm:text-5xl">
                Browse by craving.
              </h2>
            </div>
            <Button
              variant="outline"
              className="w-fit rounded-full border-ocean-700/20 px-6 text-ocean-900 hover:bg-cyan-50"
              asChild
            >
              <Link to={store.menuPath}>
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
                  className="absolute inset-0 z-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 z-[1] bg-gradient-to-t from-ocean-950/92 via-ocean-950/30 to-transparent" />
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

      {/* 4. GALLERY MOSAIC */}
      <section className="bg-[#f6fcfd] px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rv mb-10 text-center">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-700">
              Click Any Photo to Enlarge
            </p>
            <h2 className="mt-2 font-serif text-4xl font-black text-ocean-950 sm:text-5xl">
              Fresh from our Christiansburg kitchen.
            </h2>
          </div>

          <div className="grid auto-rows-[200px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[220px] md:grid-cols-4">
            {GALLERY_ITEMS.map((photo, index) => (
              <button
                key={photo.title}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className={`rv mosaic-tile group relative text-left ${photo.span}`}
              >
                <img src={photo.src} alt={photo.title} loading="lazy" className="relative z-0 h-full w-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-ocean-950/90 via-ocean-950/30 to-transparent p-4">
                  <p className="text-base font-black text-white">{photo.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CHRISTIANSBURG HOURS, MAP & SOCIAL */}
      <section className="bg-white px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-2">
          <div className="rv rounded-[2rem] border border-ocean-900/10 bg-[#f6fcfd] p-6 sm:p-8">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-700">Visit Christiansburg</p>
            <h2 className="mt-2 font-serif text-3xl font-black text-ocean-950 sm:text-4xl">
              Store Hours &amp; Contact
            </h2>
            <p className="mt-3 flex items-start gap-2 text-sm font-bold text-ocean-800">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700" />
              {store.address}
            </p>

            <div className="mt-5 divide-y divide-ocean-900/10 text-sm">
              {store.hours?.map((h) => {
                const isToday = h.day === today;
                const isClosed = h.time === "Closed";
                return (
                  <div
                    key={h.day}
                    className={cn(
                      "grid grid-cols-[96px_1fr] items-baseline gap-3 py-2",
                      isToday && "font-black text-ocean-950"
                    )}
                  >
                    <span className={cn("flex items-center gap-1.5", !isToday && "font-bold text-ocean-700")}>
                      {h.day}
                      {isToday && <span className="h-2 w-2 rounded-full bg-coral" />}
                    </span>
                    <span
                      className={cn(
                        "text-right",
                        isClosed ? "font-bold text-coral" : isToday ? "text-cyan-700" : "font-semibold text-ocean-900"
                      )}
                    >
                      {h.time}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button className="gap-2 rounded-full bg-ocean-900 text-white hover:bg-ocean-800" asChild>
                <a href={store.orderUrl} target="_blank" rel="noopener noreferrer">
                  <ShoppingBag className="h-4 w-4" />
                  Order Online
                </a>
              </Button>
              <Button variant="outline" className="gap-2 rounded-full border-ocean-700/20 text-ocean-900" asChild>
                <a href={store.mapUrl} target="_blank" rel="noopener noreferrer">
                  <Navigation className="h-4 w-4" />
                  Directions
                </a>
              </Button>
              <Button variant="secondary" className="gap-2 rounded-full bg-cyan-50 text-ocean-900" asChild>
                <a href={store.callUrl}>
                  <Phone className="h-4 w-4" />
                  Call
                </a>
              </Button>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5 border-t border-ocean-900/10 pt-5">
              <a
                href={store.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-ocean-900/12 bg-white px-4 text-xs font-bold text-ocean-900 hover:bg-cyan-50"
              >
                <Instagram className="h-4 w-4 text-cyan-700" />
                Christiansburg IG
              </a>
              <a
                href={store.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-ocean-900/12 bg-white px-4 text-xs font-bold text-ocean-900 hover:bg-cyan-50"
              >
                <Facebook className="h-4 w-4 text-cyan-700" />
                Christiansburg FB
              </a>
            </div>
          </div>

          <div className="rv d1 space-y-5">
            <div className="overflow-hidden rounded-[2rem] border border-ocean-900/10 bg-white shadow-xl shadow-ocean-900/8">
              <iframe
                title="Ocean Samurai Christiansburg Map"
                src={store.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-96 w-full border-0"
              />
            </div>

            <div className="flex flex-col gap-4 rounded-[1.75rem] bg-[#d8f4fa] p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-cyan-700">
                  <Users className="h-4 w-4" />
                  Now Hiring in Christiansburg
                </p>
                <p className="mt-1 text-lg font-black text-ocean-950">Join our local hospitality team.</p>
              </div>
              <Button variant="outline" className="w-fit rounded-full border-ocean-700/20 bg-white text-ocean-900" asChild>
                <Link to="/hiring">Apply Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={GALLERY_ITEMS[lightboxIndex].title}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-ocean-950/95 p-5 backdrop-blur-md"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            aria-label="Close gallery"
            onClick={() => setLightboxIndex(null)}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20"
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
            className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20 sm:left-8"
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
            className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20 sm:right-8"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
