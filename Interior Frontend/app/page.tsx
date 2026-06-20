"use client";

import React from "react";
import HeroSection from "@/app/home/HeroSection";
import BadgesSection from "@/app/home/BadgesSection";
import WhyChooseUsSection from "@/app/home/WhyChooseUsSection";
import FeaturedProjectsSection from "@/app/home/FeaturedProjectsSection";
import BeforeAfterSection from "@/app/home/BeforeAfterSection";
import ProcessSection from "@/app/home/ProcessSection";
import BlogSection from "@/app/home/BlogSection";
import ClienteleSection from "@/app/home/ClienteleSection";
import FAQSection from "@/app/home/FAQSection";

export default function HomePage() {
  return (
    <div className="relative overflow-hidden w-full bg-warm">
      <HeroSection />
      <WhyChooseUsSection />
      <BadgesSection />
      <FeaturedProjectsSection />
      <BeforeAfterSection />
      <ProcessSection />
      <BlogSection />
      <ClienteleSection />
      <FAQSection />
    </div>
  );
}
