"use client";

import { Plane, Ship, TrainFront } from "lucide-react";
import { Reveal, SectionHeading } from "./ui/MotionPrimitives";
import { WhatsAppButton } from "./ui/WhatsAppButton";

const MODES = [
  {
    id: "flights",
    icon: Plane,
    title: "Flight Bookings",
    description:
      "Domestic and international flight ticket assistance coordinated cleanly with your itinerary dates, hotel check-ins, and airport transfers.",
    image: "/images/hero-coast.jpg",
    imageAlt: "Coastal holiday destination reached effortlessly via flight bookings",
    whatsappMessage:
      "Hello, I would like to enquire about Domestic / International Flight Booking with Jatra Path.",
  },
  {
    id: "trains",
    icon: TrainFront,
    title: "Train Bookings",
    description:
      "Dependable rail ticketing support across India—linking iconic journeys from Howrah and Kolkata to mountain gateways, beaches, and heritage cities.",
    image: "/images/service-train.jpg",
    imageAlt: "Scenic Indian mountain railway winding through lush green hills",
    whatsappMessage:
      "Hello, I would like to enquire about Train Ticket Booking assistance with Jatra Path.",
  },
  {
    id: "cruises",
    icon: Ship,
    title: "Cruise Bookings",
    description:
      "Memorable ocean and holiday cruise booking enquiries, smoothly planned alongside pre- and post-voyage stays and transfers.",
    image: "/images/service-cruise-flight.jpg",
    imageAlt: "Modern ocean cruise ship sailing calmly across deep blue sea",
    whatsappMessage:
      "Hello, I would like to enquire about Cruise Booking packages with Jatra Path.",
  },
] as const;

export function FlightTrainCruiseSection() {
  return (
    <section id="flight-train" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Flights, Trains & Cruises"
          title="Every ticket coordinated under one roof"
          subtitle="Skip fragmented bookings across portals. Let Jatra Path align your air, rail, and cruise reservations seamlessly with your stay and ground transport."
        />

        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3">
          {MODES.map((mode, idx) => {
            const Icon = mode.icon;
            return (
              <Reveal
                key={mode.id}
                delay={idx * 0.08}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-[#f6f8fa] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-slate-900/8"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                  <img
                    src={mode.image}
                    alt={mode.imageAlt}
                    width={1280}
                    height={800}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/60 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-[#0b1f3a] shadow-sm">
                    <Icon className="h-5 w-5 text-[#157347]" aria-hidden="true" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl font-semibold text-[#0b1f3a]">
                    {mode.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {mode.description}
                  </p>
                  <div className="mt-5">
                    <WhatsAppButton
                      message={mode.whatsappMessage}
                      label={`Enquire for ${mode.title.split(" ")[0]}s`}
                      variant="outline"
                      className="w-full"
                    />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
