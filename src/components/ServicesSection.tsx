"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { BENGALI_PHRASES } from "@/lib/business";
import { SERVICES, type ServiceItem } from "@/lib/data";
import { Reveal, SectionHeading } from "./ui/MotionPrimitives";
import { NativeModal } from "./ui/NativeModal";
import { WhatsAppButton } from "./ui/WhatsAppButton";

export function ServicesSection() {
  const [selected, setSelected] = useState<ServiceItem | null>(null);

  return (
    <section id="services" className="bg-[#f6f8fa] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          bengali={BENGALI_PHRASES.ourResponsibility}
          kicker="Official Travel Services"
          title="Everything you need for a seamless journey"
          subtitle="From personalized consultancy and curated tours to vehicles, hotels, flights, trains, and cruises—crafted with dependable local care."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => (
            <Reveal
              key={service.id}
              delay={Math.min(idx * 0.05, 0.35)}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  width={1280}
                  height={960}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[#0b1f3a]/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  0{idx + 1}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-xl font-semibold leading-snug text-[#0b1f3a]">
                  {service.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {service.shortDesc}
                </p>

                <div className="mt-5 flex flex-col gap-2.5 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setSelected(service)}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-[#0b1f3a] transition hover:border-[#0b1f3a]/30 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#157347]"
                  >
                    <span>Explore More</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <WhatsAppButton
                    message={service.whatsappMessage}
                    label="WhatsApp Enquiry"
                    variant="compact"
                    className="w-full"
                    ariaLabel={`Enquire about ${service.title} on WhatsApp`}
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Native <dialog> Service Detail Modal */}
      <NativeModal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title || "Service Details"}
      >
        {selected && (
          <div className="space-y-5">
            <div className="overflow-hidden rounded-2xl bg-slate-100">
              <img
                src={selected.image}
                alt={selected.imageAlt}
                width={1280}
                height={960}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <p className="text-base leading-relaxed text-slate-700">
              {selected.fullDesc}
            </p>
            <div className="rounded-2xl border border-emerald-100 bg-[#eaf5ef]/60 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#157347]">
                What we assist with
              </p>
              <ul className="mt-3 space-y-2.5">
                {selected.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-800">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#157347]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-500">
                Contact us for custom plans and transparent quotations.
              </p>
              <WhatsAppButton
                message={selected.whatsappMessage}
                label="Enquire on WhatsApp"
                variant="primary"
              />
            </div>
          </div>
        )}
      </NativeModal>
    </section>
  );
}
