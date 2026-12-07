import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, BookOpen, Check, Info, Share2 } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import menuData from "../../data/menu-completed.json";
import { cn } from "@/lib/utils";
import { OrderLocationMenu } from "@/components/OrderLocationMenu";

export default function ItemDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const item = menuData.find((i) => i.id === id);
  const [shareState, setShareState] = useState<"idle" | "shared">("idle");

  useEffect(() => {
    if (item) {
      document.title = `${item.name} | Ocean Samurai`;
    }
  }, [item]);

  if (!item) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-obsidian p-8 text-center">
        <h1 className="font-serif text-3xl text-ivory">Item Not Found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This menu item doesn&apos;t exist or is no longer on the current menu.
        </p>
        <Button onClick={() => navigate("/menu")} className="mt-6">
          Return to Menu
        </Button>
      </div>
    );
  }

  const getFallbackImage = (menuItem: typeof item) => {
    if (menuItem.image?.main) return menuItem.image.main;
    if (menuItem.category.includes("Roll")) return "/home/category-sushi-rolls.webp";
    if (menuItem.category === "Nigiri" || menuItem.category === "Sashimi") return "/home/category-nigiri-sashimi.webp";
    if (menuItem.category === "Hibachi" || menuItem.category === "Teriyaki") return "/home/category-hibachi-teriyaki.webp";
    if (menuItem.category === "Soup" || menuItem.category === "Salads") return "/home/category-appetizers.webp";
    return "/home/ayce-spread.webp";
  };

  const displayTags: { label: string; style: string }[] = [];
  if (item.is_raw) displayTags.push({ label: "Raw", style: "border-raw/40 bg-raw/10 text-raw" });
  if (item.dietary_flags?.includes("gluten_free")) {
    displayTags.push({ label: "Gluten Free", style: "border-gold/45 bg-gold/12 text-gold-light" });
  }
  if ((item.spice_level || 0) > 0) {
    displayTags.push({ label: "Spicy", style: "border-crimson/50 bg-crimson/14 text-[#ff7d66]" });
  }
  if (item.dietary_flags?.includes("vegetarian")) {
    displayTags.push({ label: "Vegetarian", style: "border-veg/40 bg-veg/10 text-veg" });
  }
  if (item.beginner_friendly) {
    displayTags.push({ label: "Beginner Friendly", style: "border-gold/25 bg-surface text-ivory-soft" });
  }

  const isExtraCharge = Boolean(item.sashimi_surcharge || item.tier?.includes("add_on"));
  const badgeLabel = item.sashimi_surcharge
    ? "AYCE · +$1 per 2 pcs"
    : item.tier?.includes("add_on")
      ? "Add-on · +$1 per roll"
      : item.tier?.includes("condiment")
        ? "Condiment"
        : "Included in AYCE";

  const relatedItems = menuData
    .filter((candidate) => candidate.category === item.category && candidate.id !== item.id)
    .slice(0, 3);

  const handleShare = async () => {
    const shareData = {
      title: `${item.name} | Ocean Samurai`,
      text: item.description_short,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
      }
      setShareState("shared");
      window.setTimeout(() => setShareState("idle"), 2200);
    } catch (error) {
      if ((error as DOMException).name !== "AbortError") {
        setShareState("idle");
      }
    }
  };

  return (
    <div className="bg-obsidian px-5 py-8 text-ivory sm:px-8 lg:py-12">
      <div className="mx-auto max-w-[1160px]">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-7 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground transition hover:text-gold-light"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Menu
        </button>

        <section className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div className="overflow-hidden rounded-[12px] border border-gold/25 bg-surface shadow-[0_28px_70px_rgba(0,0,0,0.65)]">
            <img src={getFallbackImage(item)} alt={item.name} className="aspect-square w-full object-cover" />
          </div>

          <div>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Link
                to={`/menu?category=${encodeURIComponent(item.category)}`}
                className="rounded-[2px] border border-gold/25 bg-surface px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory-soft transition hover:border-gold hover:text-gold-light"
              >
                {item.category}
              </Link>
              <span
                className={cn(
                  "rounded-[2px] border px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em]",
                  isExtraCharge
                    ? "border-gold/55 bg-gold/16 text-gold-light"
                    : "border-gold/30 bg-gold text-obsidian"
                )}
              >
                {badgeLabel}
              </span>
              {item.pieces && (
                <span className="rounded-[2px] border border-gold/25 bg-obsidian-soft px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-gold-light">
                  {item.pieces} pieces
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-start justify-between gap-4">
              <h1 className="font-serif text-4xl font-medium leading-tight text-ivory sm:text-5xl">
                {item.name}
              </h1>
              <Button variant="outline" size="sm" onClick={handleShare} className="shrink-0 gap-2">
                {shareState === "shared" ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
                {shareState === "shared" ? "Copied" : "Share"}
              </Button>
            </div>

            <div className="gold-rule-left mt-4" />

            <p className="mt-5 text-base font-light leading-relaxed text-ivory-soft sm:text-lg">
              {item.description_long || item.description_short}
            </p>

            {displayTags.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {displayTags.map((tag) => (
                  <span
                    key={tag.label}
                    className={cn(
                      "rounded-[2px] border px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em]",
                      tag.style
                    )}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-8 grid gap-4">
              {(item.cultural_note || item.chef_note) && (
                <section className="rounded-[12px] border border-gold/20 bg-surface p-5">
                  <h2 className="editorial-eyebrow text-[11px]">Tasting Notes</h2>
                  {item.cultural_note && (
                    <p className="mt-3 font-serif text-xl italic leading-relaxed text-gold-light">
                      &ldquo;{item.cultural_note}&rdquo;
                    </p>
                  )}
                  {item.chef_note && (
                    <p className="mt-2.5 text-sm font-light leading-relaxed text-ivory-soft/90">
                      {item.chef_note}
                    </p>
                  )}
                </section>
              )}

              {(item.proteins?.length > 0 || item.vegetables?.length > 0 || item.sauces?.length > 0) && (
                <section className="rounded-[12px] border border-gold/20 bg-surface p-5">
                  <h2 className="editorial-eyebrow text-[11px]">Ingredients &amp; Sauces</h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {(item.proteins || []).map((ing) => (
                      <span
                        key={`p-${ing}`}
                        className="rounded-[2px] border border-gold/22 bg-obsidian/70 px-3 py-1 text-xs capitalize text-ivory"
                      >
                        {ing.replace(/_/g, " ")}
                      </span>
                    ))}
                    {(item.vegetables || []).map((veg) => (
                      <span
                        key={`v-${veg}`}
                        className="rounded-[2px] border border-veg/30 bg-veg/8 px-3 py-1 text-xs capitalize text-veg"
                      >
                        {veg.replace(/_/g, " ")}
                      </span>
                    ))}
                    {(item.sauces || []).map((sauce) => (
                      <span
                        key={`s-${sauce}`}
                        className="rounded-[2px] border border-gold/35 bg-gold/12 px-3 py-1 text-xs capitalize text-gold-light"
                      >
                        {sauce.replace(/_/g, " ")}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {item.allergens?.length > 0 && (
                <section className="rounded-[12px] border border-crimson/35 bg-crimson/10 p-5">
                  <div className="flex items-start gap-3">
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#ff7d66]" />
                    <div>
                      <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-ivory">
                        Allergen Notice
                      </h2>
                      <p className="mt-1.5 text-sm font-light leading-relaxed text-ivory-soft">
                        Contains: {item.allergens.map((a) => a.replace(/_/g, " ")).join(", ")}. Please advise your server of any food allergies or dietary needs.
                      </p>
                    </div>
                  </div>
                </section>
              )}
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <OrderLocationMenu
                fullWidth
                label="Order Online"
                buttonClassName="h-12 w-full"
              />
              <Button variant="outline" className="h-12 w-full gap-2" asChild>
                <Link to={`/menu?category=${encodeURIComponent(item.category)}`}>
                  <BookOpen className="h-4 w-4" />
                  More {item.category}
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Related Dishes */}
        {relatedItems.length > 0 && (
          <section className="mt-16 border-t border-gold/18 pt-12">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="font-serif text-3xl font-medium text-ivory">
                More in <em className="italic text-gold-light">{item.category}</em>
              </h2>
              <Link
                to={`/menu?category=${encodeURIComponent(item.category)}`}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-gold-light hover:text-ivory"
              >
                View All
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              {relatedItems.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/menu/${rel.id}`}
                  className="group overflow-hidden rounded-[12px] border border-gold/18 bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/48"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-obsidian-deep">
                    <img
                      src={rel.image?.main || "/home/ayce-spread.webp"}
                      alt={rel.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-serif text-xl font-medium text-ivory group-hover:text-gold-light">
                      {rel.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs font-light text-muted-foreground">
                      {rel.description_short}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
