"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { WhatsAppButton } from "./ui/WhatsAppButton";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#packages", label: "Tour Packages" },
  { href: "#car-rentals", label: "Car Rentals" },
  { href: "#hotel-booking", label: "Hotel Booking" },
  { href: "#flight-train", label: "Flight & Train Booking" },
  { href: "#sangyal-homestay", label: "Sangyal Home Stay" },
  { href: "#contact", label: "Contact Us" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    if (menuOpen && !dialog.open) {
      dialog.showModal();
    } else if (!menuOpen && dialog.open) {
      dialog.close();
    }
  }, [menuOpen]);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    const handleClose = () => setMenuOpen(false);
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-md"
            : "bg-gradient-to-b from-[#071426]/85 via-[#071426]/55 to-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          {/* Official Logo */}
          <a
            href="#home"
            className="flex shrink-0 items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#157347]"
            aria-label="Jatra Path Home"
          >
            <div className="overflow-hidden rounded-xl bg-white p-1 shadow-sm ring-1 ring-slate-200/70">
              <img
                src={BUSINESS.logoPath}
                alt="Jatra Path Tourism official logo"
                width={148}
                height={96}
                className="h-10 w-auto object-contain sm:h-11"
              />
            </div>
            <div className="hidden sm:block leading-tight">
              <span
                className={`block font-display text-lg font-semibold tracking-tight transition-colors ${
                  scrolled ? "text-[#0b1f3a]" : "text-white"
                }`}
              >
                {BUSINESS.name}
              </span>
              <span
                className={`block text-[10px] font-medium uppercase tracking-[0.14em] transition-colors ${
                  scrolled ? "text-[#157347]" : "text-emerald-200"
                }`}
              >
                {BUSINESS.subtitle}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#157347] ${
                  scrolled
                    ? "text-slate-700 hover:bg-slate-100 hover:text-[#0b1f3a]"
                    : "text-white/90 hover:bg-white/15 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop WhatsApp CTA + Mobile Menu Trigger */}
          <div className="flex shrink-0 items-center gap-2.5">
            <div className="hidden sm:block">
              <WhatsAppButton
                label="WhatsApp"
                variant="compact"
                className={scrolled ? "" : "ring-1 ring-white/25"}
              />
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition xl:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#157347] ${
                scrolled
                  ? "border-slate-200 bg-white text-[#0b1f3a] hover:bg-slate-50"
                  : "border-white/30 bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer using native <dialog> */}
      <dialog
        ref={drawerRef}
        aria-label="Mobile navigation menu"
        {...({ closedby: "any" } as Record<string, string>)}
        className="ml-auto mr-0 my-0 h-full max-h-full w-full max-w-xs border-l border-slate-200 bg-white p-0 text-slate-900 shadow-2xl"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div className="flex items-center gap-2.5">
              <img
                src={BUSINESS.logoPath}
                alt="Jatra Path logo"
                width={96}
                height={62}
                className="h-9 w-auto rounded-lg object-contain"
              />
              <div>
                <p className="font-display text-base font-semibold text-[#0b1f3a] leading-tight">
                  {BUSINESS.name}
                </p>
                <p className="text-[10px] font-medium uppercase tracking-wider text-[#157347]">
                  {BUSINESS.subtitle}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-slate-100"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-4 py-4">
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-[#eaf5ef] hover:text-[#157347]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-slate-100 p-5">
            <WhatsAppButton
              label="WhatsApp Enquiry"
              variant="primary"
              className="w-full"
            />
            <p className="mt-3 text-center text-xs font-semibold text-[#0b1f3a]">
              {BUSINESS.primaryPhone}{" "}
              <span className="font-normal text-[#157347]">(WhatsApp)</span>
            </p>
            <p className="mt-0.5 text-center text-[11px] text-slate-500">
              Alt (Optional): {BUSINESS.optionalPhone}
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
