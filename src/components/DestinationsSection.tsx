"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { BENGALI_PHRASES } from "@/lib/business";
import { DESTINATIONS } from "@/lib/data";
import { Reveal, SectionHeading } from "./ui/MotionPrimitives";
import { WhatsAppButton } from "./ui/WhatsAppButton";

const REGIONS = ["All", "Northeast India", "India", "International"] as const;
type RegionFilter = (typeof REGIONS)[number];

export function DestinationsSection() {
  const [region, setRegion] = useState<RegionFilter>("All");

  const filtered =
    region === "All"
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.region === region);

  return (
    <section id="destinations" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            bengali={BENGALI_PHRASES.letsExplore}
            kicker="Featured Destinations"
            title="Curated landscapes across India & beyond"
            subtitle="From misty Eastern Himalayan valleys to sunlit coastlines and global horizons—each journey matched to authentic destination care."
            align="left"
          />

          {/* Region Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter destinations by region"
            className="flex flex-wrap gap-2"
          >
            {REGIONS.map((item) => {
              const active = region === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setRegion(item)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#157347] ${
                    active
                      ? "bg-[#0b1f3a] text-white shadow-sm"
                      : "bg-[#f6f8fa] text-slate-600 hover:bg-slate-200/80 hover:text-[#0b1f3a]"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((dest, idx) => (
            <Reveal
              key={dest.id}
              delay={Math.min(idx * 0.05, 0.3)}
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/8"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={dest.image}
                  alt={dest.imageAlt}
                  width={1280}
                  height={960}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/80 via-[#071426]/15 to-transparent" />
                <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#0b1f3a] backdrop-blur-sm">
                  <MapPin className="h-3 w-3 text-[#157347]" aria-hidden="true" />
                  <span>{dest.region}</span>
                </div>
                <div className="absolute inset-x-5 bottom-4">
                  <h3 className="font-display text-2xl font-semibold text-white">
                    {dest.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-emerald-200">
                    {dest.tagline}
                  </p>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <p className="text-sm leading-relaxed text-slate-600">
                  {dest.description}
                </p>
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <WhatsAppButton
                    message={dest.whatsappMessage}
                    label="Enquire on WhatsApp"
                    variant="outline"
                    className="w-full"
                    ariaLabel={`Enquire about ${dest.name} on WhatsApp`}
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
