import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Fish,
  Flame,
  Info,
  Leaf,
  ShieldCheck,
  Sparkles,
  Utensils,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  AYCE_PRICING,
  AYCE_RULES,
  AYCE_SUMMARY,
  AYCE_SURCHARGES,
} from "@/lib/ayceConfig";

const MENU_LABELS = [
  {
    label: "Raw",
    desc: "Contains raw fish or seafood prepared fresh at the sushi bar.",
    badgeClass: "bg-sky-600 text-white",
    icon: Fish,
  },
  {
    label: "Gluten Free",
    desc: "Prepared without gluten-containing ingredients. Gluten-free soy sauce is available upon request.",
    badgeClass: "bg-amber-500 text-ocean-950",
    icon: ShieldCheck,
  },
  {
    label: "Spicy",
    desc: "Prepared with chili, sriracha, spicy mayo, or sweet wasabi.",
    badgeClass: "bg-coral text-white",
    icon: Flame,
  },
  {
    label: "Vegetarian",
    desc: "Meat-free and seafood-free vegetarian selection.",
    badgeClass: "bg-emerald-600 text-white",
    icon: Leaf,
  },
  {
    label: "Add-on (+$1)",
    desc: "Optional roll add-ons (soy wrap, cream cheese, avocado, mango, fish roe, etc.) at $1 extra per add-on, per roll.",
    badgeClass: "bg-ocean-900 text-white",
    icon: Sparkles,
  },
  {
    label: "Sashimi (+$1)",
    desc: "Rice-free sashimi slices available for $1 extra per 2 pieces.",
    badgeClass: "bg-cyan-700 text-white",
    icon: Fish,
  },
];

const ORDERING_STEPS = [
  {
    step: 1,
    title: "Choose AYCE or À La Carte",
    desc: "Each table chooses either All-You-Can-Eat or À La Carte — both options cannot be combined at the same table.",
  },
  {
    step: 2,
    title: "Place Your First Round",
    desc: "Your 100-minute dining period starts when the first order is placed. Order up to 4 regular items plus up to 4 orders of sashimi or nigiri per person per round.",
  },
  {
    step: 3,
    title: "Pace & Enjoy",
    desc: "Finish your current plates before requesting the next round so everything arrives hot and fresh without food waste.",
  },
  {
    step: 4,
    title: "Watch for Last Call",
    desc: "Final orders are taken 20 minutes before the end of your 100-minute dining period — save room for Hershey's Ice Cream!",
  },
];

const SUSHI_BASICS = [
  {
    title: "Nigiri",
    desc: "Hand-pressed vinegared rice topped with a fresh slice of fish, shrimp, eel, egg, or avocado.",
    image: "/menu/nigiri/sake-salmon.jpg",
  },
  {
    title: "Sashimi",
    desc: "Thinly sliced fresh seafood served without rice to highlight clean natural flavor (+$1 per 2 pieces).",
    image: "/menu/sashimi/tuna-sashimi.jpg",
  },
  {
    title: "Maki & Specialty Rolls",
    desc: "Seasoned rice and fillings wrapped in nori or soy paper, topped with sauces, crunch, or fresh fish.",
    image: "/menu/rolls/rainbow-roll.jpg",
  },
  {
    title: "Tempura",
    desc: "Shrimp, chicken, or vegetables lightly battered and fried to a delicate golden crisp.",
    image: "/menu/appetizers/shrimp-tempura.jpg",
  },
  {
    title: "Hibachi & Teriyaki",
    desc: "Grilled steak, chicken, shrimp, or vegetables seared hot with savory sauces, noodles, or fried rice.",
    image: "/menu/hibachi/hibachi-steak.jpg",
  },
];

const FISH_GUIDE = [
  { name: "Salmon (Sake)", desc: "Rich flavor with a buttery, melt-in-your-mouth texture." },
  { name: "Tuna (Maguro)", desc: "Clean taste, firm texture, and deep ruby-red color." },
  { name: "Yellowtail (Hamachi)", desc: "Mild, slightly sweet flavor and exceptionally tender finish." },
  { name: "White Tuna (Escolar)", desc: "Ultra-creamy, velvety white fish with a rich savory bite." },
  { name: "Eel (Unagi)", desc: "Warm grilled freshwater eel glazed with sweet-savory eel sauce." },
  { name: "Shrimp (Ebi)", desc: "Cooked, lightly sweet, and beginner-friendly with a clean snap." },
];

export default function GuidePage() {
  return (
    <div className="relative overflow-hidden bg-[#eaf8fb] text-ocean-950">
      {/* Hero & Pricing */}
      <section className="relative px-5 pb-14 pt-10 sm:px-8 lg:pt-14">
        <div className="wave-field opacity-65" />
        <div className="relative mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-ocean-900/10 bg-white/80 px-4 py-1.5 text-xs font-black uppercase tracking-[0.2em] text-cyan-700 shadow-sm backdrop-blur">
                <Clock className="h-3.5 w-3.5" />
                {AYCE_SUMMARY.itemCountLabel} · {AYCE_SUMMARY.timeLimitLabel}
              </span>
              <h1 className="mt-5 font-serif text-4xl font-black leading-[0.98] tracking-[-0.04em] text-ocean-950 sm:text-6xl">
                All You Can Eat Dining Guide
              </h1>
              <p className="mt-5 max-w-xl text-base font-semibold leading-relaxed text-ocean-800 sm:text-lg">
                Everything you need to know before starting your All-You-Can-Eat sushi and hibachi experience at Ocean Samurai — pricing, round limits, add-ons, and sushi basics.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button size="lg" className="gap-2 rounded-full bg-ocean-900 px-7 text-white hover:bg-ocean-800" asChild>
                  <Link to="/menu">
                    Browse AYCE Menu
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full border-ocean-700/20 bg-white/80 px-7 text-ocean-900 hover:bg-white"
                  asChild
                >
                  <Link to="/locations">Check Store Availability</Link>
                </Button>
              </div>
            </div>

            {/* Pricing Card */}
            <div className="rounded-[2rem] border border-ocean-900/10 bg-ocean-950 p-6 text-white shadow-2xl shadow-ocean-900/20 sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-200">
                  All You Can Eat Pricing
                </p>
                <span className="rounded-full bg-coral px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-white">
                  Christiansburg
                </span>
              </div>

              <div className="mt-5 divide-y divide-white/10">
                {AYCE_PRICING.map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-4 py-4 first:pt-2">
                    <div>
                      <p className="text-lg font-black text-white">{row.label}</p>
                      <p className="text-xs font-semibold text-cyan-100/75">{row.note}</p>
                    </div>
                    <p className="text-3xl font-black tracking-tight text-cyan-200">{row.price}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
                {AYCE_SURCHARGES.map((extra) => (
                  <div key={extra.title} className="rounded-2xl bg-white/8 p-3.5">
                    <p className="text-xs font-black uppercase tracking-[0.14em] text-cyan-200">
                      {extra.title} · {extra.price}
                    </p>
                    <p className="mt-1 text-xs font-semibold leading-relaxed text-cyan-50/80">{extra.detail}</p>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs font-semibold text-cyan-100/70">
                Note: AYCE is available at our Christiansburg location. Blacksburg currently offers regular à la carte ordering while AYCE is temporarily unavailable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Please Read Before Starting — Official Rules */}
      <section className="bg-white px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-700">Please Read Before Starting</p>
            <h2 className="mt-2 font-serif text-3xl font-black tracking-tight text-ocean-950 sm:text-5xl">
              Dining Rules &amp; Policies
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AYCE_RULES.map((rule) => (
              <div
                key={rule.title}
                className="flex flex-col justify-between rounded-[1.75rem] border border-ocean-900/10 bg-[#f6fcfd] p-6 shadow-sm"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-700" />
                    <span className="rounded-full bg-ocean-100 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-ocean-900">
                      {rule.highlight}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-ocean-950">{rule.title}</h3>
                  <p className="mt-2 text-sm font-semibold leading-relaxed text-ocean-700">{rule.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-4 rounded-[1.75rem] border border-coral/25 bg-coral/8 p-5">
            <AlertCircle className="mt-0.5 h-6 w-6 shrink-0 text-coral" />
            <div className="text-sm font-semibold leading-relaxed text-ocean-900">
              <p>
                <strong>Health &amp; Allergy Notice:</strong> Consuming raw or undercooked items may increase the risk of foodborne illness. Please advise your server of any food allergies or special diets before ordering.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Label Legend */}
      <section className="bg-[#f6fcfd] px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-700">Menu Key</p>
            <h2 className="mt-2 font-serif text-3xl font-black tracking-tight text-ocean-950 sm:text-5xl">
              Understanding Menu Labels
            </h2>
            <p className="mt-3 text-base font-semibold text-ocean-700">
              Clear icons help you spot raw seafood, gluten-free options, spice levels, vegetarian plates, and optional surcharges at a glance.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MENU_LABELS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-[1.5rem] border border-ocean-900/10 bg-white p-5 shadow-sm"
                >
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-black uppercase tracking-wider shadow-sm",
                      item.badgeClass
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {item.label}
                  </span>
                  <p className="mt-3 text-sm font-semibold leading-relaxed text-ocean-700">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How to Order AYCE */}
      <section className="bg-white px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-700">Step by Step</p>
            <h2 className="mt-2 font-serif text-3xl font-black tracking-tight text-ocean-950 sm:text-5xl">
              How to Enjoy AYCE
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {ORDERING_STEPS.map((step) => (
              <div
                key={step.step}
                className="flex gap-4 rounded-[1.75rem] border border-ocean-900/10 bg-[#f6fcfd] p-6 shadow-sm"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ocean-900 text-lg font-black text-white shadow-md">
                  {step.step}
                </div>
                <div>
                  <h3 className="text-lg font-black text-ocean-950">{step.title}</h3>
                  <p className="mt-1.5 text-sm font-semibold leading-relaxed text-ocean-700">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-cyan-600/20 bg-cyan-50 p-5 text-sm font-semibold text-ocean-900">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-cyan-700" />
            <p>
              <strong>Tip:</strong> Ordering gradually helps reduce food waste and keeps every tempura, roll, and hibachi dish arriving fresh and hot.
            </p>
          </div>
        </div>
      </section>

      {/* Sushi Basics */}
      <section className="bg-[#eaf8fb] px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-700">New to Sushi?</p>
            <h2 className="mt-2 font-serif text-3xl font-black tracking-tight text-ocean-950 sm:text-5xl">
              Sushi &amp; Hibachi Basics
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SUSHI_BASICS.map((item) => (
              <div
                key={item.title}
                className="group overflow-hidden rounded-[1.75rem] border border-ocean-900/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-ocean-950">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-black text-ocean-950">{item.title}</h3>
                  <p className="mt-2 text-sm font-semibold leading-relaxed text-ocean-700">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Fish Guide + Culture & Chopsticks */}
      <section className="bg-white px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-12">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-700">Seafood Reference</p>
            <h2 className="mt-2 font-serif text-3xl font-black tracking-tight text-ocean-950 sm:text-4xl">
              Popular Sushi Fish Guide
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FISH_GUIDE.map((fish) => (
                <div
                  key={fish.name}
                  className="rounded-2xl border border-ocean-900/10 bg-[#f6fcfd] p-5"
                >
                  <h3 className="text-base font-black text-ocean-950">{fish.name}</h3>
                  <p className="mt-1.5 text-sm font-semibold leading-relaxed text-ocean-700">{fish.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[1.75rem] border border-ocean-900/10 bg-[#f6fcfd] p-6 sm:p-8">
              <h2 className="flex items-center gap-2.5 text-lg font-black uppercase tracking-wider text-ocean-950">
                <BookOpen className="h-5 w-5 text-cyan-700" />
                Japanese Dining Culture
              </h2>
              <ul className="mt-5 space-y-3">
                {[
                  "Respect for freshness and clean ingredients",
                  "Balance of flavor, temperature, and texture",
                  "Small plates meant to be ordered gradually and shared",
                  "Appreciation for craft across both sushi bar and hibachi grill",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-3 text-sm font-semibold text-ocean-800">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[1.75rem] border border-ocean-900/10 bg-[#f6fcfd] p-6 sm:p-8">
              <h2 className="flex items-center gap-2.5 text-lg font-black uppercase tracking-wider text-ocean-950">
                <Utensils className="h-5 w-5 text-cyan-700" />
                How to Use Chopsticks
              </h2>
              <ol className="mt-5 space-y-3 text-sm font-semibold text-ocean-800">
                <li className="flex gap-3">
                  <span className="font-black text-cyan-700">1.</span>
                  Hold the top chopstick like a pencil between your thumb, index, and middle fingers.
                </li>
                <li className="flex gap-3">
                  <span className="font-black text-cyan-700">2.</span>
                  Rest the bottom chopstick steadily against the base of your thumb and ring finger.
                </li>
                <li className="flex gap-3">
                  <span className="font-black text-cyan-700">3.</span>
                  Move only the top chopstick to gently grip sushi or hibachi bites.
                </li>
              </ol>
              <p className="mt-5 text-xs font-semibold italic text-ocean-600">
                Chopsticks are traditional, and forks are always available upon request.
              </p>
            </div>
          </div>

          <div className="rounded-[2rem] bg-ocean-950 p-8 text-center text-white shadow-xl shadow-ocean-900/15 sm:p-10">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-200">
              Our Story · Since {AYCE_SUMMARY.sinceYear}
            </p>
            <p className="mx-auto mt-4 max-w-2xl font-serif text-xl font-bold italic leading-relaxed text-cyan-50/90 sm:text-2xl">
              &ldquo;Ocean Samurai was founded in 2021 to bring a welcoming Japanese sushi and hibachi experience to our community — combining fresh craftsmanship with an approachable All-You-Can-Eat format.&rdquo;
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
