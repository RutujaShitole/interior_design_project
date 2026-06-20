"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { blogPostsData } from "@/data/mockData";
import { fadeInUp, staggerContainer } from "@/lib/motion";

export default function BlogSection() {
  return (
    <section className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16"
        >
          <div>
            <span className="text-xs uppercase tracking-[0.4em] font-semibold text-gold">
              Design Chronicles
            </span>
            <h2 className="font-serif text-4xl md:text-5xl tracking-tight mt-4 text-charcoal">
              Editorial Insights
            </h2>
          </div>
          <Link
            href="/contact"
            className="group inline-flex items-center space-x-2 text-xs uppercase tracking-[0.25em] font-semibold text-stone-dark hover:text-gold transition-colors pt-4 md:pt-0"
          >
            <span>View Architectural Blog</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </Link>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {blogPostsData.map((post, idx) => (
            <motion.div
              key={post.id}
              variants={fadeInUp}
              custom={idx * 0.08}
              className="group border border-sand/20 hover:border-gold p-6 bg-warm-dark rounded-sm transition-all duration-300"
            >
              <div className="overflow-hidden h-48 mb-6 rounded-sm">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="space-y-3">
                <span className="text-[10px] uppercase tracking-wider text-gold font-semibold block">{post.category}</span>
                <h3 className="font-serif text-xl font-semibold text-charcoal leading-snug tracking-tight">
                  {post.title}
                </h3>
                <p className="text-xs text-stone font-light leading-relaxed line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-sand/15">
                  <span className="text-[10px] text-stone">{post.date}</span>
                  <span className="text-[10px] text-stone">{post.readTime}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
