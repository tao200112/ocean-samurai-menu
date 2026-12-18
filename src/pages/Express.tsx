import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Fish,
  Flame,
  Leaf,
  MapPin,
  Navigation,
  Phone,
  RotateCcw,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/SpotlightCard";
import { cn } from "@/lib/utils";
import {
  EXPRESS_ABURI_NIGIRI,
  EXPRESS_APPETIZERS,
  EXPRESS_BASES,
  EXPRESS_BEVERAGES,
  EXPRESS_BOWL_PROTEINS,
  EXPRESS_EXTRAS,
  EXPRESS_FINISHERS,
  EXPRESS_LOCATION,
  EXPRESS_LUNCH_SPECIALS,
  EXPRESS_SALADS,
  EXPRESS_STIR_FRY_SAUCES,
  EXPRESS_SUSHI_TACOS,
  EXPRESS_VEGETABLES,
  type ExpressTag,
} from "@/lib/expressMenu";
import { ONLINE_ORDER_LINKS } from "@/lib/onlineOrder";
import { STORES, getTodayWeekdayET } from "@/lib/stores";
import { useScrollReveal } from "@/lib/useReveal";

function TagBadges({ tags }: { tags?: ExpressTag[] }) {
  if (!tags || tags.length === 0) return null;
  return (
    <span className="inline-flex items-center gap-1 align-middle">
      {tags.includes("raw") && (
        <span className="inline-flex items-center gap-0.5 rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-sky-800">
          <Fish className="h-2.5 w-2.5" />
          Raw
        </span>
      )}
      {tags.includes("spicy") && (
        <span className="inline-flex items-center gap-0.5 rounded-full bg-coral/12 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-coral">
          <Flame className="h-2.5 w-2.5" />
          Spicy
        </span>
      )}
      {tags.includes("veg") && (
        <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-emerald-800">
          <Leaf className="h-2.5 w-2.5" />
          Veg
        </span>
      )}
    </span>
  );
}

export default function ExpressPage() {
  useScrollReveal();

  const [proteinId, setProteinId] = useState<string>(EXPRESS_BOWL_PROTEINS[0].id);
  const [sauceId, setSauceId] = useState<string>(EXPRESS_STIR_FRY_SAUCES[0].id);
  const [selectedVeggies, setSelectedVeggies] = useState<string[]>([
    "Broccoli",
    "Mushrooms",
    "Onions",
    "Zucchini",
  ]);
  const [baseId, setBaseId] = useState<string>(EXPRESS_BASES[0].id);
  const [finisherId, setFinisherId] = useState<string>(EXPRESS_FINISHERS[0].id);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [tacoFilter, setTacoFilter] = useState<"all" | "cooked" | "raw" | "spicy">("all");

  const toggleVeggie = (veg: string) => {
    setSelectedVeggies((prev) => {
      if (prev.includes(veg)) return prev.filter((v) => v !== veg);
      if (prev.length >= 4) return prev;
      return [...prev, veg];
    });
  };

  const toggleExtra = (id: string) => {
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const resetBowl = () => {
    setProteinId(EXPRESS_BOWL_PROTEINS[0].id);
    setSauceId(EXPRESS_STIR_FRY_SAUCES[0].id);
    setSelectedVeggies(["Broccoli", "Mushrooms", "Onions", "Zucchini"]);
    setBaseId(EXPRESS_BASES[0].id);
    setFinisherId(EXPRESS_FINISHERS[0].id);
    setSelectedExtras([]);
  };

  const selectedProtein =
    EXPRESS_BOWL_PROTEINS.find((p) => p.id === proteinId) || EXPRESS_BOWL_PROTEINS[0];
  const selectedSauce =
    EXPRESS_STIR_FRY_SAUCES.find((s) => s.id === sauceId) || EXPRESS_STIR_FRY_SAUCES[0];
  const selectedBase = EXPRESS_BASES.find((b) => b.id === baseId) || EXPRESS_BASES[0];
  const selectedFinisher =
    EXPRESS_FINISHERS.find((f) => f.id === finisherId) || EXPRESS_FINISHERS[0];

  const bowlTotal = useMemo(() => {
    const extrasCost = selectedExtras.reduce((sum, id) => {
      const found = EXPRESS_EXTRAS.find((e) => e.id === id);
      return sum + (found ? found.price : 0);
    }, 0);
    return selectedProtein.price + selectedBase.extra + extrasCost;
  }, [selectedProtein, selectedBase, selectedExtras]);

  const filteredTacos = useMemo(() => {
    return EXPRESS_SUSHI_TACOS.filter((taco) => {
      if (tacoFilter === "all") return true;
      if (tacoFilter === "raw") return taco.tags?.includes("raw");
      if (tacoFilter === "spicy") return taco.tags?.includes("spicy");
      if (tacoFilter === "cooked") return !taco.tags?.includes("raw");
      return true;
    });
  }, [tacoFilter]);

  return (
    <div className="bg-[#eaf8fb] text-ocean-950">
      {/* 1. EXPRESS HERO */}
      <section className="ocean-hero relative isolate overflow-x-clip px-5 py-12 sm:px-8 lg:py-18">
        <div className="wave-field opacity-70" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]">
          <div className="rv">
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 rounded-full border border-ocean-900/12 bg-white/85 px-3.5 py-1.5 text-xs font-black text-ocean-800 transition hover:bg-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Switch Location
              </Link>
              <span className="inline-flex items-center gap-2 rounded-full bg-coral px-4 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-white shadow-lg shadow-coral/25">
                <Sparkles className="h-3.5 w-3.5" />
                New Location &middot; Greensboro, NC
              </span>
            </div>

            <h1 className="mt-5 font-serif text-5xl font-black leading-[0.98] tracking-[-0.035em] text-ocean-950 sm:text-6xl lg:text-7xl">
              Ocean Samurai <span className="text-ocean-600">Express</span>
            </h1>
            <p className="mt-3 text-xs font-black uppercase tracking-[0.24em] text-cyan-700">
              Mongolian Grill &amp; Sushi Taco &middot; {EXPRESS_LOCATION.tagline}
            </p>

            <p className="mt-5 max-w-xl text-base font-semibold leading-relaxed text-ocean-800 sm:text-lg">
              Our Greensboro fast-casual concept near UNCG features its own dedicated menu — customizable Build-Your-Own Mongolian grill &amp; stir-fry bowls, crispy Signature Sushi Tacos, flame-seared Aburi Nigiri, and $10/$15 weekday lunch combos.
            </p>

            <div className="mt-4 space-y-1.5 text-sm font-black text-ocean-900">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700" />
                <span>{EXPRESS_LOCATION.address}</span>
              </p>
              <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-bold text-ocean-800">
                <a
                  href={EXPRESS_LOCATION.callUrl}
                  className="inline-flex items-center gap-1.5 text-cyan-700 hover:text-ocean-950 hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {EXPRESS_LOCATION.phone}
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-cyan-700" />
                  Mon: Closed &middot; Tue–Sat 11AM–10PM &middot; Sun 11AM–12:30AM
                </span>
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button size="lg" className="gap-2 whitespace-nowrap rounded-full bg-coral px-7 text-white shadow-lg shadow-coral/25 hover:bg-coral/90" asChild>
                <a href={ONLINE_ORDER_LINKS.greensboro} target="_blank" rel="noopener noreferrer">
                  <ShoppingBag className="h-4 w-4" />
                  Order Online
                </a>
              </Button>
              <Button size="lg" className="gap-2 whitespace-nowrap rounded-full bg-ocean-900 px-7 text-white hover:bg-ocean-800" asChild>
                <a href="#bowl-builder">
                  Build Your Bowl
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 whitespace-nowrap rounded-full border-ocean-700/20 bg-white/80 px-6 text-ocean-900 hover:bg-white"
                asChild
              >
                <a href={EXPRESS_LOCATION.mapUrl} target="_blank" rel="noopener noreferrer">
                  <Navigation className="h-4 w-4" />
                  Directions
                </a>
              </Button>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {[
                { label: "Bowl Builder", href: "#bowl-builder" },
                { label: "Lunch Specials ($10/$15)", href: "#lunch-specials" },
                { label: "Sushi Tacos", href: "#sushi-tacos" },
                { label: "Aburi Nigiri", href: "#aburi-nigiri" },
                { label: "Sides & Drinks", href: "#express-sides" },
              ].map((jump) => (
                <a
                  key={jump.href}
                  href={jump.href}
                  className="rounded-full border border-ocean-900/12 bg-white/80 px-3.5 py-1.5 text-xs font-black text-ocean-800 transition hover:bg-white hover:text-ocean-950"
                >
                  {jump.label}
                </a>
              ))}
            </div>
          </div>

          <div className="rv d1 relative isolate mx-auto w-full max-w-[540px] pb-16 sm:pb-24">
            <img
              src="/home/express-sushi-tacos.webp"
              alt="Ocean Samurai Express Signature Crispy Nori Sushi Tacos"
              className="relative z-0 w-[86%] rounded-[2rem] object-cover shadow-2xl shadow-ocean-900/20 ring-1 ring-white/80"
            />
            <img
              src="/home/express-aburi-nigiri.webp"
              alt="Flame-Seared Aburi Nigiri at Ocean Samurai Express Greensboro"
              className="absolute bottom-0 right-0 z-10 w-[56%] rounded-[1.75rem] border-[6px] border-[#dff5fa] object-cover shadow-2xl shadow-ocean-900/25"
            />
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE BUILD-YOUR-OWN BOWL STUDIO */}
      <section id="bowl-builder" className="scroll-mt-24 bg-white px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="rv mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-700">Your Bowl. Your Way.</p>
              <h2 className="mt-2 font-serif text-4xl font-black tracking-tight text-ocean-950 sm:text-5xl">
                Build Your Own Bowl
              </h2>
            </div>
            <p className="max-w-md text-sm font-semibold text-ocean-700">
              Tap through each step to customize your stir-fry bowl and preview your exact Greensboro Express total in real time.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
            <div className="space-y-5">
              {/* Choose Your Bowl */}
              <div className="rv rounded-[1.75rem] border border-ocean-900/10 bg-[#f6fcfd] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-700">Choose Your Bowl</p>
                  <span className="text-xs font-bold text-ocean-700">Select 1</span>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {EXPRESS_BOWL_PROTEINS.map((bowl) => {
                    const active = proteinId === bowl.id;
                    return (
                      <button
                        key={bowl.id}
                        type="button"
                        onClick={() => setProteinId(bowl.id)}
                        className={cn(
                          "group flex items-center justify-between gap-3 rounded-2xl border p-2.5 pr-4 text-left transition-all",
                          active
                            ? "border-ocean-900 bg-ocean-900 text-white shadow-md"
                            : "border-ocean-900/10 bg-white text-ocean-950 hover:border-cyan-500/40 hover:bg-cyan-50/50"
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-14 w-[74px] shrink-0 overflow-hidden rounded-xl bg-ocean-950/90 ring-1 ring-black/10">
                            <img
                              src={bowl.image}
                              alt={bowl.name}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                          <span className="text-base font-black">{bowl.name}</span>
                        </div>
                        <span className={cn("text-xl font-black", active ? "text-cyan-200" : "text-ocean-700")}>
                          ${bowl.price.toFixed(2)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 1: Stir-Fry Sauce */}
              <div className="rv rounded-[1.75rem] border border-ocean-900/10 bg-[#f6fcfd] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-700">
                    Step 1 &middot; Stir-Fry Sauce
                  </p>
                  <span className="text-xs font-bold text-ocean-700">Choose 1</span>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {EXPRESS_STIR_FRY_SAUCES.map((sauce) => {
                    const active = sauceId === sauce.id;
                    return (
                      <button
                        key={sauce.id}
                        type="button"
                        onClick={() => setSauceId(sauce.id)}
                        className={cn(
                          "flex items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-left text-sm font-bold transition-all",
                          active
                            ? "border-ocean-900 bg-ocean-900 text-white shadow-sm"
                            : "border-ocean-900/10 bg-white text-ocean-900 hover:bg-cyan-50"
                        )}
                      >
                        <span>{sauce.name}</span>
                        {sauce.spicy && <Flame className={cn("h-4 w-4 shrink-0", active ? "text-coral" : "text-coral")} />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Vegetables (Choose 4) */}
              <div className="rv rounded-[1.75rem] border border-ocean-900/10 bg-[#f6fcfd] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-700">
                    Step 2 &middot; Choose Your Vegetables
                  </p>
                  <span
                    className={cn(
                      "rounded-full px-3 py-0.5 text-xs font-black",
                      selectedVeggies.length === 4 ? "bg-ocean-900 text-white" : "bg-cyan-100 text-ocean-900"
                    )}
                  >
                    {selectedVeggies.length} / 4 Selected
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {EXPRESS_VEGETABLES.map((veg) => {
                    const active = selectedVeggies.includes(veg);
                    const disabled = !active && selectedVeggies.length >= 4;
                    return (
                      <button
                        key={veg}
                        type="button"
                        onClick={() => toggleVeggie(veg)}
                        disabled={disabled}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition-all",
                          active
                            ? "border-ocean-900 bg-ocean-900 text-white"
                            : disabled
                              ? "cursor-not-allowed border-ocean-900/8 bg-white/50 text-ocean-700/40"
                              : "border-ocean-900/12 bg-white text-ocean-800 hover:bg-cyan-50"
                        )}
                      >
                        {active && <Check className="h-3.5 w-3.5" />}
                        {veg}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3 & Step 4 */}
              <div className="grid gap-5 md:grid-cols-2">
                <div className="rv rounded-[1.75rem] border border-ocean-900/10 bg-[#f6fcfd] p-5 sm:p-6">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-700">
                    Step 3 &middot; Choose Your Base
                  </p>
                  <div className="mt-4 space-y-2.5">
                    {EXPRESS_BASES.map((base) => {
                      const active = baseId === base.id;
                      return (
                        <button
                          key={base.id}
                          type="button"
                          onClick={() => setBaseId(base.id)}
                          className={cn(
                            "flex w-full items-center justify-between rounded-2xl border px-4 py-2.5 text-sm font-bold transition-all",
                            active
                              ? "border-ocean-900 bg-ocean-900 text-white"
                              : "border-ocean-900/10 bg-white text-ocean-900 hover:bg-cyan-50"
                          )}
                        >
                          <span>{base.name}</span>
                          <span className={cn("text-xs font-black", active ? "text-cyan-200" : "text-cyan-700")}>
                            {base.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="rv d1 rounded-[1.75rem] border border-ocean-900/10 bg-[#f6fcfd] p-5 sm:p-6">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-700">
                    Step 4 &middot; Finish It Your Way
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {EXPRESS_FINISHERS.map((item) => {
                      const active = finisherId === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setFinisherId(item.id)}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition-all",
                            active
                              ? "border-ocean-900 bg-ocean-900 text-white"
                              : "border-ocean-900/12 bg-white text-ocean-800 hover:bg-cyan-50"
                          )}
                        >
                          {item.name}
                          {item.spicy && <Flame className="h-3 w-3 text-coral" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Make It Extra */}
              <div className="rv rounded-[1.75rem] border border-ocean-900/10 bg-[#f6fcfd] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-700">Make It Extra</p>
                  <span className="text-xs font-bold text-ocean-700">Optional Add-Ons</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {EXPRESS_EXTRAS.map((extra) => {
                    const active = selectedExtras.includes(extra.id);
                    return (
                      <button
                        key={extra.id}
                        type="button"
                        onClick={() => toggleExtra(extra.id)}
                        className={cn(
                          "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-all",
                          active
                            ? "border-coral bg-coral text-white"
                            : "border-ocean-900/12 bg-white text-ocean-800 hover:bg-cyan-50"
                        )}
                      >
                        <span>{extra.name}</span>
                        <span className={active ? "text-white/90" : "text-cyan-700"}>+${extra.price}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Sticky Bowl Summary Card */}
            <SpotlightCard className="rounded-[2rem] bg-ocean-950 p-6 text-white shadow-2xl shadow-ocean-900/20 sm:p-8 lg:sticky lg:top-24">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-200">
                  Your Custom Bowl
                </p>
                <button
                  type="button"
                  onClick={resetBowl}
                  className="inline-flex items-center gap-1 text-xs font-bold text-cyan-100/75 transition hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              </div>

              <div className="mt-4 overflow-hidden rounded-2xl bg-black/30 ring-1 ring-white/10">
                <img
                  src={selectedProtein.image}
                  alt={selectedProtein.name}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <h3 className="mt-4 font-serif text-3xl font-black text-white">{selectedProtein.name}</h3>

              <div className="mt-5 space-y-3 border-y border-white/12 py-5 text-sm">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-cyan-100/70">Protein Bowl</span>
                  <span className="font-bold text-white">${selectedProtein.price.toFixed(2)}</span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-cyan-100/70">Stir-Fry Sauce</span>
                  <span className="text-right font-bold text-white">{selectedSauce.name}</span>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <span className="text-cyan-100/70">Vegetables ({selectedVeggies.length}/4)</span>
                  <span className="max-w-[13rem] text-right font-bold text-white">
                    {selectedVeggies.length > 0 ? selectedVeggies.join(", ") : "None selected"}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-cyan-100/70">Base</span>
                  <span className="font-bold text-white">
                    {selectedBase.name} {selectedBase.extra > 0 ? `(+$${selectedBase.extra})` : ""}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-cyan-100/70">Finish</span>
                  <span className="text-right font-bold text-white">{selectedFinisher.name}</span>
                </div>
                {selectedExtras.length > 0 && (
                  <div className="flex items-start justify-between gap-3 pt-1">
                    <span className="text-cyan-100/70">Extras</span>
                    <span className="max-w-[13rem] text-right font-bold text-cyan-200">
                      {selectedExtras
                        .map((id) => {
                          const ex = EXPRESS_EXTRAS.find((e) => e.id === id);
                          return ex ? `${ex.name} (+$${ex.price})` : "";
                        })
                        .filter(Boolean)
                        .join(", ")}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-5 flex items-baseline justify-between">
                <span className="text-xs font-black uppercase tracking-[0.18em] text-cyan-100/75">
                  Estimated Total
                </span>
                <span className="font-serif text-4xl font-black text-cyan-200">
                  ${bowlTotal.toFixed(2)}
                </span>
              </div>

              <p className="mt-4 text-xs font-semibold leading-relaxed text-cyan-100/75">
                Dine-in or takeout at {EXPRESS_LOCATION.shortAddress}. Order online now or call {EXPRESS_LOCATION.phone}!
              </p>

              <div className="mt-6 space-y-2.5">
                <Button
                  className="w-full gap-2 rounded-full bg-coral text-white hover:bg-coral/90"
                  asChild
                >
                  <a href={ONLINE_ORDER_LINKS.greensboro} target="_blank" rel="noopener noreferrer">
                    <ShoppingBag className="h-4 w-4" />
                    Order Online (Toast)
                  </a>
                </Button>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-10 w-full gap-1.5 rounded-full border-white/25 bg-white/8 text-white hover:bg-white/15"
                    asChild
                  >
                    <a href={EXPRESS_LOCATION.callUrl}>
                      <Phone className="h-3.5 w-3.5" />
                      Call
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-10 w-full gap-1.5 rounded-full border-white/25 bg-white/8 text-white hover:bg-white/15"
                    asChild
                  >
                    <a href={EXPRESS_LOCATION.mapUrl} target="_blank" rel="noopener noreferrer">
                      <Navigation className="h-3.5 w-3.5" />
                      Directions
                    </a>
                  </Button>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* 3. LUNCH SPECIALS */}
      <section id="lunch-specials" className="scroll-mt-24 bg-[#d8f4fa] px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rv text-center">
            <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.22em] text-cyan-700">
              <Clock className="h-4 w-4" />
              {EXPRESS_LOCATION.lunchSchedule}
            </p>
            <h2 className="mt-2 font-serif text-4xl font-black text-ocean-950 sm:text-5xl">
              Express Lunch Specials
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EXPRESS_LUNCH_SPECIALS.map((combo) => {
              const isFeat = "featured" in combo && combo.featured;
              return (
                <SpotlightCard
                  key={combo.name}
                  className={cn(
                    "rv group flex flex-col justify-between overflow-hidden rounded-[1.75rem] shadow-lg",
                    isFeat
                      ? "bg-ocean-900 text-white shadow-ocean-900/25"
                      : "border border-white/80 bg-white/95 text-ocean-950 shadow-ocean-900/8"
                  )}
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-ocean-950/90">
                      <img
                        src={combo.image}
                        alt={combo.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {isFeat && (
                        <span className="absolute left-3.5 top-3.5 inline-block rounded-full bg-coral px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white shadow-md">
                          Best Value
                        </span>
                      )}
                    </div>
                    <div className="p-5 pb-0 sm:p-6 sm:pb-0">
                      <h3 className="text-xl font-black">{combo.name}</h3>
                      <p
                        className={cn(
                          "mt-2 text-sm font-semibold leading-relaxed",
                          isFeat ? "text-cyan-50/85" : "text-ocean-700"
                        )}
                      >
                        {combo.description}
                      </p>
                    </div>
                  </div>
                  <p className={cn("p-5 pt-4 font-serif text-4xl font-black sm:p-6 sm:pt-5", isFeat ? "text-cyan-200" : "text-ocean-950")}>
                    {combo.price}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE SUSHI TACOS */}
      <section id="sushi-tacos" className="scroll-mt-24 bg-white px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rv grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-center">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-700">Crispy Nori Shells</p>
              <h2 className="mt-2 font-serif text-4xl font-black text-ocean-950 sm:text-5xl">
                Signature Sushi Tacos
              </h2>
              <p className="mt-4 max-w-xl text-base font-semibold leading-relaxed text-ocean-700">
                Handcrafted crispy tempura-nori shells packed with seasoned sushi rice, fresh fish or tempura favorites, crisp cucumber, creamy avocado, and house sauces.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {(
                  [
                    { key: "all", label: "All Tacos (10)" },
                    { key: "cooked", label: "Cooked / Veg" },
                    { key: "raw", label: "Raw Fish" },
                    { key: "spicy", label: "Spicy" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setTacoFilter(tab.key)}
                    className={cn(
                      "rounded-full border px-4 py-1.5 text-xs font-black transition",
                      tacoFilter === tab.key
                        ? "border-ocean-900 bg-ocean-900 text-white"
                        : "border-ocean-900/12 bg-[#f6fcfd] text-ocean-800 hover:bg-cyan-50"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-[2rem] shadow-xl shadow-ocean-900/15">
              <img
                src="/home/express-sushi-tacos.webp"
                alt="Signature crispy nori Sushi Tacos"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {filteredTacos.map((taco) => (
              <div
                key={taco.name}
                className="rv group flex flex-col overflow-hidden rounded-2xl border border-ocean-900/10 bg-[#f6fcfd] transition hover:border-cyan-500/40 hover:bg-white hover:shadow-lg sm:flex-row sm:items-stretch"
              >
                {taco.image && (
                  <div className="aspect-[4/3] w-full shrink-0 overflow-hidden bg-ocean-950/90 sm:w-44 md:w-48">
                    <img
                      src={taco.image}
                      alt={taco.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col justify-center p-4 sm:p-5">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h3 className="text-lg font-black text-ocean-950">{taco.name}</h3>
                    <TagBadges tags={taco.tags} />
                    <span className="dotted-leader" />
                    {taco.price && (
                      <span className="text-lg font-black text-ocean-900">{taco.price}</span>
                    )}
                  </div>
                  {taco.description && (
                    <p className="mt-1.5 text-sm font-semibold leading-relaxed text-ocean-700">
                      {taco.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FLAME-SEARED ABURI NIGIRI */}
      <section id="aburi-nigiri" className="scroll-mt-24 bg-[#f6fcfd] px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rv overflow-hidden rounded-[2rem] shadow-xl shadow-ocean-900/15">
            <img
              src="/home/express-aburi-nigiri.webp"
              alt="Flame-Seared Aburi Nigiri"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="rv d1">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-700">2 Pieces Per Order</p>
            <h2 className="mt-2 font-serif text-4xl font-black text-ocean-950 sm:text-5xl">
              Flame-Seared Aburi Nigiri
            </h2>
            <p className="mt-4 text-base font-semibold leading-relaxed text-ocean-700">
              Lightly flame-seared to order and finished with our signature Aburi sauce for smoky depth and melt-in-your-mouth richness.
            </p>

            <div className="mt-7 space-y-4">
              {EXPRESS_ABURI_NIGIRI.map((item) => (
                <div
                  key={item.name}
                  className="group flex items-center gap-3.5 border-b border-ocean-900/10 pb-3.5"
                >
                  {item.image && (
                    <div className="h-14 w-[74px] shrink-0 overflow-hidden rounded-xl bg-ocean-950/90 shadow-sm ring-1 ring-ocean-900/10">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 items-baseline gap-2">
                    <span className="text-lg font-black text-ocean-950">{item.name}</span>
                    <TagBadges tags={item.tags} />
                    <span className="dotted-leader" />
                    {item.price && (
                      <span className="text-lg font-black text-ocean-900">{item.price}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. APPETIZERS, SALADS & BEVERAGES */}
      <section id="express-sides" className="scroll-mt-24 bg-white px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          <div className="rv rounded-[1.75rem] border border-ocean-900/10 bg-[#f6fcfd] p-6">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-700">Starters</p>
            <h3 className="mt-1 font-serif text-3xl font-black text-ocean-950">Appetizers</h3>
            <div className="mt-5 space-y-3">
              {EXPRESS_APPETIZERS.map((item) => (
                <div key={item.name} className="flex items-center gap-3">
                  {item.image && (
                    <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-ocean-950/90 shadow-sm ring-1 ring-ocean-900/10">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 items-baseline gap-2">
                    <span className="text-sm font-bold text-ocean-900">{item.name}</span>
                    <TagBadges tags={item.tags} />
                    <span className="dotted-leader" />
                    {item.price && (
                      <span className="text-base font-black text-ocean-950">{item.price}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rv d1 rounded-[1.75rem] border border-ocean-900/10 bg-[#f6fcfd] p-6">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-700">Crisp Greens</p>
            <h3 className="mt-1 font-serif text-3xl font-black text-ocean-950">Salads</h3>
            <div className="mt-5 space-y-3">
              {EXPRESS_SALADS.map((item) => (
                <div key={item.name} className="flex items-center gap-3">
                  {item.image && (
                    <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-ocean-950/90 shadow-sm ring-1 ring-ocean-900/10">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 items-baseline gap-2">
                    <span className="text-sm font-bold text-ocean-900">{item.name}</span>
                    <TagBadges tags={item.tags} />
                    <span className="dotted-leader" />
                    {item.price && (
                      <span className="text-base font-black text-ocean-950">{item.price}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rv d2 flex flex-col justify-between rounded-[1.75rem] border border-ocean-900/10 bg-[#f6fcfd] p-6">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-700">Refreshments</p>
              <h3 className="mt-1 font-serif text-3xl font-black text-ocean-950">Beverages</h3>
              <div className="mt-5 space-y-3.5">
                {EXPRESS_BEVERAGES.map((item) => (
                  <div key={item.name} className="flex items-start gap-3">
                    {item.image && (
                      <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-ocean-950/90 shadow-sm ring-1 ring-ocean-900/10">
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-sm font-bold text-ocean-900">{item.name}</span>
                        {item.price && <span className="dotted-leader" />}
                        {item.price && (
                          <span className="text-base font-black text-ocean-950">{item.price}</span>
                        )}
                      </div>
                      {item.description && (
                        <p className="mt-0.5 text-xs font-semibold text-ocean-700">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-6 border-t border-ocean-900/10 pt-4 text-xs font-semibold italic leading-relaxed text-ocean-700">
              *{EXPRESS_LOCATION.disclaimer}
            </p>
          </div>
        </div>
      </section>

      {/* 7. GREENSBORO LOCATION, HOURS & MAP */}
      <section className="bg-[#eaf8fb] px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rv rounded-[2rem] border border-ocean-900/10 bg-white p-7 shadow-xl shadow-ocean-900/8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-700">
                Visit Greensboro Express
              </p>
              <a
                href={EXPRESS_LOCATION.callUrl}
                className="text-sm font-black text-cyan-700 hover:text-ocean-950 hover:underline"
              >
                {EXPRESS_LOCATION.phone}
              </a>
            </div>
            <h2 className="mt-2 font-serif text-4xl font-black text-ocean-950">948B Walker Ave</h2>
            <p className="mt-1 text-sm font-bold text-cyan-700">Greensboro, NC 27403 &middot; Near UNCG</p>
            <p className="mt-4 text-sm font-semibold leading-relaxed text-ocean-700">
              Ocean Samurai Express serves an exclusive fast-casual menu (Build-Your-Own Mongolian Grill Bowls, Signature Sushi Tacos, Aburi Nigiri &amp; Lunch Combos) separate from our Virginia All-You-Can-Eat locations.
            </p>

            {/* Weekly Hours with Today Indicator */}
            {STORES.greensboro.hours && (
              <div className="mt-5 rounded-2xl border border-ocean-900/10 bg-[#f6fcfd] p-4">
                <p className="mb-2.5 flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-cyan-700">
                  <Clock className="h-3.5 w-3.5" />
                  Store Hours
                </p>
                <div className="divide-y divide-ocean-900/8 text-sm">
                  {STORES.greensboro.hours.map((h) => {
                    const isToday = h.day === getTodayWeekdayET();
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
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <Button className="gap-2 rounded-full bg-coral text-white hover:bg-coral/90" asChild>
                <a href={ONLINE_ORDER_LINKS.greensboro} target="_blank" rel="noopener noreferrer">
                  <ShoppingBag className="h-4 w-4" />
                  Order Online
                </a>
              </Button>
              <Button className="gap-2 rounded-full bg-ocean-900 text-white hover:bg-ocean-800" asChild>
                <a href={EXPRESS_LOCATION.mapUrl} target="_blank" rel="noopener noreferrer">
                  <Navigation className="h-4 w-4" />
                  Directions
                </a>
              </Button>
              <Button
                variant="outline"
                className="gap-2 rounded-full border-ocean-700/20 text-ocean-900 hover:bg-cyan-50"
                asChild
              >
                <a href={EXPRESS_LOCATION.callUrl}>
                  <Phone className="h-4 w-4" />
                  Call
                </a>
              </Button>
              <Button
                variant="outline"
                className="rounded-full border-ocean-700/20 text-ocean-900 hover:bg-cyan-50"
                asChild
              >
                <Link to="/locations">All 3 Locations</Link>
              </Button>
            </div>
          </div>

          <div className="rv d1 overflow-hidden rounded-[2rem] border border-ocean-900/10 bg-white shadow-xl shadow-ocean-900/10">
            <iframe
              title="Ocean Samurai Express Greensboro Map"
              src={EXPRESS_LOCATION.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full border-0 lg:h-[480px]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
