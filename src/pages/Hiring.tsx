import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, MapPin, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { HIRING_FORM_URL } from "@/lib/siteLinks";
import { useScrollReveal } from "@/lib/useReveal";

const OPENINGS = [
  "Front of house team members",
  "Servers and hosts",
  "Kitchen and sushi bar support",
  "Part-time and flexible schedule applicants",
];

const BENEFITS = [
  {
    icon: MapPin,
    title: "Two Locations",
    desc: "Opportunities across both Christiansburg and Blacksburg.",
  },
  {
    icon: Clock,
    title: "Flexible Shifts",
    desc: "Apply with your preferred schedule and role availability.",
  },
  {
    icon: Users,
    title: "Hospitality Culture",
    desc: "Join a supportive local restaurant team focused on warmth and craft.",
  },
];

export default function HiringPage() {
  useScrollReveal();

  return (
    <div className="bg-obsidian px-5 py-14 text-ivory sm:px-8 lg:py-20">
      <div className="mx-auto max-w-[1200px]">
        <section className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="rv">
            <p className="editorial-eyebrow">Careers at Ocean Samurai</p>
            <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.04] text-ivory sm:text-6xl">
              Bring Good Energy to the <em className="italic text-gold-light">Table.</em>
            </h1>
            <div className="gold-rule-left mt-5" />
            <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-ivory-soft/90 sm:text-lg">
              Ocean Samurai is hiring dependable team members for a fast-paced Japanese hibachi and sushi restaurant environment in the New River Valley.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="gap-2" asChild>
                <a href={HIRING_FORM_URL} target="_blank" rel="noopener noreferrer">
                  Apply Now
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/locations">View Locations</Link>
              </Button>
            </div>
          </div>

          <div className="rv d1 photo-l-frame relative">
            <img
              src="/home/hiring-team-table.webp"
              alt="Ocean Samurai dining table and restaurant service setting"
              className="h-80 w-full rounded-[12px] border border-gold/20 object-cover shadow-[0_30px_70px_rgba(0,0,0,0.65)] lg:h-[480px]"
            />
            <div className="mt-4 rounded-[10px] border border-gold/25 bg-surface/95 p-5 backdrop-blur sm:absolute sm:bottom-5 sm:left-5 sm:right-5 sm:mt-0">
              <div className="flex items-center gap-3.5">
                <Users className="h-6 w-6 shrink-0 text-gold" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-gold">Open Roles</p>
                  <p className="font-serif text-xl font-medium text-ivory">
                    Service, host, kitchen, and sushi bar support
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-16 grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="rv editorial-pcard p-8">
            <p className="editorial-eyebrow">Now Hiring</p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-ivory">Current Openings</h2>
            <p className="mt-3 text-sm font-light leading-relaxed text-muted-foreground">
              Submit our short online application form with your preferred position and availability. A store manager will review your application.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {OPENINGS.map((opening) => (
              <div
                key={opening}
                className="rv flex items-center rounded-[10px] border border-gold/20 bg-surface p-6 font-serif text-2xl font-medium text-ivory"
              >
                {opening}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 grid gap-5 md:grid-cols-3">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rv rounded-[12px] border border-gold/18 bg-surface p-6"
              >
                <Icon className="mb-4 h-6 w-6 text-gold" />
                <h3 className="font-serif text-2xl font-medium text-gold-light">{item.title}</h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </section>
      </div>
    </div>
  );
}
