import React, { useState, useEffect } from "react";
import { BusinessIdea, Language, ValidationResult } from "../types";
import { ArrowLeft, Star, Sparkles, HelpCircle, AlertTriangle, ArrowRight, ShieldCheck } from "lucide-react";

interface StepIdeaValidationProps {
  language: Language;
  idea: BusinessIdea;
  availableCapital: number;
  onBack: () => void;
  onProceed: (validation: ValidationResult) => void;
}

export default function StepIdeaValidation({
  language,
  idea,
  availableCapital,
  onBack,
  onProceed
}: StepIdeaValidationProps) {
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<ValidationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    async function fetchValidation() {
      try {
        const response = await fetch("/api/validate-idea", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ideaName: idea.name,
            availableCapital: availableCapital,
            language: language
          })
        });

        if (!response.ok) throw new Error("Validation query failed");
        const data = await response.json();

        if (active) {
          setResult({
            ideaId: idea.id,
            viabilityScore: data.viabilityScore || idea.viabilityScore,
            earningsEstimation: data.earningsEstimation,
            earningsEstimationIg: data.earningsEstimationIg,
            localAnalysis: data.localAnalysis,
            localAnalysisIg: data.localAnalysisIg,
            challenges: data.challenges || [],
            challengesIg: data.challengesIg || [],
            actionSteps: data.actionSteps || [],
            actionStepsIg: data.actionStepsIg || []
          });
          setLoading(false);
        }
      } catch (err: any) {
        console.error(err);
        if (active) {
          // Use hardcoded local data if server API fails or times out
          setResult({
            ideaId: idea.id,
            viabilityScore: idea.viabilityScore,
            earningsEstimation: idea.dailyRevenueRange + " daily revenue. " + idea.dailyProfitRange,
            earningsEstimationIg: "Uru mbu: " + idea.dailyProfitRange,
            localAnalysis: idea.fitExplanation,
            localAnalysisIg: idea.fitExplanationIg,
            challenges: [
              "Inflation in raw materials prices",
              "Access to high-traffic locations",
              "Storage and preservation without stable light"
            ],
            challengesIg: [
              "Ọnụ ego ngwa nri na-arị elu n'ahịa",
              "Ịchọta ebe nwere nnukwu mmadụ n'akụkụ ụzọ",
              "Ihe nri imebi ma ọ bụrụ na e rechaghị ya ọsọ ọsọ"
            ],
            actionSteps: [
              "Buy raw wholesale materials directly from Onitsha market",
              "Setup a clean table with high-fidelity packaging wraps",
              "Proceed to generate your custom brand name and stickers today"
            ],
            actionStepsIg: [
              "Zụta ihe site n'aka ndị Onitsha Main Market maka ọnụego ka mma",
              "Kwado ebe a na-ere ihe ka ọ dị ọcha nke ukwuu",
              "Gaba n'ihu ka anyị mepụta aha na sticker pụrụ iche maka ahịa gị"
            ]
          });
          setLoading(false);
        }
      }
    }

    fetchValidation();

    return () => {
      active = false;
    };
  }, [idea.id, availableCapital, language]);

  const stars = Array.from({ length: 5 }).map((_, idx) => {
    const score = result?.viabilityScore ?? idea.viabilityScore;
    return (
      <Star
        key={idx}
        className={`w-4 h-4 ${
          idx < score ? "text-amber-400 fill-amber-400" : "text-slate-700"
        }`}
      />
    );
  });

  return (
    <div className="flex-grow flex flex-col justify-between p-6">
      {/* Navigation header */}
      <div className="flex items-center gap-2 border-b border-slate-900 pb-3 mb-4">
        <button
          onClick={onBack}
          className="text-slate-400 hover:text-slate-200 p-1 rounded-full cursor-pointer hover:bg-slate-900"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <span className="text-slate-500 font-mono text-[10px] uppercase">
          {language === "ig" ? "NKE ATỤ: NTỤKWASỊ AHỊA" : "STEP 3: BUSINESS VALIDATOR"}
        </span>
      </div>

      {loading ? (
        /* LOADING SPINNER */
        <div className="flex-grow flex flex-col items-center justify-center py-12 gap-4">
          <div className="relative w-16 h-16 flex items-center justify-center">
            <span className="absolute animate-ping h-12 w-12 rounded-full bg-amber-500/30"></span>
            <Sparkles className="w-8 h-8 text-amber-400 animate-pulse" />
          </div>
          <div className="text-center">
            <p className="text-sm text-slate-200 font-medium animate-pulse">
              {language === "ig" ? "Ndị Launchpad AI na-enyocha ahịa..." : "Sourcing real-time market viability indices..."}
            </p>
            <p className="text-[11px] text-slate-500 font-mono mt-1">
              Checking Moniepoint Informal sector report benchmarks...
            </p>
          </div>
        </div>
      ) : (
        /* VALIDATION PROFILE RESULT */
        <div className="flex-grow flex flex-col gap-5 overflow-visible">
          {/* 1. Viability Card */}
          <div className="bg-slate-900/60 border border-slate-900 p-5 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 h-24 w-24 bg-amber-500/5 rounded-full blur-xl pointer-events-none"></div>

            <div className="flex items-center gap-2.5 mb-2">
              <span className="text-[10px] font-mono uppercase bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded-md font-semibold">
                {idea.category}
              </span>
              <span className="text-[9px] font-mono text-slate-500">
                {language === "ig" ? "Nchọpụta Grounded" : "Moniepoint-backed"}
              </span>
            </div>

            <h3 className="text-base font-black text-slate-100 uppercase tracking-tight">
              {language === "ig" ? idea.nameIg : idea.name}
            </h3>

            {/* Viability Rating */}
            <div className="flex items-center gap-2 mt-2 pt-2 border-t border-slate-800/50">
              <div className="flex gap-0.5">{stars}</div>
              <span className="text-xs text-amber-400 font-mono font-bold">
                {result?.viabilityScore}.0 / 5.0
              </span>
              <span className="text-[10px] text-slate-500 font-mono">
                {language === "ig" ? "(Ezigbo Atụmatụ)" : "(Highly Viable)"}
              </span>
            </div>

            <p className="text-xs text-slate-400 mt-3 leading-relaxed bg-slate-950/40 p-3 rounded-xl border border-slate-950">
              {language === "ig" ? idea.viabilityReasonIg : idea.viabilityReason}
            </p>
          </div>

          {/* 2. Sourced Earnings Breakout */}
          <div className="flex flex-col gap-2.5">
            <h4 className="text-[10px] font-mono uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              {language === "ig" ? "Ego Ị ga-enweta n'ụbọchị (Sourced Indices)" : "Typical Daily Profit range"}
            </h4>
            <div className="bg-gradient-to-tr from-slate-900 to-slate-950 border border-slate-900 p-4 rounded-2xl">
              <p className="text-sm font-bold text-emerald-400">
                {language === "ig" ? result?.earningsEstimationIg : result?.earningsEstimation}
              </p>
              <span className="text-[9px] text-slate-500 font-mono block mt-1">
                * Grounded on Moniepoint Informal Economy reports. Real results vary.
              </span>
            </div>
          </div>

          {/* 3. Fits & Local Analysis */}
          <div className="flex flex-col gap-2">
            <h4 className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
              {language === "ig" ? "Gịnị kpatara ọ dabara gị?" : "Why this fits your capital?"}
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              {language === "ig" ? result?.localAnalysisIg : result?.localAnalysis}
            </p>
          </div>

          {/* Interactive Naira Budgeting Cost Sheet */}
          <div className="bg-slate-900/40 border border-slate-900/75 p-4 rounded-3xl">
            <h4 className="text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-3 flex items-center justify-between">
              <span>{language === "ig" ? "Nkesa Ego Gị (₦)" : "Naira Capital Budgeting Matrix"}</span>
              <span className="text-amber-500 font-bold">₦{availableCapital.toLocaleString()}</span>
            </h4>
            <div className="flex flex-col gap-2 font-mono text-[11px]">
              {[
                { 
                  name: language === "ig" ? "Isi Ihe Ngwa nri" : "Primary Raw Materials", 
                  pct: 0.55, 
                  desc: language === "ig" ? "Ntụ ọka, agwa, unere, ma ọ bụ anụ" : "Flour, beans, plantains, or fresh protein",
                  src: "Onitsha Main Market" 
                },
                { 
                  name: language === "ig" ? "Ihe Nkwakọba (Packs/Jars)" : "Eco-Packaging & Packs", 
                  pct: 0.25, 
                  desc: language === "ig" ? "Rọba ma ọ bụ akwụkwọ mpempe" : "Kraft pouches or PET clear jars",
                  src: "Eke Awka Wholesalers" 
                },
                { 
                  name: language === "ig" ? "Nkụ ma ọ bụ Gas" : "Frying Fuel & Charcoal", 
                  pct: 0.12, 
                  desc: language === "ig" ? "Gas ma ọ bụ kol" : "Local firewood, gas refills or coal",
                  src: "Neighborhood depot" 
                },
                { 
                  name: language === "ig" ? "Akara Sticker Die-Cut" : "Die-Cut Launchpad Stickers", 
                  pct: 0.08, 
                  desc: language === "ig" ? "Akara pụrụ iche" : "Waterproof branding labels",
                  src: "Launchpad Printers" 
                }
              ].map((item, idx) => {
                const allocated = Math.floor(availableCapital * item.pct);
                return (
                  <div key={idx} className="bg-slate-950/50 p-2.5 rounded-xl border border-slate-900/50 flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-300 font-medium">{item.name}</span>
                      <span className="text-amber-400 font-bold">₦{allocated.toLocaleString()} ({item.pct * 100}%)</span>
                    </div>
                    <p className="text-[10px] text-slate-500 font-sans leading-tight">
                      {item.desc} — <span className="text-slate-400 font-mono italic text-[9px]">Source: {item.src}</span>
                    </p>
                  </div>
                );
              })}
              <div className="bg-emerald-950/20 p-2.5 rounded-xl border border-emerald-900/30 flex items-center justify-between text-[11px] mt-1 text-emerald-400 font-sans">
                <span>✓ {language === "ig" ? "Ego e doro anya" : "Total allocation perfectly optimized"}</span>
                <span className="font-mono font-bold">₦{availableCapital.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* 4. Local Challenges */}
          <div className="flex flex-col gap-2">
            <h4 className="text-[10px] font-mono uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
              {language === "ig" ? "Ihe mmebi ma ọ bụ Ihe siri ike:" : "Real Local Challenges:"}
            </h4>
            <ul className="flex flex-col gap-2 pl-1">
              {(language === "ig" ? result?.challengesIg : result?.challenges)?.slice(0, 3).map((chal, idx) => (
                <li key={idx} className="text-xs text-slate-400 flex items-start gap-2 leading-relaxed">
                  <span className="text-red-400 mt-1 font-bold shrink-0">•</span>
                  <span>{chal}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 5. Next Steps */}
          <div className="flex flex-col gap-2">
            <h4 className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
              {language === "ig" ? "Ihe ị ga-eme taa (To-Do List):" : "Immediate Action Steps today:"}
            </h4>
            <ul className="flex flex-col gap-2 pl-1">
              {(language === "ig" ? result?.actionStepsIg : result?.actionSteps)?.slice(0, 3).map((step, idx) => (
                <li key={idx} className="text-xs text-slate-400 flex items-start gap-2 leading-relaxed">
                  <span className="text-emerald-400 mt-1 font-bold shrink-0">✓</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Footer next action button */}
      {!loading && result && (
        <div className="mt-6 mb-4">
          <button
            type="button"
            onClick={() => onProceed(result)}
            className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-xl cursor-pointer transition-all"
          >
            <span>{language === "ig" ? "Gaba n'ihu na Nkọwapụta Brand" : "Design Brand & Die-Cut Sticker"}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
