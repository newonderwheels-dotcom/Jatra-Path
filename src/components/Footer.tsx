import { Mail, MapPin, Phone } from "lucide-react";
import { BENGALI_PHRASES, BUSINESS } from "@/lib/business";
import { SERVICES } from "@/lib/data";
import { WhatsAppButton } from "./ui/WhatsAppButton";

const QUICK_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#destinations", label: "Destinations" },
  { href: "#packages", label: "Tour Packages" },
  { href: "#car-rentals", label: "Car Rentals" },
  { href: "#hotel-booking", label: "Hotel Booking" },
  { href: "#flight-train", label: "Flight & Train Booking" },
  { href: "#sangyal-homestay", label: "Sangyal Home Stay" },
  { href: "#contact", label: "Contact Us" },
] as const;

export function Footer() {
  return (
    <footer className="bg-[#071426] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Block */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="overflow-hidden rounded-xl bg-white p-1.5 shadow-sm">
                <img
                  src={BUSINESS.logoPath}
                  alt="Jatra Path Tourism"
                  width={136}
                  height={88}
                  loading="lazy"
                  className="h-12 w-auto object-contain"
                />
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-white">
                  {BUSINESS.name}
                </p>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-emerald-300">
                  {BUSINESS.subtitle}
                </p>
              </div>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              Your trusted travel and tourism partner in Howrah, West Bengal for
              customized domestic and international tours, hotel bookings, car
              rentals, flights, trains, cruises, and our own Sangyal Home Stay
              in Dirang, Arunachal Pradesh.
            </p>

            <p className="mt-4 font-bengali text-base text-amber-300">
              {BENGALI_PHRASES.joyfulJourney}
            </p>

            <div className="mt-6">
              <WhatsAppButton
                label="WhatsApp Enquiry"
                variant="primary"
                className="bg-[#1e8a57] border-[#1e8a57] hover:bg-[#157347]"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 transition hover:text-emerald-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-slate-400 transition hover:text-emerald-300"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Offices */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Contact &amp; Offices
            </h3>
            <div className="mt-4 space-y-4 text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="font-semibold text-slate-100">
                    {BUSINESS.primaryPhone}{" "}
                    <span className="text-[11px] font-normal text-emerald-300">
                      (Primary / WhatsApp)
                    </span>
                  </p>
                  <p className="text-xs text-slate-400">
                    {BUSINESS.optionalPhone}{" "}
                    <span className="text-[11px] text-slate-500">(Optional)</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="text-slate-200 transition hover:text-emerald-300 break-all"
                >
                  {BUSINESS.email}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                    {BUSINESS.registeredOffice.label}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed">
                    {BUSINESS.registeredOffice.lines.join(" ")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                    {BUSINESS.officeAddress.label}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed">
                    {BUSINESS.officeAddress.lines.join(" ")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name} {BUSINESS.subtitle}.
            All rights reserved.
          </p>
          <p className="font-bengali text-sm text-amber-300/80">
            {BENGALI_PHRASES.ourResponsibility}
          </p>
        </div>
      </div>
    </footer>
  );
}
