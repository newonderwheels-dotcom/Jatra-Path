"use client";

import { useState } from "react";
import {
  Compass,
  Expand,
  Home,
  Info,
  MapPin,
  MessageSquareHeart,
  Mountain,
} from "lucide-react";
import { BENGALI_PHRASES } from "@/lib/business";
import { SANGYAL_GALLERY, type SangyalGalleryItem } from "@/lib/data";
import { Reveal } from "./ui/MotionPrimitives";
import { NativeModal } from "./ui/NativeModal";
import { WhatsAppButton } from "./ui/WhatsAppButton";

const VERIFIED_HIGHLIGHTS = [
  {
    icon: MapPin,
    title: "Authentic Dirang Location",
    text: "Set in peaceful Dirang, Arunachal Pradesh—an ideal highland stop along the West Kameng & Tawang corridor.",
  },
  {
    icon: Home,
    title: "Own Jatra Path Property",
    text: "Directly represented and coordinated by Jatra Path (Unit of Soumojit Tour & Travel) for personal care.",
  },
  {
    icon: Compass,
    title: "Sightseeing & Route Help",
    text: "Seamless pairing with Arunachal Pradesh tours, private vehicle hire, and onwards Tawang planning.",
  },
  {
    icon: MessageSquareHeart,
    title: "Direct WhatsApp Booking",
    text: "Reach us directly on WhatsApp for room availability, current amenities, meal details, and tariff quotes.",
  },
] as const;

export function SangyalSection() {
  const [activePhoto, setActivePhoto] = useState<SangyalGalleryItem | null>(null);

  return (
    <section
      id="sangyal-homestay"
      className="relative overflow-hidden bg-[#0b1f3a] py-20 text-white sm:py-24 lg:py-28"
    >
      {/* Subtle ambient background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#157347]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Band */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <div className="mb-3 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-amber-300/35 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-amber-200">
              <Mountain className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Our Own Featured Property</span>
              <span className="h-1 w-1 rounded-full bg-amber-300/70" aria-hidden="true" />
              <span className="font-bengali text-sm normal-case tracking-normal">
                {BENGALI_PHRASES.newPaths}
              </span>
            </div>

            <h2 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
              Sangyal Home Stay
            </h2>
            <p className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-emerald-300 sm:text-base">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Dirang, Arunachal Pradesh, India</span>
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
              Experience quiet Eastern Himalayan mornings in the scenic valley of
              Dirang. As Jatra Path’s very own homestay, Sangyal Home Stay brings
              warm local hospitality together with dependable travel planning for
              your Arunachal Pradesh journey.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-4 lg:flex lg:justify-end">
            <WhatsAppButton
              message="Hello, I would like to enquire about room availability, amenities, and booking tariff for Sangyal Home Stay, Dirang, Arunachal Pradesh."
              label="Book Sangyal Home Stay"
              variant="light"
              className="w-full sm:w-auto px-6 py-3.5"
            />
          </Reveal>
        </div>

        {/* Main Gallery Showcase */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Primary Hero Property Image */}
          <Reveal className="lg:col-span-7">
            <button
              type="button"
              onClick={() => setActivePhoto(SANGYAL_GALLERY[0])}
              className="group relative block h-full w-full overflow-hidden rounded-3xl border border-white/10 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
              aria-label={`View larger photo: ${SANGYAL_GALLERY[0].title}`}
            >
              <img
                src={SANGYAL_GALLERY[0].image}
                alt={SANGYAL_GALLERY[0].imageAlt}
                width={1280}
                height={853}
                loading="lazy"
                className="aspect-[16/11] h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/85 via-transparent to-transparent" />
              <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition group-hover:bg-white/25">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="absolute inset-x-6 bottom-5">
                <p className="font-display text-xl font-semibold text-white sm:text-2xl">
                  {SANGYAL_GALLERY[0].title}
                </p>
                <p className="mt-1 text-sm text-slate-200/90">
                  {SANGYAL_GALLERY[0].caption}
                </p>
              </div>
            </button>
          </Reveal>

          {/* Secondary Stacked Gallery */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            {SANGYAL_GALLERY.slice(1).map((item, idx) => (
              <Reveal key={item.id} delay={0.08 * (idx + 1)}>
                <button
                  type="button"
                  onClick={() => setActivePhoto(item)}
                  className="group relative flex w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 text-left transition hover:border-emerald-300/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 sm:flex-col lg:flex-row"
                  aria-label={`View larger photo: ${item.title}`}
                >
                  <div className="relative h-28 w-36 shrink-0 overflow-hidden sm:h-32 sm:w-full lg:h-32 lg:w-44">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      width={1280}
                      height={853}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-center p-4">
                    <p className="font-display text-base font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-300">
                      {item.caption}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Verified Highlights & Transparent Amenities Note */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VERIFIED_HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={item.title}
                delay={idx * 0.06}
                className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-sm"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {item.text}
                </p>
              </Reveal>
            );
          })}
        </div>

        {/* Honest Amenities Verification Callout */}
        <Reveal className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.04] px-6 py-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-white">
                Verified Amenities &amp; Room Details
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                To ensure complete accuracy, please enquire directly on WhatsApp
                for our latest verified room configurations, in-stay amenities,
                meal arrangements, and seasonal tariffs.
              </p>
            </div>
          </div>
          <WhatsAppButton
            message="Hello, please share the verified amenities, room options, and tariff details for Sangyal Home Stay, Dirang."
            label="Check Availability"
            variant="primary"
            className="shrink-0 bg-[#1e8a57] border-[#1e8a57] hover:bg-[#157347]"
          />
        </Reveal>
      </div>

      {/* Lightbox Modal */}
      <NativeModal
        open={Boolean(activePhoto)}
        onClose={() => setActivePhoto(null)}
        title={activePhoto?.title || "Sangyal Home Stay"}
        maxWidthClass="max-w-3xl"
      >
        {activePhoto && (
          <div className="space-y-4">
            <div className="overflow-hidden rounded-2xl bg-slate-100">
              <img
                src={activePhoto.image}
                alt={activePhoto.imageAlt}
                width={1280}
                height={853}
                className="w-full object-cover max-h-[60vh]"
              />
            </div>
            <p className="text-sm leading-relaxed text-slate-600">
              {activePhoto.caption}
            </p>
            <div className="flex justify-end">
              <WhatsAppButton
                message="Hello, I would like to enquire about booking Sangyal Home Stay, Dirang, Arunachal Pradesh."
                label="Enquire About Sangyal Home Stay"
              />
            </div>
          </div>
        )}
      </NativeModal>
    </section>
  );
}
