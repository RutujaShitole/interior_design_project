"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, 
  CheckCircle2, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Building,
  Home,
  Briefcase,
  Store,
  UtensilsCrossed,
  Sparkles,
  ChevronLeft,
  IndianRupee,
  Info,
  RefreshCw,
  Sparkle
} from "lucide-react";
import { cn } from "@/lib/utils";
import { submitLead } from "@/app/services/customer/leadService";
import { toast } from "sonner";

const DESIGN_TYPES = [
  { id: "office", label: "Office / Corporate Space", icon: Briefcase, desc: "Agile workspaces, conference hubs, & executive suites." },
  { id: "villa", label: "Luxury Villa", icon: Sparkles, desc: "High-end bespoke structural estates & private landscapes." },
  { id: "apartment", label: "Premium Apartment / Flat", icon: Home, desc: "Modern urban high-rise living with space optimization." },
  { id: "independent_home", label: "Independent Home", icon: Building, desc: "Custom private bungalows from foundation to finishes." },
  { id: "penthouse", label: "Beachfront / High-Rise Penthouse", icon: Sparkle, desc: "Panoramic view styling with premium timber and glass." },
  { id: "retail", label: "Retail Showroom & Boutique", icon: Store, desc: "Experience-led stores engineered for customer circulation." },
  { id: "restaurant", label: "Restaurant / Cafe / Lounge", icon: UtensilsCrossed, desc: "Circadian lighting, acoustic control, & hospitality design." }
];

const RESIDENTIAL_CONFIGS = [
  { id: "1bhk", label: "1 BHK", desc: "Cosy functional layout setup" },
  { id: "2bhk", label: "2 BHK", desc: "Standard small family spatial model" },
  { id: "3bhk", label: "3 BHK", desc: "Spacious premium family blueprint" },
  { id: "4bhk", label: "4 BHK", desc: "Expansive luxury configuration" },
  { id: "5bhk_above", label: "5 BHK or Above", desc: "Monumental multi-zone estate layout" }
];

const COMMERCIAL_CONFIGS = [
  { id: "small_comm", label: "Boutique / Studio (< 1,500 Sqft)", desc: "Small scale experience zone" },
  { id: "mid_comm", label: "Mid-Scale Floor (1,500 - 5,000 Sqft)", desc: "Medium scale active business ecosystem" },
  { id: "large_comm", label: "Corporate Floor (5,000 - 15,000 Sqft)", desc: "Spacious collaborative department hub" },
  { id: "mega_comm", label: "Enterprise Hub (> 15,000 Sqft)", desc: "Monumental workspace/headquarters plan" }
];

const SCOPE_TYPES = [
  { id: "new", label: "New Home Interiors", desc: "Pure bare shell or brand new construction fitout.", icon: Sparkles },
  { id: "renovation", label: "Renovation", desc: "Tearing down and completely remodeling existing spaces.", icon: RefreshCw },
  { id: "resale", label: "Resale / Refresh", desc: "Aesthetic upgrades and restoration for property.", icon: Info }
];

const BUDGET_OPTIONS = {
  residential: [
    { id: "budget_res_1", label: "₹5 Lakhs - ₹10 Lakhs", desc: "Premium essentials with customized laminate millwork." },
    { id: "budget_res_2", label: "₹10 Lakhs - ₹20 Lakhs", desc: "Elegant aesthetics, dynamic lighting, & modular wardrobe systems." },
    { id: "budget_res_3", label: "₹20 Lakhs - ₹40 Lakhs", desc: "Luxury wood veneers, marble floorings, & complete turnkey execution." },
    { id: "budget_res_4", label: "₹40 Lakhs+", desc: "Bespoke high-end Italian finishes, smart automation, & structural alterations." }
  ],
  commercial: [
    { id: "budget_comm_1", label: "₹15 Lakhs - ₹30 Lakhs", desc: "Agile modular desks, standard acoustical treatments." },
    { id: "budget_comm_2", label: "₹30 Lakhs - ₹75 Lakhs", desc: "Premium boardrooms, customized reception lobby, & lighting." },
    { id: "budget_comm_3", label: "₹75 Lakhs - ₹1.5 Crore", desc: "MNC-standard active layout with micro-filtered HVAC." },
    { id: "budget_comm_4", label: "₹1.5 Crore+", desc: "Mega enterprise luxury footprint with bespoke architectural styling." }
  ]
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const currentYear = new Date().getFullYear();
const YEARS = [currentYear.toString(), (currentYear + 1).toString(), (currentYear + 2).toString()];

// Premium interior images mapping for each step/state
const STEP_IMAGES: Record<number, string> = {
  1: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80", // Reception / Foyer
  3: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80", // Architecture drawing / workspace
  4: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=1200&q=80", // Structural build / renovation
  5: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80", // Custom luxury veneers
  6: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80", // Foyer entryway keys
  7: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80"  // Staged luxury room
};

const TYPOLOGY_IMAGES: Record<string, string> = {
  office: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
  villa: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  apartment: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
  independent_home: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
  penthouse: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
  retail: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=1200&q=80",
  restaurant: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80"
};

export default function GetFreeQuotePage() {
  const [step, setStep] = useState(1);
  const [hoveredType, setHoveredType] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentYearNum = new Date().getFullYear();
  const currentMonthIdx = new Date().getMonth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    designType: "",
    configuration: "",
    scope: "",
    budget: "",
    possessionMonth: MONTHS[currentMonthIdx],
    possessionYear: currentYearNum.toString()
  });

  const isMonthDisabled = (m: string) => {
    const selectedYearNum = parseInt(formData.possessionYear);
    if (selectedYearNum < currentYearNum) {
      return true;
    }
    if (selectedYearNum === currentYearNum) {
      const monthIndex = MONTHS.indexOf(m);
      return monthIndex < currentMonthIdx;
    }
    return false;
  };

  const selectYear = (y: string) => {
    const selectedYearNum = parseInt(y);
    let newMonth = formData.possessionMonth;

    if (selectedYearNum === currentYearNum) {
      const selectedMonthIndex = MONTHS.indexOf(formData.possessionMonth);
      if (selectedMonthIndex < currentMonthIdx) {
        newMonth = MONTHS[currentMonthIdx];
      }
    }

    setFormData(prev => ({ ...prev, possessionYear: y, possessionMonth: newMonth }));
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const selectDesignType = (typeId: string) => {
    setFormData(prev => ({ ...prev, designType: typeId }));
    setStep(3);
  };

  const selectConfiguration = (configId: string) => {
    setFormData(prev => ({ ...prev, configuration: configId }));
    setStep(4);
  };

  const selectScope = (scopeId: string) => {
    setFormData(prev => ({ ...prev, scope: scopeId }));
    setStep(5);
  };

  const selectBudget = (budgetId: string) => {
    setFormData(prev => ({ ...prev, budget: budgetId }));
    setStep(6);
  };

  const handlePossessionSubmit = async () => {
    setIsSubmitting(true);
    try {
      await submitLead({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        city: formData.city,
        designType: formData.designType,
        configuration: formData.configuration,
        scope: formData.scope,
        budget: formData.budget,
        possessionMonth: formData.possessionMonth,
        possessionYear: formData.possessionYear
      });
      toast.success("Lead registered successfully!");
      setStep(7);
    } catch (err: any) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to submit lead. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isResidential = ["villa", "apartment", "independent_home", "penthouse"].includes(formData.designType);
  const activeConfigs = isResidential ? RESIDENTIAL_CONFIGS : COMMERCIAL_CONFIGS;
  const activeBudgets = isResidential ? BUDGET_OPTIONS.residential : BUDGET_OPTIONS.commercial;

  const currentTypeLabel = DESIGN_TYPES.find(d => d.id === formData.designType)?.label || "";
  const currentConfigLabel = activeConfigs.find(c => c.id === formData.configuration)?.label || "";
  const currentScopeLabel = SCOPE_TYPES.find(s => s.id === formData.scope)?.label || "";
  const currentBudgetLabel = activeBudgets.find(b => b.id === formData.budget)?.label || "";

  // Dynamic image resolution for right pane animation
  const getDisplayImage = () => {
    if (step === 2) {
      const targetType = hoveredType || formData.designType;
      return TYPOLOGY_IMAGES[targetType] || "/images/2.jpeg";
    }
    return STEP_IMAGES[step] || STEP_IMAGES[1];
  };

  return (
    <div className="bg-warm pt-32 pb-20 relative overflow-hidden min-h-screen">
      {/* Background elegant lines */}
      <div className="absolute left-[8%] top-0 h-full w-[1px] bg-sand/10 pointer-events-none" />
      <div className="absolute right-[8%] top-0 h-full w-[1px] bg-sand/10 pointer-events-none" />

      {/* Increased container size to max-w-7xl */}
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Progress Tracker */}
        <div className="flex justify-between items-center mb-12 max-w-3xl mx-auto">
          {[1, 2, 3, 4, 5, 6, 7].map((s) => (
            <div key={s} className="flex items-center space-x-1.5">
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border transition-all duration-300",
                step === s 
                  ? "bg-charcoal text-warm border-charcoal" 
                  : step > s 
                    ? "bg-gold border-gold text-charcoal" 
                    : "border-sand text-stone"
              )}>
                {step > s ? "✓" : s}
              </div>
              <span className={cn(
                "text-[10px] uppercase tracking-wider font-bold hidden md:inline-block",
                step === s ? "text-charcoal font-extrabold" : "text-stone"
              )}>
                {s === 1 ? "Details" : s === 2 ? "Type" : s === 3 ? "Config" : s === 4 ? "Goal" : s === 5 ? "Budget" : s === 6 ? "Possession" : "Finish"}
              </span>
              {s < 7 && <div className="w-6 h-px bg-sand/40" />}
            </div>
          ))}
        </div>

        {/* 2-Column Split Layout Card with Increased Height (min-h-[640px]) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden rounded-2xl border border-sand/30 bg-white/40 backdrop-blur-sm shadow-xl min-h-[640px] items-stretch">
          
          {/* Left Column: Interactive Steps (lg:col-span-7) */}
          <div className="lg:col-span-7 p-6 md:p-10 lg:p-12 flex flex-col justify-center min-h-[500px]">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div>
                    <span className="text-sm uppercase tracking-[0.35em] text-gold font-bold block mb-2">Get Free Consultation</span>
                    <h1 className="font-serif text-4xl text-charcoal tracking-tight font-bold">Start Your Project Narrative</h1>
                    <p className="text-sm text-stone mt-2 font-normal max-w-sm">Provide your details to initiate a cost-capped architectural proposal.</p>
                  </div>

                  <form onSubmit={handleDetailsSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs uppercase tracking-wider text-stone font-bold flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-gold" /> Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter your full name"
                        className="w-full bg-white/70 border border-sand/40 focus:border-gold py-3.5 px-4 text-sm text-charcoal placeholder:text-stone/60 focus:outline-none transition-colors rounded-lg font-medium"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs uppercase tracking-wider text-stone font-bold flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-gold" /> Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="Enter your email address"
                          className="w-full bg-white/70 border border-sand/40 focus:border-gold py-3.5 px-4 text-sm text-charcoal placeholder:text-stone/60 focus:outline-none transition-colors rounded-lg font-medium"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs uppercase tracking-wider text-stone font-bold flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-gold" /> Contact Number
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="Enter your phone number"
                          className="w-full bg-white/70 border border-sand/40 focus:border-gold py-3.5 px-4 text-sm text-charcoal placeholder:text-stone/60 focus:outline-none transition-colors rounded-lg font-medium"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs uppercase tracking-wider text-stone font-bold flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-gold" /> City
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="Enter your city"
                        className="w-full bg-white/70 border border-sand/40 focus:border-gold py-3.5 px-4 text-sm text-charcoal placeholder:text-stone/60 focus:outline-none transition-colors rounded-lg font-medium"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full group flex items-center justify-center space-x-2 text-xs uppercase tracking-[0.2em] font-bold py-4 bg-charcoal hover:bg-gold text-warm hover:text-charcoal transition-all duration-300 rounded-lg mt-6"
                    >
                      <span>Get Free Consultation</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </form>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => setStep(1)}
                      className="flex items-center space-x-1.5 text-sm font-medium text-stone hover:text-charcoal transition-colors border border-sand/20 px-3 py-1.5 rounded-lg bg-white/40"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <span className="text-xs uppercase tracking-widest text-gold font-extrabold">Step 2 of 6</span>
                  </div>

                  <div>
                    <h2 className="font-serif text-3xl font-bold text-charcoal">Choose Your Spatial Typology</h2>
                    <p className="text-sm text-stone mt-1 font-normal">Select the primary kind of interior design program you wish to execute.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[360px] overflow-y-auto pr-2">
                    {DESIGN_TYPES.map((type) => {
                      const IconComponent = type.icon;
                      return (
                        <button
                          key={type.id}
                          onClick={() => selectDesignType(type.id)}
                          onMouseEnter={() => setHoveredType(type.id)}
                          onMouseLeave={() => setHoveredType(null)}
                          className="text-left p-4 border border-sand/30 bg-white/50 hover:bg-white hover:border-gold hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 rounded-xl flex items-start space-x-3 group"
                        >
                          <div className="w-8 h-8 rounded-full bg-gold/10 text-gold flex items-center justify-center flex-shrink-0 group-hover:bg-gold group-hover:text-charcoal transition-all">
                            <IconComponent className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-sm uppercase tracking-wider font-bold text-charcoal block group-hover:text-gold transition-colors">{type.label}</span>
                            <p className="text-xs text-stone font-normal leading-normal mt-0.5">{type.desc}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => setStep(2)}
                      className="flex items-center space-x-1.5 text-sm font-medium text-stone hover:text-charcoal transition-colors border border-sand/20 px-3 py-1.5 rounded-lg bg-white/40"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <span className="text-xs uppercase tracking-widest text-gold font-extrabold">Step 3 of 6</span>
                  </div>

                  <div>
                    <h2 className="font-serif text-3xl font-bold text-charcoal">Select Configuration</h2>
                    <p className="text-sm text-stone mt-1 font-normal">Choose the layout configuration for your {currentTypeLabel}.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeConfigs.map((config) => (
                      <button
                        key={config.id}
                        onClick={() => selectConfiguration(config.id)}
                        className="text-left p-4 border border-sand/30 bg-white/50 hover:bg-white hover:border-gold hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 rounded-xl group"
                      >
                        <span className="text-sm uppercase tracking-wider font-bold text-charcoal block group-hover:text-gold transition-colors">{config.label}</span>
                        <p className="text-xs text-stone font-normal leading-normal mt-0.5">{config.desc}</p>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => setStep(3)}
                      className="flex items-center space-x-1.5 text-sm font-medium text-stone hover:text-charcoal transition-colors border border-sand/20 px-3 py-1.5 rounded-lg bg-white/40"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <span className="text-xs uppercase tracking-widest text-gold font-extrabold">Step 4 of 6</span>
                  </div>

                  <div>
                    <h2 className="font-serif text-3xl font-bold text-charcoal">Project Objective</h2>
                    <p className="text-sm text-stone mt-1 font-normal">Are you looking for new interiors, complete renovation, or a resale makeover?</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {SCOPE_TYPES.map((scope) => {
                      const IconComponent = scope.icon;
                      return (
                        <button
                          key={scope.id}
                          onClick={() => selectScope(scope.id)}
                          className="text-center p-5 border border-sand/30 bg-white/50 hover:bg-white hover:border-gold hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 rounded-xl group flex flex-col items-center justify-center space-y-3"
                        >
                          <div className="w-10 h-10 rounded-full bg-gold/10 text-gold flex items-center justify-center group-hover:bg-gold group-hover:text-charcoal transition-all">
                            <IconComponent className="w-4.5 h-4.5" />
                          </div>
                          <div>
                            <span className="text-sm uppercase tracking-wider font-bold text-charcoal block group-hover:text-gold transition-colors">{scope.label}</span>
                            <p className="text-xs text-stone font-normal leading-normal mt-1">{scope.desc}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 5 && (
                <motion.div
                  key="step5"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => setStep(4)}
                      className="flex items-center space-x-1.5 text-sm font-medium text-stone hover:text-charcoal transition-colors border border-sand/20 px-3 py-1.5 rounded-lg bg-white/40"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <span className="text-xs uppercase tracking-widest text-gold font-extrabold">Step 5 of 6</span>
                  </div>

                  <div>
                    <h2 className="font-serif text-3xl font-bold text-charcoal">What's the budget you have in mind?</h2>
                    <p className="text-sm text-stone mt-1 font-normal">Select a budget range for lock-in turnkey estimations.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeBudgets.map((budget) => (
                      <button
                        key={budget.id}
                        onClick={() => selectBudget(budget.id)}
                        className="text-left p-4 border border-sand/30 bg-white/50 hover:bg-white hover:border-gold hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 rounded-xl group flex items-start space-x-3"
                      >
                        <div className="w-8 h-8 rounded-full bg-gold/10 text-gold flex items-center justify-center flex-shrink-0 group-hover:bg-gold group-hover:text-charcoal transition-all">
                          <IndianRupee className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-sm uppercase tracking-wider font-bold text-charcoal block group-hover:text-gold transition-colors">{budget.label}</span>
                          <p className="text-xs text-stone font-normal leading-normal mt-0.5">{budget.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 6 && (
                <motion.div
                  key="step6"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-5"
                >
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => setStep(5)}
                      className="flex items-center space-x-1.5 text-sm font-medium text-stone hover:text-charcoal transition-colors border border-sand/20 px-3 py-1.5 rounded-lg bg-white/40"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <span className="text-xs uppercase tracking-widest text-gold font-extrabold">Step 6 of 6</span>
                  </div>

                  <div>
                    <h2 className="font-serif text-3xl font-bold text-charcoal">By when are you expecting possession?</h2>
                    <p className="text-sm text-stone mt-1 font-normal">Please select the month and year of possession</p>
                  </div>

                  <div className="space-y-5">
                    {/* Year Row */}
                    <div className="space-y-1.5">
                      <span className="text-[11px] uppercase tracking-widest text-stone font-extrabold block">Possession Year</span>
                      <div className="flex gap-3">
                        {YEARS.map((y) => (
                          <button
                            key={y}
                            type="button"
                            onClick={() => selectYear(y)}
                            className={cn(
                              "flex-1 py-2.5 border text-sm font-bold rounded-xl transition-all duration-300",
                              formData.possessionYear === y
                                ? "bg-charcoal text-warm border-charcoal"
                                : "bg-white/50 text-stone-dark border-sand/30 hover:border-gold"
                            )}
                          >
                            {y}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Month Grid */}
                    <div className="space-y-1.5">
                      <span className="text-[11px] uppercase tracking-widest text-stone font-extrabold block">Possession Month</span>
                      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                        {MONTHS.map((m) => {
                          const disabled = isMonthDisabled(m);
                          return (
                            <button
                              key={m}
                              type="button"
                              disabled={disabled}
                              onClick={() => setFormData(prev => ({ ...prev, possessionMonth: m }))}
                              className={cn(
                                "py-2 border text-xs font-bold rounded-xl transition-all duration-300",
                                formData.possessionMonth === m
                                  ? "bg-gold text-charcoal border-gold font-bold"
                                  : disabled
                                    ? "bg-sand/10 text-stone/30 border-sand/10 cursor-not-allowed"
                                    : "bg-white/50 text-stone-dark border-sand/30 hover:border-gold"
                              )}
                            >
                              {m}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                     <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={handlePossessionSubmit}
                      className="w-full group flex items-center justify-center space-x-2 text-xs uppercase tracking-[0.2em] font-bold py-4 bg-charcoal hover:bg-gold text-warm hover:text-charcoal transition-all duration-300 rounded-lg mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span>{isSubmitting ? "Submitting..." : "Submit Selections"}</span>
                      {!isSubmitting && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 7 && (
                <motion.div
                  key="step7"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className="text-center space-y-5"
                >
                  <div className="w-14 h-14 bg-gold/10 text-gold flex items-center justify-center rounded-full mx-auto animate-[pulse_2s_infinite]">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-center mb-1">
                      <button
                        onClick={() => setStep(6)}
                        className="flex items-center space-x-1.5 text-sm font-medium text-stone hover:text-charcoal transition-colors border border-sand/20 px-3 py-1.5 rounded-lg bg-white/40"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Back</span>
                      </button>
                    </div>
                    <span className="text-sm uppercase tracking-[0.3em] text-gold font-extrabold block">Consultation Locked</span>
                    <h2 className="font-serif text-4xl text-charcoal font-bold">Thank You, {formData.name}!</h2>
                    <p className="text-sm font-normal text-stone max-w-md mx-auto leading-relaxed">
                      Your inquiry has been catalogued with the following turnkey project parameters:
                    </p>

                    <div className="bg-white/60 border border-sand/30 p-4 rounded-xl text-left max-w-md mx-auto space-y-2 text-sm text-charcoal/90 mt-3 shadow-sm">
                      <div className="flex justify-between border-b border-sand/20 pb-1">
                        <span className="text-stone">Location / City</span>
                        <strong className="font-bold">{formData.city}</strong>
                      </div>
                      <div className="flex justify-between border-b border-sand/20 pb-1">
                        <span className="text-stone">Design Typology</span>
                        <strong className="font-bold">{currentTypeLabel}</strong>
                      </div>
                      <div className="flex justify-between border-b border-sand/20 pb-1">
                        <span className="text-stone">Configuration</span>
                        <strong className="font-bold">{currentConfigLabel}</strong>
                      </div>
                      <div className="flex justify-between border-b border-sand/20 pb-1">
                        <span className="text-stone">Scope Objective</span>
                        <strong className="font-bold">{currentScopeLabel}</strong>
                      </div>
                      <div className="flex justify-between border-b border-sand/20 pb-1">
                        <span className="text-stone">Estimated Budget</span>
                        <strong className="font-extrabold text-gold">{currentBudgetLabel}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone">Possession Timeline</span>
                        <strong className="font-bold">{formData.possessionMonth} {formData.possessionYear}</strong>
                      </div>
                    </div>

                    <p className="text-xs font-normal text-stone max-w-sm mx-auto leading-relaxed pt-2">
                      Our turnkey coordination team will phone you at <span className="font-bold text-charcoal">{formData.phone}</span> shortly to coordinate layouts.
                    </p>
                  </div>

                  <div className="pt-2">
                    <Link
                      href="/"
                      className="inline-flex items-center space-x-2 text-sm uppercase tracking-widest font-bold py-3.5 px-8 bg-charcoal hover:bg-gold text-warm hover:text-charcoal transition-all duration-300 rounded-lg"
                    >
                      <span>Return to Home</span>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Animated Visual Presentation Pane (lg:col-span-5) */}
          <div className="lg:col-span-5 relative hidden lg:block overflow-hidden h-full min-h-[640px]">
            <AnimatePresence mode="wait">
              <motion.img
                key={getDisplayImage()}
                src={getDisplayImage()}
                alt="Selected Spatial Concept"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-8 left-8 right-8 z-10 text-white space-y-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-gold font-bold">Visual Moodboard</span>
              <h3 className="font-serif text-lg font-medium leading-tight">Translating layout concepts into physical reality.</h3>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
