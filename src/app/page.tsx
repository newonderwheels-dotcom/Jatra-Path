"use client";

import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { DestinationsSection } from "@/components/DestinationsSection";
import { PackagesSection } from "@/components/PackagesSection";
import { SangyalSection } from "@/components/SangyalSection";
import { CarRentalSection } from "@/components/CarRentalSection";
import { HotelBookingSection } from "@/components/HotelBookingSection";
import { FlightTrainCruiseSection } from "@/components/FlightTrainCruiseSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-slate-900">
        <a
          href="#main-content"
          className="visually-hidden focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#0b1f3a] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <DestinationsSection />
          <PackagesSection />
          <SangyalSection />
          <CarRentalSection />
          <HotelBookingSection />
          <FlightTrainCruiseSection />
          <WhyChooseSection />
          <ContactSection />
        </main>

        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
