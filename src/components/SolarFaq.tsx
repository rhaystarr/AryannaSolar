import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, CheckCircle2, AlertCircle, CloudRain, Sun, Moon, ShieldCheck, Sparkles, Wrench } from 'lucide-react';
import AryannaLogo from './AryannaLogo';

interface FaqItem {
  question: string;
  answer: string;
  category: 'mppt' | 'grid' | 'battery' | 'maint';
}

interface MythItem {
  myth: string;
  fact: string;
  icon: React.ReactNode;
}

export default function SolarFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<'all' | 'grid' | 'battery' | 'maint'>('all');

  const faqs: FaqItem[] = [
    {
      category: 'grid',
      question: "What is the difference between Grid-Tie, Off-Grid, and Hybrid Solar setups?",
      answer: "A Grid-Tie system works in synchrony with Meralco to reduce your bill during daytime, but shuts off automatically during brownouts for lineman safety. An Off-Grid system relies 100% on battery banks & operates entirely detached from Meralco (great for remote areas). A Hybrid setup is the best of both: it synchronizes with Meralco for net savings but immediately shifts to battery backup within 12 milliseconds when the grid collapses, keeping your family fully powered."
    },
    {
      category: 'maint',
      question: "Is there heavy maintenance required, especially for Cavite's coastal conditions?",
      answer: "Very minimal! Solar panels have no moving parts. However, since Cavite is near the coast (and salt environments can carry dust/haze over time), we recommend a light rinse with tap water twice a year to wash off bird droppings and accumulated dust. At Aryanna Solar, we use high-grade IP67/68 junction boxes and anodized aluminum mounting rails that are completely corrosion-resistant."
    },
    {
      category: 'grid',
      question: "How does the Meralco Net-Metering scheme work in practice?",
      answer: "Net-Metering allows you to sell back excess solar energy to Meralco, which is paid at a rate of around 60-70% of the retail generation rate. During the hot midday, if your home only uses 1 kW but your JA Solar arrays are generating 5 kW, the excess 4 kW exports in real time to the grid. Meralco logs this export and deducts it directly from your monthly power statement!"
    },
    {
      category: 'battery',
      question: "What is the lifespan of the 51.2V LiFePO4 batteries we install?",
      answer: "Our smart 51.2V LFP (Lithium Iron Phosphate) batteries are rated for 6,000 charge-discharge cycles at 80% Depth of Discharge. This translates up to 10 to 15 years of daily cycling. Compared to older lead-acid batteries, LFP batteries do not emit toxic gases, are completely fire-safe, and carry native smart Battery Management Systems (BMS) synced with our Deye Hybrid Inverters."
    },
    {
      category: 'maint',
      question: "Will the solar panels damage my roof or cause leaks?",
      answer: "Absolutely not, provided you choose a certified installer! At Aryanna Solar, our head installer Ryan Christian Diaz is Mayatech-certified. We employ heavy-duty roof brackets, stainless steel fasteners, and premium weatherproof EPDM rubber gaskets on all drill points. This dual-barrier protection guarantees 100% watertight structural framing."
    },
    {
      category: 'battery',
      question: "Can I run heavy inductive loads like air conditioning on solar?",
      answer: "Yes, easily! Air conditioners, water pumps, space heaters, and induction stoves run directly on solar. For Grid-Tie systems, any high-wattage spike is smoothly supplemented by Meralco. For Hybrid systems, the Deye hybrid inverter can deliver up to its maximum rated capacity (e.g., 5kW to 12kW continuous AC power) directly from your panels and premium Lithium battery reserves."
    }
  ];

  const myths: MythItem[] = [
    {
      myth: "Solar panels do not generate power during heavy rainy or cloudy days.",
      fact: "Modern JA-Solar TOPCon panels convert both direct and indirect (diffuse) daylight. Even on dark, overcast days, they still produce about 10% to 25% of their total power. Plus, Cavite's heavy rains naturally wash away accumulated dust & grime, temporarily boosting solar efficiency!",
      icon: <CloudRain className="h-5 w-5 text-sky-400" />
    },
    {
      myth: "Solar panels can store electrical energy directly in themselves overnight.",
      fact: "Panels are strictly instant generation devices. When night falls, generation drops to exactly 0 kW. Storage requires a dedicated physical hybrid battery reservoir. We configure high-density 51.2V LiFePO4 modules so your household can light up utilizing accumulated day-power.",
      icon: <Moon className="h-5 w-5 text-indigo-400" />
    },
    {
      myth: "When Meralco has a brownout, all solar setups continue working automatically.",
      fact: "Grid-tie systems must shut down immediately during grid failures to prevent backfeeding power into public lines which could harm Meralco utility crews. If backup is your top priority, you need our specialized Hybrid Packages involving true emergency islanding logic.",
      icon: <AlertCircle className="h-5 w-5 text-amber-500" />
    },
    {
      myth: "Solar installations are unsafe and are highly prone to lightning strikes and electrical fires.",
      fact: "Solar arrays do not attract lightning any more than basic metal gutters. To protect your home, Aryanna Solar installs standard Class II Surge Protection Devices (SPD), double-isolated DC cables, dual-breaker combiner boxes, and solid copper grounding rods embedded 3 meters into the soil.",
      icon: <ShieldCheck className="h-5 w-5 text-emerald-400" />
    }
  ];

  const filteredFaqs = activeCategory === 'all' 
    ? faqs 
    : faqs.filter(faq => faq.category === activeCategory);

  return (
    <section id="aryanna-solar-faq-mythbusters" className="space-y-12">
      
      {/* SECTION HEADER BLOCK WITH BRAND LOGO */}
      <div className="flex flex-col items-center text-center space-y-3">
        <div className="bg-brand-blue-dark/50 p-2.5 rounded-2xl border border-brand-blue-light/50 shadow-md">
          <AryannaLogo size="24px" variant="full" />
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-gold/10 text-brand-gold border border-brand-gold/30 font-mono">
          <Sparkles className="h-3.5 w-3.5" /> Honest Answers & Engineering Logic
        </span>
        <h2 className="text-3xl font-black text-white tracking-tight">
          FAQ & Mythbusters Hub
        </h2>
        <p className="text-slate-300 text-sm max-w-2xl font-sans">
          Before taking the leap, explore structural, thermodynamic, and financial facts direct from our Mayatech-certified solar installation engineers based in Cavite.
        </p>
      </div>

      {/* FILTER BUTTONS FOR CATEGORIES */}
      <div className="flex flex-wrap justify-center gap-2">
        {(['all', 'grid', 'battery', 'maint'] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setActiveCategory(cat);
              setOpenIndex(null); // Reset open states as list count changes
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all uppercase border cursor-pointer ${
              activeCategory === cat
                ? 'bg-brand-gold text-brand-blue-dark border-brand-gold shadow-md font-extrabold scale-102'
                : 'bg-brand-blue/30 text-slate-300 border-brand-blue-light/20 hover:border-brand-gold/50 hover:bg-brand-blue/60'
            }`}
          >
            {cat === 'all' && '🌐 All Questions'}
            {cat === 'grid' && '⚡ Grid-Tie vs Hybrid'}
            {cat === 'battery' && '🔋 LiFePO4 batteries'}
            {cat === 'maint' && '🛠️ Roof & Maintenance'}
          </button>
        ))}
      </div>

      {/* TWIN PANELS: FAQ ACCORDION + MYTHBUSTERS MATRIX */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Accordion Column (Column Span 7) */}
        <div className="lg:col-span-7 bg-brand-blue border border-brand-blue-light/35 rounded-3xl p-6 lg:p-8 shadow-xl space-y-4">
          <div className="flex items-center gap-2 border-b border-brand-blue-light/20 pb-4 mb-2">
            <HelpCircle className="h-6 w-6 text-brand-gold" />
            <div>
              <h3 className="text-xl font-extrabold text-white">Frequently Asked Questions</h3>
              <p className="text-[11px] text-slate-405 font-mono">Select a tab above to filter responses</p>
            </div>
          </div>

          <div className="space-y-3.5">
            {filteredFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div 
                  key={index}
                  className={`border rounded-xl transition-all duration-300 overflow-hidden ${
                    isOpen 
                      ? 'bg-brand-blue-dark/50 border-brand-gold/60 shadow-lg' 
                      : 'bg-brand-blue-dark/20 border-brand-blue-light/20 hover:border-brand-blue-light/45'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full px-5 py-4 flex justify-between items-center text-left gap-4 cursor-pointer focus:outline-none"
                  >
                    <span className="font-extrabold text-white text-xs sm:text-sm tracking-tight leading-snug">
                      {faq.question}
                    </span>
                    <span className={`p-1.5 rounded-lg bg-brand-blue/50 text-slate-300 transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180 text-brand-gold bg-brand-gold/10' : ''
                    }`}>
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                      >
                        <div className="px-5 pb-5 pt-1 text-slate-300 text-xs sm:text-[13px] leading-relaxed border-t border-brand-blue-light/10">
                          {faq.answer}
                          <div className="mt-3 pt-3 border-t border-brand-blue-light/5 flex justify-between items-center text-[10px] text-slate-450 font-mono">
                            <span className="flex items-center gap-1">
                              <Wrench className="h-3 w-3 text-brand-gold" /> Verified Core Specifications
                            </span>
                            <span className="text-brand-gold/85 font-bold">Aryanna Solar standard</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Fact vs Myth Column (Column Span 5) */}
        <div className="lg:col-span-12 xl:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-6 lg:p-8 shadow-2xl relative overflow-hidden space-y-6">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="flex items-center gap-2 border-b border-slate-800 pb-4">
            <Sun className="h-6 w-6 text-brand-gold animate-spin-slow" />
            <div>
              <h3 className="text-xl font-extrabold text-white">Fact vs. Myth</h3>
              <p className="text-[11px] text-slate-400 font-mono">Separating marketing hype from physical science</p>
            </div>
          </div>

          <div className="space-y-6">
            {myths.map((item, idx) => (
              <div 
                key={idx} 
                className="p-4 bg-slate-950/70 border border-slate-800/80 rounded-2xl space-y-3.5 hover:border-slate-700/60 transition-colors"
              >
                {/* Myth Segment */}
                <div className="flex gap-2.5 items-start">
                  <div className="p-1.5 rounded-lg bg-rose-500/10 text-rose-500 shrink-0 mt-0.5">
                    <span className="text-xs font-mono font-black">MYTH</span>
                  </div>
                  <p className="text-rose-200 text-xs font-semibold leading-relaxed">
                    &quot;{item.myth}&quot;
                  </p>
                </div>

                {/* Fact Segment */}
                <div className="flex gap-2.5 items-start pt-2 border-t border-slate-800/40">
                  <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0 mt-0.5">
                    <span className="text-xs font-mono font-black">FACT</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11.5px] text-slate-300 leading-relaxed font-sans">
                      {item.fact}
                    </p>
                    <div className="flex items-center gap-1.5 pt-1">
                      {item.icon}
                      <span className="text-[9px] uppercase tracking-wider font-mono text-slate-500 font-bold">
                        Aryanna Design Principle Compliance
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick contact trigger block */}
          <div className="mt-4 p-4 rounded-xl bg-brand-blue-dark/40 border border-brand-blue-light/20 flex flex-col justify-center items-center text-center space-y-2">
            <span className="text-[10px] font-mono text-brand-gold uppercase tracking-widest font-black">Need custom appraisal?</span>
            <p className="text-[11px] text-slate-400 max-w-xs leading-normal">
              Our engineer Ryan Christian Diaz can run custom 3D shadow path simulations for your Cavite roof.
            </p>
          </div>
        </div>

      </div>

    </section>
  );
}
