import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, CalendarDays, Key, Sparkles, AlertCircle, RefreshCw, ClipboardCheck, ArrowRight, ArrowLeft, Layers, ShieldCheck } from 'lucide-react';

interface QuizStep {
  id: number;
  title: string;
  question: string;
  icon: React.ReactNode;
  options: {
    value: string;
    label: string;
    score: number;
    description: string;
  }[];
}

const QUIZ_STEPS: QuizStep[] = [
  {
    id: 1,
    title: "Roof Cardinal Direction",
    question: "Which general compass direction does your main roof pitch face?",
    icon: <Compass className="h-5 w-5 text-amber-500" />,
    options: [
      { value: "south", label: "Direct South / South-West", score: 25, description: "Maximum daily solar radiation peak harvesting." },
      { value: "west", label: "West-Facing", score: 20, description: "Excellent evening power output offsetting expensive high-tier peak periods." },
      { value: "east", label: "East-Facing", score: 18, description: "Strong morning output, tapering off in the later afternoon." },
      { value: "north", label: "North-Facing", score: 10, description: "Minimal exposure. Array would need specialized tilt brackets to perform optimally." }
    ]
  },
  {
    id: 2,
    title: "Roof Shade Levels",
    question: "What shade levels do you observe from nearby trees or structures?",
    icon: <Sparkles className="h-5 w-5 text-amber-500" />,
    options: [
      { value: "none", label: "Zero Shade / Full Direct Sun", score: 25, description: "Immaculate sunshine conditions across all seasons." },
      { value: "partial", label: "Partial Shade", score: 18, description: "Underbrush or morning trees. Microinverters recommended for independent performance." },
      { value: "heavy", label: "Significant Canopy Shade", score: 10, description: "Dense local branches. Highly suggested to trim trees or utilize ground arrays." }
    ]
  },
  {
    id: 3,
    title: "Roof Covering Material",
    question: "What material covers your home's roof pitch?",
    icon: <Layers className="h-5 w-5 text-amber-500" />,
    options: [
      { value: "asphalt", label: "Composite Asphalt Shingles", score: 25, description: "Extremely easy design. Standard brackets, quick low-cost deployment." },
      { value: "metal", label: "Standing Seam Metal", score: 25, description: "Ideal setup. Clamps screw directly onto seams without drilling roof holes!" },
      { value: "tile", label: "Concrete/Clay Tile", score: 20, description: "Tile hooks needed. Requires careful handling to secure brackets seamlessly." },
      { value: "flat", label: "Tar & Gravel or TPO Flat", score: 15, description: "Requires ballasted rack structures weighted safely to capture direct sun inclination." }
    ]
  },
  {
    id: 4,
    title: "Roof Structural Age",
    question: "Approximately what is the age of your current roof structure?",
    icon: <CalendarDays className="h-5 w-5 text-amber-500" />,
    options: [
      { value: "new", label: "Under 7 Years old", score: 25, description: "Excellent! Fits perfectly for long-term 25-year panel deployment lifecycle." },
      { value: "middle", label: "8 to 15 Years old", score: 18, description: "Highly usable. Ensure a clean visual condition audit before launching panels." },
      { value: "old", label: "Over 16 Years old", score: 8, description: "Recommended to overlay or re-roof first block before committing panels." }
    ]
  }
];

export default function ReadinessQuiz({ onQuizCompleted }: { onQuizCompleted: (score: number, details: string) => void }) {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, { value: string; score: number; label: string }>>({});
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const activeQuestion = QUIZ_STEPS[currentStep];

  const handleSelectOption = (opt: { value: string; score: number; label: string }) => {
    setAnswers({ ...answers, [currentStep]: opt });
    
    // Auto advance after 250ms for fluent UX
    setTimeout(() => {
      if (currentStep < QUIZ_STEPS.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        setQuizFinished(true);
      }
    }, 280);
  };

  const restartQuiz = () => {
    setAnswers({});
    setCurrentStep(0);
    setQuizFinished(false);
  };

  // Calculations
  const totalScore = Object.keys(answers).reduce((sum, key) => sum + answers[Number(key)].score, 0);
  
  // Custom appraisal response
  const getReadinessClassification = (score: number) => {
    if (score >= 85) {
      return {
        rating: "A+ Solar Primed",
        color: "text-emerald-600 bg-emerald-50 border-emerald-200",
        summary: "Your property features top-tier conditions for residential solar. High solar exposure, ideal roofing substrate, and direct cardinal matching mean maximum monetary compensation and near-zero payback times.",
        actions: "Book a prompt technical onsite validation. You qualify for our expedited fast-track design queue."
      };
    } else if (score >= 65) {
      return {
        rating: "Highly Favorable Candidate",
        color: "text-amber-600 bg-amber-50 border-amber-200",
        summary: "Solid foundations with minor shading or pitch adjustments. Your roof can easily support an optimized solar array. Microinverters will bypass any minor layout challenges to ensure high output.",
        actions: "Schedule a virtual mock engineering sizing. Our experts can formulate active shading avoidance pathways."
      };
    } else {
      return {
        rating: "Requires Specialized Layout",
        color: "text-orange-600 bg-orange-50 border-orange-200",
        summary: "Special structural configurations needed. Either your shingles require replacement, shadows cover prime segments, or you face North. This is workable using specialty brackets, pruning trees, or ground arrays.",
        actions: "Consult with a structural designer. We provide integrated re-roofing credits bundled directly with panel financing."
      };
    }
  };

  const analysis = getReadinessClassification(totalScore);

  // Alert the parent if we have finished, so they can prefill booking forms
  React.useEffect(() => {
    if (quizFinished) {
      const detailsText = Object.keys(answers)
        .map((key) => {
          const idx = Number(key);
          return `${QUIZ_STEPS[idx].title}: ${answers[idx].label}`;
        })
        .join(', ');
      onQuizCompleted(totalScore, detailsText);
    }
  }, [quizFinished]);

  return (
    <div id="readiness-quiz-container" className="bg-slate-50 border border-slate-200 rounded-2xl p-6 lg:p-8 text-slate-800 shadow-md">
      {!quizFinished ? (
        <div>
          {/* Header Progress */}
          <div className="flex justify-between items-center mb-6">
            <span className="text-[11px] font-mono font-bold text-amber-600 uppercase tracking-wider flex items-center gap-1">
              {activeQuestion.icon} {activeQuestion.title}
            </span>
            <span className="text-[11px] font-mono text-slate-500 bg-slate-200/60 px-2 py-0.5 rounded">
              Step {currentStep + 1} of {QUIZ_STEPS.length}
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-slate-200 h-1.5 rounded-full mb-8 overflow-hidden">
            <div 
              className="bg-amber-500 h-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / QUIZ_STEPS.length) * 100}%` }}
            ></div>
          </div>

          <h3 className="text-xl font-bold font-sans text-slate-900 mb-6">
            {activeQuestion.question}
          </h3>

          {/* Options list */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeQuestion.options.map((opt) => {
              const checkSelected = answers[currentStep]?.value === opt.value;
              return (
                <button
                  key={opt.value}
                  id={`btn-quiz-opt-${opt.value}`}
                  onClick={() => handleSelectOption({ value: opt.value, score: opt.score, label: opt.label })}
                  className={`p-4 rounded-xl border text-left flex flex-col justify-between transition-all duration-200 group h-auto ${
                    checkSelected
                      ? 'bg-amber-50 border-amber-500 shadow-sm'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                  }`}
                >
                  <div className="flex justify-between items-start w-full gap-2">
                    <span className={`text-sm font-bold block ${checkSelected ? 'text-amber-800' : 'text-slate-800 group-hover:text-slate-900'}`}>
                      {opt.label}
                    </span>
                    <span className="text-[10px] bg-slate-100 px-1.5 py-0.2 rounded text-slate-500 font-mono">
                      +{opt.score} pts
                    </span>
                  </div>
                  <span className="text-xs text-slate-500 leading-relaxed block mt-2">
                    {opt.description}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Footer Nav Controls */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-slate-200/80">
            <button
              id="btn-quiz-back"
              disabled={currentStep === 0}
              onClick={() => setCurrentStep(currentStep - 1)}
              className={`flex items-center gap-1.5 text-xs font-semibold ${
                currentStep === 0 ? 'text-slate-300 cursor-not-allowed' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ArrowLeft className="h-4 w-4" /> Go Back
            </button>
            <span className="text-[10px] text-slate-400 font-mono hidden sm:block">
              Answers automatically progress you
            </span>
          </div>
        </div>
      ) : (
        /* Results View */
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-4"
        >
          <div className="inline-flex p-3 bg-amber-50 rounded-full text-amber-500 mb-4 animate-bounce">
            <ClipboardCheck className="h-10 w-10" />
          </div>
          
          <h3 className="text-2xl font-bold text-slate-900">Your Property Roof solar Ready Score</h3>
          <p className="text-slate-500 text-sm mt-1 mb-6">We assessed shade profile, cardinality orientation, age structure, and tiling specs.</p>

          <div className="max-w-md mx-auto bg-slate-900 rounded-2xl p-6 border border-slate-800 text-slate-100 mb-6 shadow-inner">
            <div className="flex justify-center items-baseline mb-4">
              <span className="text-5xl font-extrabold text-amber-400 font-mono tracking-tight">{totalScore}</span>
              <span className="text-xl text-slate-400 font-semibold">/100</span>
            </div>

            <span className={`inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full border mb-4 font-mono ${analysis.color}`}>
              {analysis.rating}
            </span>

            <p className="text-xs text-slate-300 leading-relaxed mb-4 text-left">
              {analysis.summary}
            </p>

            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-left flex items-start gap-2">
              <AlertCircle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <div className="text-[11px] text-slate-400">
                <strong className="text-white block font-sans">Suggested Action Plan:</strong>
                {analysis.actions}
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-3">
            <button
              id="btn-quiz-reset"
              onClick={restartQuiz}
              className="px-4 py-2 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all flex items-center gap-1.5"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Retake Survey
            </button>
            <a
              href="#quote-consultation-section"
              className="px-5 py-2.5 text-xs font-bold text-white bg-amber-500 rounded-xl hover:bg-amber-600 transition-all hover:scale-102 flex items-center gap-1.5"
            >
              Claim Custom Proposal <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>
      )}
    </div>
  );
}
