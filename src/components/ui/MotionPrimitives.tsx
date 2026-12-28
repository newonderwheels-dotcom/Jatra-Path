"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  delay?: number;
  y?: number;
}

export function Reveal({ children, delay = 0, y = 24, className = "", ...props }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  kicker?: string;
  bengali?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}

export function SectionHeading({
  kicker,
  bengali,
  title,
  subtitle,
  align = "center",
  tone = "light",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = tone === "dark";

  return (
    <Reveal
      className={`max-w-2xl ${isCenter ? "mx-auto text-center" : "text-left"}`}
    >
      {(bengali || kicker) && (
        <div
          className={`mb-3 inline-flex flex-wrap items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] ${
            isCenter ? "justify-center" : "justify-start"
          }`}
        >
          {bengali && (
            <span
              className={`font-bengali text-sm font-medium normal-case tracking-normal ${
                isDark ? "text-amber-300" : "text-[#157347]"
              }`}
            >
              {bengali}
            </span>
          )}
          {bengali && kicker && (
            <span
              aria-hidden="true"
              className={`h-1 w-1 rounded-full ${
                isDark ? "bg-amber-300/60" : "bg-[#157347]/50"
              }`}
            />
          )}
          {kicker && (
            <span className={isDark ? "text-emerald-300" : "text-[#157347]"}>
              {kicker}
            </span>
          )}
        </div>
      )}
      <h2
        className={`font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem] ${
          isDark ? "text-white" : "text-[#0b1f3a]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-[1.0625rem] ${
            isDark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
