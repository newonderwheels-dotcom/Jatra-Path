"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { BENGALI_PHRASES, BUSINESS, buildWhatsAppUrl } from "@/lib/business";
import { Reveal, SectionHeading } from "./ui/MotionPrimitives";
import { WhatsAppButton } from "./ui/WhatsAppButton";

const ENQUIRY_TYPES = [
  "Domestic Tour Package",
  "International Tour Package",
  "Sangyal Home Stay (Dirang)",
  "Hotel Booking",
  "Car Rental & Packages",
  "Group Tour / Weekend Tour",
  "Flight / Train / Cruise Booking",
  "Travel Consultancy & Support",
] as const;

export function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    whatsappUrl: string;
  } | null>(null);

  // Modern Web Guidance: sync aria-invalid & aria-describedby with CSS :user-invalid
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    let announceTimer: ReturnType<typeof setTimeout> | undefined;
    let announcedField: Element | null = null;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const announceError = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
      const errorId = el.dataset.error;
      if (!errorId || !announcerRef.current) return;
      const errorEl = document.getElementById(errorId);
      if (!errorEl) return;
      const labelText = el.labels?.[0]?.textContent?.replace(/\s+/g, " ").trim() || "";
      const errText = errorEl.textContent?.replace(/\s+/g, " ").trim() || "";
      if (announceTimer) clearTimeout(announceTimer);
      announcerRef.current.textContent = "";
      announcedField = el;
      announceTimer = setTimeout(() => {
        if (announcerRef.current) {
          announcerRef.current.textContent = labelText
            ? `${labelText}: ${errText}`
            : errText;
        }
      }, 400);
    };

    const supportsUserInvalid =
      typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");

    const syncAria = (target: EventTarget | null, shouldAnnounce = false) => {
      if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement)) {
        return;
      }
      const isInvalid = supportsUserInvalid
        ? target.matches(":user-invalid")
        : !target.validity.valid;

      if (!supportsUserInvalid) {
        target.classList.toggle("user-invalid-fallback", isInvalid);
        target.classList.toggle("user-valid-fallback", !isInvalid);
      }

      if (isInvalid) {
        if (shouldAnnounce && !announced.has(target)) {
          announceError(target);
          announced.add(target);
        }
        target.setAttribute("aria-invalid", "true");
        linkError(target, true);
        flagged.add(target);
      } else if (flagged.has(target) || target.getAttribute("aria-invalid") !== "true") {
        target.setAttribute("aria-invalid", "false");
        linkError(target, false);
        flagged.delete(target);
        announced.delete(target);
        if (announcedField === target && announcerRef.current) {
          if (announceTimer) clearTimeout(announceTimer);
          announcerRef.current.textContent = "";
        }
      }
    };

    // Start all fields at aria-invalid="false"
    form.querySelectorAll("input, select, textarea").forEach((el) => {
      el.setAttribute("aria-invalid", "false");
    });

    const onBlur = (e: Event) => {
      const el = e.target;
      if (el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement) {
        if (supportsUserInvalid || el.value.length > 0) {
          syncAria(el, true);
        }
      }
    };
    const onInput = (e: Event) => {
      const el = e.target;
      if (el instanceof HTMLElement && el.hasAttribute("aria-invalid")) {
        syncAria(el, false);
      }
    };
    const onChange = (e: Event) => syncAria(e.target, true);
    const onInvalid = (e: Event) => {
      if (e.target instanceof Element) {
        announced.add(e.target);
        syncAria(e.target, false);
      }
    };
    const onReset = () => {
      setTimeout(() => {
        form.querySelectorAll("input, select, textarea").forEach((el) => {
          el.classList.remove("user-invalid-fallback", "user-valid-fallback");
          el.setAttribute("aria-invalid", "false");
          if (el instanceof HTMLElement) linkError(el, false);
          flagged.delete(el);
          announced.delete(el);
        });
      });
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("change", onChange, true);
    form.addEventListener("invalid", onInvalid, true);
    form.addEventListener("reset", onReset, true);

    return () => {
      if (announceTimer) clearTimeout(announceTimer);
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("change", onChange, true);
      form.removeEventListener("invalid", onInvalid, true);
      form.removeEventListener("reset", onReset, true);
    };
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      return;
    }

    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const service = String(fd.get("service") || "").trim();
    const destination = String(fd.get("destination") || "").trim();
    const message = String(fd.get("message") || "").trim();

    const lines = [
      "Hello, I would like to submit a travel enquiry for Jatra Path.",
      `Name: ${name}`,
      `Phone / WhatsApp: ${phone}`,
      email ? `Email: ${email}` : null,
      service ? `Service: ${service}` : null,
      destination ? `Preferred Destination / Dates: ${destination}` : null,
      message ? `Details: ${message}` : null,
    ].filter(Boolean);

    const whatsappUrl = buildWhatsAppUrl(lines.join("\n"));
    setSubmittedSummary({ name, whatsappUrl });
    form.reset();
  };

  return (
    <section id="contact" className="bg-[#f6f8fa] py-20 sm:py-24 lg:py-28">
      {/* Single polite live region for screen-reader error announcements */}
      <div
        ref={announcerRef}
        aria-live="polite"
        className="visually-hidden"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          bengali={BENGALI_PHRASES.welcome}
          kicker="Contact Us"
          title="Let’s plan your next journey together"
          subtitle="Reach out directly on WhatsApp for the fastest response, email us, or visit our Howrah offices."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Verified Contact Details & Map */}
          <Reveal className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-7">
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#0b1f3a]">
                    {BUSINESS.name}
                  </h3>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#157347]">
                    {BUSINESS.subtitle}
                  </p>
                </div>
                <img
                  src={BUSINESS.logoPath}
                  alt="Jatra Path official logo"
                  width={90}
                  height={58}
                  loading="lazy"
                  className="h-11 w-auto rounded-lg object-contain"
                />
              </div>

              <div className="mt-5 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf5ef] text-[#157347]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Phone Numbers
                    </p>
                    <div className="mt-1 space-y-1.5">
                      <p className="flex flex-wrap items-center gap-2 font-semibold text-[#0b1f3a]">
                        <span>{BUSINESS.primaryPhone}</span>
                        <span className="rounded-full bg-[#eaf5ef] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#157347]">
                          Primary &bull; WhatsApp
                        </span>
                      </p>
                      <p className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
                        <span>{BUSINESS.optionalPhone}</span>
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-500">
                          Alternate / Optional
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf5ef] text-[#157347]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Official Email
                    </p>
                    <a
                      href={`mailto:${BUSINESS.email}`}
                      className="mt-1 block font-semibold text-[#0b1f3a] transition hover:text-[#157347] break-all"
                    >
                      {BUSINESS.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf5ef] text-[#157347]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {BUSINESS.registeredOffice.label}
                    </p>
                    <p className="mt-1 leading-relaxed text-slate-700">
                      {BUSINESS.registeredOffice.lines.join(" ")}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf5ef] text-[#157347]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {BUSINESS.officeAddress.label}
                    </p>
                    <p className="mt-1 leading-relaxed text-slate-700">
                      {BUSINESS.officeAddress.lines.join(" ")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100">
                <WhatsAppButton
                  label="Chat Directly on WhatsApp"
                  className="w-full py-3"
                />
              </div>
            </div>

            {/* Verified Google Maps Embed */}
            <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0b1f3a]">
                  Santragachi, Howrah Location
                </p>
                <a
                  href={BUSINESS.mapExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#157347] hover:underline"
                >
                  <span>Open Map</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
              <iframe
                title="Google Map showing Jatra Path Registered Office at 18, S. N. N. Ganguly Road, Santragachi, Howrah, West Bengal 711104"
                src={BUSINESS.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-56 w-full border-0"
              />
            </div>
          </Reveal>

          {/* Right Column: Accessible Enquiry Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="h-full rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-9">
              <h3 className="font-display text-2xl font-semibold text-[#0b1f3a] sm:text-3xl">
                Send a Travel Enquiry
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Share your destination, preferred dates, and enquiry type. After
                submitting, you can send your formatted enquiry straight to our
                WhatsApp desk in one click.
              </p>

              {submittedSummary && (
                <div
                  role="status"
                  className="mt-6 rounded-2xl border border-emerald-200 bg-[#eaf5ef] p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#157347]"
                      aria-hidden="true"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-[#0b1f3a]">
                        Thank you, {submittedSummary.name}! Your enquiry is ready.
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">
                        Since this website uses no backend database, please click
                        below to send your details directly to Jatra Path on
                        WhatsApp (+91 9831989251).
                      </p>
                      <a
                        href={submittedSummary.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3.5 inline-flex items-center gap-2 rounded-full bg-[#157347] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#105b38]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Send via WhatsApp Now</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                className="mt-7 space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="jp-name"
                      className="block text-sm font-semibold text-[#0b1f3a]"
                    >
                      Full Name <span className="text-[#157347]">*</span>
                    </label>
                    <span id="jp-name-hint" className="mt-0.5 mb-1.5 block text-xs text-slate-500">
                      Enter your name as you’d like us to address you.
                    </span>
                    <input
                      id="jp-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      autoComplete="name"
                      aria-describedby="jp-name-hint"
                      data-error="jp-name-error"
                      placeholder="e.g., Ananya Mukherjee"
                      className="jp-field-input w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#157347] focus:outline-none focus:ring-2 focus:ring-[#157347]/20"
                    />
                    <div id="jp-name-error" className="jp-error-msg">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Error: Please enter your full name (at least 2 characters).</span>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="jp-phone"
                      className="block text-sm font-semibold text-[#0b1f3a]"
                    >
                      Phone / WhatsApp <span className="text-[#157347]">*</span>
                    </label>
                    <span id="jp-phone-hint" className="mt-0.5 mb-1.5 block text-xs text-slate-500">
                      Include country code or 10-digit mobile number.
                    </span>
                    <input
                      id="jp-phone"
                      name="phone"
                      type="tel"
                      required
                      pattern="[\d\s+\-()]{8,18}"
                      autoComplete="tel"
                      aria-describedby="jp-phone-hint"
                      data-error="jp-phone-error"
                      placeholder="e.g., +91 98XXXXXXXX"
                      className="jp-field-input w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#157347] focus:outline-none focus:ring-2 focus:ring-[#157347]/20"
                    />
                    <div id="jp-phone-error" className="jp-error-msg">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Error: Enter a valid phone or WhatsApp number.</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="jp-email"
                      className="block text-sm font-semibold text-[#0b1f3a]"
                    >
                      Email Address <span className="text-xs font-normal text-slate-400">(Optional)</span>
                    </label>
                    <span id="jp-email-hint" className="mt-0.5 mb-1.5 block text-xs text-slate-500">
                      Format: you@example.com
                    </span>
                    <input
                      id="jp-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      aria-describedby="jp-email-hint"
                      data-error="jp-email-error"
                      placeholder="you@example.com"
                      className="jp-field-input w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#157347] focus:outline-none focus:ring-2 focus:ring-[#157347]/20"
                    />
                    <div id="jp-email-error" className="jp-error-msg">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Error: Enter an email address in the format you@example.com.</span>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="jp-service"
                      className="block text-sm font-semibold text-[#0b1f3a]"
                    >
                      Service Needed <span className="text-[#157347]">*</span>
                    </label>
                    <span id="jp-service-hint" className="mt-0.5 mb-1.5 block text-xs text-slate-500">
                      Select the primary service for your trip.
                    </span>
                    <select
                      id="jp-service"
                      name="service"
                      required
                      defaultValue=""
                      aria-describedby="jp-service-hint"
                      data-error="jp-service-error"
                      className="jp-field-input w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-[#157347] focus:outline-none focus:ring-2 focus:ring-[#157347]/20"
                    >
                      <option value="" disabled>
                        Choose a service...
                      </option>
                      {ENQUIRY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    <div id="jp-service-error" className="jp-error-msg">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Error: Please choose a service from the list.</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="jp-destination"
                    className="block text-sm font-semibold text-[#0b1f3a]"
                  >
                    Destination &amp; Preferred Travel Dates
                  </label>
                  <span id="jp-dest-hint" className="mt-0.5 mb-1.5 block text-xs text-slate-500">
                    For example: Dirang &amp; Tawang, October, 4 adults
                  </span>
                  <input
                    id="jp-destination"
                    name="destination"
                    type="text"
                    aria-describedby="jp-dest-hint"
                    placeholder="Where and when would you like to travel?"
                    className="jp-field-input w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#157347] focus:outline-none focus:ring-2 focus:ring-[#157347]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="jp-message"
                    className="block text-sm font-semibold text-[#0b1f3a]"
                  >
                    Your Message <span className="text-[#157347]">*</span>
                  </label>
                  <span id="jp-message-hint" className="mt-0.5 mb-1.5 block text-xs text-slate-500">
                    Share any preferences, room count, or special questions.
                  </span>
                  <textarea
                    id="jp-message"
                    name="message"
                    required
                    minLength={8}
                    rows={4}
                    aria-describedby="jp-message-hint"
                    data-error="jp-message-error"
                    placeholder="Tell us about your travel plans..."
                    className="jp-field-input w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#157347] focus:outline-none focus:ring-2 focus:ring-[#157347]/20"
                  />
                  <div id="jp-message-error" className="jp-error-msg">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Error: Please write a short message (at least 8 characters).</span>
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-slate-500">
                    Instant WhatsApp response via{" "}
                    <span className="font-semibold text-[#0b1f3a]">+91 9831989251</span>
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0b1f3a] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#112d52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#157347]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Prepare Enquiry</span>
                  </button>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
