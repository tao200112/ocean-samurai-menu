import React from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  MapPin,
  Phone,
  Navigation,
  Clock,
  ShoppingBag,
  Instagram,
  Facebook,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ONLINE_ORDER_LINKS } from "@/lib/onlineOrder";
import { SOCIAL_LINKS } from "@/lib/siteLinks";
import { DINNER_AYCE, LUNCH_AYCE } from "@/lib/ayceConfig";
import { EXPRESS_LOCATION } from "@/lib/expressMenu";
import { SpotlightCard } from "@/components/SpotlightCard";
import { useScrollReveal } from "@/lib/useReveal";

type Location = {
  id: string;
  name: string;
  shortName: string;
  address: string;
  phone: string;
  mapUrl: string;
  mapEmbedUrl: string;
  callUrl: string;
  orderUrl: string;
  ayceStatus: string;
  ayceTone: "available" | "paused";
  note?: string;
  hours: { day: string; time: string }[];
};

const LOCATIONS: Location[] = [
  {
    id: "christiansburg",
    name: "Ocean Samurai Christiansburg",
    shortName: "Christiansburg, VA",
    address: "1635 N Franklin St, Suite A, Christiansburg, VA 24073",
    phone: "+1 (540) 757-0888",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=1635+N+Franklin+St+Suite+A,+Christiansburg,+VA+24073",
    mapEmbedUrl:
      "https://www.google.com/maps?q=1635+N+Franklin+St+Suite+A,+Christiansburg,+VA+24073&output=embed",
    callUrl: "tel:+15407570888",
    orderUrl: ONLINE_ORDER_LINKS.christiansburg,
    ayceStatus: "AYCE & À La Carte",
    ayceTone: "available",
    note: `Lunch AYCE ${LUNCH_AYCE.adultPrice} (Mon–Fri, 11AM–3PM) · Dinner AYCE ${DINNER_AYCE.adultPrice} (Nights & Weekends).`,
    hours: [
      { day: "Sunday", time: "12:00 PM – 9:30 PM" },
      { day: "Monday", time: "11:00 AM – 3:00 PM, 4:30 PM – 9:30 PM" },
      { day: "Tuesday", time: "Closed" },
      { day: "Wednesday", time: "11:00 AM – 3:00 PM, 4:30 PM – 9:30 PM" },
      { day: "Thursday", time: "11:00 AM – 3:00 PM, 4:30 PM – 9:30 PM" },
      { day: "Friday", time: "11:00 AM – 3:00 PM, 4:30 PM – 10:00 PM" },
      { day: "Saturday", time: "12:00 PM – 10:00 PM" },
    ],
  },
  {
    id: "blacksburg",
    name: "Ocean Samurai Blacksburg",
    shortName: "Blacksburg, VA",
    address: "1560 S Main St #116, Blacksburg, VA 24060",
    phone: "+1 (540) 951-0068",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=1560+S+Main+St+%23116,+Blacksburg,+VA+24060",
    mapEmbedUrl:
      "https://www.google.com/maps?q=1560+S+Main+St+%23116,+Blacksburg,+VA+24060&output=embed",
    callUrl: "tel:+15409510068",
    orderUrl: ONLINE_ORDER_LINKS.blacksburg,
    ayceStatus: "À La Carte · AYCE Paused",
    ayceTone: "paused",
    note: "Regular dine-in à la carte and online pickup ordering are available. AYCE is temporarily unavailable at this location.",
    hours: [
      { day: "Sunday", time: "12:00 PM – 9:30 PM" },
      { day: "Monday", time: "Closed" },
      { day: "Tuesday", time: "11:00 AM – 3:00 PM, 4:30 PM – 9:30 PM" },
      { day: "Wednesday", time: "11:00 AM – 3:00 PM, 4:30 PM – 9:30 PM" },
      { day: "Thursday", time: "11:00 AM – 3:00 PM, 4:30 PM – 9:30 PM" },
      { day: "Friday", time: "11:00 AM – 3:00 PM, 4:30 PM – 10:00 PM" },
      { day: "Saturday", time: "12:00 PM – 10:00 PM" },
    ],
  },
];

const LocationCard: React.FC<{ loc: Location }> = ({ loc }) => {
  const isPaused = loc.ayceTone === "paused";
  const today = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: "America/New_York",
  }).format(new Date());

  return (
    <SpotlightCard className="rv overflow-hidden rounded-[2rem] border border-ocean-900/10 bg-white p-6 shadow-xl shadow-ocean-900/8 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span
            className={cn(
              "inline-flex rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-white",
              isPaused ? "bg-ocean-700" : "bg-coral"
            )}
          >
            {loc.ayceStatus}
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-ocean-950">{loc.shortName}</h2>
        </div>
        <a href={loc.callUrl} className="text-sm font-black text-cyan-700 hover:text-ocean-950">
          {loc.phone}
        </a>
      </div>

      <p className="mt-4 flex items-start gap-2.5 text-sm font-semibold leading-relaxed text-ocean-800">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700" />
        <span>{loc.address}</span>
      </p>

      {loc.note && (
        <div className="mt-4 flex items-center rounded-2xl border border-ocean-700/15 bg-cyan-50 p-4 text-xs font-semibold leading-relaxed text-ocean-800 lg:min-h-[64px]">
          {loc.note}
        </div>
      )}

      {/* Store Hours with Live Today Highlight */}
      <div className="mt-5 rounded-2xl border border-ocean-900/10 bg-[#f6fcfd] p-4">
        <p className="mb-3 flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-cyan-700">
          <Clock className="h-3.5 w-3.5" />
          Store Hours
        </p>
        <div className="divide-y divide-ocean-900/8 text-sm">
          {loc.hours.map((h) => {
            const isToday = h.day === today;
            const isClosed = h.time === "Closed";
            return (
              <div
                key={h.day}
                className={cn(
                  "grid grid-cols-[96px_1fr] items-baseline gap-3 py-1.5",
                  isToday && "font-black text-ocean-950"
                )}
              >
                <span className={cn("flex items-center gap-1.5", !isToday && "font-bold text-ocean-700")}>
                  {h.day}
                  {isToday && <span className="h-2 w-2 rounded-full bg-coral" aria-label="Today" />}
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
      </div>

      {/* Actions */}
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <Button asChild className="w-full gap-2 rounded-full bg-ocean-900 text-white hover:bg-ocean-800 sm:col-span-3">
          <Link to={`/${loc.id}`}>
            Enter {loc.shortName}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
        <Button asChild variant="outline" className="w-full gap-2 rounded-full border-ocean-700/20 text-ocean-900">
          <a href={loc.orderUrl} target="_blank" rel="noopener noreferrer">
            <ShoppingBag className="h-4 w-4" />
            Order
          </a>
        </Button>
        <Button asChild variant="outline" className="w-full gap-2 rounded-full border-ocean-700/20 text-ocean-900">
          <a href={loc.mapUrl} target="_blank" rel="noopener noreferrer">
            <Navigation className="h-4 w-4" />
            Directions
          </a>
        </Button>
        <Button asChild variant="secondary" className="w-full gap-2 rounded-full bg-cyan-50 text-ocean-900 hover:bg-cyan-100">
          <a href={loc.callUrl}>
            <Phone className="h-4 w-4" />
            Call
          </a>
        </Button>
      </div>

      {/* Map */}
      <div className="mt-5 overflow-hidden rounded-2xl border border-ocean-900/10">
        <iframe
          title={`${loc.name} Map`}
          src={loc.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-52 w-full border-0"
        />
      </div>
    </SpotlightCard>
  );
};

export default function LocationsPage() {
  useScrollReveal();

  return (
    <div id="order" className="relative isolate overflow-x-clip bg-[#eaf8fb] px-5 py-10 sm:px-8 lg:py-14">
      <div className="wave-field opacity-60" />
      <div className="relative mx-auto max-w-7xl">
        <section className="rv grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.24em] text-cyan-700">Visit Us &middot; Order Online</p>
            <h1 className="mt-3 max-w-3xl font-serif text-5xl font-black leading-tight tracking-[-0.035em] text-ocean-950 sm:text-6xl">
              Three locations across VA &amp; NC.
            </h1>
            <p className="mt-5 max-w-2xl text-base font-semibold leading-relaxed text-ocean-800">
              Choose Christiansburg or Blacksburg for our full-service sushi &amp; hibachi menu, or explore our brand-new Express location in Greensboro, NC.
            </p>
          </div>
          <img
            src="/home/location-order-table.webp"
            alt="Ocean Samurai dining table and sushi spread"
            className="h-72 w-full rounded-[2rem] object-cover shadow-2xl shadow-ocean-900/15 ring-1 ring-white/80 lg:h-96"
          />
        </section>

        {/* VA Locations */}
        <section className="mt-10 grid items-start gap-6 lg:grid-cols-2">
          {LOCATIONS.map((loc) => (
            <LocationCard key={loc.id} loc={loc} />
          ))}
        </section>

        {/* Greensboro NC — Ocean Samurai Express */}
        <section className="mt-8">
          <SpotlightCard className="rv rounded-[2rem] bg-ocean-950 p-6 text-white shadow-2xl shadow-ocean-900/20 sm:p-8">
            <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-coral px-3.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-white">
                    <Sparkles className="h-3.5 w-3.5" />
                    New Location · Separate Express Menu
                  </span>
                  <a
                    href={EXPRESS_LOCATION.callUrl}
                    className="text-sm font-black text-cyan-200 hover:text-white hover:underline"
                  >
                    {EXPRESS_LOCATION.phone}
                  </a>
                </div>
                <h2 className="mt-4 font-serif text-4xl font-black text-white">
                  Greensboro, NC — Express
                </h2>
                <p className="mt-3 flex items-start gap-2.5 text-sm font-semibold text-cyan-100">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                  <span>{EXPRESS_LOCATION.address}</span>
                </p>
                <p className="mt-4 rounded-2xl border border-white/12 bg-white/8 p-4 text-xs font-semibold leading-relaxed text-cyan-50/90">
                  Ocean Samurai Express (Mongolian Grill &amp; Sushi Taco) near UNCG features its own dedicated fast-casual menu: Build-Your-Own Bowls (from $9.99), 10 Signature Sushi Tacos, Flame-Seared Aburi Nigiri, and $10 / $15 Tue–Fri Lunch Combos (11AM–4PM).
                </p>

                <div className="mt-5 rounded-2xl border border-white/12 bg-white/6 p-4">
                  <p className="mb-2.5 flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-cyan-200">
                    <Clock className="h-3.5 w-3.5" />
                    Store Hours
                  </p>
                  <div className="divide-y divide-white/10 text-xs sm:text-sm">
                    {[
                      { day: "Sunday", time: "11:00 AM – 10:00 PM" },
                      { day: "Monday", time: "Closed" },
                      { day: "Tuesday", time: "11:00 AM – 10:00 PM" },
                      { day: "Wednesday", time: "11:00 AM – 10:00 PM" },
                      { day: "Thursday", time: "11:00 AM – 10:00 PM" },
                      { day: "Friday", time: "11:00 AM – 10:00 PM" },
                      { day: "Saturday", time: "11:00 AM – 10:00 PM" },
                    ].map((h) => (
                      <div key={h.day} className="grid grid-cols-[96px_1fr] items-baseline gap-3 py-1.5">
                        <span className="font-bold text-cyan-100/80">{h.day}</span>
                        <span
                          className={cn(
                            "text-right font-semibold",
                            h.time === "Closed" ? "font-bold text-[#ff9b7d]" : "text-white"
                          )}
                        >
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button className="gap-2 rounded-full bg-coral text-white hover:bg-coral/90" asChild>
                    <a href={ONLINE_ORDER_LINKS.greensboro} target="_blank" rel="noopener noreferrer">
                      <ShoppingBag className="h-4 w-4" />
                      Order Online
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    className="gap-2 rounded-full border-white/25 bg-white/10 text-white hover:bg-white/20"
                    asChild
                  >
                    <Link to="/locations/greensboro">
                      View Express Menu
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="gap-2 rounded-full border-white/25 bg-white/10 text-white hover:bg-white/20"
                    asChild
                  >
                    <a href={EXPRESS_LOCATION.callUrl}>
                      <Phone className="h-4 w-4" />
                      Call
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    className="gap-2 rounded-full border-white/25 bg-white/10 text-white hover:bg-white/20"
                    asChild
                  >
                    <a href={EXPRESS_LOCATION.mapUrl} target="_blank" rel="noopener noreferrer">
                      <Navigation className="h-4 w-4" />
                      Directions
                    </a>
                  </Button>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-white/15 bg-white">
                <iframe
                  title="Ocean Samurai Express Greensboro Map"
                  src={EXPRESS_LOCATION.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-80 w-full border-0 lg:h-[420px]"
                />
              </div>
            </div>
          </SpotlightCard>
        </section>

        {/* Social Strip */}
        <section className="rv mt-8 rounded-[2rem] bg-white p-6 shadow-xl shadow-ocean-900/8 sm:p-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-2xl font-black text-ocean-950">Follow Ocean Samurai.</h2>
              <p className="mt-1 text-sm font-semibold text-ocean-700">Updates, photos, specials, and announcements.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <a href={SOCIAL_LINKS.instagramBlacksburg} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-ocean-900/15 px-4 text-sm font-bold text-ocean-900 hover:bg-cyan-50">
                <Instagram className="h-4 w-4 text-cyan-700" />
                Blacksburg IG
              </a>
              <a href={SOCIAL_LINKS.instagramChristiansburg} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-ocean-900/15 px-4 text-sm font-bold text-ocean-900 hover:bg-cyan-50">
                <Instagram className="h-4 w-4 text-cyan-700" />
                Christiansburg IG
              </a>
              <a href={SOCIAL_LINKS.facebookBlacksburg} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-ocean-900/15 px-4 text-sm font-bold text-ocean-900 hover:bg-cyan-50">
                <Facebook className="h-4 w-4 text-cyan-700" />
                Blacksburg FB
              </a>
              <a href={SOCIAL_LINKS.facebookChristiansburg} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-ocean-900/15 px-4 text-sm font-bold text-ocean-900 hover:bg-cyan-50">
                <Facebook className="h-4 w-4 text-cyan-700" />
                Christiansburg FB
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
