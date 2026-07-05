import React, { useState } from "react";
import { Language } from "../types";
import { ArrowRight, HelpCircle, Sparkles, Volume2 } from "lucide-react";
import VoiceButton from "./VoiceButton";

interface StepCapitalIntakeProps {
  language: Language;
  onComplete: (capital: number, interest: string) => void;
  onLanguageToggle: () => void;
}

export default function StepCapitalIntake({ language, onComplete, onLanguageToggle }: StepCapitalIntakeProps) {
  const [capitalInput, setCapitalInput] = useState<string>("");
  const [interestInput, setInterestInput] = useState<string>("");
  const [error, setError] = useState<string>("");

  const presets = [15000, 25000, 40000, 60000];

  const handlePresetSelect = (val: number) => {
    setCapitalInput(val.toString());
    setError("");
  };

  const handleNext = () => {
    const num = parseInt(capitalInput.replace(/[^0-9]/g, ""));
    if (isNaN(num) || num < 5000) {
      setError(
        language === "ig"
          ? "Biko họrọ ma ọ bụ pịnye ego opekata mpe ₦5,000 iji bido."
          : "Please input or speak a starting capital of at least ₦5,000."
      );
      return;
    }
    setError("");
    onComplete(num, interestInput.trim() || "Any");
  };

  const handleVoiceTranscript = (data: { transcription: string; capital: number | null; businessInterest: string }) => {
    if (data.capital) {
      setCapitalInput(data.capital.toString());
    } else {
      // default fallback capital if voice didn't mention a clear number
      setCapitalInput("25000");
    }

    if (data.businessInterest && data.businessInterest.toLowerCase() !== "custom business") {
      setInterestInput(data.businessInterest);
    } else {
      setInterestInput("");
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-6">
      {/* Top mini banner */}
      <div className="flex items-center justify-between border-b border-slate-900 pb-3">
        <span className="text-slate-500 font-mono text-[10px] uppercase">
          {language === "ig" ? "NKE MBỤ: EGO MBUDO" : "STEP 1: CAPITAL PLAN"}
        </span>
        <button
          onClick={onLanguageToggle}
          className="text-[10px] text-amber-500 font-mono hover:underline cursor-pointer"
        >
          {language === "ig" ? "→ Switch to English" : "→ Gbanwee gaa na Igbo"}
        </button>
      </div>

      <div className="flex-1 flex flex-col justify-center gap-6 my-6">
        {/* Call-to-Action display text */}
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-100 font-sans tracking-tight">
            {language === "ig" ? "Ego ole ka ị nwere mbu mbụ?" : "How much starting money do you have?"}
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-[280px] mx-auto leading-relaxed">
            {language === "ig"
              ? "Ị nwere ike iji aka gị pịnye ego gị, ma ọ bụ kpatụ bọtịnụ mic na-ekwu okwu!"
              : "Tap the amber microphone to speak in Igbo or English, or tap a preset money button below!"}
          </p>
        </div>

        {/* VOICE INPUT STAGE */}
        <div className="bg-slate-900/60 border border-slate-900 rounded-3xl p-4 flex flex-col items-center">
          <div className="flex items-center gap-2 mb-2 text-slate-500">
            <Volume2 className="w-3.5 h-3.5" />
            <span className="text-[10px] font-mono uppercase tracking-wider">
              {language === "ig" ? "SỤỌ IGBO MA Ọ BỤ INGLISH" : "SPEAK TO START"}
            </span>
          </div>
          <VoiceButton
            language={language}
            onTranscriptComplete={handleVoiceTranscript}
            placeholderText="Speak capital (e.g., 'I have 25k to fry beans')"
            placeholderTextIg="Kwuo ego ị nwere (m.g., 'Enwere m kpa iri abụọ')"
          />
        </div>

        {/* MANUAL PRESETS & INPUT */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
              {language === "ig" ? "Họrọ kpatụ ego dị nso:" : "Tap a quick preset budget:"}
            </label>
            <div className="grid grid-cols-4 gap-2">
              {presets.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => handlePresetSelect(val)}
                  className={`py-2 px-1.5 text-xs font-bold rounded-xl border font-mono transition-all cursor-pointer text-center ${
                    parseInt(capitalInput) === val
                      ? "bg-amber-500 border-amber-500 text-slate-950 shadow-lg"
                      : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
                  }`}
                >
                  ₦{val / 1000}k
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5 mt-2">
            {/* Custom Capital Input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                {language === "ig" ? "Pịnye ego gị (₦):" : "Or type amount (₦):"}
              </label>
              <input
                type="text"
                value={capitalInput}
                onChange={(e) => {
                  setCapitalInput(e.target.value.replace(/[^0-9]/g, ""));
                  setError("");
                }}
                placeholder="e.g. 25000"
                className="w-full bg-slate-900 border border-slate-800 focus:border-amber-500/40 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-700 focus:outline-none transition-colors font-mono"
              />
            </div>

            {/* Custom Business Interest */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                {language === "ig" ? "Chọrọ ire gịnị? (Optional):" : "Interested in? (Optional):"}
              </label>
              <input
                type="text"
                value={interestInput}
                onChange={(e) => setInterestInput(e.target.value)}
                placeholder="e.g. Okpa, Akara"
                className="w-full bg-slate-900 border border-slate-800 focus:border-amber-500/40 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-700 focus:outline-none transition-colors"
              />
            </div>
          </div>

          {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
        </div>
      </div>

      {/* Action Button */}
      <div className="mb-6">
        <button
          type="button"
          onClick={handleNext}
          className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-xl hover:shadow-amber-500/10 cursor-pointer transition-all"
        >
          <span>{language === "ig" ? "Chọta Atụmatụ Ọrụ" : "Find Match Ideas"}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
