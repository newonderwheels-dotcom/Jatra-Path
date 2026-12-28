"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/business";

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  variant?: "primary" | "outline" | "light" | "compact";
  className?: string;
  ariaLabel?: string;
}

export function WhatsAppButton({
  message,
  label = "WhatsApp Enquiry",
  variant = "primary",
  className = "",
  ariaLabel,
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(message);

  const variantClasses: Record<NonNullable<WhatsAppButtonProps["variant"]>, string> = {
    primary:
      "bg-[#157347] text-white hover:bg-[#105b38] shadow-sm shadow-emerald-950/15 border border-[#157347]",
    outline:
      "bg-white text-[#157347] border border-[#157347]/40 hover:bg-[#eaf5ef] hover:border-[#157347]",
    light:
      "bg-white text-[#0b1f3a] hover:bg-[#eaf5ef] hover:text-[#157347] shadow-md",
    compact:
      "bg-[#157347] text-white hover:bg-[#105b38] px-4 py-2 text-sm shadow-sm",
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel || `${label} on WhatsApp`}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#157347] ${
        variant === "compact" ? "" : "px-5 py-2.5 text-sm"
      } ${variantClasses[variant]} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
