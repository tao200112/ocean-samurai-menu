import { ArrowRight, BookOpen, MapPin, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <div className="relative isolate overflow-x-clip bg-[#eaf8fb] px-5 py-20 text-ocean-950 sm:px-8">
      <div className="mx-auto max-w-3xl rounded-[2.25rem] border border-ocean-900/10 bg-white p-8 text-center shadow-xl shadow-ocean-900/8 sm:p-12">
        <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-700">404 · Page Not Found</p>
        <h1 className="mt-3 font-serif text-4xl font-black tracking-[-0.03em] text-ocean-950 sm:text-5xl">
          This page drifted out to sea.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base font-semibold leading-relaxed text-ocean-700">
          The URL you requested isn&apos;t available. Choose one of our Ocean Samurai locations in Virginia or North Carolina below.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <Link
            to="/locations/christiansburg"
            className="flex flex-col items-center rounded-2xl border border-ocean-900/10 bg-[#f6fcfd] p-4 text-sm font-black text-ocean-950 transition hover:border-cyan-600/30 hover:bg-cyan-50"
          >
            <MapPin className="mb-2 h-5 w-5 text-coral" />
            Christiansburg, VA
            <span className="mt-1 text-xs font-semibold text-ocean-700">AYCE &amp; À La Carte</span>
          </Link>
          <Link
            to="/locations/blacksburg"
            className="flex flex-col items-center rounded-2xl border border-ocean-900/10 bg-[#f6fcfd] p-4 text-sm font-black text-ocean-950 transition hover:border-cyan-600/30 hover:bg-cyan-50"
          >
            <MapPin className="mb-2 h-5 w-5 text-ocean-700" />
            Blacksburg, VA
            <span className="mt-1 text-xs font-semibold text-ocean-700">Sushi &amp; Hibachi</span>
          </Link>
          <Link
            to="/locations/greensboro"
            className="flex flex-col items-center rounded-2xl border border-ocean-900/10 bg-[#f6fcfd] p-4 text-sm font-black text-ocean-950 transition hover:border-cyan-600/30 hover:bg-cyan-50"
          >
            <Sparkles className="mb-2 h-5 w-5 text-coral" />
            Greensboro, NC
            <span className="mt-1 text-xs font-semibold text-ocean-700">Express Bowls &amp; Tacos</span>
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" className="gap-2 rounded-full bg-ocean-900 px-7 text-white hover:bg-ocean-800" asChild>
            <Link to="/">
              Back to Home
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="gap-2 rounded-full border-ocean-900/15 bg-white px-7 text-ocean-900 hover:bg-cyan-50" asChild>
            <Link to="/menu">
              <BookOpen className="h-4 w-4" />
              Browse Menu
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
