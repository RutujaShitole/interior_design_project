"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { fadeInUp, staggerContainer } from "@/lib/motion";

const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1920&q=80",
    title: "Elegant Architecture.",
    subtitle: "Strength in Execution.",
    label: "Residential Luxury",
  },
  {
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80",
    title: "Commercial Excellence.",
    subtitle: "Corporate Experience Centers.",
    label: "Commercial Spaces",
  },
  {
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1920&q=80",
    title: "Precision Turnkey.",
    subtitle: "End-to-End Solutions.",
    label: "Turnkey Interiors",
  }
];

export default function HeroSection() {
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [isAutoRotating, setIsAutoRotating] = useState(true);

  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    if (isAutoRotating) {
      interval = setInterval(() => {
        setActiveHeroSlide((prev) => (prev + 1) % heroSlides.length);
      }, 5000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isAutoRotating]);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-charcoal">
      {/* Background Image Carousel with Advanced Effects */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence>
          <motion.div
            key={activeHeroSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: 1.2,
              ease: "easeInOut"
            }}
            className="absolute inset-0"
          >
            <img
              src={heroSlides[activeHeroSlide].image}
              alt="Luxury Modern Architecture Interior"
              className="w-full h-full object-cover"
            />
            
            {/* Subtle bottom gradient overlay for readability of bottom indicators */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-px h-px rounded-full bg-white/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${1 + Math.random() * 3}px`,
              height: `${1 + Math.random() * 3}px`,
            }}
            initial={{ 
              opacity: 0
            }}
            animate={{ 
              y: [0, -100, -200],
              opacity: [0, 0.5, 0]
            }}
            transition={{ 
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeOut"
            }}
          />
        ))}
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto pl-4 md:pl-8 pr-6 md:pr-12 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeHeroSlide}
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={staggerContainer}
            className="flex flex-col space-y-8 max-w-4xl"
          >
            {/* Animated Category Label */}
            <div className="flex items-center space-x-4 overflow-hidden">
              <motion.span
                variants={fadeInUp}
                className="text-xs md:text-sm uppercase tracking-[0.3em] font-semibold text-white"
              >
                {heroSlides[activeHeroSlide].label}
              </motion.span>
              <motion.div 
                variants={fadeInUp}
                className="w-12 h-px bg-white/50"
              />
            </div>

            {/* Animated Title */}
            <div className="overflow-hidden">
              <motion.h1
                variants={fadeInUp}
                className="font-serif font-bold text-4xl md:text-6xl xl:text-7xl tracking-tight leading-[1.05] text-white"
              >
                {heroSlides[activeHeroSlide].title.split('.')[0]}.
                <motion.span 
                  className="block text-white font-semibold italic mt-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                >
                  {heroSlides[activeHeroSlide].subtitle}
                </motion.span>
              </motion.h1>
            </div>

            {/* Description */}
            <motion.p
              variants={fadeInUp}
              className="text-base md:text-lg text-white/80 font-medium max-w-xl leading-relaxed"
            >
              ELARC is an award-winning interior design and turnkey contracting company, delivering cost-capped, high-precision luxury spaces.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap gap-5 pt-6"
            >
              <Link
                href="/portfolio"
                className="group relative flex items-center justify-center space-x-3 text-xs uppercase tracking-[0.2em] font-medium py-4 px-10 bg-gold hover:bg-gold-dark text-charcoal transition-all duration-300 overflow-hidden"
              >
                <span className="relative z-10">View Portfolio</span>
                <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300" />
              </Link>
              
              <Link
                href="/get-free-quote"
                className="group flex items-center space-x-3 text-xs uppercase tracking-[0.2em] font-medium py-4 px-10 border-2 border-white/30 hover:border-gold bg-transparent hover:bg-gold/10 text-white transition-all duration-300"
              >
                <span>Get Free Quote</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dynamic Thumbnail Navigation */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 w-full max-w-4xl px-4">
        <div className="flex justify-center space-x-3">
          {heroSlides.map((slide, idx) => (
            <motion.button
              key={idx}
              onClick={() => setActiveHeroSlide(idx)}
              className="group relative"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className={cn(
                "relative w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden transition-all duration-500",
                activeHeroSlide === idx 
                  ? "ring-2 ring-gold ring-offset-2 ring-offset-charcoal scale-110" 
                  : "opacity-50 hover:opacity-75"
              )}>
                <img 
                  src={slide.image} 
                  alt={`Thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
              </div>
              
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                <span className={cn(
                  "text-[10px] font-mono transition-all duration-300",
                  activeHeroSlide === idx ? "text-gold" : "text-white/40"
                )}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Auto-rotate indicator */}
      <div className="absolute top-10 right-10 z-20">
        <motion.button
          onClick={() => setIsAutoRotating(!isAutoRotating)}
          className="group flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all"
        >
          <div className={cn(
            "w-1.5 h-1.5 rounded-full",
            isAutoRotating ? "bg-gold animate-pulse" : "bg-white/30"
          )} />
          <span className="text-[10px] uppercase tracking-wider text-white/60 group-hover:text-white/80">
            {isAutoRotating ? "Auto" : "Manual"}
          </span>
        </motion.button>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-10 right-10 z-10 hidden md:block">
        <div className="flex flex-col items-center space-y-2">
          <span className="text-[8px] uppercase tracking-[0.3em] font-medium text-white/40 writing-mode-vertical-rl">
            Discover
          </span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="w-4 h-4 text-white/40" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
