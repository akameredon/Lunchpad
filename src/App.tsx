import React, { useState } from "react";
import { Language, BusinessIdea, ValidationResult, Order } from "./types";
import MobileFrame from "./components/MobileFrame";
import StepOnboarding from "./components/StepOnboarding";
import StepCapitalIntake from "./components/StepCapitalIntake";
import StepIdeaMatch from "./components/StepIdeaMatch";
import StepIdeaValidation from "./components/StepIdeaValidation";
import StepBrandingLab from "./components/StepBrandingLab";
import StepSupport from "./components/StepSupport";
import { MessageSquare, HelpCircle, Award, Sparkles, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

type AppStep = "onboarding" | "intake" | "match" | "validation" | "branding" | "support";

export default function App() {
  // Global States
  const [currentStep, setCurrentStep] = useState<AppStep>("onboarding");
  const [previousStepBeforeSupport, setPreviousStepBeforeSupport] = useState<AppStep>("onboarding");
  const [language, setLanguage] = useState<Language>("en");
  const [userPhone, setUserPhone] = useState<string>("");
  const [availableCapital, setAvailableCapital] = useState<number>(0);
  const [selectedInterest, setSelectedInterest] = useState<string>("");
  const [selectedIdea, setSelectedIdea] = useState<BusinessIdea | null>(null);
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);

  // Toggle support screen seamlessly
  const handleToggleSupport = () => {
    if (currentStep === "support") {
      setCurrentStep(previousStepBeforeSupport);
    } else {
      setPreviousStepBeforeSupport(currentStep);
      setCurrentStep("support");
    }
  };

  const handleOnboardingComplete = (lang: Language, phone: string) => {
    setLanguage(lang);
    setUserPhone(phone);
    setCurrentStep("intake");
  };

  const handleCapitalComplete = (capital: number, interest: string) => {
    setAvailableCapital(capital);
    setSelectedInterest(interest);
    setCurrentStep("match");
  };

  const handleSelectIdea = (idea: BusinessIdea) => {
    setSelectedIdea(idea);
    setCurrentStep("validation");
  };

  const handleValidationComplete = (validation: ValidationResult) => {
    setValidationResult(validation);
    setCurrentStep("branding");
  };

  const handleOrderPlaced = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
  };

  const handleLanguageToggle = () => {
    setLanguage((prev) => (prev === "ig" ? "en" : "ig"));
  };

  return (
    <MobileFrame>
      {/* 1. Header Navigation Bar (Sticky at Top) */}
      {currentStep !== "onboarding" && (
        <div className="bg-slate-950/80 backdrop-blur-md border-b border-slate-900 px-5 py-3 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-1.5 cursor-pointer" onClick={() => setCurrentStep("intake")}>
            <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
            <span className="text-xs font-black uppercase tracking-wider text-slate-100 font-sans">
              LAUNCHPAD
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Direct Language Switch */}
            <button
              onClick={handleLanguageToggle}
              className="text-[10px] font-mono text-slate-400 bg-slate-900 hover:bg-slate-850 px-2.5 py-1 rounded-md border border-slate-800 transition-colors cursor-pointer"
            >
              {language === "ig" ? "EN" : "IG"}
            </button>

            {/* Persistent Floating Live Assistant Help bubble */}
            <button
              onClick={handleToggleSupport}
              className={`p-1.5 rounded-xl border transition-all cursor-pointer flex items-center justify-center relative ${
                currentStep === "support"
                  ? "bg-amber-500 border-amber-500 text-slate-950 shadow-lg shadow-amber-500/20"
                  : "bg-slate-900 border-slate-800 text-amber-400 hover:border-amber-500/35 hover:bg-slate-850"
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              {currentStep !== "support" && (
                <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Interactive Micro Pipeline Progress Bar */}
      {currentStep !== "onboarding" && currentStep !== "support" && (
        <div className="bg-slate-950/40 border-b border-slate-900/60 px-5 py-2 flex items-center justify-between text-[9px] font-mono select-none">
          {[
            { key: "intake", label: "Capital", labelIg: "Ego" },
            { key: "match", label: "Ideas", labelIg: "Ahịa" },
            { key: "validation", label: "Verify", labelIg: "Nyocha" },
            { key: "branding", label: "Brand", labelIg: "Sticker" }
          ].map((st, idx, arr) => {
            const isActive = st.key === currentStep;
            const currentIdx = arr.findIndex(s => s.key === currentStep);
            const isDone = currentIdx > idx;

            return (
              <React.Fragment key={st.key}>
                <div 
                  className={`flex items-center gap-1.5 transition-colors duration-200 ${
                    isActive ? "text-amber-400 font-bold" : isDone ? "text-emerald-500 cursor-pointer hover:text-emerald-400" : "text-slate-600"
                  }`}
                  onClick={() => {
                    // Allow navigating backwards easily by tapping earlier steps
                    if (isDone) {
                      setCurrentStep(st.key as AppStep);
                    }
                  }}
                >
                  <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center border text-[8px] font-bold ${
                    isActive 
                      ? "bg-amber-500/10 border-amber-500 text-amber-400" 
                      : isDone 
                      ? "bg-emerald-500/10 border-emerald-500 text-emerald-500" 
                      : "bg-slate-900 border-slate-850 text-slate-600"
                  }`}>
                    {isDone ? "✓" : idx + 1}
                  </span>
                  <span>{language === "ig" ? st.labelIg : st.label}</span>
                </div>
                {idx < arr.length - 1 && (
                  <div className={`flex-1 h-[1px] mx-1 transition-colors duration-200 ${
                    isDone ? "bg-emerald-500/20" : "bg-slate-900"
                  }`}></div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      )}

      {/* 2. Main workflow view steps, smoothly animated */}
      <div className="flex-1 flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {currentStep === "onboarding" && (
            <motion.div
              key="onboarding"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex-1 flex flex-col"
            >
              <StepOnboarding onComplete={handleOnboardingComplete} />
            </motion.div>
          )}

          {currentStep === "intake" && (
            <motion.div
              key="intake"
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.25 }}
              className="flex-1 flex flex-col"
            >
              <StepCapitalIntake
                language={language}
                onComplete={handleCapitalComplete}
                onLanguageToggle={handleLanguageToggle}
              />
            </motion.div>
          )}

          {currentStep === "match" && (
            <motion.div
              key="match"
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.25 }}
              className="flex-1 flex flex-col"
            >
              <StepIdeaMatch
                language={language}
                availableCapital={availableCapital}
                onBack={() => setCurrentStep("intake")}
                onSelectIdea={handleSelectIdea}
              />
            </motion.div>
          )}

          {currentStep === "validation" && selectedIdea && (
            <motion.div
              key="validation"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="flex-1 flex flex-col"
            >
              <StepIdeaValidation
                language={language}
                idea={selectedIdea}
                availableCapital={availableCapital}
                onBack={() => setCurrentStep("match")}
                onProceed={handleValidationComplete}
              />
            </motion.div>
          )}

          {currentStep === "branding" && selectedIdea && validationResult && (
            <motion.div
              key="branding"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="flex-1 flex flex-col"
            >
              <StepBrandingLab
                language={language}
                idea={selectedIdea}
                validation={validationResult}
                onBack={() => setCurrentStep("validation")}
                onOrderPlaced={handleOrderPlaced}
              />
            </motion.div>
          )}

          {currentStep === "support" && (
            <motion.div
              key="support"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.25 }}
              className="flex-1 flex flex-col"
            >
              <StepSupport
                language={language}
                onBack={handleToggleSupport}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 3. Subtle branding footer credits */}
      {currentStep !== "onboarding" && currentStep !== "support" && (
        <div className="bg-slate-950/40 border-t border-slate-900 py-3.5 px-6 flex items-center justify-between text-[10px] text-slate-600 font-mono">
          <div className="flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-amber-500/65" />
            <span>Nigeria Informal Incubator</span>
          </div>
          <span>Active Session</span>
        </div>
      )}
    </MobileFrame>
  );
}
