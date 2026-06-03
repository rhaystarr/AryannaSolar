import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Battery, Home, Zap, ShieldAlert, Sunrise, Sparkles, Orbit, Info } from 'lucide-react';
import { TimeOfDay, GridSimulationState } from '../types';
import AryannaLogo from './AryannaLogo';

const SIMULATION_MODES: Record<TimeOfDay, GridSimulationState> = {
  sunrise: {
    timeOfDay: 'sunrise',
    label: 'Morning Sunrise (7:00 AM)',
    panelOutput: 1.8,
    homeConsumption: 2.2,
    batteryFlow: 0.4, // discharging minor
    gridFlow: -0.8, // importing minor from grid
    batteryLevel: 25,
    description: 'Fresh morning light kicks off solar generation. The panels produce 1.8 kW, while the household demands 2.2 kW due to morning cooking and coffee makers. The battery and utility grid supplement the minor deficit.'
  },
  midday: {
    timeOfDay: 'midday',
    label: 'Peak Midday (12:30 PM)',
    panelOutput: 7.6,
    homeConsumption: 1.5,
    batteryFlow: 3.5, // charging battery
    gridFlow: 2.6, // exporting excess to grid
    batteryLevel: 75,
    description: 'Perfect zenith sunlight! Your premium high-efficiency panels generate a massive 7.6 kW. The home operates in quiet standby idle at 1.5 kW. The surplus charges your smart battery at 3.5 kW, and exports a stellar 2.6 kW back into the utility grid for instant net metering credits!'
  },
  evening: {
    timeOfDay: 'evening',
    label: 'Dinner Peak (6:30 PM)',
    panelOutput: 0.2,
    homeConsumption: 4.8,
    batteryFlow: -4.6, // discharging to home
    gridFlow: 0.0, // grid independent
    batteryLevel: 90,
    description: 'High energy consumption as the family returns home. With panels resting at sunset (0.2 kW), your home battery discharges a consistent 4.6 kW to offset your stoves, HVAC, and devices. You import 0.0 kW from the grid, completely avoiding peak electricity prices!'
  },
  night: {
    timeOfDay: 'night',
    label: 'Midnight Sleep (2:00 AM)',
    panelOutput: 0.0,
    homeConsumption: 0.8,
    batteryFlow: 0.0, // battery resting at minimum reserve
    gridFlow: -0.8, // import low cost grid
    batteryLevel: 15,
    description: 'Midnight idle. The solar panels sleep and the battery rests at its safety reserve of 15%. Your home pulls baseline cooling and refrigerator idle (0.8 kW) from the grid at standard, low-cost off-peak night rates.'
  },
  grid_outage: {
    timeOfDay: 'grid_outage',
    label: '🚨 Utility Grid Outage (Emergency Backup)',
    panelOutput: 3.2,
    homeConsumption: 2.0,
    batteryFlow: 1.2, // charging with remaining solar
    gridFlow: 0.0, // grid completely dead!
    batteryLevel: 45,
    description: 'Lightning strike takes down local grid infrastructure! Instantly, your system cuts connection to the grid to keep your home energized and lineworkers safe. Solar panels continue charging essential home backups. Total microgrid independence!'
  }
};

export default function SolarSimulator() {
  const [activeMode, setActiveMode] = useState<TimeOfDay>('midday');
  const [activeNode, setActiveNode] = useState<'panels' | 'inverter' | 'battery' | 'grid' | 'home' | null>('inverter'); // default to inverter to showcase the amazing hardware demo!

  // Smart Inverter states
  const [dcSwitchOn, setDcSwitchOn] = useState<boolean>(true);
  const [lcdScreen, setLcdScreen] = useState<'status' | 'self_test' | 'diagnostics' | 'specs'>('status');
  const [overclock, setOverclock] = useState<number>(100); // 100% standard power throughput
  const [isSelfTesting, setIsSelfTesting] = useState<boolean>(false);
  const [selfTestProgress, setSelfTestProgress] = useState<number>(0);
  const [selfTestMsg, setSelfTestMsg] = useState<string>('Standby ready');

  // Trigger simulated hardware self-test
  const runSelfTest = () => {
    if (isSelfTesting) return;
    setIsSelfTesting(true);
    setSelfTestProgress(0);
    setLcdScreen('self_test');
    setSelfTestMsg('Booting telemetry...');

    let prog = 0;
    const interval = setInterval(() => {
      prog += 10;
      setSelfTestProgress(prog);
      
      if (prog === 20) setSelfTestMsg('Checking string isolation...');
      if (prog === 40) setSelfTestMsg('Testing safety relays...');
      if (prog === 60) setSelfTestMsg('Calibrating grid sync...');
      if (prog === 80) setSelfTestMsg('Verifying LFP communication...');
      if (prog === 100) {
        setSelfTestMsg('SELF-TEST: PASS ✅');
        clearInterval(interval);
        setTimeout(() => {
          setIsSelfTesting(false);
        }, 1500);
      }
    }, 280);
  };

  const currentRaw = SIMULATION_MODES[activeMode];

  // Dynamically calculate electrical parameters depending on physical switches on the inverter
  const current = (() => {
    if (!dcSwitchOn) {
      // If DC isolator switch is off, panel output is absolutely cut to 0.
      const panelOutput = 0;
      const homeConsumption = currentRaw.homeConsumption;
      
      let batteryFlow = currentRaw.batteryFlow;
      let gridFlow = currentRaw.gridFlow;

      if (activeMode === 'grid_outage') {
        // No grid and no solar -> battery must supply ALL of home load immediately!
        batteryFlow = -homeConsumption;
        gridFlow = 0;
      } else {
        // Grid is active -> grid absorbs the difference to power the home
        batteryFlow = 0; // battery goes to standby rest
        gridFlow = -homeConsumption; // all from grid
      }

      return {
        ...currentRaw,
        panelOutput,
        batteryFlow,
        gridFlow,
        description: '⚠️ PHYSICAL INVERTER SWITCH DISCONNECTED! The heavy-duty rotary DC Isolator Switch has been turned OFF. Solar roof production has plummeted to 0 kW for mechanical safety. Household demands are drawing cleanly from battery reserves and grid imports.'
      };
    }

    // DC switch is ON. Calculate using overclocking/underclocking factor
    const factor = overclock / 100;
    const panelOutput = Number((currentRaw.panelOutput * factor).toFixed(1));
    const homeConsumption = currentRaw.homeConsumption;

    // Recalculate surrounding flows based on adjusted solar generation
    let batteryFlow = currentRaw.batteryFlow;
    let gridFlow = currentRaw.gridFlow;

    if (activeMode === 'grid_outage') {
      // Grid is offline. Battery absorbs remaining excess or supplies deficit
      batteryFlow = Number((panelOutput - homeConsumption).toFixed(1));
      gridFlow = 0;
    } else {
      // Grid is active. Grid handles the net feedback differences
      const rawNet = currentRaw.panelOutput - homeConsumption;
      const actNet = panelOutput - homeConsumption;
      const netDiff = actNet - rawNet;
      
      // Let grid absorb the excess output or supply the extra deficit
      gridFlow = Number((currentRaw.gridFlow + netDiff).toFixed(1));
    }

    return {
      ...currentRaw,
      panelOutput,
      batteryFlow,
      gridFlow,
      description: overclock !== 100
        ? `${currentRaw.description} (Inverter capacity adjusted to ${overclock}%. Active fan cooling modulated.)`
        : currentRaw.description
    };
  })();

  const triggerMode = (mode: TimeOfDay) => {
    setActiveMode(mode);
  };

  // Helper colors for arrows based on mode power values
  const getFlowAnimationSpeed = (val: number) => {
    if (Math.abs(val) === 0) return 'none';
    if (Math.abs(val) > 4) return '0.8s';
    if (Math.abs(val) > 2) return '1.5s';
    return '3s';
  };

  const getPowerStateLabel = (val: number, type: 'battery' | 'grid') => {
    if (val === 0) return 'Resting / Idle';
    if (type === 'battery') {
      return val > 0 ? `Charging (+${val} kW)` : `Discharging (-${Math.abs(val)} kW)`;
    } else {
      return val > 0 ? `Exporting (+${val} kW)` : `Importing (-${Math.abs(val)} kW)`;
    }
  };

  return (
    <div id="solar-simulator-container" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 lg:p-8 text-slate-100 shadow-xl overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 text-xs font-semibold uppercase tracking-wider bg-amber-500/10 text-amber-400 rounded-full border border-amber-500/20">
              Interactive Hardware Demo
            </span>
            <div className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </div>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            24-Hour Grid Flow Simulator
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Toggle times below to see power transfer between your solar array, home battery, and the utility grid.
          </p>
        </div>
        <div className="text-right text-xs text-slate-500 hidden lg:block font-mono bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
          SYSTEM_ID: ENERGY_FLOW_NET_25
        </div>
      </div>

      {/* Grid Mode Selectors */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 mb-8 bg-slate-950 p-2 rounded-xl border border-slate-800">
        {(Object.keys(SIMULATION_MODES) as TimeOfDay[]).map((modeKey) => {
          const modeObj = SIMULATION_MODES[modeKey];
          const isSelected = activeMode === modeKey;
          return (
            <button
              key={modeKey}
              id={`btn-sim-mode-${modeKey}`}
              onClick={() => triggerMode(modeKey)}
              className={`flex flex-col items-center justify-center p-3 rounded-lg text-xs font-medium transition-all duration-300 ${
                isSelected
                  ? modeKey === 'grid_outage'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/50 shadow-[0_0_15px_rgba(239,68,68,0.15)] bg-slate-900'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.15)] bg-slate-900'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/50 border border-transparent'
              }`}
            >
              {modeKey === 'sunrise' && <Sunrise className="h-5 w-5 mb-1" />}
              {modeKey === 'midday' && <Sun className="h-5 w-5 mb-1 text-amber-400 animate-spin-slow" />}
              {modeKey === 'evening' && <Sun className="h-5 w-5 mb-1 opacity-70 text-orange-400" />}
              {modeKey === 'night' && <Orbit className="h-5 w-5 mb-1 text-indigo-400" />}
              {modeKey === 'grid_outage' && <ShieldAlert className="h-5 w-5 mb-1 text-rose-400 animate-pulse" />}
              <span className="text-center font-semibold text-[11px] truncate w-full">
                {modeKey === 'grid_outage' ? 'Grid Cut' : modeObj.label.split(' (')[0]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Map Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* SVG/CSS Schematic - takes 7 columns */}
        <div className="lg:col-span-7 bg-slate-950/70 rounded-2xl p-4 md:p-6 border border-slate-800 relative min-h-[380px] flex flex-col justify-between shadow-inner">
          
          {/* Legend */}
          <div className="absolute top-3 left-4 flex gap-4 text-[10px] text-slate-400 font-mono">
            <span className="flex items-center gap-1">
              <span className="inline-block w-2.5 h-1 bg-amber-400 rounded"></span> Generates Power
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block w-2.5 h-1 bg-emerald-400 rounded"></span> Stores/Powers Home
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block w-2.5 h-1 bg-sky-400 rounded"></span> Grid Flow
            </span>
          </div>

          <div className="mt-8 relative w-full h-[260px] flex items-center justify-center">
            {/* Connection Flow Lines (SVG Backdrops with High-Fidelity Glow & Directions) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              {/* Box definitions or nodes:
                  Panels: Top Left (25% X, 25% Y)
                  Grid: Top Right (75% X, 25% Y)
                  Inverter: Center (50% X, 50% Y)
                  Battery: Bottom Left (25% X, 75% Y)
                  Home: Bottom Right (75% X, 75% Y)
              */}
              
              {/* Panels -> Inverter */}
              {current.panelOutput > 0 && (
                <path d="M 28% 30% L 50% 50%" stroke="#1e1b4b" strokeWidth="6" strokeLinecap="round" className="opacity-30 blur-[2px]" />
              )}
              <path 
                d="M 28% 30% L 50% 50%" 
                stroke="currentColor" 
                className={`transition-all duration-500 ease-in-out ${
                  current.panelOutput > 0 ? 'text-amber-500 stroke-[2.5px]' : 'text-slate-800'
                }`} 
                strokeWidth={current.panelOutput > 0 ? "2.5" : "1"}
                strokeDasharray={current.panelOutput > 0 ? "8 6" : "none"} 
              />
              {current.panelOutput > 0 && (
                <circle r="4" fill="#fbbf24" className="animate-pulse shadow-lg">
                  <animateMotion dur={getFlowAnimationSpeed(current.panelOutput)} repeatCount="indefinite" path="M 28% 30% L 50% 50%" />
                </circle>
              )}

              {/* Inverter <-> Battery */}
              {Math.abs(current.batteryFlow) > 0 && (
                <path d="M 50% 50% L 28% 70%" stroke="#022c22" strokeWidth="6" strokeLinecap="round" className="opacity-30 blur-[2px]" />
              )}
              <path 
                d="M 50% 50% L 28% 70%" 
                stroke="currentColor" 
                className={`transition-all duration-500 ease-in-out ${
                  current.batteryFlow !== 0 
                    ? current.batteryFlow > 0 
                      ? 'text-emerald-500' 
                      : 'text-orange-500'
                    : 'text-slate-800'
                }`} 
                strokeWidth={current.batteryFlow !== 0 ? "2.5" : "1"}
                strokeDasharray={current.batteryFlow !== 0 ? "8 6" : "none"} 
              />
              {current.batteryFlow > 0 && (
                <circle r="4" fill="#10b981">
                  <animateMotion dur={getFlowAnimationSpeed(current.batteryFlow)} repeatCount="indefinite" path="M 50% 50% L 28% 70%" />
                </circle>
              )}
              {current.batteryFlow < 0 && (
                <circle r="4" fill="#f97316">
                  <animateMotion dur={getFlowAnimationSpeed(current.batteryFlow)} repeatCount="indefinite" path="M 28% 70% L 50% 50%" />
                </circle>
              )}

              {/* Inverter -> Home */}
              {current.homeConsumption > 0 && (
                <path d="M 50% 50% L 72% 70%" stroke="#064e3b" strokeWidth="6" strokeLinecap="round" className="opacity-30 blur-[2px]" />
              )}
              <path 
                d="M 50% 50% L 72% 70%" 
                stroke="currentColor" 
                className={`transition-all duration-500 ease-in-out ${
                  current.homeConsumption > 0 ? 'text-teal-500' : 'text-slate-800'
                }`} 
                strokeWidth={current.homeConsumption > 0 ? "2.5" : "1"}
                strokeDasharray={current.homeConsumption > 0 ? "8 6" : "none"} 
              />
              {current.homeConsumption > 0 && (
                <circle r="4" fill="#14b8a6">
                  <animateMotion dur={getFlowAnimationSpeed(current.homeConsumption)} repeatCount="indefinite" path="M 50% 50% L 72% 70%" />
                </circle>
              )}

              {/* Inverter <-> Grid */}
              {activeMode !== 'grid_outage' && Math.abs(current.gridFlow) > 0 && (
                <path d="M 50% 50% L 72% 30%" stroke="#0c4a6e" strokeWidth="6" strokeLinecap="round" className="opacity-30 blur-[2px]" />
              )}
              <path 
                d="M 50% 50% L 72% 30%" 
                stroke="currentColor" 
                className={`transition-all duration-500 ease-in-out ${
                  activeMode === 'grid_outage'
                    ? 'text-rose-950/60'
                    : current.gridFlow !== 0 
                      ? current.gridFlow > 0 
                        ? 'text-sky-500' 
                        : 'text-orange-500'
                      : 'text-slate-800'
                }`} 
                strokeWidth={current.gridFlow !== 0 ? "2.5" : "1"}
                strokeDasharray={activeMode !== 'grid_outage' && current.gridFlow !== 0 ? "8 6" : "none"} 
              />
              {activeMode !== 'grid_outage' && current.gridFlow > 0 && (
                <circle r="4" fill="#0ea5e9">
                  <animateMotion dur={getFlowAnimationSpeed(current.gridFlow)} repeatCount="indefinite" path="M 50% 50% L 72% 30%" />
                </circle>
              )}
              {activeMode !== 'grid_outage' && current.gridFlow < 0 && (
                <circle r="4" fill="#f97316">
                  <animateMotion dur={getFlowAnimationSpeed(current.gridFlow)} repeatCount="indefinite" path="M 72% 30% L 50% 50%" />
                </circle>
              )}
            </svg>

            {/* REAL-TIME ENERGY TELEMETRY LABELS (Interactive HUD overlay simulating True Hybrid LCD Screen) */}
            
            {/* 1. Solar to Inverter Badge */}
            {current.panelOutput > 0 ? (
              <div className="absolute top-[28%] left-[23%] md:left-[25%] bg-amber-950/90 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full text-[9px] font-mono flex items-center gap-1 shadow-[0_0_10px_rgba(245,158,11,0.2)] animate-pulse z-10 select-none">
                <span className="text-[10px]">☀️</span>
                <span className="font-bold">PV ➔ INV</span>
                <span className="bg-amber-400 text-amber-950 text-[10px] font-black px-1.5 py-0.2 rounded-full leading-none">
                  {current.panelOutput} kW
                </span>
              </div>
            ) : (
              <div className="absolute top-[28%] left-[24%] bg-slate-900/95 border border-slate-800 text-slate-500 px-2 py-0.5 rounded-full text-[9px] font-mono z-10 select-none animate-pulse">
                <span>💤 Panels Off</span>
              </div>
            )}

            {/* 2. Inverter to/from Battery Badge */}
            {current.batteryFlow !== 0 ? (
              <div className={`absolute bottom-[28%] left-[23%] md:left-[25%] bg-slate-950/90 border px-2 py-0.5 rounded-full text-[9px] font-mono flex items-center gap-1 shadow-lg z-10 select-none ${
                current.batteryFlow > 0 
                  ? 'border-emerald-500/40 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.2)]' 
                  : 'border-orange-500/40 text-orange-300 shadow-[0_0_10px_rgba(249,115,22,0.2)]'
              }`}>
                <span>{current.batteryFlow > 0 ? '📥' : '📤'}</span>
                <span className="font-bold">{current.batteryFlow > 0 ? 'INV ➔ BAT' : 'BAT ➔ INV'}</span>
                <span className={`text-[10px] font-black px-1.5 py-0.2 rounded-full leading-none ${
                  current.batteryFlow > 0 
                    ? 'bg-emerald-500 text-emerald-950' 
                    : 'bg-orange-500 text-orange-950'
                }`}>
                  {Math.abs(current.batteryFlow)} kW
                </span>
              </div>
            ) : (
              <div className="absolute bottom-[28%] left-[24%] bg-slate-900/95 border border-slate-800 text-slate-500 px-2 py-0.5 rounded-full text-[9px] font-mono z-10 select-none">
                <span>🔋 Standby</span>
              </div>
            )}

            {/* 3. Inverter to Home Badge */}
            <div className="absolute bottom-[28%] right-[23%] md:right-[25%] bg-teal-950/90 text-teal-300 border border-teal-500/30 px-2 py-0.5 rounded-full text-[9px] font-mono flex items-center gap-1 shadow-[0_0_10px_rgba(20,184,166,0.2)] z-10 select-none">
              <span>🏠</span>
              <span className="font-bold">INV ➔ HOME</span>
              <span className="bg-teal-400 text-teal-950 text-[10px] font-black px-1.5 py-0.2 rounded-full leading-none">
                {current.homeConsumption} kW
              </span>
            </div>

            {/* 4. Inverter to/from Grid Badge */}
            {activeMode === 'grid_outage' ? (
              <div className="absolute top-[28%] right-[23%] md:right-[25%] bg-rose-950/90 text-rose-300 border border-rose-500/40 px-2 py-0.5 rounded-full text-[8.5px] font-mono flex items-center gap-1 shadow-md z-10 select-none animate-pulse">
                <span>🚨</span>
                <span className="font-extrabold uppercase text-rose-400">Isolated</span>
              </div>
            ) : current.gridFlow !== 0 ? (
              <div className={`absolute top-[28%] right-[23%] md:right-[25%] bg-slate-950/90 border px-2 py-0.5 rounded-full text-[9px] font-mono flex items-center gap-1 shadow-lg z-10 select-none ${
                current.gridFlow > 0 
                  ? 'border-sky-500/40 text-sky-300 shadow-[0_0_10px_rgba(14,165,233,0.2)]' 
                  : 'border-orange-500/40 text-orange-300 shadow-[0_0_10px_rgba(249,115,22,0.2)]'
              }`}>
                <span>{current.gridFlow > 0 ? '📤' : '📥'}</span>
                <span className="font-bold">{current.gridFlow > 0 ? 'INV ➔ GRID' : 'GRID ➔ INV'}</span>
                <span className={`text-[10px] font-black px-1.5 py-0.2 rounded-full leading-none ${
                  current.gridFlow > 0 
                    ? 'bg-sky-500 text-sky-950' 
                    : 'bg-orange-500 text-orange-950'
                }`}>
                  {Math.abs(current.gridFlow)} kW
                </span>
              </div>
            ) : (
              <div className="absolute top-[28%] right-[24%] bg-slate-900/95 border border-slate-800 text-slate-500 px-2 py-0.5 rounded-full text-[9px] font-mono z-10 select-none">
                <span>⚖️ Sync Rest</span>
              </div>
            )}

            {/* Nodes Layout */}
            
            {/* 1. Solar Array (Top-Left) */}
            <button
              onClick={() => setActiveNode('panels')}
              className={`absolute top-[10%] left-[10%] p-4 rounded-2xl flex flex-col items-center justify-center transition-all duration-300 border ${
                activeNode === 'panels'
                  ? 'bg-amber-950/40 border-amber-500 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.2)]'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <Sun className={`h-8 w-8 ${current.panelOutput > 0 ? 'text-amber-400 animate-pulse' : 'text-slate-600'}`} />
              <span className="text-[10px] uppercase tracking-wider font-mono mt-1 font-bold">Solar Array</span>
              <span className="text-xs font-bold text-white font-mono mt-0.5">
                {current.panelOutput} kW
              </span>
            </button>

            {/* 2. Smart Battery Backup (Bottom-Left) */}
            <button
              onClick={() => setActiveNode('battery')}
              className={`absolute bottom-[10%] left-[10%] p-4 rounded-2xl flex flex-col items-center justify-center transition-all duration-300 border ${
                activeNode === 'battery'
                  ? 'bg-emerald-950/40 border-emerald-500 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="relative">
                <Battery className={`h-8 w-8 ${current.batteryFlow !== 0 ? 'text-emerald-400' : 'text-slate-500'}`} />
                <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold text-white mt-1">
                  {current.batteryLevel}%
                </span>
              </div>
              <span className="text-[10px] uppercase tracking-wider font-mono mt-1 font-bold">LFP Battery</span>
              <span className="text-xs font-bold text-white font-mono mt-0.5">
                {current.batteryFlow > 0 ? `+${current.batteryFlow}` : current.batteryFlow} kW
              </span>
            </button>

            {/* 3. Smart Hybrid Inverter (Center) */}
            <button
              onClick={() => setActiveNode('inverter')}
              className={`absolute top-[37%] left-[41%] p-4.5 rounded-full flex flex-col items-center justify-center transition-all duration-300 border ${
                activeNode === 'inverter'
                  ? 'bg-amber-950/40 border-amber-500 text-amber-300 shadow-[0_0_18px_rgba(245,158,11,0.3)]'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:border-amber-500/50'
              }`}
            >
              <AryannaLogo size="26px" variant="icon-only" className="animate-spin-slow" />
              <span className="text-[9.5px] uppercase tracking-wider font-mono font-black mt-1 text-white">Inverter</span>
            </button>

            {/* 4. Smart Home Consumption (Bottom-Right) */}
            <button
              onClick={() => setActiveNode('home')}
              className={`absolute bottom-[10%] right-[10%] p-4 rounded-2xl flex flex-col items-center justify-center transition-all duration-300 border ${
                activeNode === 'home'
                  ? 'bg-teal-950/40 border-teal-500 text-teal-300 shadow-[0_0_15px_rgba(20,184,166,0.2)]'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <Home className="h-8 w-8 text-teal-400" />
              <span className="text-[10px] uppercase tracking-wider font-mono mt-1 font-bold">Your Home</span>
              <span className="text-xs font-bold text-white font-mono mt-0.5">
                {current.homeConsumption} kW
              </span>
            </button>

            {/* 5. Utility Power Grid (Top-Right) */}
            <button
              onClick={() => setActiveNode('grid')}
              className={`absolute top-[10%] right-[10%] p-4 rounded-2xl flex flex-col items-center justify-center transition-all duration-300 border ${
                activeNode === 'grid'
                  ? 'bg-sky-950/40 border-sky-500 text-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.2)]'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <Sparkles className={`h-8 w-8 ${current.gridFlow > 0 ? 'text-sky-300 animate-bounce' : current.gridFlow < 0 ? 'text-orange-400' : 'text-slate-600'}`} />
              <span className="text-[10px] uppercase tracking-wider font-mono mt-1 font-bold">Power Grid</span>
              <span className="text-xs font-bold text-white font-mono mt-0.5">
                {current.gridFlow > 0 ? `+${current.gridFlow}` : current.gridFlow} kW
              </span>
            </button>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 mt-2 flex items-start gap-2.5">
            <Info className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong className="text-white">Active State:</strong> {current.description}
            </p>
          </div>
        </div>

        {/* Selected Component Insights - takes 5 columns */}
        <div className="lg:col-span-12 xl:col-span-5 flex flex-col gap-5">
          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Orbit className="h-5 w-5 text-amber-400" /> System Integration Status
            </h3>

            <div className="space-y-3.5">
              <div className="flex justify-between items-center p-3 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-slate-400 text-xs flex items-center gap-2">
                  <Sun className="h-4 w-4 text-amber-400" /> Solar Generation Output
                </span>
                <span className="font-mono text-sm font-semibold text-amber-400">
                  {current.panelOutput} kW
                </span>
              </div>

              <div className="flex justify-between items-center p-3 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-slate-400 text-xs flex items-center gap-2">
                  <Home className="h-4 w-4 text-teal-400" /> Household Electricity load
                </span>
                <span className="font-mono text-sm font-semibold text-teal-300">
                  {current.homeConsumption} kW
                </span>
              </div>

              <div className="flex justify-between items-center p-3 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-slate-400 text-xs flex items-center gap-2">
                  <Battery className="h-4 w-4 text-emerald-400" /> Battery Storage Status
                </span>
                <div className="text-right">
                  <span className="font-mono text-sm font-semibold text-emerald-400 block">
                    {getPowerStateLabel(current.batteryFlow, 'battery')}
                  </span>
                  <span className="text-[10px] text-slate-400 block font-mono">
                    State of Charge: {current.batteryLevel}%
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center p-3 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-slate-400 text-xs flex items-center gap-2">
                  <Zap className="h-4 w-4 text-sky-400" /> Grid Sync Transfer
                </span>
                <span className={`font-mono text-sm font-semibold ${current.gridFlow >= 0 ? 'text-sky-400' : 'text-orange-400'}`}>
                  {getPowerStateLabel(current.gridFlow, 'grid')}
                </span>
              </div>
            </div>
          </div>

          {/* Component Deepdive Details */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNode || 'none'}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex-1 flex flex-col justify-between"
            >
              {activeNode === 'panels' && (
                <div>
                  <h4 className="text-sm uppercase tracking-wider font-mono text-amber-400 font-bold mb-1">Hardware Deep-Dive</h4>
                  <h3 className="text-lg font-semibold text-white mb-2">Premium N-Type Monocrystalline Arrays</h3>
                  <p className="text-slate-300 text-xs leading-relaxed mb-3">
                    Leveraging advanced N-Type TOPCon silicon chemistry, these panels boast an industry-leading 22.8% conversion efficiency rating. Unlike cheap older models, they perform brilliantly in low light or morning mist and degrade by only 0.4% annually, warrantied for 25 full years of continuous clean generation.
                  </p>
                  <ul className="text-[11px] text-slate-400 font-mono space-y-1">
                    <li>• Temperature Coeff: -0.30%/°C (High heat durability)</li>
                    <li>• Max Output Rating: Up to 445W per solar panel module</li>
                    <li>• Bypass Diodes: Fully immune to localized tree/leaf shade</li>
                  </ul>
                </div>
              )}

              {activeNode === 'battery' && (
                <div>
                  <h4 className="text-sm uppercase tracking-wider font-mono text-emerald-400 font-bold mb-1">Hardware Deep-Dive</h4>
                  <h3 className="text-lg font-semibold text-white mb-2">Lithium Iron Phosphate (LFP) Security</h3>
                  <p className="text-slate-300 text-xs leading-relaxed mb-3">
                    Our smart battery bank implements Lithium Iron Phosphate (LiFePO4) cell safe technology. LFP cells avoid cobalt, carry zero risk of thermal runaway, and comfortably manage over 6,000 charge cycles (lasting more than 15 years with clean daily charging and discharging).
                  </p>
                  <ul className="text-[11px] text-slate-400 font-mono space-y-1">
                    <li>• Single Bank Capacity: 13.5 kWh usable energy</li>
                    <li>• Peak Discharge Rate: 5.8 kW continuous power transfer</li>
                    <li>• Round-Trip Efficiency: 92.5% smart DC-to-AC routing</li>
                  </ul>
                </div>
              )}

              {activeNode === 'inverter' && (
                <div className="space-y-4">
                  {/* Physical Inverter Casing Visual Hardware Simulation */}
                  <div className="bg-gradient-to-b from-slate-100 to-slate-200 border-4 border-slate-700 rounded-2xl p-4 shadow-2xl text-slate-900 relative">
                    
                    {/* Metal brand header */}
                    <div className="flex justify-between items-center mb-2.5 pb-2 border-b border-slate-300">
                      <AryannaLogo size="18px" variant="full" />
                      <div className="text-[8px] font-mono font-bold text-slate-500 bg-slate-300 px-1.5 py-0.5 rounded uppercase tracking-wider">
                        Model: ARY-HYB-5K
                      </div>
                    </div>

                    {/* Glowing Retro Dot-Matrix LCD Screen */}
                    <div className="bg-[#0b1f13] text-[#2ebd6c] p-3 rounded-lg border-2 border-slate-400 shadow-[inset_0_2px_8px_rgba(0,0,0,0.8)] h-36 font-mono text-[9.5px] leading-relaxed flex flex-col justify-between relative overflow-hidden">
                      {/* Scanlines visual helper overlay */}
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#2ebd6c]/5 to-transparent pointer-events-none bg-[size:100%_4px]"></div>

                      {lcdScreen === 'status' && (
                        <>
                          <div className="flex justify-between border-b border-[#2ebd6c]/30 pb-1">
                            <span className="font-bold">SYSTEM TELESCOPE V2.1</span>
                            <span className="animate-pulse font-bold">{!dcSwitchOn ? '⚠️ HALTED' : activeMode === 'grid_outage' ? '⚡ EMERGENCY' : '🌐 NORMAL'}</span>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-x-3 mt-1.5">
                            <div>PV INPUT: <span className="font-black text-white">{dcSwitchOn ? '370.4 V' : '0.0 V'}</span></div>
                            <div>LINE FREQ: <span className="font-black text-white">{activeMode === 'grid_outage' ? '0.00 Hz' : '60.00 Hz'}</span></div>
                            <div>PV OUTPUT: <span className="font-black text-white">{current.panelOutput} kW</span></div>
                            <div>TEMP CORE: <span className="font-black text-white">{dcSwitchOn ? Number((34.2 + (current.panelOutput * 1.5)).toFixed(1)) : '29.5'} °C</span></div>
                            <div>GRID FEED: <span className="font-black text-white">{current.gridFlow > 0 ? `+${current.gridFlow}kW` : `${current.gridFlow}kW`}</span></div>
                            <div>BACKUP SOC: <span className="font-black text-white">{current.batteryLevel}%</span></div>
                          </div>

                          <div className="flex justify-between border-t border-[#2ebd6c]/20 pt-1 text-[8.5px] text-[#2ebd6c]/80 truncate">
                            <span>Sourcing: {(!dcSwitchOn) ? 'BAT + GRID' : activeMode === 'grid_outage' ? 'PV + BAT' : 'AUTO BI-DIRECT'}</span>
                            <span>Limit: {overclock}%</span>
                          </div>
                        </>
                      )}

                      {lcdScreen === 'self_test' && (
                        <div className="flex flex-col justify-between h-full">
                          <div className="flex justify-between border-b border-[#2ebd6c]/30 pb-1 font-bold">
                            <span>TELEMETRY DIAGNOSTICS</span>
                            <span className="animate-pulse">{selfTestProgress}%</span>
                          </div>
                          
                          <div className="my-2 space-y-1">
                            <div className="w-full bg-[#112d1c] h-2 rounded border border-[#2ebd6c]/30 overflow-hidden">
                              <div className="bg-[#2ebd6c] h-full transition-all duration-300" style={{ width: `${selfTestProgress}%` }}></div>
                            </div>
                            <p className="text-[10px] text-white italic font-bold">{selfTestMsg}</p>
                          </div>

                          <div className="text-[8.5px] text-[#2ebd6c]/60">
                            Press ESC button at any time to return.
                          </div>
                        </div>
                      )}

                      {lcdScreen === 'diagnostics' && (
                        <>
                          <div className="flex justify-between border-b border-[#2ebd6c]/30 pb-0.5">
                            <span className="font-bold">EFFICIENCY METRICS</span>
                            <span>LOG RES_15</span>
                          </div>
                          <div className="grid grid-cols-1 gap-0.5 mt-1 font-semibold">
                            <div>• Inverter Max MPPT: <span className="text-white">98.4% Ultra Efficient</span></div>
                            <div>• Harmonic Distortion (THD): <span className="text-white">&lt; 1.8% Pure Sine</span></div>
                            <div>• DC-to-AC Safety Ratio: <span className="text-white">1.15 Nominal</span></div>
                            <div>• Ground Leakage Monitor: <span className="text-white">0.12 mA (Safe)</span></div>
                            <div>• Relay Sync Response: <span className="text-white">&lt; 12ms Relay response</span></div>
                          </div>
                        </>
                      )}

                      {lcdScreen === 'specs' && (
                        <>
                          <div className="flex justify-between border-b border-[#2ebd6c]/30 pb-0.5">
                            <span className="font-bold">CERTIFIED INSTALLATION LABELS</span>
                            <span>ARYANNA</span>
                          </div>
                          <div className="grid grid-cols-1 gap-0.5 mt-1 text-[9px]">
                            <div>Installer: <span className="text-white font-bold">Aryanna Solar Cavite Crew</span></div>
                            <div>Compliant: <span className="text-white font-bold">PEC 2026 Code SEC-441</span></div>
                            <div>Rating: <span className="text-white font-bold">IP65 (Outdoor Waterproof)</span></div>
                            <div>Protections: <span className="text-white font-bold">Type II Surge Arresters, OCPD</span></div>
                            <div>Certified Lead: <span className="text-white font-bold">RRE Professional Engineers</span></div>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Status indicator LEDs */}
                    <div className="flex gap-4 justify-center my-3 text-[9px] font-mono font-bold text-slate-700 bg-slate-200/60 p-1.5 rounded-lg border border-slate-300">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_6px_rgba(16,185,129,0.8)]"></span>
                        <span>NORMAL</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${dcSwitchOn && activeMode !== 'grid_outage' ? 'bg-amber-400 animate-pulse shadow-[0_0_6px_rgba(245,158,11,0.6)]' : 'bg-slate-400'}`}></span>
                        <span>SYNC</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${(!dcSwitchOn || activeMode === 'grid_outage') ? 'bg-rose-500 animate-ping shadow-[0_0_8px_rgba(239,68,68,1)]' : 'bg-slate-400'}`}></span>
                        <span className={(!dcSwitchOn || activeMode === 'grid_outage') ? 'text-rose-600 font-extrabold animate-pulse' : ''}>ALARM</span>
                      </div>
                    </div>

                    {/* Retro Clicky UI Control Keys - ESC, ▲, ▼, ENTER */}
                    <div className="grid grid-cols-4 gap-2 mb-4">
                      
                      {/* ESC Button */}
                      <button
                        onClick={() => setLcdScreen('status')}
                        className="py-1 px-2 rounded bg-gradient-to-b from-slate-300 to-slate-400 hover:from-slate-400 hover:to-slate-500 text-slate-800 text-[9px] font-bold font-mono border border-slate-500 active:translate-y-0.5 shadow-sm active:shadow-inner cursor-pointer"
                        title="Return to status homepage"
                      >
                        ESC
                      </button>

                      {/* Boost Up Button */}
                      <button
                        onClick={() => {
                          setLcdScreen('status');
                          setOverclock(prev => Math.min(120, prev + 5));
                        }}
                        disabled={!dcSwitchOn}
                        className="py-1 px-2 rounded bg-gradient-to-b from-slate-300 to-slate-400 hover:from-slate-400 hover:to-slate-500 text-slate-800 text-[9px] font-bold font-mono border border-slate-500 active:translate-y-0.5 shadow-sm active:shadow-inner disabled:opacity-50 cursor-pointer flex items-center justify-center gap-0.5"
                        title="Increase simulated MPPT throughput voltage capacity"
                      >
                        ▲ BOOST
                      </button>

                      {/* Reduce Down Button */}
                      <button
                        onClick={() => {
                          setLcdScreen('status');
                          setOverclock(prev => Math.max(50, prev - 5));
                        }}
                        disabled={!dcSwitchOn}
                        className="py-1 px-2 rounded bg-gradient-to-b from-slate-300 to-slate-400 hover:from-slate-400 hover:to-slate-500 text-slate-800 text-[9px] font-bold font-mono border border-slate-500 active:translate-y-0.5 shadow-sm active:shadow-inner disabled:opacity-50 cursor-pointer flex items-center justify-center gap-0.5"
                        title="Decrease simulated power output limit"
                      >
                        ▼ LIMIT
                      </button>

                      {/* Diagnostics self-test button */}
                      <button
                        onClick={runSelfTest}
                        className="py-1 px-2 rounded bg-gradient-to-b from-[#2ebd6c]/80 to-[#1b8045]/80 hover:from-[#2ebd6c] hover:to-[#1b8045] text-white text-[9px] font-black font-mono border border-[#1b8045] active:translate-y-0.5 shadow-sm active:shadow-inner cursor-pointer"
                        title="Initiate internal relay sync diagnostics"
                      >
                        ENTER
                      </button>
                    </div>

                    {/* Secondary layout tags */}
                    <div className="grid grid-cols-2 gap-2 mb-3 text-[9px] font-mono">
                      <button 
                        onClick={() => setLcdScreen('diagnostics')} 
                        className={`p-1.5 rounded border text-center transition-all ${lcdScreen === 'diagnostics' ? 'bg-brand-blue-dark text-white border-brand-blue-dark' : 'bg-slate-200 text-slate-700 hover:bg-slate-350'}`}
                      >
                        Diagnostics Log
                      </button>
                      <button 
                        onClick={() => setLcdScreen('specs')} 
                        className={`p-1.5 rounded border text-center transition-all ${lcdScreen === 'specs' ? 'bg-brand-blue-dark text-white border-brand-blue-dark' : 'bg-slate-200 text-slate-700 hover:bg-slate-350'}`}
                      >
                        Engineer Specs
                      </button>
                    </div>

                    {/* Heavy-Duty DC Rotary Isolator Switch Dial */}
                    <div className="mt-4 pt-3.5 border-t border-slate-300 flex items-center justify-between">
                      <div className="space-y-0.5">
                        <span className="text-[10px] font-black text-slate-800 uppercase tracking-wide block">Rotary DC Isolator Switch</span>
                        <span className="text-[9px] text-slate-500 block leading-tight">Licensed safety cutoff breaker</span>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setDcSwitchOn(!dcSwitchOn)}
                          className={`relative w-12 h-12 rounded-full border-4 border-slate-700 bg-gradient-to-r from-slate-300 to-slate-400 shadow-lg cursor-pointer transition-transform duration-500 flex items-center justify-center`}
                          style={{ transform: `rotate(${dcSwitchOn ? 0 : -90}deg)` }}
                        >
                          {/* Radial indicator bar representing physical pointer */}
                          <div className="absolute top-0 w-1.5 h-6 bg-red-600 rounded-md"></div>
                          <div className="absolute top-4 w-4 h-4 rounded-full bg-slate-800 text-white font-mono text-[8px] flex items-center justify-center select-none font-bold">
                            I
                          </div>
                        </button>
                        
                        <div className="flex flex-col text-[10px] font-mono leading-tight font-black">
                          <span className={`${dcSwitchOn ? 'text-emerald-600' : 'text-slate-400'}`}>ON</span>
                          <span className={`${!dcSwitchOn ? 'text-red-600 animate-pulse' : 'text-slate-400'}`}>OFF</span>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {activeNode === 'grid' && (
                <div>
                  <h4 className="text-sm uppercase tracking-wider font-mono text-sky-400 font-bold mb-1">System Integration</h4>
                  <h3 className="text-lg font-semibold text-white mb-2">Two-Way Net Energy Metering (NEM 3.0)</h3>
                  <p className="text-slate-300 text-xs leading-relaxed mb-3">
                    Your dynamic grid connection imports power during dark hours, but actively sends energy back when your roof produces a surplus. With localized Net Energy Metering systems, your electric utility buys this excess AC directly from you to balance out your nighttime intake charges.
                  </p>
                  <ul className="text-[11px] text-slate-400 font-mono space-y-1">
                    <li>• Net Meter Credit: Earn energy credits for surplus exports</li>
                    <li>• Multi-Tier Off Peak: Program battery to sell during high peak tiers</li>
                    <li>• Zero Sync Delay: Transitions dynamically in under 12 milliseconds</li>
                  </ul>
                </div>
              )}

              {activeNode === 'home' && (
                <div>
                  <h4 className="text-sm uppercase tracking-wider font-mono text-teal-400 font-bold mb-1">Household Integration</h4>
                  <h3 className="text-lg font-semibold text-white mb-2">Clean AC Household Distribution</h3>
                  <p className="text-slate-300 text-xs leading-relaxed mb-3">
                    Your luxury appliances, home HVAC systems, lighting arrays, and EV chargers are powered by pure, continuous electrical sine waves. The smart management console continuously shifts power sourcing (Solar, Battery, or grid) dynamically to prioritize zero carbon and zero bill expenses.
                  </p>
                  <ul className="text-[11px] text-slate-400 font-mono space-y-1">
                    <li>• Average Home Load: 0.8 kW idle, up to 10.5 kW peak HVAC draw</li>
                    <li>• EV Intelligent Charger: Syncs to charge EV only during peak solar</li>
                    <li>• Panel Health Monitor: Live app reports exact room load parameters</li>
                  </ul>
                </div>
              )}

              <div className="mt-4 pt-3 border-t border-slate-900 flex justify-between items-center">
                <span className="text-[10px] text-slate-500 font-mono">Click any component icon on the layout map to inspect details</span>
                <button
                  onClick={() => {
                    const nodes: ('panels'|'battery'|'inverter'|'grid'|'home')[] = ['panels', 'battery', 'inverter', 'grid', 'home'];
                    const next = nodes[(nodes.indexOf(activeNode || 'panels') + 1) % nodes.length];
                    setActiveNode(next);
                  }}
                  className="text-[11px] text-amber-400 font-semibold hover:underline"
                >
                  Next Node &rarr;
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        
      </div>
    </div>
  );
}
