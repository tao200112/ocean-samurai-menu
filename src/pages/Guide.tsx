import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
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
  AYCE_RULES,
  AYCE_SUMMARY,
  AYCE_SURCHARGES,
  DINNER_AYCE,
  LUNCH_AYCE,
} from "@/lib/ayceConfig";
import { useScrollReveal } from "@/lib/useReveal";

const MENU_LABELS = [
  {
    label: "Raw",
    desc: "Contains raw fish or seafood prepared fresh at the sushi bar.",
    badgeClass: "border-raw/45 bg-raw/10 text-raw",
    icon: Fish,
  },
  {
    label: "Gluten Free",
    desc: "Prepared without gluten-containing ingredients. Gluten-free soy sauce is available upon request.",
    badgeClass: "border-gold/50 bg-gold/12 text-gold-light",
    icon: ShieldCheck,
  },
  {
    label: "Spicy",
    desc: "Prepared with chili, sriracha, spicy mayo, or sweet wasabi.",
    badgeClass: "border-crimson/55 bg-crimson/14 text-[#ff7d66]",
    icon: Flame,
  },
  {
    label: "Vegetarian",
    desc: "Meat-free and seafood-free vegetarian selection.",
    badgeClass: "border-veg/45 bg-veg/10 text-veg",
    icon: Leaf,
  },
  {
    label: "Add-on (+$1)",
    desc: "Optional roll add-ons (soy wrap, cream cheese, avocado, mango, fish roe, etc.) at $1 extra per add-on, per roll.",
    badgeClass: "border-gold/45 bg-gold/16 text-gold-light",
    icon: Sparkles,
  },
  {
    label: "Sashimi (+$1)",
    desc: "Rice-free sashimi slices available for $1 extra per 2 pieces.",
    badgeClass: "border-raw/45 bg-surface-elevated text-raw",
    icon: Fish,
  },
];

const ORDERING_STEPS = [
  {
    step: "01",
    title: "Choose AYCE or À La Carte",
    desc: "Each table chooses either All-You-Can-Eat or À La Carte — both options cannot be combined at the same table.",
  },
  {
    step: "02",
    title: "Place Your First Round",
    desc: "Your 100-minute dining period begins when the first order is placed. Order up to 4 regular items plus up to 4 orders of sashimi or nigiri per person per round.",
  },
  {
    step: "03",
    title: "Pace & Enjoy",
    desc: "Finish your current plates before ordering the next round so every dish arrives crisp, fresh, and without food waste.",
  },
  {
    step: "04",
    title: "Last Call & Dessert",
    desc: "Final orders are taken 20 minutes before the end of your 100-minute dining period — save room for Hershey's Ice Cream.",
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
  {
    title: "Yakisoba & Fried Rice",
    desc: "Wok-tossed Japanese noodles and savory hibachi fried rice with beef, shrimp, chicken, or fresh vegetables.",
    image: "/menu/rice/beef-fried-rice.jpg",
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
  useScrollReveal();

  return (
    <div className="bg-obsidian text-ivory">
      {/* Hero + Lunch & Dinner Pricing Cards */}
      <section
        className="border-b border-gold/18 px-5 py-16 sm:px-8 lg:py-24"
        style={{
          background:
            "linear-gradient(180deg, #090d11 0%, #0e151d 55%, #090d11 100%)",
        }}
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="rv mx-auto max-w-2xl text-center">
            <p className="editorial-eyebrow">
              {AYCE_SUMMARY.itemCountLabel} &middot; {AYCE_SUMMARY.timeLimitLabel}
            </p>
            <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.06] text-ivory sm:text-6xl">
              All You Can Eat <em className="italic text-gold-light">Dining Guide</em>
            </h1>
            <div className="gold-rule mx-auto mt-5" />
            <p className="mt-5 text-base font-light leading-relaxed text-ivory-soft/90">
              Lunch and Dinner pricing, round limits, add-ons, and sushi fundamentals — everything to know before placing your first order at Ocean Samurai.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button size="lg" asChild>
                <Link to="/menu">
                  Browse AYCE Menu
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/locations">Check Store Availability</Link>
              </Button>
            </div>
          </div>

          {/* Lunch vs Dinner Side-by-Side Double-Framed Cards */}
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {/* Lunch Card */}
            <article className="rv editorial-pcard p-8 sm:p-10">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] uppercase tracking-[0.28em] text-gold">{LUNCH_AYCE.eyebrow}</p>
                <span className="rounded-[2px] border border-gold/25 bg-obsidian/65 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory-soft">
                  {LUNCH_AYCE.scheduleShort}
                </span>
              </div>
              <h2 className="mt-2 font-serif text-4xl font-medium text-ivory sm:text-[44px]">
                {LUNCH_AYCE.title}
              </h2>
              <p className="mt-1.5 text-xs tracking-[0.12em] text-muted-foreground">
                {LUNCH_AYCE.schedule}
              </p>

              <div className="mt-7 space-y-4">
                {LUNCH_AYCE.brackets.map((row) => (
                  <div key={row.label} className="flex items-baseline">
                    <span className="text-sm font-normal text-ivory-soft">{row.label}</span>
                    <span className="dotted-leader" />
                    <span className="font-serif text-3xl font-medium leading-none text-gold-light">
                      {row.price}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-6 border-t border-gold/15 pt-4 text-xs leading-relaxed text-muted-foreground">
                {LUNCH_AYCE.disclaimer}
              </p>
            </article>

            {/* Dinner Card (Featured) */}
            <article className="rv d1 editorial-pcard editorial-pcard-feature p-8 sm:p-10">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] uppercase tracking-[0.28em] text-gold-light">
                  {DINNER_AYCE.eyebrow}
                </p>
                <span className="rounded-[2px] border border-gold/45 bg-gold/14 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-gold-light">
                  Christiansburg
                </span>
              </div>
              <h2 className="mt-2 font-serif text-4xl font-medium text-ivory sm:text-[44px]">
                {DINNER_AYCE.title}
              </h2>
              <p className="mt-1.5 text-xs tracking-[0.12em] text-muted-foreground">
                {DINNER_AYCE.schedule}
              </p>

              <div className="mt-7 space-y-4">
                {DINNER_AYCE.brackets.map((row) => (
                  <div key={row.label} className="flex items-baseline">
                    <span className="text-sm font-normal text-ivory">{row.label}</span>
                    <span className="dotted-leader" />
                    <span className="font-serif text-3xl font-medium leading-none text-gold-light">
                      {row.price}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-6 border-t border-gold/20 pt-4 text-xs leading-relaxed text-ivory-soft/80">
                {DINNER_AYCE.disclaimer}
              </p>
            </article>
          </div>

          {/* Surcharges & Availability Note */}
          <div className="rv d2 mt-6 grid gap-4 md:grid-cols-2">
            {AYCE_SURCHARGES.map((extra) => (
              <div
                key={extra.title}
                className="flex items-start justify-between gap-4 rounded-[12px] border border-gold/20 bg-surface p-5"
              >
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold-light">
                    {extra.title}
                  </p>
                  <p className="mt-1.5 text-sm font-light leading-relaxed text-muted-foreground">
                    {extra.detail}
                  </p>
                </div>
                <span className="shrink-0 font-serif text-2xl font-medium text-gold-light">
                  {extra.price}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-5 text-center text-xs text-muted-foreground">
            Note: All-You-Can-Eat is served at our Christiansburg location. Blacksburg currently offers regular à la carte dining and online ordering while AYCE is temporarily unavailable.
          </p>
        </div>
      </section>

      {/* Please Read Before Starting — Official Rules */}
      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="rv mb-10 max-w-2xl">
            <p className="editorial-eyebrow">Please Read Before Starting</p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-ivory sm:text-5xl">
              Dining Rules &amp; <em className="italic text-gold-light">Policies</em>
            </h2>
            <div className="gold-rule-left mt-5" />
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {AYCE_RULES.map((rule, idx) => (
              <div
                key={rule.title}
                className={cn(
                  "rv flex flex-col justify-between rounded-[12px] border border-gold/20 bg-surface p-6",
                  idx % 3 === 1 && "d1",
                  idx % 3 === 2 && "d2"
                )}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />
                    <span className="rounded-[2px] border border-gold/30 bg-gold/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-gold-light">
                      {rule.highlight}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-ivory">{rule.title}</h3>
                  <p className="mt-2.5 text-sm font-light leading-relaxed text-ivory-soft/85">
                    {rule.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="rv mt-6 flex items-start gap-4 rounded-[12px] border border-crimson/35 bg-crimson/10 p-5">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#ff7d66]" />
            <p className="text-sm font-light leading-relaxed text-ivory-soft">
              <strong className="font-medium text-ivory">Health &amp; Allergy Notice:</strong> Consuming raw or undercooked items may increase the risk of foodborne illness. Please advise your server of any food allergies or special diets before ordering.
            </p>
          </div>
        </div>
      </section>

      {/* Menu Label Legend */}
      <section className="border-y border-gold/14 bg-obsidian-soft px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="rv mb-10 max-w-2xl">
            <p className="editorial-eyebrow">Menu Key</p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-ivory sm:text-5xl">
              Understanding Menu <em className="italic text-gold-light">Labels</em>
            </h2>
            <div className="gold-rule-left mt-5" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MENU_LABELS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rv rounded-[12px] border border-gold/18 bg-surface p-5"
                >
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-[2px] border px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em]",
                      item.badgeClass
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {item.label}
                  </span>
                  <p className="mt-3 text-sm font-light leading-relaxed text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Step by Step */}
      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-[1060px]">
          <div className="rv mb-12 text-center">
            <p className="editorial-eyebrow">How It Works</p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-ivory sm:text-5xl">
              How to Enjoy <em className="italic text-gold-light">AYCE</em>
            </h2>
            <div className="gold-rule mx-auto mt-5" />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {ORDERING_STEPS.map((step) => (
              <div
                key={step.step}
                className="rv flex gap-5 rounded-[12px] border border-gold/20 bg-surface p-6"
              >
                <span className="font-serif text-4xl font-medium leading-none text-gold/80">
                  {step.step}
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-medium text-ivory">{step.title}</h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-muted-foreground">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="rv mt-6 flex items-start gap-3 rounded-[10px] border border-gold/25 bg-surface-elevated p-5 text-sm font-light text-ivory-soft">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            <p>
              <strong className="font-medium text-gold-light">Dining Tip:</strong> Ordering gradually keeps every tempura, sushi roll, and hibachi dish arriving hot and crisp while helping prevent food waste.
            </p>
          </div>
        </div>
      </section>

      {/* Sushi Basics */}
      <section className="border-t border-gold/14 bg-obsidian-soft px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="rv mb-10 max-w-2xl">
            <p className="editorial-eyebrow">New to Sushi?</p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-ivory sm:text-5xl">
              Sushi &amp; Hibachi <em className="italic text-gold-light">Basics</em>
            </h2>
            <div className="gold-rule-left mt-5" />
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SUSHI_BASICS.map((item) => (
              <div
                key={item.title}
                className="rv group overflow-hidden rounded-[12px] border border-gold/18 bg-surface transition-all duration-300 hover:border-gold/45"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-obsidian-deep">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-2xl font-medium text-gold-light">{item.title}</h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Fish Guide + Culture & Story */}
      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-[1200px] space-y-14">
          <div className="rv">
            <p className="editorial-eyebrow">Seafood Reference</p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-ivory sm:text-4xl">
              Popular Sushi Fish Guide
            </h2>
            <div className="gold-rule-left mt-4" />
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FISH_GUIDE.map((fish) => (
                <div
                  key={fish.name}
                  className="rounded-[10px] border border-gold/18 bg-surface p-5"
                >
                  <h3 className="font-serif text-xl font-medium text-gold-light">{fish.name}</h3>
                  <p className="mt-1.5 text-sm font-light leading-relaxed text-muted-foreground">
                    {fish.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rv rounded-[12px] border border-gold/18 bg-surface p-7">
              <h2 className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.24em] text-gold">
                <BookOpen className="h-4 w-4" />
                Japanese Dining Culture
              </h2>
              <ul className="mt-5 space-y-3">
                {[
                  "Respect for freshness and clean ingredients",
                  "Balance of flavor, temperature, and texture",
                  "Small plates meant to be ordered gradually and shared",
                  "Appreciation for craft across both sushi bar and hibachi grill",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-3 text-sm font-light text-ivory-soft">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rv d1 rounded-[12px] border border-gold/18 bg-surface p-7">
              <h2 className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.24em] text-gold">
                <Utensils className="h-4 w-4" />
                How to Use Chopsticks
              </h2>
              <ol className="mt-5 space-y-3 text-sm font-light text-ivory-soft">
                <li className="flex gap-3">
                  <span className="font-serif text-base font-medium text-gold-light">1.</span>
                  Hold the top chopstick like a pencil between your thumb, index, and middle fingers.
                </li>
                <li className="flex gap-3">
                  <span className="font-serif text-base font-medium text-gold-light">2.</span>
                  Rest the bottom chopstick steadily against the base of your thumb and ring finger.
                </li>
                <li className="flex gap-3">
                  <span className="font-serif text-base font-medium text-gold-light">3.</span>
                  Move only the top chopstick to gently grip sushi or hibachi bites.
                </li>
              </ol>
              <p className="mt-5 text-xs italic text-muted-foreground">
                Chopsticks are traditional, and forks are always available upon request.
              </p>
            </div>
          </div>

          <div className="rv editorial-pcard p-9 text-center sm:p-12">
            <p className="editorial-eyebrow">Our Story &middot; Since {AYCE_SUMMARY.sinceYear}</p>
            <p className="mx-auto mt-4 max-w-2xl font-serif text-2xl italic leading-relaxed text-ivory sm:text-3xl">
              &ldquo;Ocean Samurai was founded in 2021 to bring a welcoming Japanese sushi and hibachi experience to our community — combining fresh craftsmanship with an approachable All-You-Can-Eat format.&rdquo;
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
