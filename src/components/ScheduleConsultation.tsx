import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ConsultationQuote } from '../types';
import { CalendarDays, MapPin, Send, Phone, User, Mail, DollarSign, Sparkles, CheckCircle2, Clock, Trash2, ShieldCheck, FileText } from 'lucide-react';

interface ScheduleConsultationProps {
  quizScore?: number;
  quizAnswersSummary?: string;
  monthlyBillPre?: number;
}

export default function ScheduleConsultation({ quizScore, quizAnswersSummary, monthlyBillPre }: ScheduleConsultationProps) {
  const [requests, setRequests] = useState<ConsultationQuote[]>([]);
  
  // Form coordinates state
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [bill, setBill] = useState<number>(monthlyBillPre || 6500);
  const [sunlight, setSunlight] = useState<string>('average');
  const [homeType, setHomeType] = useState<string>('single_family');
  
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [bookingFinished, setBookingFinished] = useState<boolean>(false);
  const [activeRequestDetails, setActiveRequestDetails] = useState<ConsultationQuote | null>(null);

  // Prefill when props change (when user finishes the quiz)
  useEffect(() => {
    if (monthlyBillPre) {
      setBill(monthlyBillPre);
    }
  }, [monthlyBillPre]);

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem('aryanna_consultation_requests');
    if (saved) {
      try {
        setRequests(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !address || !selectedDate || !selectedTime) {
      return;
    }

    const newReq: ConsultationQuote = {
      id: `ARY-${Math.floor(100000 + Math.random() * 900000)}`,
      name,
      email,
      phone,
      address,
      monthlyBill: bill,
      sunlightExposure: sunlight,
      homeType,
      status: 'pending',
      createdAt: new Date().toLocaleDateString(),
      appointmentDate: selectedDate,
      appointmentTime: selectedTime
    };

    const updated = [newReq, ...requests];
    setRequests(updated);
    localStorage.setItem('aryanna_consultation_requests', JSON.stringify(updated));

    // Clear form
    setName('');
    setEmail('');
    setPhone('');
    setAddress('');
    setSelectedDate('');
    setSelectedTime('');
    setBookingFinished(true);

    // Automatically highlight the updated request details
    setActiveRequestDetails(newReq);

    // Dynamic timer to advance the status after 6 seconds to give user interactive feel!
    setTimeout(() => {
      newReq.status = 'reviewing';
      const advanced = updated.map(r => r.id === newReq.id ? { ...r, status: 'reviewing' as const } : r);
      setRequests(advanced);
      localStorage.setItem('aryanna_consultation_requests', JSON.stringify(advanced));
    }, 10000);
  };

  const deleteRequest = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = requests.filter(r => r.id !== id);
    setRequests(updated);
    localStorage.setItem('aryanna_consultation_requests', JSON.stringify(updated));
    if (activeRequestDetails?.id === id) {
      setActiveRequestDetails(null);
    }
  };

  // Simulated engineering report compilation
  const generateProposalMetrics = (req: ConsultationQuote) => {
    let panels = 6;
    let cost = 167000;
    let offset = 0.65;
    
    if (req.monthlyBill < 4500) {
      panels = 6;
      cost = 167000;
      offset = 0.65;
    } else if (req.monthlyBill < 6500) {
      panels = 8;
      cost = 180000;
      offset = 0.70;
    } else if (req.monthlyBill < 9500) {
      panels = 10;
      cost = 195000;
      offset = 0.75;
    } else if (req.monthlyBill < 15000) {
      panels = 14;
      cost = 235000;
      offset = 0.80;
    } else {
      panels = 18;
      cost = 285000;
      offset = 0.85;
    }

    const netCost = cost;
    const annualSavings = req.monthlyBill * 12 * offset;
    const payback = Math.max(3.5, Number((netCost / annualSavings).toFixed(1)));

    return { panels, cost, netCost, payback };
  };

  return (
    <div id="quote-consultation-section" className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 text-slate-800 shadow-lg md:shadow-xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side Consultation booking form (Columns 7) */}
        <div className="lg:col-span-7">
          <span className="px-2.5 py-1 text-xs font-semibold uppercase tracking-wider bg-amber-50 text-amber-700 rounded-full border border-amber-100">
            Secure Site Assessment Integration
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 mt-2 mb-1.5 flex items-center gap-2">
            Schedule Engineering Consultation
          </h2>
          <p className="text-slate-500 text-sm mb-6 leading-relaxed">
            Fill out your property information below. Our technical engineering division will map 3D roof shaders and schedule your onsite structural assessment.
          </p>

          <AnimatePresence mode="wait">
            {!bookingFinished ? (
              <form onSubmit={handleCreateRequest} className="space-y-4">
                
                {/* Visual quiz reminder indicator if score is present */}
                {quizScore !== undefined && (
                  <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-900 rounded-xl flex justify-between items-center text-xs">
                    <span className="flex items-center gap-2">
                      <Sparkles className="h-4.5 w-4.5 text-amber-600 animate-pulse" />
                      <span>Ready Survey Captured! <strong>Readiness score: {quizScore}/100</strong> ({quizAnswersSummary?.substring(0, 40)}...)</span>
                    </span>
                    <span className="text-[10px] bg-amber-400 text-slate-950 font-bold px-1.5 py-0.5 rounded uppercase">Connected</span>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4.5 w-4.5 text-slate-400" />
                      <input
                        id="input-name"
                        type="text"
                        required
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:border-amber-400 focus:ring-1 focus:ring-amber-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4.5 w-4.5 text-slate-400" />
                      <input
                        id="input-email"
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:border-amber-400"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-4.5 w-4.5 text-slate-400" />
                      <input
                        id="input-phone"
                        type="tel"
                        required
                        placeholder="09279854978"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Full Street Address</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4.5 w-4.5 text-slate-400" />
                      <input
                        id="input-address"
                        type="text"
                        required
                        placeholder="151 J. Miranda St., Brgy 14 Loro, Cavite City"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:border-amber-400"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 block mb-1 uppercase tracking-wider font-mono">Monthly Utility Bill</label>
                    <div className="relative">
                      <span className="absolute left-2.5 top-2.5 text-xs text-slate-450 font-bold font-mono">₱</span>
                      <input
                        id="input-bill"
                        type="number"
                        required
                        value={bill}
                        onChange={(e) => setBill(Number(e.target.value))}
                        className="w-full pl-7 pr-2 py-2 border border-slate-200 rounded text-sm focus:border-amber-400 font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-500 block mb-1 uppercase tracking-wider font-mono">Sunlight level</label>
                    <select
                      id="input-sunlight"
                      value={sunlight}
                      onChange={(e) => setSunlight(e.target.value)}
                      className="w-full py-2 px-2 border border-slate-200 rounded text-sm focus:border-amber-400 block h-9"
                    >
                      <option value="shaded">Partial Shading (Heavy tree canopy)</option>
                      <option value="average">Average Sun (Moderate exposure)</option>
                      <option value="excellent">Sun Saturated (Zero shade / south)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-500 block mb-1 uppercase tracking-wider font-mono">Property Type</label>
                    <select
                      id="input-home"
                      value={homeType}
                      onChange={(e) => setHomeType(e.target.value)}
                      className="w-full py-2 px-2 border border-slate-200 rounded text-sm focus:border-amber-400 block h-9"
                    >
                      <option value="single_family">Single Family House</option>
                      <option value="multi_family">Multi-Family / Plex</option>
                      <option value="commercial">Commercial Site</option>
                    </select>
                  </div>
                </div>

                {/* Scheduling selection slots */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
                  <label className="text-xs font-bold text-slate-700 block mb-1">Select Consultation Slot</label>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <span className="text-[10px] uppercase font-mono text-slate-500 block mb-1">Preferred Date</span>
                      <input
                        id="input-booking-date"
                        type="date"
                        required
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full py-2 px-3 border border-slate-200 rounded text-sm focus:border-amber-400"
                      />
                    </div>

                    <div>
                      <span className="text-[10px] uppercase font-mono text-slate-500 block mb-1">Preferred Time Block</span>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { id: 'morning', label: 'Morning (9:30 AM)' },
                          { id: 'midday', label: 'Afternoon (1:30 PM)' },
                          { id: 'evening', label: 'Sunset (5:30 PM)' }
                        ].map((timeOption) => (
                          <button
                            key={timeOption.id}
                            type="button"
                            id={`btn-time-${timeOption.id}`}
                            onClick={() => setSelectedTime(timeOption.label)}
                            className={`py-1.5 px-2 rounded border text-xs text-center font-medium transition-all ${
                              selectedTime === timeOption.label
                                ? 'bg-amber-100 border-amber-500 text-amber-800 shadow-sm'
                                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            {timeOption.label.split(' (')[0]}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    id="btn-submit-booking"
                    type="submit"
                    className="w-full bg-slate-900 border border-slate-800 text-slate-100 py-3 rounded-xl hover:bg-slate-950 font-bold transition-all text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                  >
                    <Send className="h-4 w-4 text-amber-400" /> Finalize System Booking Request
                  </button>
                  <p className="text-[10px] text-slate-400 text-center mt-2 leading-relaxed">
                    By submitting your address, you authorize Helios engineers to collect satellite topography shading indices prior to appointment blocks.
                  </p>
                </div>

              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-4 bg-emerald-50/50 p-6 rounded-2xl border border-emerald-100"
              >
                <div className="inline-flex p-3.5 bg-emerald-100 text-emerald-700 rounded-full mb-2 animate-bounce">
                  <CheckCircle2 className="h-10 w-10" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Assessment Request Received Successfully!</h3>
                <p className="text-xs text-slate-600 leading-relaxed max-w-md mx-auto">
                  A high-fidelity satellite projection of your property is now queuing for architectural layout sizing. You can monitor the preparation of your blueprints in real-time in the panel details on the right on this page.
                </p>
                <div className="pt-2">
                  <button
                    id="btn-new-booking"
                    onClick={() => setBookingFinished(false)}
                    className="px-4 py-2 bg-slate-950 text-white font-semibold text-xs rounded-lg hover:bg-slate-900"
                  >
                    Submit Another Request
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side Consultation Tracker (Columns 5) */}
        <div className="lg:col-span-5 bg-slate-950 rounded-2xl border border-slate-800 p-5 font-sans text-slate-100 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <Clock className="h-5 w-5 text-amber-400" /> Real-time Request Pipeline
            </h3>

            {requests.length === 0 ? (
              <div className="text-center py-10 text-slate-500 border border-dashed border-slate-800 rounded-xl bg-slate-900/10">
                <CalendarDays className="h-8 w-8 mx-auto opacity-30 mb-2" />
                <span className="text-xs block font-semibold">No Consultation Bookings Found</span>
                <span className="text-[10px] block mt-1">Submit your request on the left to see live satellite analysis progress</span>
              </div>
            ) : (
              <div className="space-y-3.5 max-h-[280px] overflow-y-auto pr-1">
                {requests.map((req) => {
                  const isActive = activeRequestDetails?.id === req.id;
                  return (
                    <div
                      key={req.id}
                      onClick={() => setActiveRequestDetails(req)}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-slate-900 border-amber-500/50 shadow-inner'
                          : 'bg-slate-900/50 border-slate-800/80 hover:bg-slate-900 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">{req.id}</span>
                          <span className="text-xs font-semibold text-white block mt-0.5 truncate max-w-[120px]">{req.address}</span>
                        </div>
                        <span className={`text-[9px] px-2 py-0.5 rounded font-bold font-mono uppercase ${
                          req.status === 'pending'
                            ? 'text-amber-400 bg-amber-500/10 border border-amber-500/20'
                            : req.status === 'reviewing'
                              ? 'text-sky-400 bg-sky-500/10 border border-sky-500/20 animate-pulse'
                              : 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20'
                        }`}>
                          {req.status === 'pending' ? 'Queued' : req.status === 'reviewing' ? 'Analyzing' : 'Ready'}
                        </span>
                      </div>

                      <div className="flex justify-between items-center text-[11px] text-slate-400 font-mono">
                        <span className="flex items-center gap-1">
                          <CalendarDays className="h-3 w-3" /> {req.appointmentDate}
                        </span>
                        <span>{req.appointmentTime}</span>
                        
                        <button
                          id={`btn-del-request-${req.id}`}
                          onClick={(e) => deleteRequest(req.id, e)}
                          className="p-1 text-slate-600 hover:text-slate-100 transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Active Request Engineering Summary Report */}
          <div className="mt-6 pt-5 border-t border-slate-900">
            {activeRequestDetails ? (
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3.5">
                <div className="flex justify-between">
                  <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest font-extrabold flex items-center gap-1.5">
                    <FileText className="h-4 w-4" /> Live Appraisal Details
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">{activeRequestDetails.id}</span>
                </div>

                <div className="text-xs space-y-2 font-mono text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Applicant:</span>
                    <span className="text-white font-semibold">{activeRequestDetails.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Contact Method:</span>
                    <span className="text-white">{activeRequestDetails.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Acre Exposure solar:</span>
                    <span className="text-amber-400 font-bold uppercase">{activeRequestDetails.sunlightExposure}</span>
                  </div>
                  
                  {activeRequestDetails.status === 'reviewing' || activeRequestDetails.status === 'assessment_ready' ? (
                    <div className="bg-slate-950 p-2.5 rounded border border-slate-900 font-sans mt-3 space-y-1.5 text-[10.5px]">
                      <div className="flex justify-between text-[9px] uppercase tracking-wider text-amber-500 mb-1 font-mono font-bold">
                        <span>3D Topographic Projection</span>
                        <span className="flex h-1.5 w-1.5 relative mt-0.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-500"></span>
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400 leading-normal">
                        Automatic lidar measurement shows an optimal solar system size of <strong className="text-white font-mono">{generateProposalMetrics(activeRequestDetails).panels} Premium 445W panels</strong>.
                      </p>
                      <div className="flex justify-between pt-1 border-t border-slate-900 font-mono">
                        <span className="text-slate-500">Est. Net Cost:</span>
                        <span className="text-emerald-400 font-bold">₱{generateProposalMetrics(activeRequestDetails).netCost.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between font-mono">
                        <span className="text-slate-500">Payback Period:</span>
                        <span className="text-white font-bold">{generateProposalMetrics(activeRequestDetails).payback} Years</span>
                      </div>
                    </div>
                  ) : (
                    <p className="text-[11px] leading-relaxed text-slate-500 font-sans italic pt-2">
                      Waiting to receive satellite mesh feedback loop coordinates... Submit details on left to trigger automatic lidar measurement metrics.
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <span className="text-[11px] text-slate-500 font-mono italic block text-center py-4">
                No active assessment selected. Click a block on the grid timeline above to view live technical appraisals.
              </span>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
