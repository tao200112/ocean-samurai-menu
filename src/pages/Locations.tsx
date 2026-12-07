import React from "react";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Navigation, Clock, ShoppingBag, Instagram, Facebook } from "lucide-react";
import { cn } from "@/lib/utils";
import { ONLINE_ORDER_LINKS } from "@/lib/onlineOrder";
import { SOCIAL_LINKS } from "@/lib/siteLinks";
import { DINNER_AYCE, LUNCH_AYCE } from "@/lib/ayceConfig";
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
    shortName: "Christiansburg",
    address: "1635 N Franklin St, Christiansburg, VA 24073",
    phone: "+1 (540) 757-0888",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=1635+N+Franklin+St,+Christiansburg,+VA+24073",
    mapEmbedUrl:
      "https://www.google.com/maps?q=1635+N+Franklin+St,+Christiansburg,+VA+24073&output=embed",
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
    shortName: "Blacksburg",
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

const LocationCard: React.FC<{ loc: Location; featured?: boolean }> = ({ loc, featured = false }) => {
  const isPaused = loc.ayceTone === "paused";
  const today = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: "America/New_York",
  }).format(new Date());

  return (
    <article
      className={cn(
        "rv editorial-pcard flex flex-col overflow-hidden p-6 sm:p-8",
        featured && "editorial-pcard-feature"
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span
            className={cn(
              "inline-flex rounded-[2px] border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em]",
              isPaused
                ? "border-gold/25 bg-obsidian/70 text-muted-foreground"
                : "border-gold/55 bg-gold/16 text-gold-light"
            )}
          >
            {loc.ayceStatus}
          </span>
          <h2 className="mt-4 font-serif text-4xl font-medium text-ivory">{loc.shortName}</h2>
        </div>
        <a
          href={loc.callUrl}
          className="text-sm font-normal tracking-[0.06em] text-gold-light transition hover:text-ivory"
        >
          {loc.phone}
        </a>
      </div>

      <div className="mt-5 space-y-2.5 text-sm font-light text-ivory-soft">
        <p className="flex items-start gap-2.5">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
          <span>{loc.address}</span>
        </p>
      </div>

      {loc.note && (
        <p className="mt-4 flex items-center rounded-[8px] border border-gold/18 bg-obsidian/65 px-4 py-3 text-xs leading-relaxed text-ivory-soft/90 lg:min-h-[64px]">
          {loc.note}
        </p>
      )}

      {/* Store Hours with Live Today Highlight */}
      <div className="mt-6 border-t border-gold/16 pt-5">
        <p className="mb-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-gold">
          <Clock className="h-3.5 w-3.5" />
          Store Hours
        </p>
        <div className="divide-y divide-gold/10 text-sm">
          {loc.hours.map((h) => {
            const isToday = h.day === today;
            const isClosed = h.time === "Closed";
            return (
              <div
                key={h.day}
                className={cn(
                  "grid grid-cols-[100px_1fr] items-baseline gap-3 py-2",
                  isToday && "font-medium text-gold-light"
                )}
              >
                <span className={cn("flex items-center gap-1.5", !isToday && "text-muted-foreground")}>
                  {h.day}
                  {isToday && (
                    <span className="h-1.5 w-1.5 rounded-full bg-gold-light" aria-label="Today" />
                  )}
                </span>
                <span
                  className={cn(
                    "text-right",
                    isClosed && !isToday && "text-[#ff7d66]/85",
                    !isClosed && !isToday && "text-ivory-soft"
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
        <Button asChild className="w-full gap-2 sm:col-span-3">
          <a href={loc.orderUrl} target="_blank" rel="noopener noreferrer">
            <ShoppingBag className="h-4 w-4" />
            Order Online
          </a>
        </Button>
        <Button asChild variant="outline" className="w-full gap-2 sm:col-span-2">
          <a href={loc.mapUrl} target="_blank" rel="noopener noreferrer">
            <Navigation className="h-4 w-4" />
            Directions
          </a>
        </Button>
        <Button asChild variant="secondary" className="w-full gap-2">
          <a href={loc.callUrl}>
            <Phone className="h-4 w-4" />
            Call
          </a>
        </Button>
      </div>

      {/* Dark-Styled Map Embed */}
      <div className="mt-6 overflow-hidden rounded-[10px] border border-gold/20 bg-obsidian-deep">
        <iframe
          title={`${loc.name} Map`}
          src={loc.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="dark-map-frame h-52 w-full border-0"
        />
      </div>
    </article>
  );
};

export default function LocationsPage() {
  useScrollReveal();

  return (
    <div id="order" className="bg-obsidian px-5 py-14 text-ivory sm:px-8 lg:py-20">
      <div className="mx-auto max-w-[1200px]">
        <section className="rv mx-auto max-w-2xl text-center">
          <p className="editorial-eyebrow">Visit Us &middot; Order Online</p>
          <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.06] text-ivory sm:text-6xl">
            Two <em className="italic text-gold-light">Locations</em> to Serve You
          </h1>
          <div className="gold-rule mx-auto mt-5" />
          <p className="mt-5 text-sm font-light leading-relaxed text-ivory-soft/90 sm:text-base">
            Lunch AYCE pricing ({LUNCH_AYCE.adultPrice}) is offered Monday to Friday, 11:00 AM–3:00 PM. Dinner pricing ({DINNER_AYCE.adultPrice}) applies weeknights and all day Saturday &amp; Sunday.
          </p>
        </section>

        <section className="mt-12 grid items-start gap-7 lg:grid-cols-2">
          {LOCATIONS.map((loc, idx) => (
            <LocationCard key={loc.id} loc={loc} featured={idx === 0} />
          ))}
        </section>

        <section className="rv editorial-pcard mt-10 p-7 sm:p-9">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="editorial-eyebrow">Stay Connected</p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-ivory">
                Follow Both Ocean Samurai Locations
              </h2>
              <p className="mt-1.5 text-sm font-light text-muted-foreground">
                Store updates, seasonal rolls, specials, and announcements.
              </p>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              <a
                href={SOCIAL_LINKS.instagramBlacksburg}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-[2px] border border-gold/30 px-4 text-xs uppercase tracking-[0.14em] text-ivory-soft transition hover:border-gold hover:bg-gold/10 hover:text-gold-light"
              >
                <Instagram className="h-3.5 w-3.5 text-gold" />
                Blacksburg IG
              </a>
              <a
                href={SOCIAL_LINKS.instagramChristiansburg}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-[2px] border border-gold/30 px-4 text-xs uppercase tracking-[0.14em] text-ivory-soft transition hover:border-gold hover:bg-gold/10 hover:text-gold-light"
              >
                <Instagram className="h-3.5 w-3.5 text-gold" />
                Christiansburg IG
              </a>
              <a
                href={SOCIAL_LINKS.facebookBlacksburg}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-[2px] border border-gold/30 px-4 text-xs uppercase tracking-[0.14em] text-ivory-soft transition hover:border-gold hover:bg-gold/10 hover:text-gold-light"
              >
                <Facebook className="h-3.5 w-3.5 text-gold" />
                Blacksburg FB
              </a>
              <a
                href={SOCIAL_LINKS.facebookChristiansburg}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-[2px] border border-gold/30 px-4 text-xs uppercase tracking-[0.14em] text-ivory-soft transition hover:border-gold hover:bg-gold/10 hover:text-gold-light"
              >
                <Facebook className="h-3.5 w-3.5 text-gold" />
                Christiansburg FB
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
