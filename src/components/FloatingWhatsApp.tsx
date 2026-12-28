"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/business";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire with Jatra Path on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#157347] px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-emerald-950/30 ring-2 ring-white/80 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#105b38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#157347] sm:px-5"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}
