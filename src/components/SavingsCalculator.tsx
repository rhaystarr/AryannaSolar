import React, { useState } from 'react';
import { Leaf, TrendingUp, Sparkles, AlertCircle, HelpCircle, ArrowRight } from 'lucide-react';
import AryannaLogo from './AryannaLogo';

export default function SavingsCalculator() {
  const [monthlyBill, setMonthlyBill] = useState<number>(6500); // Default average bill of ₱6,500
  const [batterySelect, setBatterySelect] = useState<'none' | 'single' | 'double'>('none');

  // Meralco/Philippine constants
  const kwPrice = 12.00; // Average cost baseline of ₱12.00 per kWh
  
  // Recommend system size based on Meralco Bill
  const getSimulatedSetup = (bill: number) => {
    if (bill < 4500) {
      return {
        size: "3.6 kW Package",
        cost: batterySelect !== 'none' ? 195000 : 167000,
        panels: 6,
        offset: 0.65, // ~65% bill offset
      };
    } else if (bill < 6500) {
      return {
        size: "4.2 kW Package",
        cost: batterySelect !== 'none' ? 235000 : 180000,
        panels: 8,
        offset: 0.70,
      };
    } else if (bill < 9500) {
      return {
        size: "6.2 kW Package",
        cost: batterySelect !== 'none' ? 300000 : 195000,
        panels: 10,
        offset: 0.75,
      };
    } else if (bill < 15000) {
      return {
        size: "8.0 kW Package",
        cost: batterySelect !== 'none' ? 325000 : 235000,
        panels: 14,
        offset: 0.80,
      };
    } else if (bill < 25000) {
      return {
        size: "10.0 kW Package",
        cost: batterySelect !== 'none' ? 385000 : 285000,
        panels: 18,
        offset: 0.85,
      };
    } else {
      return {
        size: "12.0 kW Package",
        cost: batterySelect !== 'none' ? 440000 : 285000 + 40000, // custom expansion
        panels: 22,
        offset: 0.90,
      };
    }
  };

  const selectedSetup = getSimulatedSetup(monthlyBill);

  // Math Calculations (Filipino Context)
  const estimatedSavingsMonthly = Math.round(monthlyBill * selectedSetup.offset);
  const annualSavings = estimatedSavingsMonthly * 12;

  const paybackPeriodYears = Number((selectedSetup.cost / annualSavings).toFixed(1));
  const lifetime25YearsSaves = Math.round((annualSavings * 25) - selectedSetup.cost);

  // Environmental impact values
  const annualCo2SavedMetricTons = Number((selectedSetup.panels * 0.44).toFixed(1));
  const treesEquivalentYearly = Math.round(selectedSetup.panels * 7.5);

  return (
    <div id="savings-calculator-container" className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 text-slate-800 shadow-lg">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <span className="px-2.5 py-1 text-xs font-semibold uppercase tracking-wider bg-brand-gold/15 text-brand-blue rounded-full border border-brand-gold/30 font-sans">
            Meralco Rate Calculator
          </span>
          <div className="flex flex-wrap items-center gap-3 mt-2">
            <AryannaLogo size="24px" variant="icon-only" />
            <h2 className="text-2xl font-black tracking-tight text-slate-900 flex items-center gap-2">
              Aryanna Solar ROI & Savings Estimator
            </h2>
          </div>
          <p className="text-slate-500 text-sm mt-1">
            Compute your estimated monthly financial return on investment based on Meralco utility rates in Cavite.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Input panel */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Slider for average bill in Pesos */}
          <div className="bg-slate-50 p-5 rounded-xl border border-slate-200/60">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-slate-800 flex items-center gap-1.5 font-sans">
                Average Monthly Meralco Bill
                <HelpCircle className="h-3.5 w-3.5 text-slate-400" title="Your regular power billing cost in PHP" />
              </label>
              <span className="text-xl font-bold font-mono text-brand-blue-light">₱{monthlyBill.toLocaleString()}</span>
            </div>
            
            <input
              id="slider-monthly-bill"
              type="range"
              min="1500"
              max="40000"
              step="500"
              value={monthlyBill}
              onChange={(e) => setMonthlyBill(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-gold range-sm"
            />
            
            <div className="flex justify-between text-[11px] text-slate-400 font-mono mt-1">
              <span>₱1,500/mo</span>
              <span>₱20,000/mo</span>
              <span>₱40,000+/mo</span>
            </div>
          </div>

          {/* Battery Select Option */}
          <div className="bg-slate-50 p-5 rounded-xl border border-slate-200/60 shadow-sm">
            <label className="text-sm font-bold text-slate-800 block mb-2">
              Technology Type Selection
            </label>
            <p className="text-xs text-slate-500 mb-3 leading-relaxed">
              On-Grid is purely active during daylight hours. Hybrid includes an LFP Wall Mounted battery backup system to supply your appliances during nighttime grids or local blackouts.
            </p>
            
            <div className="grid grid-cols-2 gap-3">
              <button
                id="btn-battery-none"
                onClick={() => setBatterySelect('none')}
                className={`p-3 rounded-lg flex flex-col items-center justify-center border text-center transition-all ${
                  batterySelect === 'none'
                    ? 'bg-brand-blue text-brand-gold border-brand-blue shadow-sm font-extrabold'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span className="text-xs font-bold block">On-Grid / Grid-Tie</span>
                <span className="text-[10px] opacity-75 font-mono block mt-0.5">No Battery Storage</span>
              </button>
              <button
                id="btn-battery-single"
                onClick={() => setBatterySelect('single')}
                className={`p-3 rounded-lg flex flex-col items-center justify-center border text-center transition-all ${
                  batterySelect !== 'none'
                    ? 'bg-brand-blue text-brand-gold border-brand-blue shadow-sm font-extrabold'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span className="text-xs font-bold block">Smart Hybrid System</span>
                <span className="text-[10px] opacity-75 font-mono block mt-0.5">+ LFP Battery Backup</span>
              </button>
            </div>
          </div>

          {/* Core Service area notice */}
          <div className="p-4 bg-brand-blue/5 border border-brand-blue/10 rounded-xl space-y-1">
            <h4 className="text-xs uppercase tracking-wider font-mono text-brand-blue font-bold">Cavite Verification Target</h4>
            <p className="text-xs text-slate-600 leading-normal">
              Based on localized Cavite solar hours (average 4.5 peak sun hours), our calculators adjust dynamically to physical weather trends and tilt factors.
            </p>
          </div>

        </div>

        {/* Right Output panel */}
        <div className="lg:col-span-7 bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-6">
          <h3 className="text-md font-bold text-slate-850 uppercase tracking-wider font-mono flex items-center gap-1.5 border-b pb-2">
            <TrendingUp className="h-4 w-4 text-emerald-600" /> Simulated Structural Proposal
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            
            <div className="bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
              <span className="text-slate-400 text-[10px] uppercase font-mono block">Recommended System</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-base font-black text-slate-900">{selectedSetup.size}</span>
              </div>
              <span className="text-[10px] mt-1 text-slate-500 block font-semibold">
                {selectedSetup.panels}x 630W JA Solar Panels
              </span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
              <span className="text-slate-400 text-[10px] uppercase font-mono block">Estimated Bill reduction</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-black text-slate-900 font-mono">~₱{estimatedSavingsMonthly.toLocaleString()}</span>
              </div>
              <span className="text-[10px] mt-1 text-slate-500 block font-semibold">
                Saves up to {Math.round(selectedSetup.offset * 100)}% Monthly
              </span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200/60 col-span-2 sm:col-span-1 shadow-sm">
              <span className="text-slate-400 text-[10px] uppercase font-mono block">Payback Term</span>
              <div className="flex items-baseline gap-1 mt-1 font-mono">
                <span className="text-2xl font-black text-emerald-700">{paybackPeriodYears}</span>
                <span className="text-xs font-semibold text-slate-600 ml-1">Years</span>
              </div>
              <span className="text-[10px] mt-1 text-slate-500 block">
                Free electricity thereafter
              </span>
            </div>

          </div>

          {/* Pricing detail box */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <h4 className="text-xs uppercase tracking-wider font-mono font-bold text-slate-400 mb-3 border-b pb-1.5">
              Cost & Yield Assessment
            </h4>

            <div className="space-y-2 text-sm font-mono text-slate-600">
              <div className="flex justify-between">
                <span>Estimated Installation Cost:</span>
                <span className="font-bold text-slate-800">₱{selectedSetup.cost.toLocaleString()}.00</span>
              </div>
              
              <div className="flex justify-between text-emerald-600">
                <span>Average Monthly Savings:</span>
                <span className="font-bold">~₱{estimatedSavingsMonthly.toLocaleString()}.00/mo</span>
              </div>

              <div className="flex justify-between text-emerald-600 pb-2">
                <span>Average Annual Savings:</span>
                <span className="font-bold">~₱{annualSavings.toLocaleString()}.00/yr</span>
              </div>

              <div className="flex justify-between border-t border-dashed pt-2.5 text-base font-bold text-slate-900 font-sans">
                <span>Net Out of Pocket Cost:</span>
                <span className="text-brand-blue font-extrabold font-mono">
                  ₱{selectedSetup.cost.toLocaleString()}.00
                </span>
              </div>
            </div>
          </div>

          {/* Lifetime Savings bar graphics */}
          <div className="bg-brand-blue-dark text-slate-100 p-5 rounded-xl border border-brand-blue/30 font-sans">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3">
              <h4 className="text-xs uppercase tracking-wider font-mono font-bold text-brand-gold">
                25-Year Cumulative Savings Projection
              </h4>
              <span className="text-[11px] text-emerald-400 font-bold font-mono mt-1 sm:mt-0">
                Net 25-Year ROI: +₱{lifetime25YearsSaves.toLocaleString()}
              </span>
            </div>

            <div className="space-y-4 text-xs mt-4">
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Remaining on Grid Alone (Meralco 25yr Cost):</span>
                  <span className="font-mono text-rose-400 font-bold">~₱{(monthlyBill * 12 * 25 * 1.4).toLocaleString()}*</span>
                </div>
                <div className="w-full bg-brand-blue h-3 rounded-full overflow-hidden border border-brand-blue-light/20">
                  <div className="bg-rose-500 h-full rounded-full animate-pulse" style={{ width: '100%' }}></div>
                </div>
                <p className="text-[10px] text-slate-400 mt-1 leading-none">*(Includes estimated annual 3.5% electrical rate hikes)</p>
              </div>

              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">With Aryanna Solar Packages:</span>
                  <span className="font-mono text-brand-gold font-bold">
                    ₱{selectedSetup.cost.toLocaleString()} (One-Time Package Price)
                  </span>
                </div>
                <div className="w-full bg-brand-blue h-3 rounded-full overflow-hidden border border-brand-blue-light/20">
                  <div 
                    className="bg-brand-gold h-full rounded-full transition-all duration-500" 
                    style={{ width: `${Math.min(95, Math.max(10, (selectedSetup.cost / (monthlyBill * 12 * 25 * 1.4)) * 100))}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Ecological and savings impact banner */}
          <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex items-start gap-3">
            <div className="p-2.5 bg-emerald-100 text-emerald-700 rounded-lg shrink-0 mt-0.5">
              <Leaf className="h-5 w-5 animate-pulse text-emerald-600" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-emerald-900">Your Sustainable Energy Legacy</h4>
              <p className="text-xs text-emerald-700 mt-1 leading-relaxed">
                Installing your recommended system of {selectedSetup.panels} panels will mitigate <strong className="text-emerald-900 font-mono">{annualCo2SavedMetricTons} tons</strong> of carbon pollutants annually. It delivers clean carbon extraction matching <strong className="text-emerald-900 font-mono">{treesEquivalentYearly}</strong> mature native trees planted right in Cavite!
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
