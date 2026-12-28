"use client";

import { Building2, CheckCircle2, MapPin } from "lucide-react";
import { Reveal } from "./ui/MotionPrimitives";
import { WhatsAppButton } from "./ui/WhatsAppButton";

const HOTEL_FEATURES = [
  "Domestic & international hotel booking assistance",
  "Direct coordination for Sangyal Home Stay, Dirang",
  "Family suites, couple stays, and group room blocks",
  "Verified stay details & tariffs shared before confirmation",
] as const;

export function HotelBookingSection() {
  return (
    <section id="hotel-booking" className="bg-[#f6f8fa] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Editorial Content */}
            <Reveal className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-6 lg:p-14">
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#157347]">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                <span>Hotel Booking Services</span>
              </div>
              <h2 className="font-display text-3xl font-semibold leading-tight text-[#0b1f3a] sm:text-4xl">
                Handpicked stays that feel effortless
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                The right stay transforms every holiday. Jatra Path assists
                travelers with comfortable, well-located hotels, resorts, and
                mountain homestays across India and overseas destinations—always
                coordinated with your itinerary timing.
              </p>

              <ul className="mt-6 space-y-3">
                {HOTEL_FEATURES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#157347]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <WhatsAppButton
                  message="Hello, I would like to enquire about Hotel Booking options and tariffs with Jatra Path."
                  label="Hotel Booking Enquiry"
                />
                <a
                  href="#sangyal-homestay"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1f3a] underline decoration-slate-300 underline-offset-4 transition hover:text-[#157347]"
                >
                  <MapPin className="h-4 w-4 text-[#157347]" aria-hidden="true" />
                  <span>View Sangyal Home Stay</span>
                </a>
              </div>
            </Reveal>

            {/* Paired Visuals */}
            <Reveal delay={0.1} className="grid grid-cols-2 gap-3 bg-[#f6f8fa] p-3 lg:col-span-6 lg:p-4">
              <div className="col-span-2 overflow-hidden rounded-2xl">
                <img
                  src="/images/hotel-boutique.jpg"
                  alt="Comfortable modern boutique hotel room arranged through Jatra Path"
                  width={1280}
                  height={853}
                  loading="lazy"
                  className="aspect-[16/9] h-full w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl">
                <img
                  src="/images/sangyal-room.jpg"
                  alt="Warm mountain homestay accommodation room"
                  width={1280}
                  height={960}
                  loading="lazy"
                  className="aspect-[4/3] h-full w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl">
                <img
                  src="/images/sangyal-valley.jpg"
                  alt="Peaceful Dirang valley landscape near Sangyal Home Stay"
                  width={1280}
                  height={960}
                  loading="lazy"
                  className="aspect-[4/3] h-full w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
