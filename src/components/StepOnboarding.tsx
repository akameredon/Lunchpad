import React, { useState } from "react";
import { Language } from "../types";
import { Sparkles, Phone, ArrowRight, Check } from "lucide-react";
import { motion } from "motion/react";

interface StepOnboardingProps {
  onComplete: (lang: Language, phone: string) => void;
}

export default function StepOnboarding({ onComplete }: StepOnboardingProps) {
  const [selectedLang, setSelectedLang] = useState<Language>("en");
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [showOtpScreen, setShowOtpScreen] = useState(false);
  const [otpCode, setOtpCode] = useState("");

  const handleNext = () => {
    if (!phone.trim() || phone.length < 10) {
      setPhoneError(selectedLang === "ig" ? "Biko tinye akara ekwentị ziri ezi (opekata mpe iri)" : "Please enter a valid phone number (at least 10 digits)");
      return;
    }
    setPhoneError("");
    setIsVerifying(true);
    
    // Simulate a secure OTP trigger
    setTimeout(() => {
      setIsVerifying(false);
      setShowOtpScreen(true);
    }, 1000);
  };

  const handleOtpSubmit = () => {
    if (otpCode.length < 4) {
      return;
    }
    onComplete(selectedLang, phone);
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-6">
      {/* Upper Brand Section */}
      <div className="flex flex-col items-center text-center mt-12">
        <div className="relative w-20 h-20 bg-gradient-to-tr from-amber-500 to-amber-600 rounded-2xl flex items-center justify-center shadow-xl mb-4 border-2 border-amber-400/30">
          <Sparkles className="w-10 h-10 text-slate-950 animate-bounce" />
          {/* Subtle logo contour indicator */}
          <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-slate-950 font-mono text-[9px] font-black px-1.5 py-0.5 rounded-md border border-slate-950 uppercase tracking-widest">
            v1.0
          </div>
        </div>
        <h1 className="text-3xl font-sans font-black tracking-tight text-slate-100 uppercase">
          LAUNCHPAD
        </h1>
        <p className="text-xs text-slate-400 font-mono tracking-widest mt-1 uppercase">
          Nigeria's Micro-Business Incubator
        </p>
      </div>

      {!showOtpScreen ? (
        /* 1. LANGUAGE & PHONE SETUP */
        <div className="flex-1 flex flex-col justify-center gap-6 my-6">
          
          {/* A. Language selection buttons */}
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-mono uppercase tracking-wider text-slate-500 text-center">
              Choose Language / Họrọ Asụsụ gị
            </label>
            <div className="grid grid-cols-2 gap-3.5 mt-1.5">
              <button
                type="button"
                onClick={() => setSelectedLang("ig")}
                className={`py-4 px-4 rounded-2xl font-bold flex flex-col items-center justify-center gap-1.5 transition-all border cursor-pointer ${
                  selectedLang === "ig"
                    ? "bg-amber-500/15 border-amber-500 text-amber-400 shadow-md"
                    : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"
                }`}
              >
                <span className="text-lg">🇳🇬 Igbo</span>
                <span className="text-[10px] font-medium opacity-80">Asụsụ Igbo</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedLang("en")}
                className={`py-4 px-4 rounded-2xl font-bold flex flex-col items-center justify-center gap-1.5 transition-all border cursor-pointer ${
                  selectedLang === "en"
                    ? "bg-amber-500/15 border-amber-500 text-amber-400 shadow-md"
                    : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"
                }`}
              >
                <span className="text-lg">🇬🇧 English</span>
                <span className="text-[10px] font-medium opacity-80">Simple English</span>
              </button>
            </div>
          </div>

          {/* B. Phone input box */}
          <div className="flex flex-col gap-2 mt-2">
            <label className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
              {selectedLang === "ig" ? "Akara Ekwentị (Nọmba gị)" : "Phone Number"}
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-mono text-sm">
                +234
              </span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value.replace(/[^0-9]/g, ""));
                  setPhoneError("");
                }}
                placeholder="e.g. 8012345678"
                className="w-full bg-slate-900 border border-slate-800 focus:border-amber-500/50 rounded-2xl pl-16 pr-4 py-3.5 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none transition-colors font-mono"
              />
            </div>
            {phoneError && (
              <p className="text-xs text-red-400 mt-1">{phoneError}</p>
            )}
          </div>
        </div>
      ) : (
        /* 2. OTP CODE SCREEN */
        <div className="flex-1 flex flex-col justify-center gap-6 my-6">
          <div className="flex flex-col items-center text-center">
            <Phone className="w-8 h-8 text-amber-400 mb-2 animate-pulse" />
            <h3 className="text-base font-bold text-slate-100">
              {selectedLang === "ig" ? "Nyochaa Akara Ekwentị" : "Verify Phone"}
            </h3>
            <p className="text-xs text-slate-400 mt-1 max-w-[240px]">
              {selectedLang === "ig"
                ? `Anyị zitere koodu na nọmba +234 ${phone}. Pịnye ya n'okpuru:`
                : `Enter the 4-digit setup code sent to +234 ${phone}:`}
            </p>
          </div>

          <div className="flex flex-col items-center gap-3">
            <input
              type="text"
              maxLength={4}
              value={otpCode}
              onChange={(e) => setOtpCode(e.target.value.replace(/[^0-9]/g, ""))}
              placeholder="1 2 3 4"
              className="w-36 bg-slate-900 border border-slate-800 text-center tracking-[12px] pl-3 text-lg font-mono text-amber-400 py-3 rounded-2xl focus:outline-none focus:border-amber-500"
            />
            
            <p className="text-[10px] text-slate-500 font-mono">
              {selectedLang === "ig" ? "Ihe ngosi preview: Koodu bụ 1234" : "Preview hint: Type any 4 digits to proceed"}
            </p>
          </div>
        </div>
      )}

      {/* Primary Submit Button */}
      <div className="mb-6">
        {!showOtpScreen ? (
          <button
            type="button"
            onClick={handleNext}
            disabled={isVerifying}
            className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-xl hover:shadow-amber-500/10 cursor-pointer disabled:opacity-50 transition-all"
          >
            {isVerifying ? (
              <span className="h-5 w-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <>
                <span>{selectedLang === "ig" ? "Gaa n'ihu" : "Get Started"}</span>
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleOtpSubmit}
            disabled={otpCode.length < 4}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-xl cursor-pointer disabled:opacity-50 transition-all"
          >
            <Check className="w-5 h-5" />
            <span>{selectedLang === "ig" ? "Nye ikike" : "Confirm & Enter"}</span>
          </button>
        )}
      </div>
    </div>
  );
}
