import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Facebook,
  Info,
  Instagram,
  MapPin,
  Navigation,
  Phone,
  ShipWheel,
  ShoppingBag,
  Users,
  Utensils,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/SpotlightCard";
import { STORES, getTodayWeekdayET } from "@/lib/stores";
import { useScrollReveal } from "@/lib/useReveal";
import { cn } from "@/lib/utils";

const store = STORES.blacksburg;

const MENU_CATEGORIES = [
  {
    name: "Sushi & Specialty Rolls",
    note: "Classic favorites, house specialty rolls, sauces, crunch, and fresh toppings.",
    to: "/menu?store=blacksburg&category=Special%20Rolls",
    image: "/home/category-sushi-rolls.webp",
  },
  {
    name: "Nigiri & Sashimi",
    note: "Fresh raw and cooked cuts prepared to order at the Blacksburg sushi bar.",
    to: "/menu?store=blacksburg&category=Nigiri",
    image: "/home/category-nigiri-sashimi.webp",
  },
  {
    name: "Hibachi & Teriyaki",
    note: "Steak, chicken, shrimp, vegetables, Chicken Katsu, rice, and sauces.",
    to: "/menu?store=blacksburg&category=Hibachi",
    image: "/home/category-hibachi-teriyaki.webp",
  },
  {
    name: "Appetizers & Salads",
    note: "Tempura, beef & shrimp dumplings, crab rangoon, takoyaki, and salads.",
    to: "/menu?store=blacksburg&category=Appetizers",
    image: "/home/category-appetizers.webp",
  },
  {
    name: "Noodles, Rice & Dessert",
    note: "Yakisoba, beef/shrimp/chicken/veg fried rice, and Hershey's ice cream.",
    to: "/menu?store=blacksburg&category=Rice",
    image: "/home/category-noodles-rice-dessert.webp",
  },
];

const GALLERY_ITEMS = [
  {
    src: "/home/category-sushi-rolls.webp",
    title: "House Specialty Rolls",
    caption: "Fresh salmon, avocado, tempura crunch, and signature house glazes.",
    span: "md:col-span-2 md:row-span-2",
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
    caption: "Hand-pressed nigiri and fresh rice-free sashimi.",
    span: "",
  },
  {
    src: "/home/category-appetizers.webp",
    title: "Izakaya Appetizers",
    caption: "Pan-fried beef dumplings, golden shrimp tempura, and salted edamame.",
    span: "",
  },
  {
    src: "/home/category-noodles-rice-dessert.webp",
    title: "Yakisoba & Fried Rice",
    caption: "Savory wok-tossed noodles and golden hibachi fried rice.",
    span: "",
  },
  {
    src: "/home/ayce-spread.webp",
    title: "Dine-In & Group Spreads",
    caption: "Order your favorite rolls, appetizers, and hibachi plates for dine-in or pickup.",
    span: "md:col-span-2",
  },
];

export default function BlacksburgPage() {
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
      {/* 1. BLACKSBURG HERO */}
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
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ocean-900 px-3.5 py-1.5 text-xs font-black uppercase tracking-[0.16em] text-white">
                <Utensils className="h-3.5 w-3.5" />
                À La Carte &amp; Pickup
              </span>
            </div>

            <h1 className="font-serif text-[clamp(2.8rem,5.8vw,5rem)] font-black leading-[1.04] tracking-[-0.035em] text-ocean-950">
              Ocean Samurai
              <span className="block text-ocean-600">Blacksburg.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base font-semibold leading-relaxed text-ocean-800 sm:text-lg">
              Fresh made-to-order sushi rolls, nigiri, sashimi, hibachi plates, yakisoba, and fast online pickup near Virginia Tech.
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
                  Order Blacksburg
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-13 whitespace-nowrap rounded-full border-ocean-700/20 bg-white/85 px-7 text-base text-ocean-900 hover:bg-white"
                asChild
              >
                <Link to={store.menuPath}>Browse Menu</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-13 gap-2 whitespace-nowrap rounded-full border-ocean-700/20 bg-white/85 px-7 text-base text-ocean-900 hover:bg-white"
                asChild
              >
                <a href={store.mapUrl} target="_blank" rel="noopener noreferrer">
                  <Navigation className="h-4 w-4" />
                  Directions
                </a>
              </Button>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <SpotlightCard className="rounded-3xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur">
                <ShipWheel className="h-5 w-5 text-cyan-600" />
                <p className="mt-2.5 text-sm font-black text-ocean-950">Fresh Sushi Bar</p>
                <p className="mt-0.5 text-xs font-semibold text-ocean-700">Rolls, nigiri &amp; sashimi</p>
              </SpotlightCard>
              <SpotlightCard className="rounded-3xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur">
                <CheckCircle2 className="h-5 w-5 text-cyan-600" />
                <p className="mt-2.5 text-sm font-black text-ocean-950">Hibachi &amp; Wok</p>
                <p className="mt-0.5 text-xs font-semibold text-ocean-700">Steak, chicken &amp; noodles</p>
              </SpotlightCard>
              <SpotlightCard className="rounded-3xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur">
                <ShoppingBag className="h-5 w-5 text-cyan-600" />
                <p className="mt-2.5 text-sm font-black text-ocean-950">Fast Pickup</p>
                <p className="mt-0.5 text-xs font-semibold text-ocean-700">Order online anytime</p>
              </SpotlightCard>
            </div>
          </div>

          <div className="relative isolate min-h-[380px] lg:min-h-[540px]">
            <div className="pointer-events-none absolute inset-x-4 bottom-2 top-8 -z-10 rounded-[3rem] bg-ocean-900/15 blur-3xl" />
            <img
              src={store.heroImage}
              alt="Ocean Samurai Blacksburg fresh specialty sushi rolls"
              fetchPriority="high"
              className="hero-food-float relative z-0 h-full min-h-[380px] w-full rounded-[2.5rem] object-cover shadow-2xl shadow-ocean-900/25 ring-1 ring-white/80 lg:absolute lg:inset-0"
            />
          </div>
        </div>
      </section>

      {/* 2. BLACKSBURG DINING FORMAT NOTICE */}
      <section className="bg-ocean-950 px-5 py-8 text-white sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" />
            <div>
              <p className="text-sm font-black text-white">
                Blacksburg Dining Format: Full À La Carte Dine-In &amp; Online Pickup
              </p>
              <p className="mt-0.5 text-xs font-semibold text-cyan-100/80">
                All-You-Can-Eat is temporarily unavailable at our Blacksburg location. Looking for AYCE? Our nearby Christiansburg location offers Lunch ($17.99) &amp; Dinner ($25.99) AYCE.
              </p>
            </div>
          </div>
          <Link
            to="/locations/christiansburg"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-black text-cyan-200 transition hover:bg-white/20 hover:text-white"
          >
            View Christiansburg AYCE
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* 3. BROWSE BY CRAVING */}
      <section className="bg-white px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="rv mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-700">Blacksburg Menu</p>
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
                Full Menu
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
              Fresh from our Blacksburg sushi bar.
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

      {/* 5. BLACKSBURG HOURS, MAP & SOCIAL */}
      <section className="bg-white px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-2">
          <div className="rv rounded-[2rem] border border-ocean-900/10 bg-[#f6fcfd] p-6 sm:p-8">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-700">Visit Blacksburg</p>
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
                Blacksburg IG
              </a>
              <a
                href={store.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-ocean-900/12 bg-white px-4 text-xs font-bold text-ocean-900 hover:bg-cyan-50"
              >
                <Facebook className="h-4 w-4 text-cyan-700" />
                Blacksburg FB
              </a>
            </div>
          </div>

          <div className="rv d1 space-y-5">
            <div className="overflow-hidden rounded-[2rem] border border-ocean-900/10 bg-white shadow-xl shadow-ocean-900/8">
              <iframe
                title="Ocean Samurai Blacksburg Map"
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
                  Now Hiring in Blacksburg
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
