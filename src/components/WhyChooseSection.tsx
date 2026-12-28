"use client";

import {
  Building2,
  Car,
  Compass,
  Globe,
  ShieldCheck,
  Users,
} from "lucide-react";
import { BENGALI_PHRASES } from "@/lib/business";
import { WHY_CHOOSE } from "@/lib/data";
import { Reveal, SectionHeading } from "./ui/MotionPrimitives";

const ICON_MAP = {
  Compass,
  Globe,
  Building2,
  Users,
  Car,
  ShieldCheck,
} as const;

export function WhyChooseSection() {
  return (
    <section className="relative bg-[#071426] py-20 text-white sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          bengali={BENGALI_PHRASES.ourResponsibility}
          kicker="Why Choose Jatra Path?"
          title="Thoughtful planning you can rely on"
          subtitle="Built on trust, local roots in West Bengal, and personal dedication to every traveler who journeys with us."
          tone="dark"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <Reveal
                key={item.id}
                delay={idx * 0.06}
                className="group rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-300 hover:border-emerald-400/40 hover:bg-white/[0.08]"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#157347]/25 text-emerald-300 transition-colors group-hover:bg-[#157347] group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </Reveal>
            );
          })}
        </div>

        {/* Subtle Bengali cultural accent strip */}
        <Reveal className="mt-14">
          <div className="alpana-divider text-center">
            <span className="font-bengali whitespace-nowrap px-3 text-base text-amber-300 sm:text-lg">
              {BENGALI_PHRASES.joyfulJourney}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
