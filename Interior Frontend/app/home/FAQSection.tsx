"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { faqData } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { fadeInUp, staggerContainer } from "@/lib/motion";

export default function FAQSection() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-32 bg-warm-dark border-t border-sand/20">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-[0.4em] font-semibold text-gold">
            Inquiries & Answers
          </span>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight mt-4 text-charcoal">
            Frequently Clarified Questions
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="space-y-6"
        >
          {faqData.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <motion.div
                key={idx}
                variants={fadeInUp}
                custom={idx * 0.05}
                className={cn(
                  "bg-white/40 backdrop-blur-md border rounded-xl px-6 md:px-8 transition-all duration-300",
                  isOpen ? "border-gold/50 bg-white/90 shadow-lg" : "border-sand/20 hover:border-gold/30 hover:bg-white/60 hover:shadow-md"
                )}
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between text-left py-5 text-charcoal focus:outline-none group"
                >
                  <span className="font-serif text-base md:text-lg font-medium tracking-wide">
                    {faq.question}
                  </span>
                  <div className={cn(
                    "w-8 h-8 rounded-full border border-sand/40 flex items-center justify-center text-charcoal transition-all duration-300 group-hover:border-gold group-hover:text-gold flex-shrink-0 ml-4",
                    isOpen ? "border-gold text-gold bg-gold/5 rotate-180" : "bg-transparent"
                  )}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="text-xs md:text-sm text-stone-dark leading-relaxed font-light pb-6 pr-10">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
