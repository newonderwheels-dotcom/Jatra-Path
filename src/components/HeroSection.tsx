"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Compass, MapPin } from "lucide-react";
import { BENGALI_PHRASES, BUSINESS } from "@/lib/business";
import { HERO_SLIDES } from "@/lib/data";

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#071426] pt-24 pb-20"
    >
      {/* Parallax Background Carousel */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 -top-10 -bottom-10"
        aria-hidden="true"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isPrimary = idx === 0;
          const isActive = idx === activeSlide;
          return (
            <img
              key={slide.src}
              src={slide.src}
              alt=""
              width={1280}
              height={720}
              fetchPriority={isPrimary ? "high" : "low"}
              loading={isPrimary ? undefined : "lazy"}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1600ms] ease-out ${
                isActive ? "opacity-100 scale-105" : "opacity-0 scale-100"
              }`}
              style={{ transitionProperty: "opacity, transform" }}
            />
          );
        })}
        {/* Refined cinematic gradient scrim for crystal-clear typography */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#071426]/70 via-[#071426]/45 to-[#071426]/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071426]/65 via-transparent to-[#071426]/35" />
      </motion.div>

      {/* Main Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center"
      >
        {/* Subtle Bengali Welcome Pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-5 py-2 backdrop-blur-md"
        >
          <span className="font-bengali text-sm font-medium text-amber-300">
            {BENGALI_PHRASES.welcome}
          </span>
          <span className="h-1 w-1 rounded-full bg-emerald-300" aria-hidden="true" />
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-white/95">
            {BUSINESS.name} {BUSINESS.subtitle}
          </span>
        </motion.div>

        {/* Main Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl font-display text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Discover the World with{" "}
          <span className="text-emerald-300">Jatra Path</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-100/95 sm:text-lg md:text-xl"
        >
          Your Journey, Our Passion. Explore Incredible Destinations, Customized
          Tours and Unforgettable Travel Experiences.
        </motion.p>

        {/* Primary & Secondary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4"
        >
          <a
            href="#packages"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#157347] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-950/30 transition hover:bg-[#1e8a57] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 sm:w-auto"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>Explore Tour Packages</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-[#0b1f3a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            <span>Plan Your Journey</span>
          </a>
        </motion.div>

        {/* Highlighted Quick Anchors Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-white/85 sm:text-sm"
        >
          <a
            href="#sangyal-homestay"
            className="inline-flex items-center gap-1.5 transition hover:text-amber-300"
          >
            <MapPin className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            <span>Featured Property: Sangyal Home Stay, Dirang</span>
          </a>
          <span className="hidden h-1 w-1 rounded-full bg-white/40 sm:inline-block" aria-hidden="true" />
          <span className="font-bengali text-amber-200/95">
            {BENGALI_PHRASES.letsExplore}
          </span>
        </motion.div>
      </motion.div>

      {/* Slide Indicators + Scroll Cue */}
      <div className="absolute inset-x-0 bottom-6 z-10 flex items-center justify-between px-6 sm:px-10">
        <div className="hidden text-xs font-medium text-white/75 sm:block">
          {HERO_SLIDES[activeSlide].label}
        </div>
        <div className="mx-auto flex items-center gap-2 sm:mx-0">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Show hero view: ${slide.label}`}
              aria-current={idx === activeSlide ? "true" : undefined}
              className={`h-1.5 rounded-full transition-all ${
                idx === activeSlide ? "w-8 bg-emerald-300" : "w-2 bg-white/45 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
        <a
          href="#about"
          aria-label="Scroll to About Jatra Path"
          className="hidden h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white/90 backdrop-blur-sm transition hover:bg-white/20 sm:inline-flex"
        >
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
