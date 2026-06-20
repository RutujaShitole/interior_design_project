"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Instagram, Linkedin, Facebook, MapPin, Mail, PhoneCall } from "lucide-react";
import Logo from "@/components/ui/Logo";

export default function Footer() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) return null; // Separate admin layout doesn't need marketing footer.

  return (
    <footer className="bg-gradient-to-br from-charcoal via-charcoal-lighter to-stone-dark text-warm/90 pt-24 pb-12 relative overflow-hidden border-t border-sand/15">
      {/* Decorative architectural background lines */}
      <div className="absolute left-[8%] top-0 h-full w-[1px] bg-sand/5" />
      <div className="absolute right-[8%] top-0 h-full w-[1px] bg-sand/5" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-20">
          {/* Column 1: Brand & Philosophy */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="group inline-flex items-center hover:opacity-90 transition-opacity">
              <Logo size="default" className="[&_span]:!text-warm" />
            </Link>
            <p className="font-serif text-xl md:text-2xl italic text-stone/90 leading-relaxed">
              “Strength in every line, integrity first. We design and build environments that elevate daily living and empower modern teams.”
            </p>
            <p className="text-base text-stone max-w-sm leading-relaxed font-semibold">
              An award-winning interior design and turnkey contracting company with 8+ years of professional spatial delivery.
            </p>
            {/* Social Links */}
            <div className="flex items-center space-x-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 border border-sand/10 hover:border-gold rounded-full transition-all duration-300 text-stone hover:text-gold bg-charcoal-light/20"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 border border-sand/10 hover:border-gold rounded-full transition-all duration-300 text-stone hover:text-gold bg-charcoal-light/20"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 border border-sand/10 hover:border-gold rounded-full transition-all duration-300 text-stone hover:text-gold bg-charcoal-light/20"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="sm:col-span-6 lg:col-span-2 space-y-6">
            <h4 className="text-base uppercase tracking-[0.3em] font-bold text-gold">
              Navigation
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/about", label: "Our Story & Founder" },
                { href: "/our-services", label: "Premium Services" },
                { href: "/portfolio", label: "Featured Portfolio" },
                { href: "/quotation", label: "Cost Calculator" },
                { href: "/contact", label: "Get in Touch" }
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-base text-stone hover:text-gold transition-colors tracking-wider font-semibold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact details */}
          <div className="sm:col-span-6 lg:col-span-3 space-y-6">
            <h4 className="text-base uppercase tracking-[0.3em] font-bold text-gold">
              Headquarters
            </h4>
            <div className="space-y-4 text-base text-stone leading-relaxed font-semibold">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                <span>1201, 7 Business Square, Shivajinagar, Pune - 411016.</span>
              </div>
              <div className="flex items-center space-x-3">
                <PhoneCall className="w-4 h-4 text-gold flex-shrink-0" />
                <a href="tel:+918605656686" className="hover:text-gold transition-colors">
                  +91 8605656686
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <a href="mailto:elarcinterior@gmail.com" className="hover:text-gold transition-colors">
                  elarcinterior@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: Newsletter Subscription */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-base uppercase tracking-[0.3em] font-bold text-gold">
              Newsletter
            </h4>
            <p className="text-base text-stone leading-relaxed font-semibold">
              Subscribe to receive curated architectural insights, material trends, and exclusive project releases.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full bg-charcoal-light/30 border border-sand/15 focus:border-gold py-2.5 pl-4 pr-10 text-sm text-warm focus:outline-none transition-colors rounded-sm font-medium"
                />
                <button
                  type="submit"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone hover:text-gold transition-colors"
                  aria-label="Subscribe"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Divider line */}
        <div className="w-full h-[1px] bg-sand/10 my-8" />

        {/* Bottom copyright segment */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs text-stone uppercase tracking-[0.2em] font-bold">
          <div>
            © {new Date().getFullYear()} ELARC Interior & Turnkey Contracting. All Rights Reserved.
          </div>
          <div className="flex space-x-6">
            <Link href="/contact" className="hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-gold transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
