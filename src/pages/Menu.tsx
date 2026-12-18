import { useState, useMemo, useEffect, useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Info, Search, SlidersHorizontal, X } from "lucide-react";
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
  const activeStore = searchParams.get("store") === "blacksburg" ? "blacksburg" : "christiansburg";
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const initialCategory = searchParams.get("category") || "All";
  const [activeCategory, setActiveCategory] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : "All"
  );
  const initialFilters = (searchParams.get("filters") || "")
    .split(",")
    .filter((filter) => FILTERS.some((item) => item.key === filter));
  const [activeFilters, setActiveFilters] = useState<string[]>(initialFilters);
  const tabScrollRef = useRef<HTMLDivElement>(null);

  const scrollTabs = (direction: "left" | "right") => {
    tabScrollRef.current?.scrollBy({
      left: direction === "right" ? 280 : -280,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const paramCat = searchParams.get("category") || "All";
    if (CATEGORIES.includes(paramCat) && paramCat !== activeCategory) {
      setActiveCategory(paramCat);
    }
  }, [searchParams]);

  useEffect(() => {
    const nextParams = new URLSearchParams();
    if (searchParams.get("store")) nextParams.set("store", searchParams.get("store")!);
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
    if (item.sashimi_surcharge) return activeStore === "blacksburg" ? "Sashimi" : "+$1 / 2 pcs";
    if (item.tier?.includes("add_on")) return activeStore === "blacksburg" ? "Add-on" : "+$1 / roll";
    if (item.tier?.includes("condiment")) return "Condiment";
    return activeStore === "blacksburg" ? "À La Carte" : "AYCE";
  };

  return (
    <div className="flex h-full min-w-0 flex-col overflow-x-clip bg-[#f6fcfd] text-ocean-950">
      {/* Store-Aware Context Strip */}
      <div className="border-b border-ocean-900/10 bg-ocean-950 px-4 py-3 text-white sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          {activeStore === "blacksburg" ? (
            <p className="font-semibold text-cyan-50/90">
              <strong className="font-black text-white">Blacksburg Menu:</strong> À La Carte Dine-In &amp; Pickup (1560 S Main St #116 · AYCE temporarily unavailable)
            </p>
          ) : (
            <p className="font-semibold text-cyan-50/90">
              <strong className="font-black text-white">Christiansburg AYCE:</strong> Lunch {LUNCH_AYCE.adultPrice} (Mon–Fri 11AM–3PM)
              <span className="mx-2 text-cyan-200/60">|</span>
              Dinner {DINNER_AYCE.adultPrice} (Nights &amp; Weekends)
            </p>
          )}
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to={activeStore === "blacksburg" ? "/locations/blacksburg" : "/locations/christiansburg"}
              className="inline-flex items-center gap-1 font-black text-cyan-200 transition hover:text-white"
            >
              {activeStore === "blacksburg" ? "Blacksburg Store" : "Christiansburg Store"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/locations/greensboro"
              className="inline-flex items-center gap-1 font-black text-coral transition hover:text-white"
            >
              Greensboro Express Menu
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            {activeStore !== "blacksburg" && (
              <Link
                to="/guide"
                className="inline-flex items-center gap-1 font-black text-cyan-200 transition hover:text-white"
              >
                AYCE Rules
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Sticky Category Tabs — Flush Below 68px TopNav */}
      <div className="sticky top-[68px] z-30 border-b border-ocean-900/10 bg-white/95 shadow-sm shadow-ocean-900/5 backdrop-blur-md">
        <div className="relative mx-auto flex max-w-7xl items-center">
          <button
            type="button"
            aria-label="Scroll categories left"
            onClick={() => scrollTabs("left")}
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full text-ocean-700 transition hover:bg-ocean-50 hover:text-ocean-950 sm:ml-2 sm:flex"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div
            ref={tabScrollRef}
            className="flex flex-1 overflow-x-auto px-4 pt-2 scrollbar-hide sm:px-2"
          >
            <div className="flex gap-5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "flex items-center gap-1.5 whitespace-nowrap border-b-2 pb-3 pt-1 text-sm font-bold tracking-wide transition-colors",
                    activeCategory === cat
                      ? "border-ocean-700 text-ocean-950"
                      : "border-transparent text-ocean-700 hover:text-ocean-950"
                  )}
                >
                  <span>{cat}</span>
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[10px] font-black",
                      activeCategory === cat ? "bg-ocean-100 text-ocean-900" : "bg-ocean-50 text-ocean-600"
                    )}
                  >
                    {categoryCounts[cat] || 0}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            aria-label="Scroll categories right"
            onClick={() => scrollTabs("right")}
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full text-ocean-700 transition hover:bg-ocean-50 hover:text-ocean-950 sm:mr-2 sm:flex"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl space-y-6 p-4 sm:p-6">
        <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-700">
              {activeStore === "blacksburg" ? "Blacksburg, VA · À La Carte Menu" : "Christiansburg & Blacksburg, VA"}
            </p>
            <h1 className="mt-1 font-serif text-3xl font-black tracking-[-0.03em] text-ocean-950 sm:text-4xl">
              {activeStore === "blacksburg"
                ? "Ocean Samurai Blacksburg Sushi & Hibachi Menu"
                : "Ocean Samurai Sushi, Hibachi & AYCE Menu"}
            </h1>
          </div>
          <p className="text-xs font-bold text-ocean-700 sm:text-sm">
            {menuData.length} made-to-order rolls, nigiri, sashimi, hibachi &amp; starters
          </p>
        </header>

        {/* Contextual Surcharge Note for Sashimi / Add-ons */}
        {(activeCategory === "Sashimi" || activeCategory === "Add-ons") && (
          <div className="flex items-start gap-3 rounded-2xl border border-cyan-600/20 bg-cyan-50/90 p-4 text-sm font-semibold text-ocean-900">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-cyan-700" />
            <p>
              {activeCategory === "Sashimi"
                ? "Sashimi is $1 extra per 2 pieces during All-You-Can-Eat. Guests may order up to 4 orders of sashimi or nigiri per person per round."
                : "Roll add-ons are $1 extra per add-on, per roll. Ask your server to customize any sushi roll."}
            </p>
          </div>
        )}

        {/* Search and Filters */}
        <div className="rounded-[1.75rem] border border-ocean-900/10 bg-white p-4 shadow-sm sm:p-5">
          <div className="relative mb-4">
            <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center">
              <Search className="h-4 w-4 text-ocean-600" />
            </div>
            <input
              type="text"
              placeholder="Search dishes, ingredients, sauces, or dietary preferences..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-12 w-full rounded-full border border-ocean-900/12 bg-[#f6fcfd] pl-11 pr-10 text-sm font-semibold text-ocean-950 transition-all placeholder:text-ocean-600/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500/35"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-3 flex items-center text-ocean-600 hover:text-ocean-950"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="mb-3 flex items-center gap-2 text-xs font-black uppercase tracking-widest text-cyan-700">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <h2>Filter by dietary preference</h2>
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
                    "flex h-9 shrink-0 items-center justify-center rounded-full border px-4 text-xs font-bold transition-colors",
                    isActive
                      ? "border-ocean-900 bg-ocean-900 text-white shadow-sm"
                      : "border-ocean-900/12 bg-white text-ocean-800 hover:bg-cyan-50 hover:text-ocean-950"
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ocean-900/8 pt-3">
            <p className="text-sm font-bold text-ocean-700" aria-live="polite">
              Showing <span className="text-ocean-950">{filteredItems.length}</span> of {menuData.length} items
              {activeCategory !== "All" && (
                <span className="text-cyan-700"> in {activeCategory}</span>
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
                className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-cyan-700 hover:text-ocean-950"
              >
                <X className="h-4 w-4" />
                Reset all
              </button>
            )}
          </div>
        </div>

        {/* Previous Clean White Rounded Food Cards */}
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
                  <Card className="flex h-full min-w-0 flex-col overflow-hidden rounded-[1.5rem] border border-ocean-900/10 bg-white shadow-sm shadow-ocean-900/5 transition-all duration-200 hover:-translate-y-1 hover:border-cyan-500/35 hover:shadow-xl hover:shadow-ocean-900/12">
                    <div className="relative aspect-[16/11] w-full overflow-hidden bg-ocean-950">
                      <img
                        src={getItemImage(item)}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                        {displayTags.map((tag) => (
                          <span
                            key={tag}
                            className={cn(
                              "rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider shadow-sm",
                              tag === "Raw"
                                ? "bg-sky-600 text-white"
                                : tag === "Spicy"
                                  ? "bg-coral text-white"
                                  : tag === "GF"
                                    ? "bg-amber-400 text-ocean-950"
                                    : "bg-emerald-600 text-white"
                            )}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      {item.pieces && (
                        <span className="absolute bottom-3 right-3 rounded-full bg-ocean-950/80 px-2.5 py-1 text-[11px] font-black text-white backdrop-blur-sm">
                          {item.pieces} pcs
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="min-w-0 break-words text-lg font-black leading-snug text-ocean-950 transition-colors group-hover:text-cyan-700">
                            {item.name}
                          </h3>
                          <span
                            className={cn(
                              "shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-black",
                              isExtraCharge
                                ? "bg-coral/12 text-coral"
                                : item.tier?.includes("condiment")
                                  ? "bg-ocean-100 text-ocean-800"
                                  : "bg-cyan-50 text-ocean-900"
                            )}
                          >
                            {badgeText}
                          </span>
                        </div>
                        <p className="mt-2 line-clamp-2 break-words text-sm font-medium leading-relaxed text-ocean-700">
                          {item.description_short}
                        </p>
                        {item.proteins && item.proteins.length > 0 && (
                          <p className="mt-2 truncate text-xs font-semibold italic capitalize text-ocean-600">
                            {item.proteins.map((i: string) => i.replace(/_/g, " ")).join(", ")}
                          </p>
                        )}
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-ocean-900/8 pt-3">
                        <span className="text-[11px] font-black uppercase tracking-wider text-cyan-700">
                          {item.category}
                        </span>
                        <span className="inline-flex h-8 items-center rounded-full bg-ocean-900 px-3.5 text-xs font-black text-white transition-colors group-hover:bg-ocean-800">
                          Details
                        </span>
                      </div>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="rounded-[2rem] border border-ocean-900/10 bg-white py-14 text-center text-ocean-700 shadow-sm">
            <p className="text-base font-bold text-ocean-950">No menu items matched your current search or filters.</p>
            <p className="mt-1 text-sm">Try removing a dietary filter or switching to All categories.</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setActiveFilters([]);
                setActiveCategory("All");
              }}
              className="mt-5 rounded-full border-ocean-700/20 text-ocean-900 hover:bg-cyan-50"
            >
              Reset Search &amp; Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
