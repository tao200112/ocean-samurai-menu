import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
  Phone,
  ShoppingBag,
  Sparkles,
  Users,
  Waves,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/SpotlightCard";
import { STORE_LIST, getTodayHoursLabel, getTodayWeekdayET } from "@/lib/stores";
import { AYCE_SUMMARY } from "@/lib/ayceConfig";
import { useScrollReveal } from "@/lib/useReveal";
import { cn } from "@/lib/utils";

export default function EntryPage() {
  useScrollReveal();
  const today = getTodayWeekdayET();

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

            <h1 className="mt-5 font-serif text-4xl font-black leading-[1.04] tracking-[-0.035em] text-ocean-950 sm:text-6xl">
              Choose Your <span className="text-ocean-600">Location.</span>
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
                    to={store.path}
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
                        <Link to={store.path}>
                          Enter {store.shortName}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>

                      <div className="grid grid-cols-2 gap-2">
                        {store.orderUrl ? (
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-10 w-full gap-1.5 whitespace-nowrap rounded-full border-ocean-900/15 bg-white text-ocean-900 hover:bg-cyan-50"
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
                            <Link to="/express#bowl-builder">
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
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. QUICK DIFFERENCE SUMMARY + HIRING STRIP */}
      <section className="bg-white px-5 py-14 sm:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="rv grid gap-4 md:grid-cols-3">
            <Link
              to="/christiansburg"
              className="group rounded-[1.5rem] border border-ocean-900/10 bg-[#f6fcfd] p-5 transition hover:border-cyan-500/40 hover:shadow-md"
            >
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-coral">
                Christiansburg, VA
              </p>
              <p className="mt-1.5 text-lg font-black text-ocean-950 group-hover:text-cyan-700">
                All-You-Can-Eat + Full Menu
              </p>
              <p className="mt-1 text-xs font-semibold text-ocean-700">
                Lunch $17.99 (Mon–Fri) · Dinner $25.99 · 1635 N Franklin St
              </p>
            </Link>

            <Link
              to="/blacksburg"
              className="group rounded-[1.5rem] border border-ocean-900/10 bg-[#f6fcfd] p-5 transition hover:border-cyan-500/40 hover:shadow-md"
            >
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-cyan-700">
                Blacksburg, VA
              </p>
              <p className="mt-1.5 text-lg font-black text-ocean-950 group-hover:text-cyan-700">
                Full À La Carte &amp; Fast Pickup
              </p>
              <p className="mt-1 text-xs font-semibold text-ocean-700">
                Sushi, Sashimi, Hibachi &amp; Rolls · 1560 S Main St #116
              </p>
            </Link>

            <Link
              to="/express"
              className="group rounded-[1.5rem] border border-ocean-900/10 bg-[#f6fcfd] p-5 transition hover:border-cyan-500/40 hover:shadow-md"
            >
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-coral">
                Greensboro, NC (New)
              </p>
              <p className="mt-1.5 text-lg font-black text-ocean-950 group-hover:text-cyan-700">
                Express Bowls, Sushi Tacos &amp; Aburi
              </p>
              <p className="mt-1 text-xs font-semibold text-ocean-700">
                Separate Express Menu · $10/$15 Lunch Combos · 948 Walker Ave
              </p>
            </Link>
          </div>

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
