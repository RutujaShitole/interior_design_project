"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Calculator, 
  ArrowRight, 
  CheckCircle2, 
  Calendar, 
  ShieldCheck, 
  Undo2
} from "lucide-react";
import { cn, formatSqft } from "@/lib/utils";
import { useSearchParams } from "next/navigation";

// Cost multipliers and config
const CALCULATOR_TYPES = [
  { 
    id: "home_interior", 
    label: "Home Interior Calculator", 
    baseRate: 2800, 
    minSqft: 1000, 
    maxSqft: 8000, 
    defaultSqft: 2500, 
    unit: "SQFT",
    desc: "Calculate turnkey designs for villas, penthouses, and apartments, including structural masonry and luxury finishes."
  },
  { 
    id: "bedroom", 
    label: "Bedroom Interior Calculator", 
    baseRate: 1800, 
    minSqft: 120, 
    maxSqft: 500, 
    defaultSqft: 200, 
    unit: "SQFT",
    desc: "Optimized for beds, custom headboards, side-tables, modular dressing panels, and ambient biological room illumination."
  },
  { 
    id: "kitchen", 
    label: "Modular Kitchen Calculator", 
    baseRate: 3400, 
    minSqft: 80, 
    maxSqft: 350, 
    defaultSqft: 120, 
    unit: "SQFT",
    desc: "Specific calculation for premium quartz countertops, soft-close Blum/Hettich drawer runners, and overhead chimney hoods."
  },
  { 
    id: "wardrobe", 
    label: "Wardrobe Interior Calculator", 
    baseRate: 2200, 
    minSqft: 40, 
    maxSqft: 200, 
    defaultSqft: 80, 
    unit: "SQFT",
    desc: "Includes calculations for walk-in dresser cases, tinted glass sliding doors, integrated internal LED lights, and custom hangers."
  },
  { 
    id: "office", 
    label: "Agile Corporate Office Calculator", 
    baseRate: 2500, 
    minSqft: 1500, 
    maxSqft: 40000, 
    defaultSqft: 5000, 
    unit: "SQFT",
    desc: "Engineered for active desk layouts, modular meeting pods, soundproof conference drywall partitions, and air filtration."
  }
];

const FITOUT_TIERS = [
  { 
    id: "scandinavian", 
    label: "Minimal Scandinavian", 
    multiplier: 1.0, 
    desc: "Oak wood veneers, travertine stones, low-glare warm illumination." 
  },
  { 
    id: "brutalist", 
    label: "Modern Brutalist & Veneer", 
    multiplier: 1.35, 
    desc: "Microconcrete layers, dark basalt monolith slabs, brushed bronze fittings." 
  },
  { 
    id: "agile", 
    label: "High-Performance Active Workspace", 
    multiplier: 1.15, 
    desc: "Acoustic insulation panels, circadian biological lighting configurations." 
  }
];

const TURNKEY_SCOPES = [
  { id: "planning", label: "Circulation Planning & 3D HD Visuals", ratePercent: 5, checked: true },
  { id: "millwork", label: "Custom Millwork & Wardrobe Sourcing", ratePercent: 25, checked: true },
  { id: "masonry", label: "Structural Civil Floorings & Marble Work", ratePercent: 30, checked: true },
  { id: "lighting", label: "circadian Smart Lighting & Automation Channels", ratePercent: 20, checked: false },
  { id: "pm", label: "Single-Point Project Management & 5-Yr Warranty", ratePercent: 20, checked: true }
];

function CalculatorPageContent() {
  const searchParams = useSearchParams();
  const [calcType, setCalcType] = useState("home_interior");
  const [sqft, setSqft] = useState(2500);
  const [fitoutTier, setFitoutTier] = useState("scandinavian");
  const [scopes, setScopes] = useState(TURNKEY_SCOPES);

  // Sync state from query parameters on mount or when url search parameters change
  useEffect(() => {
    const typeParam = searchParams.get("type");
    if (typeParam && CALCULATOR_TYPES.some(c => c.id === typeParam)) {
      setCalcType(typeParam);
    }
  }, [searchParams]);

  // Dynamic pricing calculation states
  const [totalEstimate, setTotalEstimate] = useState(0);
  const [breakdown, setBreakdown] = useState({
    materials: 0,
    labor: 0,
    designFee: 0,
    pmFee: 0
  });
  const [estimatedTimeline, setEstimatedTimeline] = useState("4 Months");
  const [formSubmitted, setFormSubmitted] = useState(false);
  
  // Inquiry submission form
  const [clientForm, setClientForm] = useState({
    name: "",
    email: "",
    phone: "",
    notes: ""
  });

  // Get active calculator properties
  const activeCalc = CALCULATOR_TYPES.find(c => c.id === calcType) || CALCULATOR_TYPES[0];

  // Adjust default square feet limits when calculator changes
  useEffect(() => {
    setSqft(activeCalc.defaultSqft);
  }, [calcType]);

  // Calculate live dynamic cost breakdowns specific to calculator type
  useEffect(() => {
    const selectedTier = FITOUT_TIERS.find(f => f.id === fitoutTier) || FITOUT_TIERS[0];
    
    // Custom mathematical logic weighting depending on calculator selection
    let categoryMultiplier = 1.0;
    if (calcType === "kitchen") {
      // Kitchens require expensive plumbing fitting and structural stone work
      categoryMultiplier = 1.25; 
    } else if (calcType === "bedroom") {
      // Bedrooms have lower base complexity but require precise millwork alignment
      categoryMultiplier = 0.95;
    } else if (calcType === "office") {
      // Corporate offices scale efficiently at high volumes
      categoryMultiplier = sqft > 10000 ? 0.85 : 1.05;
    } else if (calcType === "wardrobe") {
      // Wardrobe sizing pricing shifts based on volume density
      categoryMultiplier = 1.1;
    }

    const rawBaseCost = activeCalc.baseRate * sqft * selectedTier.multiplier * categoryMultiplier;
    
    // Sum active scopes rate percent
    const activePercentSum = scopes.reduce((acc, scope) => scope.checked ? acc + scope.ratePercent : acc, 0);
    const activeScopeMultiplier = activePercentSum / 100;
    
    // Calculate components
    const finalProjectCost = rawBaseCost * activeScopeMultiplier;
    
    const designFee = Math.round(finalProjectCost * 0.08);
    const pmFee = Math.round(finalProjectCost * 0.06);
    const materials = Math.round(finalProjectCost * 0.55);
    const labor = Math.round(finalProjectCost * 0.31);
    
    setTotalEstimate(Math.round(finalProjectCost + designFee + pmFee));
    setBreakdown({
      materials,
      labor,
      designFee,
      pmFee
    });

    // Dynamic timeline calculation specific to project types
    if (calcType === "kitchen" || calcType === "wardrobe") {
      setEstimatedTimeline("4 - 6 Weeks");
    } else if (calcType === "bedroom") {
      setEstimatedTimeline("3 - 4 Weeks");
    } else if (sqft < activeCalc.defaultSqft) {
      setEstimatedTimeline("2-3 Months");
    } else {
      setEstimatedTimeline("3-5 Months");
    }
  }, [calcType, sqft, fitoutTier, scopes]);

  const handleScopeToggle = (id: string) => {
    setScopes(scopes.map(scope => scope.id === id ? { ...scope, checked: !scope.checked } : scope));
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="bg-linen pt-32 pb-20 relative overflow-hidden min-h-screen">
      {/* Background elegant lines */}
      <div className="absolute left-[8%] top-0 h-full w-[1px] bg-travertine/40 pointer-events-none" />
      <div className="absolute right-[8%] top-0 h-full w-[1px] bg-travertine/40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Navigation Breadcrumb */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-stone hover:text-spruce transition-colors"
          >
            <Undo2 className="w-4.5 h-4.5" />
            <span>Return to Home</span>
          </Link>
        </div>

        {/* Page Header */}
        <div className="max-w-5xl mx-auto text-center mb-16">
          <span className="text-xs uppercase tracking-[0.45em] font-semibold text-bronze block mb-3">
            Bespoke Cost Matrix
          </span>
          <h1 className="font-serif text-5xl md:text-7xl tracking-tight text-spruce leading-none">
            Turnkey Proposal & <br/>
            <span className="font-display italic font-light text-bronze">Interactive Cost</span> Calculator.
          </h1>
          <p className="text-sm text-stone mt-6 max-w-2xl mx-auto font-light leading-relaxed">
            Specify your layout scale, spatial category, material specifications, and turnkey contracting requirements to dynamically formulate locked-in, cost-capped parameters.
          </p>
        </div>

        {/* Multi-column interaction board */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Block: Parameter config - Spaced out and clean UI */}
          <div className="lg:col-span-7 space-y-10 bg-pearl/90 p-10 border border-travertine/50 rounded-2xl shadow-sm">
            
            {/* Step 1: Space Type Selection with Dropdown */}
            <div className="space-y-4">
              <div className="flex justify-between items-baseline border-b border-travertine/20 pb-3">
                <span className="text-xs font-semibold text-stone uppercase tracking-widest">
                  01. Select Calculator Category
                </span>
              </div>
              <div className="relative">
                <select
                  value={calcType}
                  onChange={(e) => setCalcType(e.target.value)}
                  className="w-full bg-pearl border border-travertine focus:border-bronze py-3 px-4 text-xs font-semibold uppercase tracking-wider text-spruce focus:outline-none transition-colors rounded-xl cursor-pointer"
                >
                  {CALCULATOR_TYPES.map(type => (
                    <option key={type.id} value={type.id}>
                      {type.label} (Est. base: ₹{type.baseRate}/sqft)
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-xs text-stone font-light leading-relaxed">{activeCalc.desc}</p>
            </div>

            {/* Step 2: Footprint scale (Sqft) */}
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-travertine/20 pb-3">
                <span className="text-xs font-semibold text-stone uppercase tracking-widest">
                  02. Footprint Dimension ({activeCalc.unit})
                </span>
                <span className="font-serif text-lg font-bold text-bronze">
                  {formatSqft(sqft)} {activeCalc.unit}
                </span>
              </div>
              <div className="space-y-3 pt-2">
                <input
                  type="range"
                  min={activeCalc.minSqft}
                  max={activeCalc.maxSqft}
                  step={activeCalc.unit === "SQFT" && activeCalc.maxSqft > 5000 ? "100" : "5"}
                  value={sqft}
                  onChange={(e) => setSqft(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-travertine/50 rounded-lg appearance-none cursor-ew-resize accent-bronze"
                />
                <div className="flex justify-between text-[10px] text-stone uppercase tracking-widest font-semibold pt-1">
                  <span>{formatSqft(activeCalc.minSqft)} {activeCalc.unit}</span>
                  <span>{formatSqft(Math.round(activeCalc.minSqft + (activeCalc.maxSqft - activeCalc.minSqft) / 3))} {activeCalc.unit}</span>
                  <span>{formatSqft(Math.round(activeCalc.minSqft + 2 * (activeCalc.maxSqft - activeCalc.minSqft) / 3))} {activeCalc.unit}</span>
                  <span>{formatSqft(activeCalc.maxSqft)} {activeCalc.unit}</span>
                </div>
              </div>
            </div>

            {/* Step 3: Fitout Tiers */}
            <div className="space-y-4">
              <span className="text-xs font-semibold text-stone uppercase tracking-widest block border-b border-travertine/20 pb-3">
                03. Material & Fitout Aesthetics
              </span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {FITOUT_TIERS.map(tier => (
                  <button
                    key={tier.id}
                    onClick={() => setFitoutTier(tier.id)}
                    className={cn(
                      "text-left p-5 rounded-xl border transition-all duration-300 flex flex-col justify-between min-h-[140px]",
                      fitoutTier === tier.id
                        ? "bg-gradient-to-br from-charcoal via-charcoal-lighter to-stone-dark text-pearl border-sand/30 shadow-md"
                        : "bg-transparent text-stone-dark border-travertine hover:border-bronze"
                    )}
                  >
                    <div className="space-y-1">
                      <span className="text-xs uppercase tracking-wider font-semibold block">{tier.label}</span>
                      <span className="text-[9px] text-gold uppercase font-bold tracking-widest">
                        {tier.multiplier === 1.0 ? "Base Tier" : `x${tier.multiplier} Premium`}
                      </span>
                    </div>
                    <p className="text-[10px] opacity-85 font-light leading-relaxed mt-2">
                      {tier.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Turnkey Scopes */}
            <div className="space-y-4">
              <span className="text-xs font-semibold text-stone uppercase tracking-widest block border-b border-travertine/20 pb-3">
                04. Turnkey Contracting scopes
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {scopes.map(scope => (
                  <button
                    key={scope.id}
                    onClick={() => handleScopeToggle(scope.id)}
                    className={cn(
                      "flex items-center justify-between p-4 border rounded-xl text-left transition-all duration-300",
                      scope.checked 
                        ? "border-bronze bg-bronze/5 text-spruce font-medium" 
                        : "border-travertine/50 hover:border-bronze text-stone-dark"
                    )}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={cn(
                        "w-4 h-4 rounded border flex items-center justify-center text-[10px]",
                        scope.checked ? "border-bronze bg-bronze text-pearl" : "border-travertine"
                      )}>
                        {scope.checked && "✓"}
                      </div>
                      <span className="text-[11px] tracking-wider font-medium">{scope.label}</span>
                    </div>
                    <span className="text-[9px] text-stone-dark font-semibold uppercase ml-2">{scope.ratePercent}%</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Block: Live Estimation output */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
            <div className="bg-gradient-to-br from-charcoal via-charcoal-lighter to-stone-dark text-pearl p-8 md:p-10 border border-bronze/20 rounded-2xl relative shadow-md overflow-hidden">
              {/* Decorative line patterns */}
              <div className="absolute top-0 right-0 h-full w-[1px] bg-bronze/10 pointer-events-none" />
              
              <div className="space-y-6 relative z-10">
                <div className="flex items-center space-x-2 text-bronze">
                  <Calculator className="w-5 h-5" />
                  <span className="text-xs uppercase tracking-[0.25em] font-bold">Dynamic Sourced Estimations</span>
                </div>

                {/* Main Estimated Locked Cost */}
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-stone block">Locked-In Turnkey Estimate</span>
                  <div className="font-serif text-4xl md:text-5xl font-bold text-pearl tracking-tight mt-1 flex items-baseline">
                    <span>₹{new Intl.NumberFormat("en-IN").format(totalEstimate)}</span>
                    <span className="text-xs text-stone font-sans ml-2 font-normal">INR*</span>
                  </div>
                  <span className="text-[9px] uppercase tracking-wider text-bronze block mt-1">Cost-Capped Execution parameters apply</span>
                </div>

                {/* Timeline and warranty items */}
                <div className="grid grid-cols-2 gap-4 border-t border-travertine/15 pt-6 text-xs text-stone font-light leading-relaxed">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-bronze" />
                    <div>
                      <span className="block text-[8px] uppercase tracking-widest text-stone">Timeline</span>
                      <strong className="text-pearl font-normal block">{estimatedTimeline}</strong>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-bronze" />
                    <div>
                      <span className="block text-[8px] uppercase tracking-widest text-stone">Warranty</span>
                      <strong className="text-pearl font-normal block">5-Yr Structural Warranty</strong>
                    </div>
                  </div>
                </div>

                {/* Price components breakdown table */}
                <div className="border-t border-travertine/15 pt-6 space-y-3 text-xs">
                  <span className="text-[10px] uppercase tracking-widest text-stone font-semibold block mb-2">Cost Breakdowns</span>
                  
                  <div className="flex justify-between text-stone font-light">
                    <span>Material Base Specifications (55%)</span>
                    <span className="text-pearl">₹{new Intl.NumberFormat("en-IN").format(breakdown.materials)}</span>
                  </div>
                  <div className="flex justify-between text-stone font-light">
                    <span>Turnkey Labor & Site execution (31%)</span>
                    <span className="text-pearl">₹{new Intl.NumberFormat("en-IN").format(breakdown.labor)}</span>
                  </div>
                  <div className="flex justify-between text-stone font-light">
                    <span>Bespoke Design Engineering Fee (8%)</span>
                    <span className="text-pearl">₹{new Intl.NumberFormat("en-IN").format(breakdown.designFee)}</span>
                  </div>
                  <div className="flex justify-between text-stone font-light">
                    <span>Project Stewardship & Audits (6%)</span>
                    <span className="text-pearl">₹{new Intl.NumberFormat("en-IN").format(breakdown.pmFee)}</span>
                  </div>
                </div>

              </div>
            </div>

            {/* lead submission block */}
            <div className="bg-pearl/90 p-8 border border-travertine/40 rounded-sm shadow-sm relative z-10">
              <h3 className="font-serif text-xl font-bold text-spruce mb-4">Lock-In Sourced Estimate</h3>
              <p className="text-xs text-stone mb-6 font-light leading-relaxed">
                Submit this estimation profile to our senior turnkey coordinator. We will file your locked BOQ parameters and phone you to arrange site inspections.
              </p>

              {formSubmitted ? (
                <div className="text-center py-6 space-y-3 border border-dashed border-bronze/40 rounded-sm">
                  <div className="w-12 h-12 bg-bronze/10 text-bronze flex items-center justify-center rounded-full mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-lg font-bold text-spruce">Quotation File Sourced</h4>
                  <p className="text-[10px] text-stone max-w-xs mx-auto leading-relaxed">
                    Estimation locked. Sourced specifications have been queued for strategic audit review.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} className="space-y-4 text-xs">
                  <div className="space-y-1.5">
                    <label className="text-[9px] uppercase tracking-wider text-stone font-semibold">Your Name</label>
                    <input
                      type="text"
                      required
                      value={clientForm.name}
                      onChange={(e) => setClientForm({ ...clientForm, name: e.target.value })}
                      placeholder="e.g. Meera Nair"
                      className="w-full bg-pearl border border-travertine focus:border-bronze py-2.5 px-3 text-xs text-spruce placeholder:text-stone/60 focus:outline-none transition-colors rounded-sm"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[9px] uppercase tracking-wider text-stone font-semibold">Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={clientForm.phone}
                        onChange={(e) => setClientForm({ ...clientForm, phone: e.target.value })}
                        placeholder="+91 8605656686"
                        className="w-full bg-pearl border border-travertine focus:border-bronze py-2.5 px-3 text-xs text-spruce placeholder:text-stone/60 focus:outline-none transition-colors rounded-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[9px] uppercase tracking-wider text-stone font-semibold">Email Address</label>
                      <input
                        type="email"
                        required
                        value={clientForm.email}
                        onChange={(e) => setClientForm({ ...clientForm, email: e.target.value })}
                        placeholder="client@bkc.in"
                        className="w-full bg-pearl border border-travertine focus:border-bronze py-2.5 px-3 text-xs text-spruce placeholder:text-stone/60 focus:outline-none transition-colors rounded-sm"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full group flex items-center justify-center space-x-2 text-[10px] uppercase tracking-[0.25em] font-semibold py-3 bg-bronze hover:bg-bronze-dark text-spruce transition-all duration-300 rounded-sm mt-4"
                  >
                    <span>Request Strategic BOQ File</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default function QuotationGeneratorPage() {
  return (
    <Suspense fallback={
      <div className="bg-linen pt-32 pb-20 relative min-h-screen flex items-center justify-center">
        <span className="text-xs uppercase tracking-widest text-bronze animate-pulse font-semibold">Loading Cost Matrix...</span>
      </div>
    }>
      <CalculatorPageContent />
    </Suspense>
  );
}
