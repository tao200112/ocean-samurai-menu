import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { OrderLocationMenu } from "@/components/OrderLocationMenu";
import { AYCE_SUMMARY, DINNER_AYCE, LUNCH_AYCE } from "@/lib/ayceConfig";
import { useScrollReveal } from "@/lib/useReveal";

const HERO_AUDIENCES = ["Family", "Friends", "Game Day", "Date Night"] as const;

const MENU_CATEGORIES = [
  {
    name: "Specialty Rolls",
    note: "House creations with tempura crunch, fresh toppings, and signature sauces.",
    to: "/menu?category=Special%20Rolls",
    image: "/home/category-sushi-rolls.webp",
  },
  {
    name: "Nigiri & Sashimi",
    note: "Hand-pressed nigiri and fresh rice-free sashimi (+$1 per 2 pcs).",
    to: "/menu?category=Nigiri",
    image: "/home/category-nigiri-sashimi.webp",
  },
  {
    name: "Hibachi & Teriyaki",
    note: "Seared steak, chicken, shrimp, vegetables, and crispy Chicken Katsu.",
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
    note: "Yakisoba, wok-tossed fried rice varieties, and Hershey's ice cream.",
    to: "/menu?category=Rice",
    image: "/home/category-noodles-rice-dessert.webp",
  },
];

const GALLERY_ITEMS = [
  {
    src: "/home/ayce-spread.webp",
    title: "All-You-Can-Eat Feast",
    caption: "Sushi rolls, nigiri, hibachi steak, fried rice, and appetizers made to order.",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/menu/rolls/rainbow-roll.jpg",
    title: "Rainbow Roll",
    caption: "Crab salad, avocado, and cucumber draped with salmon, tuna, white fish, and avocado.",
    span: "",
  },
  {
    src: "/menu/hibachi/hibachi-steak.jpg",
    title: "Hibachi Steak",
    caption: "Tender seared steak with zucchini, onion, broccoli, carrot, and savory house sauce.",
    span: "",
  },
  {
    src: "/menu/rolls/ocean-samurai-roll.jpg",
    title: "Ocean Sam Roll",
    caption: "Shrimp tempura, cream cheese, avocado, crab tempura, spicy mayo, eel sauce & tobiko.",
    span: "",
  },
  {
    src: "/menu/sashimi/tuna-sashimi.jpg",
    title: "Fresh Tuna Sashimi",
    caption: "Clean, ruby-red tuna sliced fresh at the sushi bar (+$1 per 2 pieces).",
    span: "",
  },
  {
    src: "/menu/rolls/volcano-roll.jpg",
    title: "Volcano Roll",
    caption: "Deep-fried salmon, cream cheese, and avocado topped with spicy mayo & sriracha.",
    span: "md:col-span-2",
  },
  {
    src: "/menu/appetizers/shrimp-tempura.jpg",
    title: "Shrimp Tempura",
    caption: "Lightly battered crisp shrimp tempura served hot with dipping sauce.",
    span: "",
  },
  {
    src: "/menu/rice/beef-fried-rice.jpg",
    title: "Beef Fried Rice",
    caption: "Wok-tossed Japanese fried rice with seared beef, golden egg, and green onion.",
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
      }, 360);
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
    <div className="bg-obsidian text-ivory">
      {/* 1. FULL-BLEED EDITORIAL HERO */}
      <section className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pt-24 pb-20 text-center sm:px-8">
        <img
          src="/home/hero-ocean-samurai.webp"
          alt="Ocean Samurai sushi, sashimi, rolls, and hibachi spread"
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full scale-[1.02] object-cover object-center brightness-[0.42] contrast-[1.06]"
        />
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 75% 65% at 50% 42%, rgba(9,13,17,0.22) 0%, rgba(9,13,17,0.78) 72%, rgba(9,13,17,0.96) 100%), linear-gradient(180deg, rgba(9,13,17,0.45) 0%, transparent 28%, rgba(9,13,17,0.98) 100%)",
          }}
        />

        <div className="mx-auto max-w-4xl">
          <p className="editorial-eyebrow flex items-center justify-center gap-2.5 text-[11px] sm:text-[13px]">
            <span>Dine With Us</span>
            <span className="text-gold/60">&middot;</span>
            <span
              className="inline-block min-w-[7.2rem] text-left text-gold-light transition-all duration-400"
              style={{
                opacity: audienceVisible ? 1 : 0,
                transform: audienceVisible ? "translateY(0)" : "translateY(6px)",
              }}
            >
              {HERO_AUDIENCES[audienceIndex]}
            </span>
          </p>

          <h1
            className="mt-5 font-serif text-[clamp(3.4rem,9.5vw,7.8rem)] font-medium leading-[1.02] tracking-[0.01em] text-ivory"
            style={{ textShadow: "0 4px 40px rgba(0, 0, 0, 0.55)" }}
          >
            All You <em className="italic text-gold-light">Can</em> Eat
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base font-light leading-relaxed text-ivory-soft/90 sm:text-lg">
            Bring your family and friends for freshly made-to-order Japanese hibachi, sushi, sashimi, and signature rolls — crafted in Christiansburg &amp; Blacksburg since {AYCE_SUMMARY.sinceYear}.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <OrderLocationMenu label="Order Now" menuAlign="center" fullWidth className="sm:w-auto" />
            <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
              <Link to="/menu">View Menu</Link>
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#about"
          aria-label="Scroll to About Ocean Samurai"
          className="absolute bottom-7 left-1/2 flex h-10 w-6 -translate-x-1/2 justify-center rounded-full border border-gold/45 pt-2 transition hover:border-gold-light"
        >
          <span className="scroll-cue-dot h-2 w-1 rounded-full bg-gold-light" />
        </a>
      </section>

      {/* 2. ABOUT SECTION — OVERLAPPING COLLAGE + KEY STATS */}
      <section id="about" className="px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto grid max-w-[1200px] items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
          {/* Photo Collage with Gold L-Bracket */}
          <div className="rv photo-l-frame relative mx-auto w-full max-w-[520px] pb-14 sm:pb-20">
            <img
              src="/home/ayce-spread.webp"
              alt="Fresh sushi, nigiri, and hibachi plates at Ocean Samurai"
              loading="lazy"
              className="w-[84%] rounded-[10px] object-cover shadow-[0_30px_60px_rgba(0,0,0,0.6)] ring-1 ring-gold/18"
            />
            <img
              src="/home/category-sushi-rolls.webp"
              alt="Signature sushi rolls crafted to order"
              loading="lazy"
              className="absolute bottom-0 right-0 w-[54%] rounded-[10px] border-[6px] border-obsidian object-cover shadow-[0_28px_56px_rgba(0,0,0,0.65)] ring-1 ring-gold/20"
            />
          </div>

          {/* Copy + 3-Stat Bar */}
          <div className="rv d1">
            <p className="editorial-eyebrow">About Ocean Samurai</p>
            <h2 className="mt-4 font-serif text-[clamp(2.3rem,5vw,3.7rem)] font-medium leading-[1.08] tracking-[0.01em] text-ivory">
              From the Grill. To the <em className="italic text-gold-light">Roll.</em>
            </h2>
            <div className="gold-rule-left mt-6" />

            <p className="mt-7 text-[16px] font-light leading-[1.78] text-ivory-soft">
              Ocean Samurai brings together the heat of the hibachi griddle and the precision of the sushi bar under one welcoming roof. Every roll, nigiri, appetizer, and entree is prepared fresh when you order — never sitting on a buffet line.
            </p>
            <p className="mt-4 text-[16px] font-light leading-[1.78] text-muted-foreground">
              Enjoy straightforward All-You-Can-Eat dining in Christiansburg with weekday Lunch and evening/weekend Dinner pricing, or order à la carte and convenient online pickup from both Christiansburg and Blacksburg.
            </p>

            <div className="mt-9 grid grid-cols-3 divide-x divide-gold/20 border-y border-gold/18 py-6">
              <div className="pr-4">
                <p className="font-serif text-3xl font-medium text-gold-light sm:text-4xl">
                  {LUNCH_AYCE.adultPrice}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  Lunch · Mon–Fri
                </p>
              </div>
              <div className="px-4">
                <p className="font-serif text-3xl font-medium text-gold-light sm:text-4xl">
                  {DINNER_AYCE.adultPrice}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  Dinner · Nights &amp; Wknd
                </p>
              </div>
              <div className="pl-4">
                <p className="font-serif text-3xl font-medium text-gold-light sm:text-4xl">90+</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  Fresh Items
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ONE PRICE. UNLIMITED FAVORITES — 3-COLUMN PRICING BAND */}
      <section
        id="pricing"
        className="px-5 py-24 sm:px-8 lg:py-32"
        style={{
          background:
            "linear-gradient(180deg, #090d11 0%, #0e151d 18%, #0e151d 82%, #090d11 100%)",
        }}
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="rv text-center">
            <p className="editorial-eyebrow">All You Can Eat &amp; Take Out</p>
            <h2 className="mt-3 font-serif text-[clamp(2.3rem,5vw,3.75rem)] font-medium leading-[1.1] text-ivory">
              One Price. Unlimited <em className="italic text-gold-light">Favorites.</em>
            </h2>
            <div className="gold-rule mx-auto mt-5" />
            <p className="mx-auto mt-5 max-w-xl text-sm font-light leading-relaxed text-muted-foreground sm:text-base">
              All-You-Can-Eat is served at our Christiansburg location. Blacksburg offers regular à la carte dining and online ordering while AYCE is temporarily unavailable.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {/* Card 1: LUNCH AYCE */}
            <article className="rv editorial-pcard flex flex-col justify-between p-8 sm:p-9">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-gold">{LUNCH_AYCE.eyebrow}</p>
                <h3 className="mt-2 font-serif text-[42px] font-medium leading-none text-ivory">
                  {LUNCH_AYCE.title}
                </h3>
                <p className="mt-2 text-xs tracking-[0.12em] text-muted-foreground">
                  {LUNCH_AYCE.schedule}
                </p>

                <div className="mt-7 space-y-4">
                  {LUNCH_AYCE.brackets.map((row) => (
                    <div key={row.label} className="flex items-baseline">
                      <span className="text-sm font-normal text-ivory-soft">{row.label}</span>
                      <span className="dotted-leader" />
                      <span className="font-serif text-[28px] font-medium leading-none text-gold-light">
                        {row.price}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-6 border-t border-gold/15 pt-4 text-xs leading-relaxed text-muted-foreground">
                  {LUNCH_AYCE.disclaimer} Roll add-ons +$1 per roll &middot; Sashimi +$1 per 2 pieces.
                </p>
              </div>

              <div className="mt-8">
                <Button variant="outline" className="w-full" asChild>
                  <Link to="/menu">Browse Menu</Link>
                </Button>
              </div>
            </article>

            {/* Card 2: DINNER AYCE (FEATURED) */}
            <article className="rv d1 editorial-pcard editorial-pcard-feature flex flex-col justify-between p-8 sm:p-9">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-gold-light">
                    {DINNER_AYCE.eyebrow}
                  </p>
                  <span className="rounded-[2px] border border-gold/45 bg-gold/12 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-gold-light">
                    Most Popular
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-[42px] font-medium leading-none text-ivory">
                  {DINNER_AYCE.title}
                </h3>
                <p className="mt-2 text-xs tracking-[0.12em] text-muted-foreground">
                  {DINNER_AYCE.schedule}
                </p>

                <div className="mt-7 space-y-4">
                  {DINNER_AYCE.brackets.map((row) => (
                    <div key={row.label} className="flex items-baseline">
                      <span className="text-sm font-normal text-ivory">{row.label}</span>
                      <span className="dotted-leader" />
                      <span className="font-serif text-[28px] font-medium leading-none text-gold-light">
                        {row.price}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-6 border-t border-gold/20 pt-4 text-xs leading-relaxed text-ivory-soft/80">
                  {DINNER_AYCE.disclaimer} Up to 4 regular items + 4 sashimi/nigiri orders per person per round.
                </p>
              </div>

              <div className="mt-8">
                <Button className="w-full" asChild>
                  <Link to="/guide">AYCE Rules &amp; Guide</Link>
                </Button>
              </div>
            </article>

            {/* Card 3: TAKE OUT / ONLINE ORDER */}
            <article className="rv d2 editorial-pcard flex flex-col justify-between p-8 sm:p-9">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-gold">To Go</p>
                <h3 className="mt-2 font-serif text-[42px] font-medium leading-none text-ivory">
                  Take Out
                </h3>
                <p className="mt-2 text-xs tracking-[0.12em] text-muted-foreground">
                  Christiansburg &amp; Blacksburg Pickup
                </p>

                <div className="mt-6 overflow-hidden rounded-[8px] border border-gold/18">
                  <img
                    src="/home/location-order-table.webp"
                    alt="Ocean Samurai sushi and hibachi takeout platter"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>

                <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                  Order sushi rolls, sashimi, hibachi plates, yakisoba, and fried rice fresh for fast pickup at either New River Valley store.
                </p>
              </div>

              <div className="mt-7 grid gap-2.5">
                <OrderLocationMenu label="Order Online" fullWidth compact menuAlign="center" />
                <Button variant="outline" size="sm" className="h-10 w-full" asChild>
                  <Link to="/locations">Locations &amp; Hours</Link>
                </Button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. MENU CATEGORIES */}
      <section className="px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="rv mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="editorial-eyebrow">Explore the Menu</p>
              <h2 className="mt-3 font-serif text-[clamp(2.2rem,4.6vw,3.4rem)] font-medium leading-[1.08] text-ivory">
                Crafted for Every <em className="italic text-gold-light">Craving.</em>
              </h2>
              <div className="gold-rule-left mt-5" />
            </div>
            <Button variant="outline" asChild>
              <Link to="/menu">
                Full Menu
                <ArrowRight className="ml-2 h-3.5 w-3.5" />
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
                    ? "rv mosaic-tile group relative flex min-h-[20rem] flex-col justify-end p-6 sm:col-span-2 lg:col-span-2 lg:row-span-2"
                    : "rv mosaic-tile group relative flex min-h-[16.5rem] flex-col justify-end p-5 lg:col-span-2"
                }
              >
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover brightness-[0.72]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-transparent" />
                <div className="relative z-10">
                  <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold-light">
                    0{index + 1}
                  </span>
                  <h3 className="mt-1.5 font-serif text-2xl font-medium text-ivory group-hover:text-gold-light">
                    {item.name}
                  </h3>
                  <p className="mt-2 max-w-sm text-xs font-light leading-relaxed text-ivory-soft/85">
                    {item.note}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. GALLERY MOSAIC WITH FULLSCREEN LIGHTBOX */}
      <section
        id="gallery"
        className="px-5 py-24 sm:px-8"
        style={{
          background:
            "linear-gradient(180deg, #090d11 0%, #0d141c 22%, #0d141c 80%, #090d11 100%)",
        }}
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="rv mb-12 text-center">
            <p className="editorial-eyebrow">From Our Kitchen &amp; Sushi Bar</p>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,4.6vw,3.5rem)] font-medium leading-[1.1] text-ivory">
              A Taste of <em className="italic text-gold-light">Ocean Samurai</em>
            </h2>
            <div className="gold-rule mx-auto mt-5" />
          </div>

          <div className="grid auto-rows-[210px] grid-cols-1 gap-3.5 sm:grid-cols-2 md:auto-rows-[235px] md:grid-cols-4">
            {GALLERY_ITEMS.map((photo, index) => (
              <button
                key={photo.title}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className={`rv mosaic-tile group relative text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold ${photo.span}`}
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian/90 via-obsidian/35 to-transparent p-4 opacity-90 transition-opacity group-hover:opacity-100">
                  <p className="font-serif text-lg font-medium text-ivory">{photo.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CAREERS & LOCATIONS INVITATION */}
      <section className="px-5 py-20 sm:px-8">
        <div className="rv editorial-pcard mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-11">
          <div>
            <p className="editorial-eyebrow">Careers at Ocean Samurai</p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-ivory sm:text-4xl">
              Join Our Hospitality Team
            </h2>
            <p className="mt-2 max-w-xl text-sm font-light leading-relaxed text-muted-foreground">
              Now hiring servers, hosts, kitchen chefs, and sushi bar support across Christiansburg and Blacksburg.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/hiring">
                View Openings
                <ArrowRight className="ml-2 h-3.5 w-3.5" />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/locations">Visit Us</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FULLSCREEN GALLERY LIGHTBOX */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={GALLERY_ITEMS[lightboxIndex].title}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#040608]/95 p-5 backdrop-blur-md"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            aria-label="Close gallery"
            onClick={() => setLightboxIndex(null)}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-obsidian/80 text-ivory transition hover:border-gold-light hover:text-gold-light"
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
            className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-obsidian/80 text-ivory transition hover:border-gold-light hover:text-gold-light sm:left-8"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            className="max-w-4xl text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={GALLERY_ITEMS[lightboxIndex].src}
              alt={GALLERY_ITEMS[lightboxIndex].title}
              className="max-h-[74vh] w-auto rounded-[10px] border border-gold/25 object-contain shadow-[0_32px_90px_rgba(0,0,0,0.8)]"
            />
            <h3 className="mt-5 font-serif text-2xl font-medium text-gold-light">
              {GALLERY_ITEMS[lightboxIndex].title}
            </h3>
            <p className="mt-1.5 text-sm font-light text-ivory-soft/85">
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
            className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-obsidian/80 text-ivory transition hover:border-gold-light hover:text-gold-light sm:right-8"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
