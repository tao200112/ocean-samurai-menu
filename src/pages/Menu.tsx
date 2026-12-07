import { useState, useMemo, useEffect } from "react";
import { ArrowRight, Info, Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Link, useSearchParams } from "react-router-dom";
import menuData from "../../data/menu-completed.json";
import categoriesData from "../../data/menu-categories.json";
import { DINNER_AYCE, LUNCH_AYCE } from "@/lib/ayceConfig";

type MenuItem = (typeof menuData)[number];

const CATEGORIES = ["All", ...categoriesData.map((c) => c.display_name)];

const FILTERS = [
  { label: "No Raw Fish", key: "no_raw" },
  { label: "Gluten Free", key: "gluten_free" },
  { label: "Vegetarian", key: "vegetarian" },
  { label: "Spicy", key: "spicy" },
  { label: "Beginner Friendly", key: "beginner_friendly" },
];

export default function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const initialCategory = searchParams.get("category") || "All";
  const [activeCategory, setActiveCategory] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : "All"
  );
  const initialFilters = (searchParams.get("filters") || "")
    .split(",")
    .filter((filter) => FILTERS.some((item) => item.key === filter));
  const [activeFilters, setActiveFilters] = useState<string[]>(initialFilters);

  useEffect(() => {
    const paramCat = searchParams.get("category") || "All";
    if (CATEGORIES.includes(paramCat) && paramCat !== activeCategory) {
      setActiveCategory(paramCat);
    }
  }, [searchParams]);

  useEffect(() => {
    const nextParams = new URLSearchParams();
    if (activeCategory !== "All") nextParams.set("category", activeCategory);
    if (searchQuery.trim()) nextParams.set("q", searchQuery.trim());
    if (activeFilters.length > 0) nextParams.set("filters", activeFilters.join(","));
    if (nextParams.toString() !== searchParams.toString()) {
      setSearchParams(nextParams, { replace: true });
    }
  }, [activeCategory, activeFilters, searchQuery, searchParams, setSearchParams]);

  const toggleFilter = (key: string) => {
    setActiveFilters((prev) =>
      prev.includes(key) ? prev.filter((f) => f !== key) : [...prev, key]
    );
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: menuData.length };
    for (const item of menuData) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    return menuData.filter((item) => {
      if (activeCategory !== "All" && item.category !== activeCategory) {
        return false;
      }

      if (activeFilters.includes("no_raw") && item.is_raw) return false;
      if (activeFilters.includes("vegetarian") && !item.dietary_flags?.includes("vegetarian")) return false;
      if (activeFilters.includes("spicy") && (item.spice_level || 0) === 0) return false;
      if (activeFilters.includes("gluten_free") && !item.dietary_flags?.includes("gluten_free")) return false;
      if (activeFilters.includes("beginner_friendly") && !item.beginner_friendly) return false;

      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        const searchableText = [
          item.name,
          item.display_name,
          ...(item.aliases || []),
          item.description_short,
          item.description_long,
          ...(item.ingredients_known || []),
          ...(item.ingredients_inferred || []),
          ...(item.proteins || []),
          ...(item.vegetables || []),
          ...(item.sauces || []),
          ...(item.allergens || []),
          ...(item.search_keywords || []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!searchableText.includes(query)) return false;
      }

      return true;
    });
  }, [activeCategory, activeFilters, searchQuery]);

  const getItemImage = (item: MenuItem) => {
    if (item.image?.main) return item.image.main;
    if (item.category.includes("Roll")) return "/home/category-sushi-rolls.webp";
    if (item.category === "Nigiri" || item.category === "Sashimi") return "/home/category-nigiri-sashimi.webp";
    if (item.category === "Hibachi" || item.category === "Teriyaki") return "/home/category-hibachi-teriyaki.webp";
    return "/home/ayce-spread.webp";
  };

  const getItemBadge = (item: MenuItem) => {
    if (item.sashimi_surcharge) return "+$1 / 2 pcs";
    if (item.tier?.includes("add_on")) return "+$1 / roll";
    if (item.tier?.includes("condiment")) return "Condiment";
    return "AYCE";
  };

  return (
    <div className="flex h-full min-w-0 flex-col overflow-x-clip bg-obsidian text-ivory">
      {/* Editorial Menu Header + Lunch/Dinner Pricing Ribbon */}
      <section className="border-b border-gold/18 bg-obsidian-soft px-5 py-10 sm:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="editorial-eyebrow">Made Fresh to Order</p>
              <h1 className="mt-2 font-serif text-4xl font-medium tracking-[0.01em] text-ivory sm:text-5xl">
                Our <em className="italic text-gold-light">Menu</em>
              </h1>
              <div className="gold-rule-left mt-4" />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-[8px] border border-gold/22 bg-surface px-4 py-3">
                <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
                  Lunch AYCE · {LUNCH_AYCE.scheduleShort}
                </p>
                <p className="mt-1 font-serif text-2xl font-medium text-gold-light">
                  {LUNCH_AYCE.adultPrice}
                  <span className="ml-2 font-sans text-xs font-light text-muted-foreground">
                    Kids 4–10 {LUNCH_AYCE.brackets[1].price} · 3 &amp; Under Free
                  </span>
                </p>
              </div>
              <div className="rounded-[8px] border border-gold/42 bg-surface-elevated px-4 py-3">
                <p className="text-[10px] uppercase tracking-[0.22em] text-gold-light">
                  Dinner AYCE · {DINNER_AYCE.scheduleShort}
                </p>
                <p className="mt-1 font-serif text-2xl font-medium text-gold-light">
                  {DINNER_AYCE.adultPrice}
                  <span className="ml-2 font-sans text-xs font-light text-muted-foreground">
                    Kids 4–10 {DINNER_AYCE.brackets[1].price} · 3 &amp; Under Free
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gold/12 pt-4 text-xs text-muted-foreground">
            <p>
              Up to 4 regular items + 4 orders of sashimi or nigiri per person per round &middot; Roll add-ons +$1/roll &middot; Sashimi +$1/2 pcs
            </p>
            <Link
              to="/guide"
              className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-light transition hover:text-ivory"
            >
              Full AYCE Rules
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Sticky Category Navigation */}
      <div className="sticky top-[61px] z-30 border-b border-gold/18 bg-obsidian/95 shadow-[0_10px_28px_rgba(0,0,0,0.45)] backdrop-blur-md">
        <div className="relative mx-auto max-w-[1200px]">
          <div className="flex overflow-x-auto px-5 pt-2.5 pr-12 scrollbar-hide sm:px-8 sm:pr-14">
            <div className="flex gap-6">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                      "flex items-center gap-2 whitespace-nowrap border-b-2 pb-3 pt-1 text-[12px] uppercase tracking-[0.16em] transition-colors",
                      isActive
                        ? "border-gold font-medium text-gold-light"
                        : "border-transparent font-normal text-muted-foreground hover:text-ivory"
                    )}
                  >
                    <span>{cat}</span>
                    <span
                      className={cn(
                        "rounded-[2px] px-1.5 py-0.5 text-[10px]",
                        isActive ? "bg-gold/18 text-gold-light" : "bg-surface-elevated text-muted-foreground"
                      )}
                    >
                      {categoryCounts[cat] || 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-obsidian to-transparent" />
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1200px] space-y-7 px-5 py-8 sm:px-8">
        {/* Contextual Surcharge Callout */}
        {(activeCategory === "Sashimi" || activeCategory === "Add-ons") && (
          <div className="flex items-start gap-3 rounded-[10px] border border-gold/30 bg-surface p-4 text-sm text-ivory-soft">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            <p>
              {activeCategory === "Sashimi"
                ? "Sashimi is $1 extra per 2 pieces during All-You-Can-Eat. Guests may order up to 4 orders of sashimi or nigiri per person per round."
                : "Roll add-ons are $1 extra per add-on, per roll. Ask your server to customize any sushi roll."}
            </p>
          </div>
        )}

        {/* Search & Dietary Filters */}
        <div className="rounded-[12px] border border-gold/18 bg-surface p-4 sm:p-5">
          <div className="relative mb-4">
            <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center">
              <Search className="h-4 w-4 text-gold/75" />
            </div>
            <input
              type="text"
              placeholder="Search dishes, ingredients, sauces, or dietary notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-12 w-full rounded-[4px] border border-gold/22 bg-obsidian/80 pl-11 pr-10 text-sm text-ivory transition-colors placeholder:text-muted-foreground/75 focus:border-gold focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-3 flex items-center text-muted-foreground hover:text-gold-light"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="mb-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-gold">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <h2>Filter by Dietary Preference</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const isActive = activeFilters.includes(filter.key);
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => toggleFilter(filter.key)}
                  aria-pressed={isActive}
                  className={cn(
                    "flex h-9 shrink-0 items-center justify-center rounded-[2px] border px-4 text-[11px] font-medium uppercase tracking-[0.16em] transition-all duration-200",
                    isActive
                      ? "border-gold bg-gold text-obsidian"
                      : "border-gold/25 bg-obsidian/60 text-ivory-soft hover:border-gold/55 hover:text-gold-light"
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gold/12 pt-3">
            <p className="text-xs tracking-[0.06em] text-muted-foreground" aria-live="polite">
              Showing <span className="font-medium text-ivory">{filteredItems.length}</span> of {menuData.length} items
              {activeCategory !== "All" && (
                <span className="text-gold-light"> &middot; {activeCategory}</span>
              )}
            </p>
            {(searchQuery.trim() || activeFilters.length > 0 || activeCategory !== "All") && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveFilters([]);
                  setActiveCategory("All");
                }}
                className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-gold-light hover:text-ivory"
              >
                <X className="h-3.5 w-3.5" />
                Reset All
              </button>
            )}
          </div>
        </div>

        {/* Responsive Dark-Slate Menu Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => {
              const displayTags: string[] = [];
              if (item.is_raw) displayTags.push("Raw");
              if (item.dietary_flags?.includes("gluten_free")) displayTags.push("GF");
              if ((item.spice_level || 0) > 0) displayTags.push("Spicy");
              if (item.dietary_flags?.includes("vegetarian")) displayTags.push("Veg");

              const badgeText = getItemBadge(item);
              const isExtraCharge = Boolean(item.sashimi_surcharge || item.tier?.includes("add_on"));

              return (
                <Link to={`/menu/${item.id}`} key={item.id} className="group block min-w-0">
                  <Card className="flex h-full min-w-0 flex-col overflow-hidden rounded-[12px] border border-gold/18 bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-gold/48 hover:shadow-[0_24px_54px_rgba(0,0,0,0.55)]">
                    <div className="relative aspect-[16/11] w-full overflow-hidden bg-obsidian-deep">
                      <img
                        src={getItemImage(item)}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-surface via-surface/30 to-transparent" />
                      <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                        {displayTags.map((tag) => (
                          <span
                            key={tag}
                            className={cn(
                              "rounded-[2px] border px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] backdrop-blur-sm",
                              tag === "Raw"
                                ? "border-raw/45 bg-obsidian/80 text-raw"
                                : tag === "Spicy"
                                  ? "border-crimson/55 bg-obsidian/80 text-[#ff7d66]"
                                  : tag === "GF"
                                    ? "border-gold/50 bg-obsidian/80 text-gold-light"
                                    : "border-veg/45 bg-obsidian/80 text-veg"
                            )}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      {item.pieces && (
                        <span className="absolute bottom-2.5 right-3 rounded-[2px] border border-gold/25 bg-obsidian/85 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-ivory-soft backdrop-blur-sm">
                          {item.pieces} pcs
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="min-w-0 break-words font-serif text-[23px] font-medium leading-snug text-ivory transition-colors group-hover:text-gold-light">
                            {item.name}
                          </h3>
                          <span
                            className={cn(
                              "mt-1 shrink-0 whitespace-nowrap rounded-[2px] border px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em]",
                              isExtraCharge
                                ? "border-gold/45 bg-gold/14 text-gold-light"
                                : "border-gold/20 bg-obsidian/60 text-muted-foreground"
                            )}
                          >
                            {badgeText}
                          </span>
                        </div>
                        <p className="mt-2 line-clamp-2 break-words text-sm font-light leading-relaxed text-muted-foreground">
                          {item.description_short}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-gold/12 pt-3">
                        <span className="text-[10px] uppercase tracking-[0.22em] text-gold/85">
                          {item.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] text-ivory-soft transition-colors group-hover:text-gold-light">
                          Details
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="rounded-[12px] border border-gold/20 bg-surface py-16 text-center">
            <p className="font-serif text-2xl text-ivory">No dishes matched your filters.</p>
            <p className="mt-2 text-sm font-light text-muted-foreground">
              Try clearing a dietary tag or switching back to All categories.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setActiveFilters([]);
                setActiveCategory("All");
              }}
              className="mt-6"
            >
              Reset Search &amp; Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
