"use client";

import { useState } from "react";
import { Car, CheckCircle2, Users } from "lucide-react";
import { FLEET, type VehicleItem } from "@/lib/data";
import { Reveal, SectionHeading } from "./ui/MotionPrimitives";
import { NativeModal } from "./ui/NativeModal";
import { WhatsAppButton } from "./ui/WhatsAppButton";

export function CarRentalSection() {
  const [selected, setSelected] = useState<VehicleItem | null>(null);

  return (
    <section id="car-rentals" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Car Rentals & Packages"
          title="Reliable vehicles for every road ahead"
          subtitle="From smooth city pickups and railway transfers to scenic mountain circuits—explore our vehicle categories and contact us for verified seating options, models, and rates."
        />

        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3">
          {FLEET.map((vehicle, idx) => (
            <Reveal
              key={vehicle.id}
              delay={idx * 0.08}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/8"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={vehicle.image}
                  alt={vehicle.imageAlt}
                  width={1280}
                  height={960}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#0b1f3a]/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  <Car className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                  {vehicle.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl font-semibold text-[#0b1f3a]">
                  {vehicle.name}
                </h3>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#157347]">
                  <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{vehicle.idealFor}</span>
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                  {vehicle.description}
                </p>

                <div className="mt-5 rounded-2xl border border-slate-100 bg-[#f6f8fa] px-4 py-3 text-xs text-slate-600">
                  <span className="font-semibold text-[#0b1f3a]">
                    Seating &amp; Rates:
                  </span>{" "}
                  Contact for Price &amp; verified seating availability
                </div>

                <div className="mt-4 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelected(vehicle)}
                    className="w-full rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-[#0b1f3a] transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#157347]"
                  >
                    View Vehicle Details
                  </button>
                  <WhatsAppButton
                    message={vehicle.whatsappMessage}
                    label="Rental Enquiry"
                    variant="primary"
                    className="w-full"
                    ariaLabel={`Enquire about renting ${vehicle.name} on WhatsApp`}
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <NativeModal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.name || "Vehicle Details"}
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
              {selected.description}
            </p>
            <div className="rounded-2xl border border-slate-100 bg-[#f6f8fa] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0b1f3a]">
                Booking Notes
              </p>
              <ul className="mt-3 space-y-2.5">
                {selected.details.map((d) => (
                  <li key={d} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#157347]"
                      aria-hidden="true"
                    />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-end">
              <WhatsAppButton
                message={selected.whatsappMessage}
                label="Enquire on WhatsApp"
              />
            </div>
          </div>
        )}
      </NativeModal>
    </section>
  );
}
