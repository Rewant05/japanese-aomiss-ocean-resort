import React from "react";
import HeroUnderwaterAnimation from "@/components/HeroUnderwaterAnimation";
import OceanViewDashboard from "@/components/OceanViewDashboard";
import SuiteShowcase from "@/components/SuiteShowcase";
import ResortJourneyTimeline from "@/components/ResortJourneyTimeline";
import MarineDining from "@/components/MarineDining";
import SpaExperience from "@/components/SpaExperience";
import SustainabilitySection from "@/components/SustainabilitySection";
import FAQSection from "@/components/FAQSection";
import ReservationCTA from "@/components/ReservationCTA";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full overflow-hidden space-y-12 sm:space-y-16">
      {/* Hero Section with animated bubbles, light caustics, and marine silhouettes */}
      <HeroUnderwaterAnimation />

      {/* Live Ocean View Telemetry Monitoring Widget */}
      <OceanViewDashboard />

      {/* Four Signature Suites: Ao no Ma, Sango Suite, Gekko Lagoon, Shinkai Premier */}
      <SuiteShowcase />

      {/* 6-Stage Resort Journey Roadmap */}
      <ResortJourneyTimeline />

      {/* Culinary & Gastronomy Showcase */}
      <MarineDining />

      {/* Thalassotherapy Spa Showcase */}
      <SpaExperience />

      {/* Environmental & Coral Sanctuary Pledge */}
      <SustainabilitySection />

      {/* Interactive FAQ Accordion */}
      <FAQSection />

      {/* High-Conversion Private Consultation Reservation Banner */}
      <ReservationCTA />

      {/* Direct VIP Concierge Contact Desk */}
      <ContactSection />
    </div>
  );
}
