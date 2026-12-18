import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, BookOpen, Check, Info, Share2 } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import menuData from "../../data/menu-completed.json";
import { cn } from "@/lib/utils";
import { OrderLocationMenu } from "@/components/OrderLocationMenu";
import { applyDocumentSeo, getItemSeo, getNotFoundSeo } from "@/lib/seo";
import { getStructuredDataForRoute } from "@/lib/structuredData";

export default function ItemDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const item = menuData.find((i) => i.id === id);
  const [shareState, setShareState] = useState<"idle" | "shared">("idle");

  useEffect(() => {
    if (item) {
      applyDocumentSeo(
        getItemSeo(item),
        getStructuredDataForRoute(`/menu/${item.id}`, { menuItem: item })
      );
    } else {
      applyDocumentSeo(getNotFoundSeo(`/menu/${id || ""}`), null);
    }
  }, [item, id]);

  if (!item) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-[#f6fcfd] p-8 text-center">
        <h1 className="text-2xl font-black text-ocean-950">Item Not Found</h1>
        <p className="mt-2 text-ocean-700">This menu item doesn&apos;t exist or is no longer on the current menu.</p>
        <Button onClick={() => navigate("/menu")} className="mt-5 rounded-full bg-ocean-900 text-white hover:bg-ocean-800">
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
  if (item.is_raw) displayTags.push({ label: "Raw", style: "border-sky-600/20 bg-sky-50 text-sky-800" });
  if (item.dietary_flags?.includes("gluten_free")) {
    displayTags.push({ label: "Gluten Free", style: "border-amber-500/30 bg-amber-50 text-amber-900" });
  }
  if ((item.spice_level || 0) > 0) displayTags.push({ label: "Spicy", style: "border-coral/25 bg-coral/10 text-coral" });
  if (item.dietary_flags?.includes("vegetarian")) {
    displayTags.push({ label: "Vegetarian", style: "border-emerald-600/25 bg-emerald-50 text-emerald-800" });
  }
  if (item.beginner_friendly) {
    displayTags.push({ label: "Beginner Friendly", style: "border-cyan-700/20 bg-white text-cyan-800" });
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
    <div className="bg-[#f6fcfd] px-5 py-6 text-ocean-950 sm:px-8 lg:py-10">
      <div className="mx-auto max-w-6xl">
        <Button
          variant="ghost"
          className="mb-5 rounded-full text-ocean-800 hover:bg-cyan-50"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        <section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-ocean-900/10 ring-1 ring-ocean-900/10">
            <img src={getFallbackImage(item)} alt={item.name} className="aspect-square w-full object-cover" />
          </div>

          <div>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Link
                to={`/menu?category=${encodeURIComponent(item.category)}`}
                className="inline-flex items-center gap-1 rounded-full border border-ocean-900/10 bg-white px-3 py-1 text-[10px] font-black uppercase tracking-wider text-ocean-800 transition hover:bg-cyan-50"
              >
                {item.category}
              </Link>
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[10px] font-black uppercase tracking-wider",
                  isExtraCharge
                    ? "border-coral/35 bg-coral/10 text-coral"
                    : item.tier?.includes("condiment")
                      ? "border-cyan-600/35 bg-cyan-50 text-cyan-800"
                      : "border-ocean-900/20 bg-ocean-900 text-white"
                )}
              >
                {badgeLabel}
              </span>
              {item.pieces && (
                <span className="inline-flex items-center rounded-full border border-ocean-900/10 bg-cyan-50 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-ocean-900">
                  {item.pieces} pieces
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-start justify-between gap-4">
              <h1 className="font-serif text-4xl font-black leading-tight tracking-[-0.035em] text-ocean-950 sm:text-5xl">
                {item.name}
              </h1>
              <Button
                variant="outline"
                size="sm"
                onClick={handleShare}
                className="shrink-0 gap-2 rounded-full border-ocean-700/20 bg-white text-ocean-900 hover:bg-cyan-50"
              >
                {shareState === "shared" ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
                {shareState === "shared" ? "Link Copied" : "Share"}
              </Button>
            </div>

            <p className="mt-4 text-lg font-semibold leading-relaxed text-ocean-800">
              {item.description_long || item.description_short}
            </p>

            {displayTags.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {displayTags.map((tag) => (
                  <span
                    key={tag.label}
                    className={cn("rounded-full border px-3.5 py-1.5 text-xs font-black", tag.style)}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-7 grid gap-4">
              {(item.cultural_note || item.chef_note) && (
                <section className="rounded-[1.75rem] border border-ocean-900/10 bg-white p-5 shadow-sm">
                  <h2 className="text-xs font-black uppercase tracking-[0.2em] text-cyan-700">Tasting Notes</h2>
                  {item.cultural_note && (
                    <p className="mt-3 text-base font-bold italic leading-relaxed text-ocean-900">
                      &ldquo;{item.cultural_note}&rdquo;
                    </p>
                  )}
                  {item.chef_note && (
                    <p className="mt-2.5 text-sm font-semibold leading-relaxed text-ocean-700">{item.chef_note}</p>
                  )}
                </section>
              )}

              {(item.proteins?.length > 0 || item.vegetables?.length > 0 || item.sauces?.length > 0) && (
                <section className="rounded-[1.75rem] border border-ocean-900/10 bg-white p-5 shadow-sm">
                  <h2 className="text-xs font-black uppercase tracking-[0.2em] text-cyan-700">Ingredients &amp; Sauces</h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {(item.proteins || []).map((ing) => (
                      <span
                        key={`p-${ing}`}
                        className="rounded-full bg-cyan-50 px-3 py-1 text-sm font-bold capitalize text-ocean-900"
                      >
                        {ing.replace(/_/g, " ")}
                      </span>
                    ))}
                    {(item.vegetables || []).map((veg) => (
                      <span
                        key={`v-${veg}`}
                        className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-bold capitalize text-emerald-900"
                      >
                        {veg.replace(/_/g, " ")}
                      </span>
                    ))}
                    {(item.sauces || []).map((sauce) => (
                      <span
                        key={`s-${sauce}`}
                        className="rounded-full bg-coral/10 px-3 py-1 text-sm font-bold capitalize text-coral"
                      >
                        {sauce.replace(/_/g, " ")}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {item.allergens?.length > 0 && (
                <section className="rounded-[1.75rem] border border-coral/20 bg-coral/8 p-5">
                  <div className="flex items-start gap-3">
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-coral" />
                    <div>
                      <h2 className="text-sm font-black text-ocean-950">Allergen Notice</h2>
                      <p className="mt-1 text-sm font-semibold leading-relaxed text-ocean-700">
                        Contains: {item.allergens.map((a) => a.replace(/_/g, " ")).join(", ")}. Please advise your server of any food allergies or dietary needs.
                      </p>
                    </div>
                  </div>
                </section>
              )}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <OrderLocationMenu
                fullWidth
                label="Order Online"
                buttonClassName="h-12 w-full rounded-full px-5 text-base"
              />
              <Button
                variant="outline"
                className="h-12 w-full gap-2 rounded-full border-ocean-700/20 bg-white text-ocean-900 hover:bg-cyan-50"
                asChild
              >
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
          <section className="mt-14 border-t border-ocean-900/10 pt-10">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="font-serif text-3xl font-black tracking-tight text-ocean-950">
                More in {item.category}
              </h2>
              <Link
                to={`/menu?category=${encodeURIComponent(item.category)}`}
                className="inline-flex items-center gap-1.5 text-sm font-black text-cyan-700 hover:text-ocean-950"
              >
                View all
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              {relatedItems.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/menu/${rel.id}`}
                  className="group overflow-hidden rounded-[1.5rem] border border-ocean-900/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-ocean-950">
                    <img
                      src={rel.image?.main || "/home/ayce-spread.webp"}
                      alt={rel.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-black text-ocean-950 group-hover:text-cyan-700">{rel.name}</h3>
                    <p className="mt-1 line-clamp-2 text-xs font-semibold text-ocean-700">{rel.description_short}</p>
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
