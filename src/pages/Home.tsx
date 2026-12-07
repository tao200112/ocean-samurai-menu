import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ShipWheel,
  Sparkles,
  Users,
  Waves,
} from "lucide-react";
import { Link } from "react-router-dom";
import { OrderLocationMenu } from "@/components/OrderLocationMenu";
import { AYCE_PRICING, AYCE_SUMMARY, AYCE_SURCHARGES } from "@/lib/ayceConfig";

const MENU_CATEGORIES = [
  {
    name: "Sushi & Specialty Rolls",
    note: "Classic favorites, house specialty rolls, crispy tempura, and signature sauces.",
    to: "/menu?category=Special%20Rolls",
    image: "/home/category-sushi-rolls.webp",
  },
  {
    name: "Nigiri & Sashimi",
    note: "Fresh raw and cooked cuts with clear labels — sashimi +$1 per 2 pieces.",
    to: "/menu?category=Nigiri",
    image: "/home/category-nigiri-sashimi.webp",
  },
  {
    name: "Hibachi & Teriyaki",
    note: "Steak, chicken, shrimp, vegetables, and crispy Chicken Katsu.",
    to: "/menu?category=Hibachi",
    image: "/home/category-hibachi-teriyaki.webp",
  },
  {
    name: "Appetizers & Salads",
    note: "Tempura, beef & shrimp dumplings, crab rangoon, takoyaki, and fresh salads.",
    to: "/menu?category=Appetizers",
    image: "/home/category-appetizers.webp",
  },
  {
    name: "Noodles, Rice & Ice Cream",
    note: "Yakisoba, beef/shrimp/chicken/veg fried rice, and Hershey's ice cream.",
    to: "/menu?category=Rice",
    image: "/home/category-noodles-rice-dessert.webp",
  },
];

const RAIL_IMAGES = [
  { src: "/home/category-sushi-rolls.webp", alt: "Ocean Samurai specialty sushi rolls" },
  { src: "/home/category-nigiri-sashimi.webp", alt: "Fresh nigiri and sashimi platter" },
  { src: "/home/category-hibachi-teriyaki.webp", alt: "Hibachi steak, chicken, and vegetables" },
  { src: "/home/category-appetizers.webp", alt: "Tempura, dumplings, and Japanese appetizers" },
  { src: "/home/category-noodles-rice-dessert.webp", alt: "Yakisoba noodles and fried rice" },
  { src: "/home/ayce-spread.webp", alt: "All You Can Eat sushi and hibachi spread" },
];

export default function HomePage() {
  return (
    <div className="overflow-hidden bg-[#eaf8fb] text-[#07384e]">
      {/* Hero */}
      <section className="ocean-hero relative isolate min-h-[calc(100vh-72px)] overflow-hidden">
        <div className="wave-field" />
        <div className="mx-auto grid min-h-[calc(100vh-72px)] max-w-7xl items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:py-16">
          <div className="relative z-10 max-w-3xl">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/55 bg-white/75 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-ocean-800 shadow-sm backdrop-blur">
                <Waves className="h-4 w-4 text-cyan-600" />
                Since {AYCE_SUMMARY.sinceYear}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-coral px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-white shadow-lg shadow-coral/25">
                <Sparkles className="h-4 w-4" />
                Sushi + Hibachi
              </span>
            </div>

            <h1 className="max-w-4xl font-serif text-[clamp(3.6rem,11vw,8.5rem)] font-black leading-[0.86] tracking-[-0.045em] text-ocean-950">
              From the grill.
              <span className="block text-ocean-600">To the roll.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg font-semibold leading-relaxed text-ocean-800 sm:text-2xl">
              Japanese hibachi, fresh sushi, sashimi, and over 90 All-You-Can-Eat items made to order.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <OrderLocationMenu fullWidth className="sm:w-auto" />
              <Button
                size="lg"
                variant="outline"
                className="h-14 rounded-full border-ocean-700/20 bg-white/75 px-8 text-ocean-900 hover:bg-white"
                asChild
              >
                <Link to="/menu">View Menu</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-14 rounded-full border-ocean-700/20 bg-white/75 px-8 text-ocean-900 hover:bg-white"
                asChild
              >
                <Link to="/guide">AYCE Guide</Link>
              </Button>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/60 bg-white/70 p-4 shadow-sm backdrop-blur">
                <Clock className="h-5 w-5 text-cyan-600" />
                <p className="mt-3 text-sm font-black text-ocean-950">AYCE · {AYCE_SUMMARY.adultPrice}</p>
                <p className="mt-1 text-xs font-semibold text-ocean-700">
                  {AYCE_SUMMARY.itemCountLabel} · 100-minute dining.
                </p>
              </div>
              <div className="rounded-3xl border border-white/60 bg-white/70 p-4 shadow-sm backdrop-blur">
                <ShipWheel className="h-5 w-5 text-cyan-600" />
                <p className="mt-3 text-sm font-black text-ocean-950">Fresh Sushi</p>
                <p className="mt-1 text-xs font-semibold text-ocean-700">
                  Rolls, nigiri, sashimi, and crisp appetizers.
                </p>
              </div>
              <div className="rounded-3xl border border-white/60 bg-white/70 p-4 shadow-sm backdrop-blur">
                <CheckCircle2 className="h-5 w-5 text-cyan-600" />
                <p className="mt-3 text-sm font-black text-ocean-950">Hibachi &amp; Wok</p>
                <p className="mt-1 text-xs font-semibold text-ocean-700">
                  Steak, chicken, shrimp, yakisoba, and fried rice.
                </p>
              </div>
            </div>
          </div>

          <div className="relative flex flex-col gap-4 lg:min-h-[640px] lg:justify-end">
            <div className="relative min-h-[380px] flex-1 lg:min-h-[600px]">
              <div className="absolute inset-x-4 bottom-2 top-8 rounded-[3rem] bg-ocean-900/10 blur-3xl" />
              <img
                src="/home/hero-ocean-samurai.webp"
                alt="Ocean Samurai sushi, hibachi, tempura, and rice spread on ocean blue plates"
                fetchPriority="high"
                className="hero-food-float h-full min-h-[380px] w-full rounded-[2.5rem] object-cover shadow-2xl shadow-ocean-900/25 ring-1 ring-white/70 lg:absolute lg:inset-0"
              />
              <div className="relative -mt-12 mx-3 rounded-[2rem] border border-white/70 bg-white/90 p-5 shadow-xl shadow-ocean-900/10 backdrop-blur lg:absolute lg:bottom-5 lg:left-5 lg:right-5 lg:mx-0 lg:mt-0">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan-700">Christiansburg &amp; Blacksburg</p>
                    <p className="mt-1 text-base font-black text-ocean-950 sm:text-lg">
                      Dine-in sushi &amp; hibachi, plus fast pickup ordering.
                    </p>
                  </div>
                  <Link
                    to="/locations"
                    className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-cyan-50 px-4 py-2 text-sm font-black text-ocean-900 transition hover:bg-cyan-100"
                  >
                    Two Locations
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="bg-white px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.24em] text-cyan-700">Menu</p>
              <h2 className="mt-3 max-w-2xl font-serif text-4xl font-black leading-tight tracking-[-0.035em] text-ocean-950 sm:text-6xl">
                Browse by craving, not by tiny menu text.
              </h2>
            </div>
            <Button
              variant="outline"
              className="w-fit rounded-full border-ocean-700/20 px-6 text-ocean-900 hover:bg-cyan-50"
              asChild
            >
              <Link to="/menu">
                Full Menu
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {MENU_CATEGORIES.map((item, index) => (
              <Link
                key={item.name}
                to={item.to}
                className={
                  index === 0
                    ? "menu-tide-card group sm:col-span-2 lg:col-span-2 lg:row-span-2"
                    : "menu-tide-card group"
                }
              >
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/92 via-ocean-950/25 to-transparent" />
                <div className="relative z-10 flex h-full min-h-72 flex-col justify-end p-5 text-white">
                  <span className="mb-3 w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-black uppercase tracking-[0.16em] backdrop-blur">
                    0{index + 1}
                  </span>
                  <h3 className="text-2xl font-black tracking-tight">{item.name}</h3>
                  <p className="mt-2 max-w-sm text-sm font-semibold leading-relaxed text-white/85">{item.note}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Single-Tier All You Can Eat Showcase */}
      <section className="relative overflow-hidden bg-[#d8f4fa] px-5 py-20 sm:px-8">
        <div className="wave-field opacity-70" />
        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.24em] text-cyan-700">All You Can Eat</p>
            <h2 className="mt-3 max-w-xl font-serif text-4xl font-black leading-tight tracking-[-0.035em] text-ocean-950 sm:text-6xl">
              One simple AYCE menu. Over 90 items.
            </h2>
            <p className="mt-5 max-w-xl text-base font-semibold leading-relaxed text-ocean-800">
              Enjoy sushi, rolls, nigiri, hibachi, teriyaki, yakisoba, fried rice, appetizers, and Hershey&apos;s ice cream under one straightforward All-You-Can-Eat price with a 100-minute dining window.
            </p>

            {/* Pricing Grid */}
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {AYCE_PRICING.map((tier, idx) => (
                <div
                  key={tier.label}
                  className={
                    idx === 0
                      ? "rounded-2xl bg-ocean-900 p-5 text-white shadow-lg shadow-ocean-900/15"
                      : "rounded-2xl border border-white/70 bg-white/85 p-5 text-ocean-950 shadow-sm backdrop-blur"
                  }
                >
                  <p className={idx === 0 ? "text-xs font-black uppercase tracking-[0.16em] text-cyan-200" : "text-xs font-black uppercase tracking-[0.16em] text-cyan-700"}>
                    {tier.label}
                  </p>
                  <p className="mt-2 text-3xl font-black tracking-tight">{tier.price}</p>
                  <p className={idx === 0 ? "mt-2 text-xs font-semibold text-cyan-50/80" : "mt-2 text-xs font-semibold text-ocean-700"}>
                    {tier.note}
                  </p>
                </div>
              ))}
            </div>

            {/* Surcharge Highlights */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {AYCE_SURCHARGES.map((extra) => (
                <div key={extra.title} className="rounded-2xl border border-ocean-900/10 bg-white/75 p-4 backdrop-blur">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-ocean-950">{extra.title}</p>
                    <span className="rounded-full bg-coral/15 px-2.5 py-0.5 text-xs font-black text-coral">
                      {extra.price}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-semibold leading-relaxed text-ocean-700">{extra.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button size="lg" className="gap-2 rounded-full bg-ocean-900 px-7 text-white hover:bg-ocean-800" asChild>
                <Link to="/guide">
                  Read AYCE Rules
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-ocean-700/20 bg-white/80 px-7 text-ocean-900 hover:bg-white"
                asChild
              >
                <Link to="/menu">Explore Menu</Link>
              </Button>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <img
              src="/home/ayce-spread.webp"
              alt="All You Can Eat sushi, nigiri, rolls, hibachi, and appetizers spread"
              loading="lazy"
              className="w-full rounded-[2.5rem] object-cover shadow-2xl shadow-ocean-900/20 ring-1 ring-white/70"
            />
            <div className="grid gap-3 rounded-[2rem] border border-white/70 bg-white/88 p-4 shadow-xl shadow-ocean-900/10 backdrop-blur sm:grid-cols-2">
              <div className="rounded-2xl bg-cyan-50 p-4">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan-700">Christiansburg</p>
                <p className="mt-1.5 text-sm font-black text-ocean-950">All-You-Can-Eat &amp; à la carte available.</p>
                <p className="mt-1 text-xs font-semibold text-ocean-700">1635 N Franklin St</p>
              </div>
              <div className="rounded-2xl bg-[#f6fcfd] p-4 border border-ocean-900/10">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-ocean-700">Blacksburg</p>
                <p className="mt-1.5 text-sm font-black text-ocean-950">À la carte available · AYCE paused.</p>
                <p className="mt-1 text-xs font-semibold text-ocean-700">1560 S Main St #116</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ocean Rail Gallery */}
      <section className="bg-ocean-950 py-16 text-white">
        <div className="mb-8 px-5 sm:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.24em] text-cyan-200">Ocean Rail</p>
              <h2 className="mt-3 font-serif text-4xl font-black tracking-[-0.035em] sm:text-5xl">
                A quick look before you dive in.
              </h2>
            </div>
            <p className="max-w-lg text-sm font-semibold leading-relaxed text-cyan-50/75">
              Fresh sushi rolls, seared hibachi favorites, crispy appetizers, and stir-fried noodles served hot to your table.
            </p>
          </div>
        </div>

        <div className="sushi-rail overflow-hidden">
          <div className="sushi-rail-track flex w-max gap-5 px-5 sm:px-8">
            {[...RAIL_IMAGES, ...RAIL_IMAGES].map((image, index) => (
              <div
                key={`${image.src}-${index}`}
                className="h-60 w-76 shrink-0 overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-xl shadow-black/20 sm:h-64 sm:w-80"
              >
                <img src={image.src} alt={image.alt} loading="lazy" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring Banner */}
      <section className="bg-[#d8f4fa] px-5 py-16 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 rounded-[2rem] bg-white/85 p-6 shadow-xl shadow-ocean-900/10 backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <div className="flex items-center gap-2 text-cyan-700">
              <Users className="h-5 w-5" />
              <p className="text-xs font-black uppercase tracking-[0.22em]">Now Hiring</p>
            </div>
            <h2 className="mt-3 text-3xl font-black text-ocean-950">Join the Ocean Samurai team.</h2>
            <p className="mt-1 text-sm font-semibold text-ocean-700">
              Front of house, servers, hosts, kitchen, and sushi bar support across both locations.
            </p>
          </div>
          <Button
            variant="outline"
            size="lg"
            className="gap-2 rounded-full border-ocean-700/20 bg-white text-ocean-900 hover:bg-cyan-50"
            asChild
          >
            <Link to="/hiring">
              View Jobs
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
