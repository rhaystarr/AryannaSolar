import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Zap, Sun, Battery, Eye, CheckCircle2, Award, Sparkles } from 'lucide-react';
import AryannaLogo from './AryannaLogo';

interface SolarPackage {
  id: string;
  name: string;
  type: 'hybrid' | 'ongrid';
  price: number;
  inverter: string;
  battery: string;
  panelsCount: number;
  panelsSpec: string;
  combinerBox: string;
  dcCable: string;
  acCable: string;
  otherSpecs: string[];
  dailyOutput: string;
  canPower: string[];
}

const SOLAR_PACKAGES: SolarPackage[] = [
  // HYBRID PACKAGES
  {
    id: "hybrid_3.6",
    name: "3.6kW Hybrid Solar Package",
    type: "hybrid",
    price: 195000,
    inverter: "Deye 3.6kW Hybrid Inverter (1pc)",
    battery: "MPower Wall Mounted Battery 5.12V 100Ah 5.12kWh (1pc)",
    panelsCount: 6,
    panelsSpec: "630W JA Solar Panels (6pcs)",
    combinerBox: "PV Combiner Box (1set)",
    dcCable: "DC Cable 4mm² (100m)",
    acCable: "AC Cable 8mm² (20m)",
    otherSpecs: ["MC4 Connectors", "DC Breaker / AC Breaker", "Mounting Structure (Roof Top)", "Professional Installation Labor"],
    dailyOutput: "14 - 18 kWh/Day (Average 4-5 Peak Sun Hours)",
    canPower: ["Lights (5pcs)", "Electric Fans (2pcs)", "LED TV (1pc)", "Inverter Refrigerator (1pc)", "Wi-Fi Router (1pc)", "Aircon 1HP (Partial Day use)"]
  },
  {
    id: "hybrid_4.2",
    name: "4.2kW Hybrid Solar Package",
    type: "hybrid",
    price: 235000,
    inverter: "Deye 3.8kW Hybrid Inverter (1pc)",
    battery: "MPower Wall Mounted Battery 5.12V 100Ah 5.12kWh (1pc)",
    panelsCount: 8,
    panelsSpec: "630W JA Solar Panels (8pcs)",
    combinerBox: "PV Combiner Box (1set)",
    dcCable: "DC Cable 4mm² (100m)",
    acCable: "AC Cable 8mm² (20m)",
    otherSpecs: ["MC4 Connectors", "DC Breaker / AC Breaker", "Mounting Structure (Roof Top)", "Professional Installation Labor"],
    dailyOutput: "16 - 21 kWh/Day (Average 4-5 Peak Sun Hours)",
    canPower: ["Lights (5pcs)", "Electric Fans (2pcs)", "LED TV (1pc)", "Inverter Refrigerator (1pc)", "Wi-Fi Router (1pc)", "Aircon 1HP (Day use limit)"]
  },
  {
    id: "hybrid_6.2",
    name: "6.2kW Hybrid Solar Package",
    type: "hybrid",
    price: 300000,
    inverter: "Deye 6.2kW Hybrid Inverter (1pc)",
    battery: "51.2V 10kWh LiFePO4 Battery (1pc)",
    panelsCount: 10,
    panelsSpec: "630W JA Solar Panels (10pcs)",
    combinerBox: "PV Combiner Box (1set)",
    dcCable: "DC Cable 4mm² (150m)",
    acCable: "AC Cable 8mm² (30m)",
    otherSpecs: ["MC4 Connectors", "DC Breaker / AC Breaker", "Mounting Structure (Roof Top)", "Professional Installation Labor"],
    dailyOutput: "24 - 28 kWh/Day (Average 4-5 Peak Sun Hours)",
    canPower: ["Lights (5pcs)", "Electric Fans (2pcs)", "LED TV (1pc)", "Inverter Refrigerator (1pc)", "Wi-Fi Router (1pc)", "Aircon 1HP (Full day use)", "Aircon 1HP (Partial night)"]
  },
  {
    id: "hybrid_8.0",
    name: "8kW Hybrid Solar Package",
    type: "hybrid",
    price: 325000,
    inverter: "Deye 8kW Hybrid Inverter (1pc)",
    battery: "51.2V 16kWh LiFePO4 Battery (1pc)",
    panelsCount: 14,
    panelsSpec: "630W JA Solar Panels (14pcs)",
    combinerBox: "PV Combiner Box (1set)",
    dcCable: "DC Cable 4mm² (150m)",
    acCable: "AC Cable 8mm² (30m)",
    otherSpecs: ["MC4 Connectors", "DC Breaker / AC Breaker", "Mounting Structure (Roof Top)", "Professional Installation Labor"],
    dailyOutput: "32 - 40 kWh/Day (Average 4-5 Peak Sun Hours)",
    canPower: ["Lights (8pcs)", "Electric Fans (3pcs)", "LED TV (2pcs)", "Inverter Refrigerator (1pc)", "Wi-Fi Router (1pc)", "Aircon 1.5HP (Full day use)", "Aircon 1HP (Full night use)"]
  },
  {
    id: "hybrid_10.0",
    name: "10kW Hybrid Solar Package",
    type: "hybrid",
    price: 385000,
    inverter: "Deye 10kW Hybrid Inverter (1pc)",
    battery: "51.2V 16kWh LiFePO4 Battery (1pc)",
    panelsCount: 18,
    panelsSpec: "630W JA Solar Panels (18pcs)",
    combinerBox: "PV Combiner Box (1set)",
    dcCable: "DC Cable 4mm² (150m)",
    acCable: "AC Cable 8mm² (30m)",
    otherSpecs: ["MC4 Connectors", "DC Breaker / AC Breaker", "Mounting Structure (Roof Top)", "Professional Installation Labor"],
    dailyOutput: "40 - 50 kWh/Day (Average 4-5 Peak Sun Hours)",
    canPower: ["Lights (10pcs)", "Electric Fans (4pcs)", "LED TV (2pcs)", "Inverter Refrigerator (2pcs)", "Wi-Fi Router (1pc)", "Aircon 1.5HP (2pcs day/night)", "Washing Machine & Household pumps"]
  },
  {
    id: "hybrid_12.0",
    name: "12kW Hybrid Solar Package",
    type: "hybrid",
    price: 440000,
    inverter: "Deye 12kW Hybrid Inverter (1pc)",
    battery: "51.2V 16kWh LiFePO4 Battery (1pc)",
    panelsCount: 22,
    panelsSpec: "630W JA Solar Panels (22pcs)",
    combinerBox: "PV Combiner Box (1set)",
    dcCable: "DC Cable 4mm² (200m)",
    acCable: "AC Cable 8mm² (40m)",
    otherSpecs: ["MC4 Connectors", "DC Breaker / AC Breaker", "Mounting Structure (Roof Top)", "Professional Installation Labor"],
    dailyOutput: "48 - 60 kWh/Day (Average 4-5 Peak Sun Hours)",
    canPower: ["Lights (12+ pcs)", "Electric Fans (5+ pcs)", "LED TV (3pcs)", "Inverter Refrigerator (2pcs)", "Aircon 1.5HP (2pcs full night)", "Aircon 2HP (Day use)", "Induction Cooker & Ironing"]
  },

  // ON-GRID / GRID-TIE PACKAGES
  {
    id: "ongrid_3.6",
    name: "3.6kW On-Grid Solar Package",
    type: "ongrid",
    price: 167000,
    inverter: "Solis 3.6kW Grid-Tie Inverter (1pc)",
    battery: "None (Grid-Tie system without battery storage)",
    panelsCount: 6,
    panelsSpec: "630W JA Solar Panels (6pcs)",
    combinerBox: "PV Combiner Box (1set)",
    dcCable: "DC Cable 4mm² (100m)",
    acCable: "AC Cable 8mm² (20m)",
    otherSpecs: ["MC4 Connectors", "DC Breaker / AC Breaker", "Mounting Structure (Roof Top)", "Professional Installation Labor"],
    dailyOutput: "14 - 18 kWh/Day (Average 4-5 Peak Sun Hours)",
    canPower: ["Daytime Refrigerator/Appliances", "Daytime Aircon consumption", "Offsets base load to achieve negative daytime energy bill rates!"]
  },
  {
    id: "ongrid_4.2",
    name: "4.2kW On-Grid Solar Package",
    type: "ongrid",
    price: 180000,
    inverter: "Solis 4kW Grid-Tie Inverter (1pc)",
    battery: "None (Grid-Tie system without battery storage)",
    panelsCount: 8,
    panelsSpec: "630W JA Solar Panels (8pcs)",
    combinerBox: "PV Combiner Box (1set)",
    dcCable: "DC Cable 4mm² (100m)",
    acCable: "AC Cable 8mm² (20m)",
    otherSpecs: ["MC4 Connectors", "DC Breaker / AC Breaker", "Mounting Structure (Roof Top)", "Professional Installation Labor"],
    dailyOutput: "16 - 21 kWh/Day (Average 4-5 Peak Sun Hours)",
    canPower: ["Daytime office setup and appliances", "Multiple daytime split-type Aircons", "Massive reduction in household daytime electricity bill"]
  },
  {
    id: "ongrid_6.2",
    name: "6.2kW On-Grid Solar Package",
    type: "ongrid",
    price: 195000,
    inverter: "Solis 6kW Grid-Tie Inverter (1pc)",
    battery: "None (Grid-Tie system without battery storage)",
    panelsCount: 10,
    panelsSpec: "630W JA Solar Panels (10pcs)",
    combinerBox: "PV Combiner Box (1set)",
    dcCable: "DC Cable 4mm² (150m)",
    acCable: "AC Cable 8mm² (30m)",
    otherSpecs: ["MC4 Connectors", "DC Breaker / AC Breaker", "Mounting Structure (Roof Top)", "Professional Installation Labor"],
    dailyOutput: "24 - 28 kWh/Day (Average 4-5 Peak Sun Hours)",
    canPower: ["Whole-house daytime electricity coverage", "Dynamic grid exportation earning net energy metering credits", "Powers high capacity induction stoves & tools during midday zenith"]
  },
  {
    id: "ongrid_8.0",
    name: "8kW On-Grid Solar Package",
    type: "ongrid",
    price: 235000,
    inverter: "Solis 8kW Grid-Tie Inverter (1pc)",
    battery: "None (Grid-Tie system without battery storage)",
    panelsCount: 14,
    panelsSpec: "630W JA Solar Panels (14pcs)",
    combinerBox: "PV Combiner Box (1set)",
    dcCable: "DC Cable 4mm² (150m)",
    acCable: "AC Cable 8mm² (30m)",
    otherSpecs: ["MC4 Connectors", "DC Breaker / AC Breaker", "Mounting Structure (Roof Top)", "Professional Installation Labor"],
    dailyOutput: "32 - 40 kWh/Day (Average 4-5 Peak Sun Hours)",
    canPower: ["Excellent choice for large homes with high daytime baseline consumption", "Exports multiple kilowatt-hours daily back to Meralco", "Runs large deep freezers & full central air conditioning daytime loads easily"]
  },
  {
    id: "ongrid_10.0",
    name: "10kW On-Grid Solar Package",
    type: "ongrid",
    price: 285000,
    inverter: "Solis 10kW Grid-Tie Inverter (1pc)",
    battery: "None (Grid-Tie system without battery storage)",
    panelsCount: 18,
    panelsSpec: "630W JA Solar Panels (18pcs)",
    combinerBox: "PV Combiner Box (1set)",
    dcCable: "DC Cable 4mm² (150m)",
    acCable: "AC Cable 8mm² (30m)",
    otherSpecs: ["MC4 Connectors", "DC Breaker / AC Breaker", "Mounting Structure (Roof Top)", "Professional Installation Labor"],
    dailyOutput: "40 - 50 kWh/Day (Average 4-5 Peak Sun Hours)",
    canPower: ["Complete daytime autarky for estates or commercial establishments", "Neutralizes daytime pricing tiers automatically", "Substantial net metering export credit generation"]
  }
];

export default function ProductCatalog() {
  const [selectedType, setSelectedType] = useState<'hybrid' | 'ongrid'>('hybrid');
  const [selectedPackage, setSelectedPackage] = useState<SolarPackage | null>(null);

  const filteredPackages = SOLAR_PACKAGES.filter(pkg => pkg.type === selectedType);

  return (
    <div id="packages-spec-container" className="bg-brand-blue-dark border border-brand-blue-light/30 rounded-2xl p-6 lg:p-8 shadow-xl text-slate-100">
      
      {/* Dynamic Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 border-b border-brand-blue/60 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-gold/10 text-brand-gold border border-brand-gold/30 font-mono">
              <Sparkles className="h-3.5 w-3.5" /> Turnkey Design & Licensed Installation Solutions
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <AryannaLogo size="32px" variant="icon-only" />
            <h2 className="text-3xl font-extrabold tracking-tight text-white">
              Aryanna Solar Integrated Installer Packages
            </h2>
          </div>
          <p className="text-slate-300 text-sm mt-1 max-w-2xl font-sans">
            We are professional turnkey installers. Every package integrates premium tier-1 equipment with customized 3D design, licensed engineers, heavy structural framing, and complete site commissioning. No loose retail sale - only high-fidelity results!
          </p>
        </div>

        {/* Dynamic Selector Buttons */}
        <div className="flex bg-brand-blue p-1.5 rounded-xl border border-brand-blue-light/50 shrink-0">
          <button
            id="btn-select-hybrid"
            onClick={() => {
              setSelectedType('hybrid');
              setSelectedPackage(null);
            }}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
              selectedType === 'hybrid'
                ? 'bg-brand-gold text-brand-blue-dark font-extrabold shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Battery className="h-4 w-4" /> Hybrid + Battery Packages
          </button>
          <button
            id="btn-select-ongrid"
            onClick={() => {
              setSelectedType('ongrid');
              setSelectedPackage(null);
            }}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
              selectedType === 'ongrid'
                ? 'bg-brand-gold text-brand-blue-dark font-extrabold shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Sun className="h-4 w-4" /> On-Grid / Grid-Tie Packages
          </button>
        </div>
      </div>

      {/* Package Guarantee Banner */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8 bg-brand-blue/35 p-5 rounded-2xl border border-brand-blue-light/20">
        <div className="md:col-span-2 text-left space-y-1">
          <h3 className="text-lg font-bold text-brand-gold flex items-center gap-1.5">
            <Award className="h-5 w-5" /> Our Certified Guarantee
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Our commitment is to never cut corners on quality. We utilize only genuine, premium components with local certifications & solid structural safety metrics.
          </p>
        </div>
        <div className="md:col-span-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="p-2.5 bg-brand-blue-dark/60 rounded-xl border border-brand-blue-light/20 flex flex-col items-center justify-center text-center">
            <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Solar Panels</span>
            <span className="text-sm font-bold text-white block mt-0.5">12-Year Warranty</span>
          </div>
          <div className="p-2.5 bg-brand-blue-dark/60 rounded-xl border border-brand-blue-light/20 flex flex-col items-center justify-center text-center">
            <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Inverters</span>
            <span className="text-sm font-bold text-white block mt-0.5">5-Year Warranty</span>
          </div>
          <div className="p-2.5 bg-brand-blue-dark/60 rounded-xl border border-brand-blue-light/20 flex flex-col items-center justify-center text-center">
            <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Batteries</span>
            <span className="text-sm font-bold text-white block mt-0.5">5-Year Warranty</span>
          </div>
          <div className="p-2.5 bg-brand-blue-dark/60 rounded-xl border border-brand-blue-light/20 flex flex-col items-center justify-center text-center">
            <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Workmanship</span>
            <span className="text-sm font-bold text-white block mt-0.5">2-Year Warranty</span>
          </div>
          <div className="col-span-2 sm:col-span-2 p-2.5 bg-brand-blue-dark/60 rounded-xl border border-brand-blue-light/20 flex flex-col items-center justify-center text-center">
            <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Accessories</span>
            <span className="text-sm font-bold text-white block mt-0.5">2-Year Complete Warranty</span>
          </div>
        </div>
      </div>

      {/* Main Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPackages.map((pkg) => (
          <div
            key={pkg.id}
            className="bg-brand-blue/20 border border-brand-blue-light/30 rounded-xl p-5 flex flex-col justify-between hover:border-brand-gold/40 transition-all shadow-lg hover:shadow-xl group"
          >
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-mono text-brand-gold uppercase tracking-widest bg-brand-blue-dark border border-brand-blue-light/40 px-2.5 py-1 rounded-md font-bold">
                  {pkg.type === 'hybrid' ? 'Hybrid System' : 'On-Grid System'}
                </span>
                <span className="text-xs text-slate-400 font-mono font-semibold">
                  {pkg.panelsCount} x 630W Panels
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mt-1 group-hover:text-brand-gold transition-colors">
                {pkg.name}
              </h3>

              {/* Price Tag (Big, Clear, formatted in PHP) */}
              <div className="my-4 bg-brand-blue-dark/80 p-3 rounded-lg border border-brand-gold/20">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Turnkey Installed Price:</span>
                  <span className="bg-brand-gold text-brand-blue-dark text-[8px] font-mono font-bold px-1.5 py-0.5 rounded tracking-wide uppercase">All-Inclusive</span>
                </div>
                <span className="text-2xl font-black text-brand-gold font-sans block">
                  ₱{pkg.price.toLocaleString()}.00
                </span>
                <span className="text-[9.5px] text-slate-300 block font-semibold leading-tight mt-1">&bull; Includes Equipment, Certified Labor & Custom Rooftop Mounts</span>
              </div>

              {/* Average daily energy output */}
              <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-md text-emerald-400 text-xs font-semibold flex justify-between items-center mb-4">
                <span>Estimated Production:</span>
                <span className="font-mono">{pkg.dailyOutput.split(' (')[0]}</span>
              </div>

              {/* Includes checklist */}
              <div className="space-y-2 mb-6 text-xs text-slate-300">
                <p className="font-bold text-[10px] text-slate-400 uppercase tracking-wider font-mono">Turnkey Physical Inclusions:</p>
                <div className="space-y-1">
                  <div className="flex items-start gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-brand-gold shrink-0 mt-0.5" />
                    <span>Inverter: {pkg.inverter.split(' (')[0]}</span>
                  </div>
                  {pkg.type === 'hybrid' && (
                    <div className="flex items-start gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-brand-gold shrink-0 mt-0.5" />
                      <span>Battery: {pkg.battery.split(' (')[0]}</span>
                    </div>
                  )}
                  <div className="flex items-start gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-brand-gold shrink-0 mt-0.5" />
                    <span>Panels: {pkg.panelsSpec.split(' (')[0]}</span>
                  </div>
                  <div className="flex items-start gap-1.5 font-bold text-brand-gold">
                    <CheckCircle2 className="h-3.5 w-3.5 text-brand-gold shrink-0 mt-0.5" />
                    <span>RRE certified rooftop installation labor</span>
                  </div>
                  <div className="flex items-start gap-1.5 font-mono text-slate-350 text-[10.5px]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-brand-gold/60 shrink-0 mt-0.5" />
                    <span>Includes rigid wind brackets & cables</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <button
                id={`btn-view-pkg-${pkg.id}`}
                onClick={() => setSelectedPackage(pkg)}
                className="w-full bg-brand-blue hover:bg-brand-blue-light border border-brand-blue-light/40 hover:border-brand-gold text-slate-100 py-2 rounded-lg font-bold transition-all text-xs flex items-center justify-center gap-1.5"
              >
                <Eye className="h-4 w-4 text-brand-gold" /> Inspect Full System & Power Capacity
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Package Detail Modal Overlay */}
      <AnimatePresence>
        {selectedPackage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-brand-blue-dark/95 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-brand-blue border border-brand-blue-light/50 rounded-2xl max-w-2xl w-full p-6 lg:p-8 shadow-2xl relative"
            >
              <button
                id="btn-close-package-modal"
                onClick={() => setSelectedPackage(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white font-bold bg-brand-blue-dark/80 px-3 py-1.5 rounded-lg border border-brand-blue-light/30 text-xs transition-colors"
              >
                Close Specification [X]
              </button>

              <div className="flex items-center gap-2 mb-2 p-1.5 bg-brand-blue rounded-xl border border-brand-blue-light/35 w-max">
                <AryannaLogo size="16px" variant="text-only" />
              </div>
              <span className="text-[10px] font-mono text-brand-gold uppercase tracking-wider block mb-1 font-bold">Detailed Technical Spec Sheet</span>
              <h3 className="text-2.5xl font-black text-white leading-tight">{selectedPackage.name}</h3>
              <p className="text-slate-300 text-xs mt-1">Official Engineering Appraisal Sourced by Licensed PV Installers</p>

              {/* Price Banner */}
              <div className="my-5 bg-brand-blue-dark/50 border border-brand-blue-light/40 p-4 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Complete Package Value:</span>
                  <span className="text-3xl font-black text-brand-gold">₱{selectedPackage.price.toLocaleString()}.00</span>
                </div>
                <div className="bg-emerald-500/10 text-emerald-400 text-[11px] font-mono font-bold px-3 py-2 rounded-lg border border-emerald-500/20 mt-2 sm:mt-0">
                  Daily Yield: {selectedPackage.dailyOutput}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
                
                {/* Structural Specifications */}
                <div className="space-y-4">
                  <h4 className="text-xs uppercase tracking-widest text-brand-gold font-bold border-b border-brand-blue-light/50 pb-1 flex items-center gap-1">
                    <Zap className="h-4 w-4" /> System Components
                  </h4>
                  <ul className="space-y-2.5 text-xs text-slate-200 font-mono">
                    <li className="flex flex-col">
                      <span className="text-slate-400 text-[9px] uppercase">Inverter Unit:</span>
                      <span className="font-semibold text-white">{selectedPackage.inverter}</span>
                    </li>
                    <li className="flex flex-col">
                      <span className="text-slate-400 text-[9px] uppercase">Battery Reserve:</span>
                      <span className="font-semibold text-white">{selectedPackage.battery}</span>
                    </li>
                    <li className="flex flex-col">
                      <span className="text-slate-400 text-[9px] uppercase">Premium Solar Panels:</span>
                      <span className="font-semibold text-white">{selectedPackage.panelsSpec}</span>
                    </li>
                    <li className="flex flex-col">
                      <span className="text-slate-400 text-[9px] uppercase">Combiner Box:</span>
                      <span className="font-semibold text-white">{selectedPackage.combinerBox}</span>
                    </li>
                    <li className="flex flex-col">
                      <span className="text-slate-400 text-[9px] uppercase">Cables & MC4:</span>
                      <span className="font-semibold text-white">{selectedPackage.dcCable} & {selectedPackage.acCable}</span>
                    </li>
                  </ul>
                </div>

                {/* Practical Appliance Power Capacity */}
                <div className="space-y-4">
                  <h4 className="text-xs uppercase tracking-widest text-brand-gold font-bold border-b border-brand-blue-light/50 pb-1 flex items-center gap-1">
                    <Sun className="h-4 w-4" /> Estimated Sizing Capabilities
                  </h4>
                  <p className="text-[10px] text-slate-300 leading-normal mb-2 italic">
                    The following electrical loads are easily managed and sustained with zero grid drawing:
                  </p>
                  <div className="grid grid-cols-1 gap-1.5">
                    {selectedPackage.canPower.map((cap, i) => (
                      <div key={i} className="flex items-center gap-2 p-2 bg-brand-blue-dark/30 rounded border border-brand-blue-light/20 text-xs text-white">
                        <span className="w-1.5 h-1.5 bg-brand-gold rounded-full shrink-0"></span>
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Standard installation and hardware info */}
              <div className="mt-8 pt-4 border-t border-brand-blue-light/50 text-[11px] text-slate-400 leading-relaxed font-mono">
                <span className="text-[9px] bg-brand-blue-dark/50 text-slate-300 px-1.5 py-0.5 rounded mr-1.5 font-bold">PACKAGE BONUS:</span>
                This bundle includes standard aluminum rooftop mounting structures, weather-proof outdoor breakers, PE structural certifications, and standard Cavite Meralco Net Metering assistance processing.
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  id="btn-close-package-modal-bottom"
                  onClick={() => setSelectedPackage(null)}
                  className="px-4 py-2 text-xs font-bold text-slate-300 hover:text-white border border-brand-blue-light/50 rounded-lg hover:bg-brand-blue-light transition-colors"
                >
                  Close Spec List
                </button>
                <a
                  href="#contact"
                  onClick={() => setSelectedPackage(null)}
                  className="px-5 py-2.5 text-xs font-black text-brand-blue-dark bg-brand-gold hover:bg-brand-gold-dark rounded-lg transition-transform hover:scale-102 flex items-center gap-1.5"
                >
                  Ask Engineering Assessment
                </a>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
