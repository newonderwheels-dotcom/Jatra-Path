"use client";

import { MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { BENGALI_PHRASES, BUSINESS } from "@/lib/business";
import { Reveal } from "./ui/MotionPrimitives";
import { WhatsAppButton } from "./ui/WhatsAppButton";

export function AboutSection() {
  return (
    <section id="about" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Visual Composition */}
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl shadow-xl ring-1 ring-slate-200/70">
                <img
                  src="/images/service-group-tour.jpg"
                  alt="Sweeping Yumthang Valley mountain landscape in Sikkim"
                  width={1280}
                  height={853}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              {/* Anchored Brand Card */}
              <div className="mt-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-lg sm:absolute sm:-bottom-8 sm:right-6 sm:mt-0 sm:max-w-xs">
                <div className="flex items-center gap-3">
                  <img
                    src={BUSINESS.logoPath}
                    alt="Jatra Path emblem"
                    width={84}
                    height={54}
                    loading="lazy"
                    className="h-11 w-auto rounded-lg object-contain"
                  />
                  <div>
                    <p className="font-bengali text-sm font-semibold text-[#157347]">
                      {BENGALI_PHRASES.ourResponsibility}
                    </p>
                    <p className="text-xs text-slate-500">
                      Santragachi, Howrah • West Bengal
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Editorial Copy */}
          <Reveal delay={0.1} className="lg:col-span-6 lg:pl-4">
            <div className="mb-3 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em]">
              <span className="font-bengali text-sm font-medium normal-case tracking-normal text-[#157347]">
                {BENGALI_PHRASES.welcome}
              </span>
              <span className="h-1 w-1 rounded-full bg-[#157347]/50" aria-hidden="true" />
              <span className="text-[#157347]">About Jatra Path</span>
            </div>

            <h2 className="font-display text-3xl font-semibold leading-tight text-[#0b1f3a] sm:text-4xl lg:text-[2.6rem]">
              Warm Bengali hospitality, crafted for every horizon
            </h2>

            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-[1.0625rem]">
              <strong className="font-semibold text-[#0b1f3a]">
                {BUSINESS.name} ({BUSINESS.subtitle})
              </strong>{" "}
              is a Howrah, West Bengal-based travel and tourism agency dedicated
              to seamless, memorable journeys across India and international
              destinations.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              From weekend escapes and customized family itineraries to group
              tours, car rentals, hotel bookings, flights, trains, and cruises—we
              coordinate every detail with personal care. We also warmly host
              travelers at our own property,{" "}
              <a
                href="#sangyal-homestay"
                className="font-semibold text-[#157347] underline decoration-[#157347]/40 underline-offset-4 hover:decoration-[#157347]"
              >
                Sangyal Home Stay
              </a>{" "}
              in Dirang, Arunachal Pradesh.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-100 bg-[#f6f8fa] p-4">
                <MapPin className="h-5 w-5 text-[#157347]" aria-hidden="true" />
                <p className="mt-2.5 text-sm font-semibold text-[#0b1f3a]">
                  Howrah Based
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Serving travelers across West Bengal &amp; beyond
                </p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-[#f6f8fa] p-4">
                <Sparkles className="h-5 w-5 text-[#157347]" aria-hidden="true" />
                <p className="mt-2.5 text-sm font-semibold text-[#0b1f3a]">
                  Own Property
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Sangyal Home Stay, Dirang, Arunachal Pradesh
                </p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-[#f6f8fa] p-4">
                <ShieldCheck className="h-5 w-5 text-[#157347]" aria-hidden="true" />
                <p className="mt-2.5 text-sm font-semibold text-[#0b1f3a]">
                  Full Support
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Consultancy, stays, vehicles &amp; ticketing
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <WhatsAppButton label="Plan With Us on WhatsApp" />
              <a
                href="#services"
                className="text-sm font-semibold text-[#0b1f3a] underline decoration-slate-300 underline-offset-4 transition hover:text-[#157347] hover:decoration-[#157347]"
              >
                Explore all 8 services
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
