"use client";

import { useState } from "react";
import { Calendar, CheckCircle2, MapPin } from "lucide-react";
import { BENGALI_PHRASES } from "@/lib/business";
import { PACKAGES, type PackageItem } from "@/lib/data";
import { Reveal, SectionHeading } from "./ui/MotionPrimitives";
import { NativeModal } from "./ui/NativeModal";
import { WhatsAppButton } from "./ui/WhatsAppButton";

export function PackagesSection() {
  const [selected, setSelected] = useState<PackageItem | null>(null);

  return (
    <section id="packages" className="bg-[#f6f8fa] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          bengali={BENGALI_PHRASES.newPaths}
          kicker="Tour Packages"
          title="Flexible journeys tailored to your dates"
          subtitle="Explore our popular circuit ideas below. Pricing is customized based on travel dates, group size, accommodation preferences, and transport—contact us on WhatsApp for an exact quote."
        />

        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {PACKAGES.map((pkg, idx) => (
            <Reveal
              key={pkg.id}
              delay={Math.min(idx * 0.06, 0.3)}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/8"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={pkg.image}
                  alt={pkg.imageAlt}
                  width={1280}
                  height={800}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#0b1f3a]/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  {pkg.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#157347]" aria-hidden="true" />
                    {pkg.destination}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-[#157347]" aria-hidden="true" />
                    {pkg.duration}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-[#0b1f3a]">
                  {pkg.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {pkg.overview}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                      Tariff
                    </span>
                    <span className="text-sm font-bold text-[#157347]">
                      {pkg.priceLabel}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelected(pkg)}
                    className="rounded-full border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-[#0b1f3a] transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#157347]"
                  >
                    View Overview
                  </button>
                </div>

                <div className="mt-3.5">
                  <WhatsAppButton
                    message={pkg.whatsappMessage}
                    label="Enquire Now"
                    variant="primary"
                    className="w-full"
                    ariaLabel={`Enquire about ${pkg.title} on WhatsApp`}
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 rounded-3xl border border-emerald-200/70 bg-white px-6 py-7 text-center shadow-sm sm:px-10">
          <p className="font-display text-xl font-semibold text-[#0b1f3a] sm:text-2xl">
            Looking for Himachal, Goa, or an International itinerary?
          </p>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600">
            Tell us your preferred destination, travel month, and group size—we
            design custom tour packages tailored specifically for you.
          </p>
          <div className="mt-5">
            <WhatsAppButton
              message="Hello, I would like to plan a Customized Tour Package with Jatra Path. Please share options."
              label="Request a Custom Package"
            />
          </div>
        </Reveal>
      </div>

      {/* Package Detail Modal */}
      <NativeModal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title || "Tour Package"}
      >
        {selected && (
          <div className="space-y-5">
            <div className="overflow-hidden rounded-2xl bg-slate-100">
              <img
                src={selected.image}
                alt={selected.imageAlt}
                width={1280}
                height={800}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="flex flex-wrap gap-3 text-xs font-medium">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-[#0b1f3a]">
                <MapPin className="h-3.5 w-3.5 text-[#157347]" aria-hidden="true" />
                {selected.destination}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-[#0b1f3a]">
                <Calendar className="h-3.5 w-3.5 text-[#157347]" aria-hidden="true" />
                {selected.duration}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf5ef] px-3 py-1.5 font-semibold text-[#157347]">
                {selected.priceLabel}
              </span>
            </div>

            <p className="text-base leading-relaxed text-slate-700">
              {selected.overview}
            </p>

            <div className="rounded-2xl border border-slate-100 bg-[#f6f8fa] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0b1f3a]">
                Key Planning Highlights
              </p>
              <ul className="mt-3 space-y-2.5">
                {selected.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#157347]"
                      aria-hidden="true"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-slate-500">
                Exact inclusions, hotels, transport, and pricing are confirmed in
                your personalized quotation on WhatsApp.
              </p>
            </div>

            <div className="flex justify-end">
              <WhatsAppButton
                message={selected.whatsappMessage}
                label="Get Quote on WhatsApp"
              />
            </div>
          </div>
        )}
      </NativeModal>
    </section>
  );
}
