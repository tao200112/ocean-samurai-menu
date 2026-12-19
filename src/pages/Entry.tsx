import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  HelpCircle,
  MapPin,
  Navigation,
  Phone,
  Quote,
  ShoppingBag,
  Sparkles,
  Star,
  Users,
  Waves,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/SpotlightCard";
import { STORE_LIST, getTodayHoursLabel, getTodayWeekdayET } from "@/lib/stores";
import { AYCE_SUMMARY } from "@/lib/ayceConfig";
import {
  CUSTOMER_REVIEWS,
  HOMEPAGE_FAQS,
  OCEAN_RAIL_PHOTOS,
} from "@/lib/seo";
import { useScrollReveal } from "@/lib/useReveal";
import { cn } from "@/lib/utils";

export default function EntryPage() {
  useScrollReveal();
  const today = getTodayWeekdayET();
  const [openFaqId, setOpenFaqId] = useState<string | null>(HOMEPAGE_FAQS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="relative isolate overflow-x-clip bg-[#eaf8fb] text-ocean-950">
      {/* 1. 3-STORE ENTRY GATEWAY HERO */}
      <section className="ocean-hero relative isolate overflow-x-clip px-5 pb-16 pt-8 sm:px-8 lg:pb-20 lg:pt-12">
        <div className="wave-field opacity-75" />
        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/85 px-4 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-ocean-800 shadow-sm backdrop-blur">
                <Waves className="h-4 w-4 text-cyan-600" />
                Ocean Samurai &middot; Since {AYCE_SUMMARY.sinceYear}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-coral px-3.5 py-1.5 text-xs font-black uppercase tracking-[0.16em] text-white shadow-md shadow-coral/25">
                <Sparkles className="h-3.5 w-3.5" />
                3 Locations &middot; VA &amp; NC
              </span>
            </div>

            <h1 className="mt-5 font-serif text-4xl font-black leading-[1.06] tracking-[-0.035em] text-ocean-950 sm:text-5xl lg:text-6xl">
              Japanese Hibachi, Sushi &amp; AYCE.{" "}
              <span className="block text-ocean-600">Choose Your Location.</span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base font-semibold leading-relaxed text-ocean-800 sm:text-lg">
              Each Ocean Samurai location has its own dining format and menu. Select your store below to view its dedicated page, menu, pricing, hours, and online ordering.
            </p>
          </div>

          {/* 3 SEPARATE STORE CARDS SIDE BY SIDE */}
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {STORE_LIST.map((store, idx) => {
              const todayHours = getTodayHoursLabel(store);
              const isClosedToday = todayHours === "Closed";
              const isExpress = store.id === "greensboro";

              return (
                <SpotlightCard
                  key={store.id}
                  className={cn(
                    "rv flex flex-col overflow-hidden rounded-[2rem] border shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl",
                    idx === 1 && "d1",
                    idx === 2 && "d2",
                    isExpress
                      ? "border-ocean-900/15 bg-ocean-950 text-white shadow-ocean-900/20"
                      : "border-white/85 bg-white text-ocean-950 shadow-ocean-900/10"
                  )}
                >
                  {/* Store Card Visual */}
                  <Link
                    to={store.seoPath}
                    className="group relative block aspect-[16/10] w-full overflow-hidden bg-ocean-950"
                  >
                    <img
                      src={store.heroImage}
                      alt={store.name}
                      fetchPriority={idx === 0 ? "high" : "auto"}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/75 via-ocean-950/15 to-transparent" />
                    <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          "rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-white shadow-sm",
                          store.badgeTone === "coral"
                            ? "bg-coral"
                            : store.badgeTone === "teal"
                              ? "bg-coral"
                              : "bg-ocean-900"
                        )}
                      >
                        {store.conceptBadge}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 text-white">
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-cyan-200">
                          0{idx + 1} &middot; {store.tagline}
                        </p>
                        <h2 className="font-serif text-3xl font-black leading-tight text-white">
                          {store.cityState}
                        </h2>
                      </div>
                    </div>
                  </Link>

                  {/* Store Address, Hours & Highlights */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="space-y-2">
                        <p
                          className={cn(
                            "flex items-start gap-2 text-sm font-bold leading-snug",
                            isExpress ? "text-cyan-50" : "text-ocean-900"
                          )}
                        >
                          <MapPin
                            className={cn(
                              "mt-0.5 h-4 w-4 shrink-0",
                              isExpress ? "text-cyan-300" : "text-cyan-700"
                            )}
                          />
                          <span>{store.address}</span>
                        </p>

                        {store.phone && store.callUrl && (
                          <p
                            className={cn(
                              "flex items-center gap-2 text-sm font-bold",
                              isExpress ? "text-cyan-100" : "text-ocean-800"
                            )}
                          >
                            <Phone
                              className={cn(
                                "h-4 w-4 shrink-0",
                                isExpress ? "text-cyan-300" : "text-cyan-700"
                              )}
                            />
                            <a href={store.callUrl} className="hover:underline">
                              {store.phone}
                            </a>
                          </p>
                        )}

                        <p
                          className={cn(
                            "flex items-start gap-2 rounded-xl px-3 py-2 text-xs font-bold",
                            isExpress
                              ? "bg-white/8 text-cyan-200"
                              : isClosedToday
                                ? "bg-coral/10 text-coral"
                                : "bg-[#f6fcfd] text-ocean-800"
                          )}
                        >
                          <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          <span>
                            {store.hours ? `${today}: ${todayHours}` : store.scheduleNote}
                          </span>
                        </p>
                      </div>

                      <ul className="mt-5 space-y-2 border-t border-current/10 pt-4">
                        {store.highlights.map((line) => (
                          <li
                            key={line}
                            className={cn(
                              "flex items-start gap-2 text-xs font-semibold leading-relaxed",
                              isExpress ? "text-cyan-50/85" : "text-ocean-700"
                            )}
                          >
                            <CheckCircle2
                              className={cn(
                                "mt-0.5 h-3.5 w-3.5 shrink-0",
                                isExpress ? "text-cyan-300" : "text-cyan-700"
                              )}
                            />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Store Entry Actions */}
                    <div className="mt-6 space-y-2.5">
                      {isExpress && store.orderUrl ? (
                        <>
                          <Button
                            size="lg"
                            className="h-12 w-full gap-2 whitespace-nowrap rounded-full bg-coral text-sm font-black text-white shadow-lg shadow-coral/25 hover:bg-coral/90"
                            asChild
                          >
                            <a href={store.orderUrl} target="_blank" rel="noopener noreferrer">
                              <ShoppingBag className="h-4 w-4" />
                              Order Online
                            </a>
                          </Button>

                          <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-[minmax(0,1fr)_auto]">
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-10 w-full gap-1.5 whitespace-nowrap rounded-full border-white/25 bg-white/8 px-3.5 text-xs font-normal text-cyan-100 hover:bg-white/15"
                              asChild
                            >
                              <Link to={store.seoPath}>
                                Enter {store.shortName}
                                <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-10 w-full gap-1.5 whitespace-nowrap rounded-full border-white/25 bg-white/8 px-3.5 text-xs font-normal text-white hover:bg-white/15"
                              asChild
                            >
                              <a href={store.mapUrl} target="_blank" rel="noopener noreferrer">
                                <Navigation className="h-3.5 w-3.5" />
                                Directions
                              </a>
                            </Button>
                          </div>
                        </>
                      ) : (
                        <>
                          <Button
                            size="lg"
                            className={cn(
                              "h-12 w-full gap-2 whitespace-nowrap rounded-full text-sm font-black",
                              isExpress
                                ? "bg-coral text-white hover:bg-coral/90"
                                : "bg-ocean-900 text-white hover:bg-ocean-800"
                            )}
                            asChild
                          >
                            <Link to={store.seoPath}>
                              Enter {store.shortName}
                              <ArrowRight className="h-4 w-4" />
                            </Link>
                          </Button>

                          <div className="grid grid-cols-2 gap-2">
                            {store.orderUrl ? (
                              <Button
                                variant="outline"
                                size="sm"
                                className={cn(
                                  "h-10 w-full gap-1.5 whitespace-nowrap rounded-full",
                                  isExpress
                                    ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
                                    : "border-ocean-900/15 bg-white text-ocean-900 hover:bg-cyan-50"
                                )}
                                asChild
                              >
                                <a href={store.orderUrl} target="_blank" rel="noopener noreferrer">
                                  <ShoppingBag className="h-3.5 w-3.5" />
                                  Order Online
                                </a>
                              </Button>
                            ) : (
                              <Button
                                variant="outline"
                                size="sm"
                                className="h-10 w-full gap-1.5 whitespace-nowrap rounded-full border-white/25 bg-white/8 text-white hover:bg-white/15"
                                asChild
                              >
                                <Link to="/locations/greensboro#bowl-builder">
                                  <Sparkles className="h-3.5 w-3.5" />
                                  Build Bowl
                                </Link>
                              </Button>
                            )}
                            <Button
                              variant="outline"
                              size="sm"
                              className={cn(
                                "h-10 w-full gap-1.5 whitespace-nowrap rounded-full",
                                isExpress
                                  ? "border-white/25 bg-white/8 text-white hover:bg-white/15"
                                  : "border-ocean-900/15 bg-white text-ocean-900 hover:bg-cyan-50"
                              )}
                              asChild
                            >
                              <a href={store.mapUrl} target="_blank" rel="noopener noreferrer">
                                <Navigation className="h-3.5 w-3.5" />
                                Directions
                              </a>
                            </Button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. TO GO / TAKE OUT — ALL 3 LOCATIONS */}
      <section id="takeout" className="bg-white px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rv flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-700">
                To Go &middot; Take Out &amp; Online Pickup
              </p>
              <h2 className="mt-2 font-serif text-3xl font-black tracking-tight text-ocean-950 sm:text-4xl">
                Christiansburg, Blacksburg &amp; Greensboro Pickup.
              </h2>
            </div>
            <p className="max-w-md text-sm font-semibold leading-relaxed text-ocean-700">
              Skip the wait and order freshly rolled sushi, sashimi, and sizzling hibachi directly from your nearest location.
            </p>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {STORE_LIST.map((store, idx) => {
              const isExpress = store.id === "greensboro";

              return (
                <SpotlightCard
                  key={store.id}
                  className={cn(
                    "rv flex flex-col justify-between rounded-[1.75rem] border p-6 shadow-lg transition hover:shadow-xl",
                    idx === 1 && "d1",
                    idx === 2 && "d2",
                    isExpress
                      ? "border-ocean-900/15 bg-ocean-950 text-white shadow-ocean-900/15"
                      : "border-ocean-900/10 bg-[#f6fcfd] text-ocean-950 shadow-ocean-900/5"
                  )}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={cn(
                          "text-[11px] font-black uppercase tracking-[0.18em]",
                          isExpress ? "text-[#ff9b7d]" : idx === 0 ? "text-coral" : "text-cyan-700"
                        )}
                      >
                        {store.cityState}
                      </span>
                      {store.closedDayLabel && (
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider",
                            isExpress
                              ? "bg-white/12 text-cyan-200"
                              : idx === 0
                                ? "bg-coral/12 text-coral"
                                : "bg-ocean-900/8 text-ocean-800"
                          )}
                        >
                          {store.closedDayLabel}
                        </span>
                      )}
                    </div>

                    <h3
                      className={cn(
                        "mt-2 font-serif text-2xl font-black",
                        isExpress ? "text-white" : "text-ocean-950"
                      )}
                    >
                      {isExpress ? "Ocean Samurai Express Pickup" : `${store.shortName} Pickup`}
                    </h3>

                    <p
                      className={cn(
                        "mt-2 text-xs font-semibold leading-relaxed",
                        isExpress ? "text-cyan-100/85" : "text-ocean-700"
                      )}
                    >
                      {store.address}
                      {store.phone ? ` · ${store.phone}` : ""}
                    </p>

                    <p
                      className={cn(
                        "mt-3 text-xs font-medium leading-relaxed",
                        isExpress ? "text-cyan-50/75" : "text-ocean-800"
                      )}
                    >
                      {isExpress
                        ? "Fast-casual pickup near UNCG for build-your-own Mongolian grill bowls, 10 crispy nori sushi tacos & flame-seared aburi nigiri."
                        : idx === 0
                          ? "Order regular à la carte sushi, rolls, hibachi & appetizers for quick pickup (Lunch & Dinner AYCE is dine-in only)."
                          : "Fast online pickup near Virginia Tech for fresh rolls, sashimi platters, hibachi entrées & appetizers."}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {store.orderUrl ? (
                      <Button
                        size="sm"
                        className={cn(
                          "h-10 flex-1 gap-1.5 whitespace-nowrap rounded-full text-xs font-black text-white",
                          isExpress
                            ? "bg-coral hover:bg-coral/90"
                            : "bg-ocean-900 hover:bg-ocean-800"
                        )}
                        asChild
                      >
                        <a href={store.orderUrl} target="_blank" rel="noopener noreferrer">
                          <ShoppingBag className="h-3.5 w-3.5" />
                          Order {store.shortName}
                        </a>
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        className="h-10 flex-1 gap-1.5 whitespace-nowrap rounded-full bg-coral text-xs font-black text-white hover:bg-coral/90"
                        asChild
                      >
                        <Link to={store.seoPath}>
                          <Sparkles className="h-3.5 w-3.5" />
                          View Express Menu
                        </Link>
                      </Button>
                    )}

                    {store.callUrl && (
                      <Button
                        variant="outline"
                        size="sm"
                        className={cn(
                          "h-10 gap-1.5 whitespace-nowrap rounded-full text-xs font-bold",
                          isExpress
                            ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
                            : "border-ocean-900/15 bg-white text-ocean-900 hover:bg-cyan-50"
                        )}
                        asChild
                      >
                        <a href={store.callUrl}>
                          <Phone className="h-3.5 w-3.5" />
                          Call
                        </a>
                      </Button>
                    )}
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. OUR STORY / BRAND STORY */}
      <section className="bg-[#eaf8fb] px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rv grid items-center gap-8 overflow-hidden rounded-[2.25rem] border border-white/80 bg-white p-6 shadow-xl shadow-ocean-900/8 sm:p-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.22em] text-cyan-700">
                <Waves className="h-4 w-4 text-cyan-600" />
                Our Story &middot; Since {AYCE_SUMMARY.sinceYear}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-black leading-tight tracking-tight text-ocean-950 sm:text-4xl">
                Crafted fresh to order across Virginia &amp; North Carolina.
              </h2>
              <div className="mt-4 space-y-3.5 text-sm font-semibold leading-relaxed text-ocean-800 sm:text-base">
                <p>
                  Founded in {AYCE_SUMMARY.sinceYear}, Ocean Samurai was built around a simple promise: serve vibrant, made-to-order Japanese hibachi, hand-rolled sushi, and fresh-cut sashimi in a welcoming neighborhood dining room.
                </p>
                <p>
                  Across Virginia&apos;s New River Valley, our Blacksburg restaurant brings everyday à la carte sushi and fast pickup near Virginia Tech, while our Christiansburg dining room is a local favorite for Lunch and Dinner All-You-Can-Eat sushi and hibachi.
                </p>
                <p>
                  Now, we&apos;ve brought that same kitchen craft to North Carolina with <span className="font-extrabold text-ocean-950">Ocean Samurai Express</span> at 948B Walker Ave in Greensboro—our fast-casual concept dedicated to customizable Mongolian grill stir-fry bowls, crispy nori sushi tacos, and flame-seared aburi nigiri.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  size="sm"
                  className="h-11 gap-2 rounded-full bg-ocean-900 px-6 text-xs font-black text-white hover:bg-ocean-800"
                  asChild
                >
                  <Link to="/guide">
                    Explore AYCE Guide
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-11 gap-2 rounded-full border-ocean-900/15 bg-[#f6fcfd] px-6 text-xs font-black text-ocean-900 hover:bg-cyan-50"
                  asChild
                >
                  <Link to="/locations">
                    All Hours &amp; Maps
                  </Link>
                </Button>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[1.75rem] bg-ocean-950 shadow-xl shadow-ocean-900/15">
              <img
                src="/home/location-order-table.webp"
                alt="Ocean Samurai freshly prepared sushi and hibachi table spread"
                loading="lazy"
                className="h-72 w-full object-cover sm:h-88 lg:h-[360px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-white">
                <span className="rounded-full bg-white/15 px-3.5 py-1 text-[11px] font-black uppercase tracking-[0.16em] backdrop-blur-md">
                  Blacksburg &middot; Christiansburg &middot; Greensboro
                </span>
                <span className="font-mono text-xs font-bold text-cyan-200">
                  EST. {AYCE_SUMMARY.sinceYear}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OCEAN RAIL GALLERY */}
      <section aria-label="Ocean Rail Photo Gallery" className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="rv flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-700">
                Ocean Rail
              </p>
              <h2 className="mt-1 font-serif text-3xl font-black tracking-tight text-ocean-950 sm:text-4xl">
                Fresh from the sushi bar &amp; hibachi grill.
              </h2>
            </div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-1.5 text-sm font-black text-cyan-700 transition hover:text-ocean-950"
            >
              Browse Full VA Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="sushi-rail mt-7 overflow-hidden">
          <div className="sushi-rail-track flex w-max gap-4 px-4">
            {[...OCEAN_RAIL_PHOTOS, ...OCEAN_RAIL_PHOTOS].map((photo, index) => (
              <figure
                key={`${photo.title}-${index}`}
                aria-hidden={index >= OCEAN_RAIL_PHOTOS.length}
                className="relative h-56 w-72 shrink-0 overflow-hidden rounded-[1.6rem] border border-ocean-900/10 bg-ocean-950 shadow-md sm:h-64 sm:w-80"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/80 via-ocean-950/10 to-transparent" />
                <figcaption className="absolute bottom-3.5 left-4 right-4 text-white">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-cyan-200">
                    {photo.subtitle}
                  </p>
                  <p className="mt-0.5 font-serif text-lg font-extrabold leading-tight">
                    {photo.title}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CUSTOMER REVIEWS (SOCIAL PROOF — DIRECTLY BELOW OCEAN RAIL) */}
      <section className="bg-[#eaf8fb] px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rv flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-700">
                Customer Reviews
              </p>
              <h2 className="mt-2 font-serif text-3xl font-black tracking-tight text-ocean-950 sm:text-4xl">
                Loved across the New River Valley.
              </h2>
            </div>

            <div className="inline-flex w-fit items-center gap-3 rounded-full border border-white/80 bg-white px-4 py-2.5 shadow-md shadow-ocean-900/8">
              <div className="flex items-center gap-0.5 text-coral" aria-label="4.4 out of 5 stars">
                <Star className="h-4 w-4 fill-coral text-coral" />
                <Star className="h-4 w-4 fill-coral text-coral" />
                <Star className="h-4 w-4 fill-coral text-coral" />
                <Star className="h-4 w-4 fill-coral text-coral" />
                <Star className="h-4 w-4 fill-coral/40 text-coral" />
              </div>
              <span className="text-xs font-black text-ocean-950 sm:text-sm">
                4.4★ <span className="font-semibold text-ocean-700">across 300+ Google Reviews</span>
              </span>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {CUSTOMER_REVIEWS.map((review, idx) => (
              <SpotlightCard
                key={review.id}
                className={cn(
                  "rv flex flex-col justify-between rounded-[1.85rem] border border-white/85 bg-white p-6 shadow-xl shadow-ocean-900/8",
                  idx === 1 && "d1",
                  idx === 2 && "d2"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#f6fcfd] px-3 py-1 text-[10px] font-black uppercase tracking-[0.15em] text-cyan-700 ring-1 ring-ocean-900/8">
                      {review.storeTag}
                    </span>
                    <Quote className="h-5 w-5 text-cyan-600/35" />
                  </div>

                  <p className="mt-4 text-sm font-semibold leading-relaxed text-ocean-800">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-ocean-900/8 pt-4">
                  <div>
                    <p className="text-xs font-black text-ocean-950">{review.highlight}</p>
                    <p className="text-[11px] font-semibold text-ocean-700">{review.author}</p>
                  </div>
                  <div className="flex items-center gap-0.5 text-coral" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, sIdx) => (
                      <Star key={sIdx} className="h-3.5 w-3.5 fill-coral text-coral" />
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE FAQ ACCORDION + HIRING STRIP */}
      <section id="faq" className="bg-white px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="mx-auto max-w-4xl">
            <div className="rv text-center">
              <p className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.22em] text-cyan-700">
                <HelpCircle className="h-4 w-4 text-cyan-600" />
                Frequently Asked Questions
              </p>
              <h2 className="mt-2 font-serif text-3xl font-black tracking-tight text-ocean-950 sm:text-4xl">
                Quick answers before you visit.
              </h2>
              <p className="mt-2 text-sm font-semibold text-ocean-700">
                Everything guests ask most about AYCE dining, Tuesday hours, Greensboro Express, groups, and dietary options.
              </p>
            </div>

            <div className="rv mt-8 divide-y divide-ocean-900/10 overflow-hidden rounded-[2rem] border border-ocean-900/10 bg-[#f6fcfd] shadow-lg shadow-ocean-900/5">
              {HOMEPAGE_FAQS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id} className="transition-colors hover:bg-white/70">
                    <h3>
                      <button
                        type="button"
                        onClick={() => toggleFaq(item.id)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-600"
                      >
                        <span className="text-base font-extrabold text-ocean-950 sm:text-lg">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-5 w-5 shrink-0 text-cyan-700 transition-transform duration-200",
                            isOpen && "rotate-180 text-coral"
                          )}
                        />
                      </button>
                    </h3>
                    <div
                      id={`faq-panel-${item.id}`}
                      role="region"
                      hidden={!isOpen}
                      className="px-6 pb-5 pt-0"
                    >
                      <p className="text-sm font-semibold leading-relaxed text-ocean-800">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 7. HIRING STRIP */}
          <div className="rv flex flex-col gap-5 rounded-[2rem] bg-[#d8f4fa] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <div className="flex items-center gap-2 text-cyan-700">
                <Users className="h-5 w-5" />
                <p className="text-xs font-black uppercase tracking-[0.2em]">Now Hiring</p>
              </div>
              <h2 className="mt-2 text-2xl font-black text-ocean-950 sm:text-3xl">
                Join the Ocean Samurai team across VA &amp; NC.
              </h2>
            </div>
            <Button
              size="lg"
              className="w-fit gap-2 whitespace-nowrap rounded-full bg-ocean-900 px-7 text-white hover:bg-ocean-800"
              asChild
            >
              <Link to="/hiring">
                View Open Roles
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
