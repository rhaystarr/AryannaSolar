import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sun, Battery, Hammer, BookOpen, UserCheck, Phone, MapPin, Mail, 
  Sparkles, Award, ShieldAlert, Heart, HelpCircle, CheckCircle2, Navigation, MessageSquare
} from 'lucide-react';
import SolarSimulator from './components/SolarSimulator';
import SavingsCalculator from './components/SavingsCalculator';
import ProductCatalog from './components/ProductCatalog';
import ScheduleConsultation from './components/ScheduleConsultation';
import AryannaLogo from './components/AryannaLogo';
import SolarFaq from './components/SolarFaq';

type NavTabType = 'home' | 'packages' | 'why_us' | 'contact';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTabType>('home');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate storage persistence
    const inquiries = JSON.parse(localStorage.getItem('aryanna_solar_inquiries') || '[]');
    const newInquiry = {
      id: `ARY-${Math.floor(1000 + Math.random() * 9000)}`,
      name: contactName,
      phone: contactPhone,
      email: contactEmail,
      message: contactMessage,
      date: new Date().toLocaleDateString()
    };
    localStorage.setItem('aryanna_solar_inquiries', JSON.stringify([newInquiry, ...inquiries]));

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      // Redirect to facebook page
      window.open('https://www.facebook.com/aryannasolar', '_blank', 'noopener,noreferrer');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-brand-blue-dark text-slate-100 font-sans selection:bg-brand-gold/30 selection:text-white">
      
      {/* Primary Header with required tabs: Home, Packages, Why Us, and Contact */}
      <header className="sticky top-0 z-40 bg-brand-blue-dark/95 backdrop-blur-md border-b border-brand-blue-light/30 px-4 lg:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          
          {/* Logo Brand Block based on the user's logo */}
          <AryannaLogo size="40px" />

          {/* Clean Menu Navigation Bar */}
          <nav className="flex flex-wrap gap-1.5 md:gap-3 bg-brand-blue p-1 rounded-xl border border-brand-blue-light/50 shrink-0">
            {[
              { id: 'home', label: 'Home' },
              { id: 'packages', label: 'Packages' },
              { id: 'why_us', label: 'Why Choose Us' },
              { id: 'contact', label: 'Contact Us' }
            ].map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`nav-link-${tab.id}`}
                  onClick={() => {
                    setActiveTab(tab.id as NavTabType);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`px-4 py-2 rounded-lg text-xs font-black tracking-wide transition-all ${
                    isSelected
                      ? 'bg-brand-gold text-brand-blue-dark font-extrabold shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-brand-blue-light/35'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content Areas with smooth page transition */}
      <main className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.22 }}
          >
            
            {/* ======= HOME TAB ======= */}
            {activeTab === 'home' && (
              <div className="space-y-12">
                
                {/* Hero section */}
                <section className="relative overflow-hidden bg-brand-blue rounded-3xl p-8 md:p-12 border border-brand-blue-light/35 shadow-2xl">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-gold/10 via-brand-blue to-brand-blue-dark pointer-events-none"></div>
                  
                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-7 space-y-6">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-gold/10 text-brand-gold border border-brand-gold/20 font-mono">
                        <Sparkles className="h-3.5 w-3.5" /> Certified RRE Installer - Gawang Hindi Tinipid!
                      </span>
                      <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
                        Powering Homes,<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-yellow-200 to-white">
                          Brightening Futures.
                        </span>
                      </h2>
                      <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-xl">
                        Protect your Cavite home from high utility tariffs, provide independent security during grid brownouts, and export midday net electricity directly back to Meralco with our premium solar structures.
                      </p>

                      {/* Micro specs of trust */}
                      <div className="grid grid-cols-3 gap-3 max-w-lg text-left pt-2">
                        <div className="p-3 bg-brand-blue-dark/50 border border-brand-blue-light/20 rounded-xl">
                          <span className="text-lg md:text-xl font-bold font-mono text-brand-gold block pb-0.5">22.8%</span>
                          <span className="text-[9px] text-slate-300 uppercase font-mono block">TOPCon Efficiency</span>
                        </div>
                        <div className="p-3 bg-brand-blue-dark/50 border border-brand-blue-light/20 rounded-xl">
                          <span className="text-lg md:text-xl font-bold font-mono text-brand-gold block pb-0.5">PE Cert</span>
                          <span className="text-[9px] text-slate-300 uppercase font-mono block">Licensed Engineering</span>
                        </div>
                        <div className="p-3 bg-brand-blue-dark/50 border border-brand-blue-light/20 rounded-xl">
                          <span className="text-lg md:text-xl font-bold font-mono text-brand-gold block pb-0.5">₱0 DP</span>
                          <span className="text-[9px] text-slate-300 uppercase font-mono block">Deferred Financing</span>
                        </div>
                      </div>

                      <div className="flex gap-3 pt-2">
                        <button
                          onClick={() => setActiveTab('packages')}
                          className="px-6 py-3 bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-black rounded-xl text-xs tracking-wider transition-all hover:scale-103"
                        >
                          Explore Solar Packages
                        </button>
                        <button
                          onClick={() => setActiveTab('contact')}
                          className="px-6 py-3 bg-brand-blue-dark hover:bg-brand-blue-dark/85 text-white border border-brand-blue-light/30 font-black rounded-xl text-xs tracking-wider transition-all"
                        >
                          Schedule Site Consult
                        </button>
                      </div>
                    </div>

                    {/* Hero Showcase Image representing professional installers at work */}
                    <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-brand-blue-light/35 relative group shadow-xl">
                      <img 
                        src="/src/assets/images/solar_installer_work_1780480408436.png" 
                        alt="Aryanna Solar Rooftop Installer at work"
                        referrerPolicy="no-referrer"
                        className="w-full h-72 md:h-80 object-cover group-hover:scale-105 transition-transform duration-500" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-dark via-transparent to-transparent flex flex-col justify-end p-5">
                        <div className="bg-brand-gold text-brand-blue-dark font-mono text-[9px] font-black uppercase px-2 py-0.5 rounded-md w-max mb-1 font-bold">
                          Live Rooftop Service
                        </div>
                        <h3 className="text-sm font-black text-white leading-tight">Professional Rooftop Installation Services</h3>
                        <p className="text-[10px] text-slate-300 mt-0.5 leading-relaxed">Licensed electrical engineering compliance, robust wind-load calculations, and neat cable integration. Gawang Hindi Tinipid!</p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* 24h Simulator Widget to exhibit professional competence */}
                <SolarSimulator />

                {/* Grid of core features and certifications */}
                <section className="bg-brand-blue/35 border border-brand-blue-light/20 rounded-2xl p-6 lg:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-4 bg-brand-blue/10 border border-brand-blue-light/10 rounded-xl space-y-3">
                    <div className="p-2.5 bg-brand-blue text-brand-gold rounded-xl inline-block border border-brand-blue-light/35">
                      <Award className="h-6 w-6" />
                    </div>
                    <h4 className="text-base font-bold text-white uppercase tracking-wide">Professional Engineering</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Every installation structure undergoes wind vector and mechanical roof calculations by licensed electrical engineers to ensure 30+ year pristine utility.
                    </p>
                  </div>

                  <div className="p-4 bg-brand-blue/10 border border-brand-blue-light/10 rounded-xl space-y-3">
                    <div className="p-2.5 bg-brand-blue text-brand-gold rounded-xl inline-block border border-brand-blue-light/35">
                      <Battery className="h-6 w-6" />
                    </div>
                    <h4 className="text-base font-bold text-white uppercase tracking-wide">LFP Safe Batteries</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      We utilize Cobalt-Free Lithium Iron Phosphate (LiFePO4) solar storage banks immune to thermal runaway with extreme longevity up to 15+ operational years.
                    </p>
                  </div>

                  <div className="p-4 bg-brand-blue/10 border border-brand-blue-light/10 rounded-xl space-y-3">
                    <div className="p-2.5 bg-brand-blue text-brand-gold rounded-xl inline-block border border-brand-blue-light/35">
                      <UserCheck className="h-6 w-6" />
                    </div>
                    <h4 className="text-base font-bold text-white uppercase tracking-wide">Net Metering Integration</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Elegantly sell your surplus noon energy back to the public utility grid (Meralco) automatically offseting evening grid utilization rates to near zero.
                    </p>
                  </div>
                </section>

              </div>
            )}

            {/* ======= PACKAGES TAB ======= */}
            {activeTab === 'packages' && (
              <div className="space-y-10">
                
                {/* Renders our beautiful, PHP Filipinized packages system */}
                <ProductCatalog />
                
                {/* Embedded quick calculator section explicitly here to encourage computation */}
                <div className="border border-brand-blue-light/40 rounded-2xl overflow-hidden p-0.5 bg-gradient-to-r from-brand-gold/40 to-brand-blue-light/20">
                  <SavingsCalculator />
                </div>

              </div>
            )}

            {/* ======= WHY US TAB ======= */}
            {activeTab === 'why_us' && (
              <div className="space-y-12 max-w-5xl mx-auto">
                
                {/* Company profile & description */}
                <section className="bg-brand-blue border border-brand-blue-light/35 rounded-3xl p-6 md:p-8 lg:p-10 shadow-xl">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    <div className="md:col-span-7 space-y-4">
                      <span className="text-[10px] uppercase font-mono tracking-widest text-brand-gold font-black">Who We Are</span>
                      <h2 className="text-2xl md:text-3.5xl font-black text-white">Aryanna Solar Company Profile</h2>
                      <p className="text-slate-200 text-xs md:text-sm leading-relaxed">
                        Aryanna Solar is a duly registered and professional residential and commercial solar PV engineering installer. Based in <strong>Cavite City</strong>, we cater to homeowners across Southern Luzon and nearby regions, bringing efficient, long-term, and cost-effective renewable setups.
                      </p>
                      <p className="text-slate-300 text-xs leading-relaxed">
                        Our installations strictly follow local electrical engineering codes and standard net-metering metrics. We differentiate our workmanship through a solemn commitment: <strong>&quot;Gawang Hindi Tinipid!&quot;</strong> — we only deploy certified premium materials and heavily built structural railings to withstand coastal Cavite wind vector conditions.
                      </p>
                    </div>

                    {/* Logo Emblem or badge */}
                    <div className="md:col-span-5 bg-brand-blue-dark/50 border border-brand-blue-light/30 rounded-2xl p-6 text-center space-y-4 shadow-inner">
                      <div className="w-16 h-16 bg-brand-gold text-brand-blue flex items-center justify-center rounded-full mx-auto shadow-md">
                        <Sun className="h-10 w-10 fill-brand-blue" />
                      </div>
                      <div>
                        <h4 className="text-lg font-black text-white">Aryanna Solar PV</h4>
                        <p className="text-[10px] text-slate-400 font-mono">EST. CAVITE, PH</p>
                      </div>
                      <p className="text-xs text-slate-300 leading-normal italic">
                        &quot;Ang tunay na husay ng solar ay nagsisimula sa matapat na pag-gawa at matitibay na materyales.&quot;
                      </p>
                    </div>
                  </div>
                </section>

                {/* Training Completion Certificate Block Recreating Mayatech Certified credentials */}
                <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-2xl">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/10 rounded-full blur-2xl pointer-events-none"></div>
                  
                  <div className="flex flex-col lg:flex-row gap-8 items-center">
                    
                    {/* Visual Certificate Reproduction (Beautiful CSS layout!) */}
                    <div className="w-full lg:w-[480px] shrink-0 bg-white text-slate-900 rounded-xl p-5 md:p-6 border-4 border-slate-900 shadow-xl relative font-serif">
                      
                      {/* Certificate gold boarder accent */}
                      <div className="absolute inset-2 border border-brand-gold-dark/40 pointer-events-none"></div>
                      
                      {/* Logo and header */}
                      <div className="text-center space-y-1.5 relative z-10">
                        <div className="flex justify-center items-center gap-1">
                          <span className="font-sans font-extrabold text-[12px] tracking-widest text-slate-950 uppercase">MAYATECH</span>
                        </div>
                        <p className="font-sans text-[7px] uppercase tracking-widest text-slate-500 font-bold">SOLAR PV TRAINING CENTER</p>
                        
                        <h3 className="font-sans text-2xl font-bold tracking-tight text-brand-blue italic mt-2">Certificate</h3>
                        <p className="text-[7px] uppercase tracking-wider text-slate-500 font-bold">OF COMPLETION</p>
                        <p className="text-[6px] italic text-slate-400">the following award is given to</p>
                      </div>

                      {/* Recipient name */}
                      <div className="text-center my-4 relative z-10">
                        <h4 className="text-xl font-bold italic border-b border-slate-350 pb-1 inline-block px-8 tracking-wide font-sans text-slate-900">
                          Ryan Christian Diaz
                        </h4>
                        <p className="text-[6.5px] text-slate-500 mt-2 font-sans leading-normal">
                          has successfully completed the
                        </p>
                        <h5 className="text-[10px] font-black text-brand-blue uppercase mt-1 tracking-tight font-sans">
                          &quot;2-day Live Online Solar PV Installation Training&quot;
                        </h5>
                        <p className="text-[6.5px] text-slate-500 font-sans mt-0.5 leading-relaxed">
                          Focusing on depth knowledge and best practices in:
                        </p>
                        <p className="text-[9.5px] font-bold text-slate-950 font-sans mt-0.5">
                          &quot;Roof Solar PV Installation&quot;
                        </p>
                        <p className="text-[6.5px] text-slate-450 mt-1 font-sans font-semibold">Awarded this at 31st of May 2026.</p>
                      </div>

                      {/* Signature areas */}
                      <div className="flex justify-between items-end mt-4 pt-4 border-t border-slate-100 font-sans text-[6px]">
                        <div className="text-center space-y-0.5">
                          <span className="font-bold block text-slate-900">ENGR. MELKEE OCRAY, ECE, ECT, MBA</span>
                          <span className="text-slate-450 block">CEO / TECHNICAL SPEAKER</span>
                        </div>
                        <div className="text-center space-y-0.5">
                          <span className="font-bold block text-slate-900">ANDREA GAGARIN</span>
                          <span className="text-slate-450 block">MAYATECH ADMIN</span>
                        </div>
                      </div>

                    </div>

                    <div className="space-y-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                        <Award className="h-3.5 w-3.5" /> Certified RRE Installer
                      </span>
                      <h3 className="text-2xl font-black text-white">Mayatech Certified Systems</h3>
                      <p className="text-slate-300 text-xs leading-relaxed">
                        Our head systems installer, <strong>Ryan Christian Diaz</strong>, is professionally trained and certified under the meticulous <strong>Mayatech Solar PV Training Center</strong> certification scheme. 
                      </p>
                      <p className="text-slate-350 text-xs leading-relaxed">
                        This certification guarantees that all residential solar systems on metal rooftops, composite sheets, or concrete clay tiles carry absolute electrical compliance, zero short-circuit risks, optimal structural anchoring, and strict compliance with the Philippine Electrical Code (PEC).
                      </p>
                      <ul className="text-xs space-y-1.5 text-slate-400 font-mono">
                        <li className="flex items-center gap-1.5">• Certificate issued on: <strong>May 31, 2026</strong></li>
                        <li className="flex items-center gap-1.5">• Approved Scope: <strong>Roof Solar PV Installation</strong></li>
                        <li className="flex items-center gap-1.5">• Verified Authority: <strong>Mayatech Admin (Engr. Melkee Ocray)</strong></li>
                      </ul>
                    </div>

                  </div>
                </section>

                {/* Google and Installation Photos Showcase */}
                <section className="space-y-6">
                  <div className="text-center">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-brand-gold font-bold">Real setups</span>
                    <h3 className="text-2xl font-black text-white mt-1">Our Solar Installations Portfolio</h3>
                    <p className="text-slate-400 text-xs max-w-md mx-auto mt-1">
                      Check out the technical execution and details of actual Aryanna Solar rooftops and wall storage systems.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    
                    {/* Photo 1: Active Installer Rooftop */}
                    <div className="bg-brand-blue border border-brand-blue-light/35 rounded-2xl overflow-hidden group shadow-lg flex flex-col justify-between">
                      <div className="h-48 overflow-hidden relative bg-slate-950">
                        <img
                          src="/src/assets/images/solar_installer_work_1780480408436.png"
                          alt="Aryanna Rooftop Workmanship"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                        />
                      </div>
                      <div className="p-4 space-y-1">
                        <span className="text-[9px] uppercase font-mono text-brand-gold font-bold">Rooftop Setup</span>
                        <h4 className="text-sm font-black text-white">Active Ridge Workmanship</h4>
                        <p className="text-[11px] text-slate-300 leading-normal">
                          Securing premium mechanical mounting structures explicitly designed to repel Cavite sea breezes and wind vectors up to 250km/h.
                        </p>
                      </div>
                    </div>

                    {/* Photo 2: Certified Team & Setup */}
                    <div className="bg-brand-blue border border-brand-blue-light/35 rounded-2xl overflow-hidden group shadow-lg flex flex-col justify-between">
                      <div className="h-48 overflow-hidden relative bg-slate-950">
                        <img
                          src="/src/assets/images/solar_team_proud_1780480428254.png"
                          alt="Aryanna Solar Installer Team"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                        />
                      </div>
                      <div className="p-4 space-y-1">
                        <span className="text-[9px] uppercase font-mono text-brand-gold font-bold">Our Certified Team</span>
                        <h4 className="text-sm font-black text-white">Turnkey Inverter & BMS Wiring</h4>
                        <p className="text-[11px] text-slate-300 leading-normal">
                          Our neat, local-engineer certified installation layout highlighting clean PVC conduit routing, smart hybrid inverters, and LFP solar battery banks.
                        </p>
                      </div>
                    </div>

                    {/* Photo 3: Solar Setup Roof */}
                    <div className="bg-brand-blue border border-brand-blue-light/35 rounded-2xl overflow-hidden group shadow-lg flex flex-col justify-between">
                      <div className="h-48 overflow-hidden relative bg-slate-950">
                        <img
                          src="/src/assets/images/solar_setup_cavite_1780479618684.png"
                          alt="Aryanna Solar Cavite Rooftop Installation"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                        />
                      </div>
                      <div className="p-4 space-y-1">
                        <span className="text-[9px] uppercase font-mono text-brand-gold font-bold">Completed Roof</span>
                        <h4 className="text-sm font-black text-white">630W JA Solar Array</h4>
                        <p className="text-[11px] text-slate-300 leading-normal">
                          Rooftop array alignment matching flawless conversion efficiency. Built with premium materials to ensure zero water leaks or roof wear.
                        </p>
                      </div>
                    </div>

                    {/* Photo 4: Battery setup */}
                    <div className="bg-brand-blue border border-brand-blue-light/35 rounded-2xl overflow-hidden group shadow-lg flex flex-col justify-between">
                      <div className="h-48 overflow-hidden relative bg-slate-950">
                        <img
                          src="/src/assets/images/mpower_battery_wall_1780479638988.png"
                          alt="MPower Battery Wall Storage Installation"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                        />
                      </div>
                      <div className="p-4 space-y-1">
                        <span className="text-[9px] uppercase font-mono text-brand-gold font-bold">LFP Modular Storage</span>
                        <h4 className="text-sm font-black text-white">Emergency Backup Wall</h4>
                        <p className="text-[11px] text-slate-300 leading-normal">
                          Modular energy vault with rapid automatic grid isolation, protecting your households during brownouts.
                        </p>
                      </div>
                    </div>

                  </div>
                </section>

                {/* Frequently Asked Questions & Mythbusters Accordion Section */}
                <section className="bg-[#0f1d35] border border-brand-blue-light/20 rounded-3xl p-6 md:p-8 lg:p-10 shadow-2xl">
                  <SolarFaq />
                </section>

                {/* Philippine Meralco ROI Savings Calculator included in 'Why Us' for cohesive computation */}
                <section className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xl text-slate-800">
                  <SavingsCalculator />
                </section>

              </div>
            )}

            {/* ======= CONTACT TAB ======= */}
            {activeTab === 'contact' && (
              <div className="space-y-12 max-w-5xl mx-auto">
                
                {/* Contact grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Column contact form */}
                  <div className="lg:col-span-7 bg-brand-blue border border-brand-blue-light/35 rounded-3xl p-6 md:p-8 shadow-xl">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-brand-gold font-bold">Inquire Directly</span>
                    <h3 className="text-2xl font-black text-white mt-1.5">Aryanna Solar Inquiry Form</h3>
                    <p className="text-slate-300 text-xs mt-1 leading-relaxed mb-6">
                      Have a Meralco bill you want to offset? Fill up this short coordinate questionnaire. Upon submission, you will be redirected to our official <strong>Facebook Messenger Page</strong> to begin custom 3D roof planning!
                    </p>

                    {submitSuccess ? (
                      <div className="bg-slate-900/60 border border-brand-gold/30 p-6 rounded-2xl text-center space-y-4">
                        <div className="w-12 h-12 bg-brand-gold text-brand-blue flex items-center justify-center rounded-full mx-auto">
                          <CheckCircle2 className="h-7 w-7" />
                        </div>
                        <h4 className="text-lg font-bold text-white">Inquiry Pipeline Opened!</h4>
                        <p className="text-xs text-slate-300 leading-relaxed max-w-md mx-auto">
                          Your profile details were stored locally. We are now opening our official Aryanna Solar Facebook page where our engineers can match your inquiry details!
                        </p>
                        <a
                          href="https://www.facebook.com/aryannasolar"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-2.5 bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-black rounded-lg text-xs tracking-wider inline-flex items-center gap-1.5 transition-transform hover:scale-103"
                        >
                          <MessageSquare className="h-4 w-4" /> Go to Facebook Messenger Now
                        </a>
                      </div>
                    ) : (
                      <form onSubmit={handleContactSubmit} className="space-y-4 text-xs">
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="text-[10.5px] font-bold text-slate-350 block mb-1">Full Name</label>
                            <input
                              type="text"
                              required
                              placeholder="Juan Dela Cruz"
                              value={contactName}
                              onChange={(e) => setContactName(e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-lg bg-brand-blue-dark border border-brand-blue-light/40 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-brand-gold text-xs"
                            />
                          </div>

                          <div>
                            <label className="text-[10.5px] font-bold text-slate-350 block mb-1">Contact Phone Number</label>
                            <input
                              type="tel"
                              required
                              placeholder="09279854978"
                              value={contactPhone}
                              onChange={(e) => setContactPhone(e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-lg bg-brand-blue-dark border border-brand-blue-light/40 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-brand-gold text-xs"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-[10.5px] font-bold text-slate-350 block mb-1">Email Address</label>
                          <input
                            type="email"
                            required
                            placeholder="ryanchristiandiaz1997@gmail.com"
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-lg bg-brand-blue-dark border border-brand-blue-light/40 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-brand-gold text-xs"
                          />
                        </div>

                        <div>
                          <label className="text-[10.5px] font-bold text-slate-350 block mb-1">Your Detailed Address</label>
                          <input
                            type="text"
                            required
                            placeholder="Brgy 14 Loro, Cavite City"
                            className="w-full px-3.5 py-2.5 rounded-lg bg-brand-blue-dark border border-brand-blue-light/40 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-brand-gold text-xs"
                          />
                        </div>

                        <div>
                          <label className="text-[10.5px] font-bold text-slate-350 block mb-1">Message or Average Monthly Electric Bill (e.g. ₱4,500/mo)</label>
                          <textarea
                            rows={3}
                            placeholder="Can we request a custom site quote for a daytime aircon and refrigerator load?"
                            value={contactMessage}
                            onChange={(e) => setContactMessage(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-lg bg-brand-blue-dark border border-brand-blue-light/40 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-brand-gold text-xs resize-none"
                          />
                        </div>

                        <button
                          id="btn-form-facebook-submit"
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full py-3 bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-black rounded-xl hover:scale-102 transition-all cursor-pointer flex items-center justify-center gap-2 text-xs uppercase tracking-wider"
                        >
                          {isSubmitting ? (
                            <span>Redirecting to Facebook...</span>
                          ) : (
                            <>
                              <MessageSquare className="h-4.5 w-4.5" /> Submit & PM Aryanna Solar on Facebook
                            </>
                          )}
                        </button>
                      </form>
                    )}
                  </div>

                  {/* Right Column contact details and map */}
                  <div className="lg:col-span-5 space-y-6">
                    
                    {/* Detailed physical coordinates block */}
                    <div className="bg-brand-blue border border-brand-blue-light/35 rounded-3xl p-6 shadow-xl space-y-4">
                      <h3 className="text-base font-bold text-white border-b border-brand-blue-light/30 pb-2 flex items-center gap-2">
                        <Navigation className="h-5 w-5 text-brand-gold" /> Cavite Headquarters
                      </h3>

                      <div className="space-y-4 text-xs font-mono">
                        <div className="flex items-start gap-3">
                          <MapPin className="h-5 w-5 text-brand-gold shrink-0 mt-0.5" />
                          <div className="text-slate-200">
                            <span className="text-[10px] text-slate-400 block font-sans">Office Address:</span>
                            <span className="font-bold font-sans">151 J. Miranda St., Brgy 14 Loro,<br />Cavite City, Cavite</span>
                            <span className="text-[10px] block mt-1 font-bold text-brand-gold">(Tapat ng Robledo Funeral)</span>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Phone className="h-5 w-5 text-brand-gold shrink-0" />
                          <div className="text-slate-200">
                            <span className="text-[10px] text-slate-400 block font-sans">Direct Hotline:</span>
                            <a href="tel:09279854978" className="font-bold underline hover:text-brand-gold text-base">09279854978</a>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Mail className="h-5 w-5 text-brand-gold shrink-0" />
                          <div className="text-slate-200">
                            <span className="text-[10px] text-slate-400 block font-sans">Technical Email:</span>
                            <a href="mailto:ryanchristiandiaz1997@gmail.com" className="font-bold underline hover:text-brand-gold word-break-all">ryanchristiandiaz1997@gmail.com</a>
                          </div>
                        </div>
                      </div>

                      {/* Official link card */}
                      <a
                        href="https://www.facebook.com/aryannasolar"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block bg-brand-blue-dark/50 border border-brand-blue-light/20 p-3.5 rounded-2xl hover:border-brand-gold transition-all"
                      >
                        <div className="flex justify-between items-center text-xs">
                          <div className="space-y-0.5">
                            <span className="text-[9px] uppercase font-mono text-slate-400 block">Official Facebook Page</span>
                            <span className="font-black text-white block">facebook.com/aryannasolar</span>
                          </div>
                          <span className="p-1 px-2.5 bg-brand-gold/15 border border-brand-gold/30 text-brand-gold font-bold font-mono rounded text-[10px]">Open Page &rarr;</span>
                        </div>
                      </a>
                    </div>

                    {/* Embedding custom OSM map coordinates or interactive Google Map pointing exactly to Robledo Funeral/Cavite City address */}
                    <div className="bg-brand-blue border border-brand-blue-light/35 rounded-3xl overflow-hidden h-72 shadow-xl relative">
                      <iframe
                        title="Aryanna Solar Cavite Headquarters Office Map location"
                        src="https://maps.google.com/maps?q=151%20J.%20Miranda%20St.,%20Brgy%2014%20Loro,%20Cavite%20City&t=&z=16&ie=UTF8&iwloc=&output=embed"
                        className="w-full h-full border-0 grayscale invert contract"
                        referrerPolicy="no-referrer"
                        allowFullScreen
                        loading="lazy"
                      ></iframe>
                    </div>

                  </div>

                </div>

                {/* Secure pipeline tracking is included inside Contact so they can monitor inquiries in real-time */}
                <ScheduleConsultation 
                  quizScore={95}
                  quizAnswersSummary="Composite metal roof, zero shading, 5yr old roof structure" 
                />

              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </main>

      {/* Trust section displaying official logos and brands (Canadian, Jinko, Deye, Solis) */}
      <section className="bg-brand-blue border-t border-brand-blue-light/30 py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-6">
          <p className="text-center text-[11.5px] font-mono tracking-widest text-slate-350 font-bold uppercase uppercase">
            Official Equipment Sourced Directly From Global Tier-1 Manufacturers:
          </p>
          
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-85">
            <div className="text-center font-sans">
              <span className="text-base font-extrabold tracking-tight text-white block">JA Solar</span>
              <span className="text-[9px] text-slate-400 font-mono">630W High Power Arrays</span>
            </div>
            <div className="text-center font-sans">
              <span className="text-base font-extrabold tracking-tight text-white block">CanadianSolar</span>
              <span className="text-[9px] text-slate-400 font-mono">TOPCon Series</span>
            </div>
            <div className="text-center font-sans">
              <span className="text-base font-extrabold tracking-tight text-white block">Deye Inverter</span>
              <span className="text-[9px] text-slate-400 font-mono">Hybrid Solutions</span>
            </div>
            <div className="text-center font-sans">
              <span className="text-base font-extrabold tracking-tight text-white block">Solis Solar</span>
              <span className="text-[9px] text-slate-400 font-mono">Grid-Tie Series</span>
            </div>
          </div>
        </div>
      </section>

      {/* Simple, Humble Footer */}
      <footer className="bg-brand-blue-dark/80 text-slate-400 py-8 border-t border-brand-blue-light/20 text-xs">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          
          <div>
            <p className="text-slate-300 font-bold">2026 Aryanna Solar Solutions. Powering Homes, Brightening Futures.</p>
            <p className="text-[10px] text-slate-500 mt-1 font-mono">151 J. Miranda St., Brgy 14 Loro, Cavite City (tapat ng Robledo Funeral) | Phone: 09279854978</p>
          </div>

          <div className="flex gap-4 font-mono text-[10px] text-slate-400">
            <a href="https://www.facebook.com/aryannasolar" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Facebook Page</a>
            <span>&bull;</span>
            <span className="text-slate-600">Electrical Engineer Certified PV installations</span>
          </div>

        </div>
      </footer>

    </div>
  );
}
