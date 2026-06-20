"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, PhoneCall, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Logo from "@/components/ui/Logo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/our-services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/signature-projects", label: "Signature Projects" },
  { href: "/quotation", label: "Calculator" },
  { href: "/contact", label: "Contact" },
];

const calculatorSubmenus = [
  { type: "home_interior", label: "Home Interior Calculator" },
  { type: "bedroom", label: "Bedroom Interior Calculator" },
  { type: "kitchen", label: "Modular Kitchen Calculator" },
  { type: "wardrobe", label: "Wardrobe Interior Calculator" },
  { type: "office", label: "Agile Corporate Office Calculator" }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [calcDropdownOpen, setCalcDropdownOpen] = useState(false);
  const pathname = usePathname();

  // Close drawer on path change
  useEffect(() => {
    setIsOpen(false);
    setCalcDropdownOpen(false);
  }, [pathname]);

  const isAdmin = pathname.startsWith("/admin");
  if (isAdmin) return null;

  return (
    <>
      <header
        className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-lg shadow-[0_1px_12px_rgba(0,0,0,0.06)] py-2"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-22">
          {/* Logo */}
          <Link href="/" className="group flex items-center hover:opacity-85 transition-opacity">
            <Logo size="small" />
          </Link>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-5">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              if (link.href === "/quotation") {
                return (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setCalcDropdownOpen(true)}
                    onMouseLeave={() => setCalcDropdownOpen(false)}
                  >
                    <button
                      className={cn(
                        "flex items-center gap-1 text-[12px] uppercase tracking-[0.1em] whitespace-nowrap transition-colors duration-300 hover:text-gold font-semibold",
                        isActive ? "text-gold" : "text-charcoal/70"
                      )}
                    >
                      <span>{link.label}</span>
                      <ChevronDown className={cn("w-3.5 h-3.5 transition-transform duration-200", calcDropdownOpen && "transform rotate-180")} />
                    </button>

                    <AnimatePresence>
                      {calcDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.15 }}
                          className="absolute left-0 mt-1 w-64 bg-white border border-sand/40 rounded-lg shadow-lg py-2 z-50"
                        >
                          {calculatorSubmenus.map((sub) => (
                            <Link
                              key={sub.type}
                              href={`/quotation?type=${sub.type}`}
                              onClick={() => setCalcDropdownOpen(false)}
                              className="block px-4 py-2 text-[11px] uppercase tracking-wider text-charcoal/80 hover:bg-warm/60 hover:text-gold transition-colors font-medium"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-[12px] uppercase tracking-[0.1em] whitespace-nowrap transition-colors duration-300 hover:text-gold hover-gold-link font-semibold",
                    isActive ? "text-gold" : "text-charcoal/70"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center space-x-6">
            <Link
              href="/login"
              className="text-[12px] uppercase tracking-[0.15em] font-semibold text-charcoal/70 hover:text-gold transition-colors duration-300"
            >
              Login
            </Link>
            <Link
              href="/get-free-quote"
              className="group flex items-center space-x-1.5 text-[11px] uppercase tracking-[0.15em] font-semibold py-2 px-4 bg-charcoal hover:bg-gold text-warm hover:text-charcoal transition-all duration-300 rounded"
            >
              <span>Get Free Quote</span>
              <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-charcoal hover:text-gold transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-warm/98 pt-24 px-8 flex flex-col justify-between pb-12 lg:hidden"
          >
            <div className="flex flex-col space-y-5">
              {navLinks.map((link, idx) => {
                const isActive = pathname === link.href;
                return (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={link.href}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "font-serif text-2xl font-semibold tracking-wider hover:text-gold",
                        isActive ? "text-gold border-b border-gold/30 pb-1" : "text-charcoal"
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="border-t border-sand/35 pt-6 flex flex-col space-y-4">
              <a
                href="tel:+918605656686"
                className="flex items-center space-x-3 text-stone-dark mb-2"
              >
                <PhoneCall className="w-4 h-4 text-gold" />
                <span className="text-sm tracking-wider font-medium">+91 8605656686</span>
              </a>
              <div className="grid grid-cols-2 gap-4">
                <Link
                  href="/login"
                  className="flex items-center justify-center text-center text-xs uppercase tracking-[0.2em] font-semibold py-3.5 border border-charcoal/20 hover:border-gold hover:text-gold text-charcoal/80 transition-all rounded"
                >
                  Login
                </Link>
                <Link
                  href="/get-free-quote"
                  className="flex items-center justify-center space-x-1.5 text-xs uppercase tracking-[0.2em] font-semibold py-3.5 bg-charcoal hover:bg-gold text-warm hover:text-charcoal transition-all rounded"
                >
                  <span>Get Free Quote</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
