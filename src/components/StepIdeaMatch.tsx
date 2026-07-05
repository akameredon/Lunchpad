import React from "react";
import { BusinessIdea, Language } from "../types";
import { ArrowLeft, Star, ChevronRight, Award, Sparkles, BookOpen } from "lucide-react";
import { getMatchingIdeas } from "../data";

interface StepIdeaMatchProps {
  language: Language;
  availableCapital: number;
  onBack: () => void;
  onSelectIdea: (idea: BusinessIdea) => void;
}

export default function StepIdeaMatch({ language, availableCapital, onBack, onSelectIdea }: StepIdeaMatchProps) {
  // Get ideas matching the capital
  const matchedIdeas = getMatchingIdeas(availableCapital);

  return (
    <div className="flex-1 flex flex-col justify-between p-6">
      {/* Top Navigation Row */}
      <div className="flex items-center gap-2 border-b border-slate-900 pb-3 mb-4">
        <button
          onClick={onBack}
          className="text-slate-400 hover:text-slate-200 p-1 rounded-full cursor-pointer hover:bg-slate-900"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <span className="text-slate-500 font-mono text-[10px] uppercase">
          {language === "ig" ? `NKE ABỤỌ: AHỊA ADỊRỊ ₦${availableCapital.toLocaleString()}` : `STEP 2: IDEAS FOR ₦${availableCapital.toLocaleString()}`}
        </span>
      </div>

      <div className="flex-grow flex flex-col gap-4">
        {/* Header Display */}
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            {language === "ig" ? "Atụmatụ Kwesịrị Ego Gị" : "Feasible Matches For You"}
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-[280px]">
            {language === "ig"
              ? "Atụmatụ ndị a dabara adaba n'ego gị, mụta uru ha na Moniepoint data:"
              : "Compare these realistic business types that fit your budget. Grounded in actual informal sector benchmarks:"}
          </p>
        </div>

        {/* Ideas Comparative Stack */}
        <div className="flex flex-col gap-3.5 my-2">
          {matchedIdeas.length === 0 ? (
            <div className="bg-slate-900/40 rounded-2xl p-6 text-center border border-slate-800">
              <p className="text-xs text-slate-400">
                {language === "ig"
                  ? "Atụmatụ ahụghị maka ego a. Biko laghachi azụ gbanwee ego gị ka ọ bụrụ opekata mpe ₦15,000."
                  : "No exact matches found for this budget. Please go back and select a higher starting capital (e.g. ₦15,000+)."}
              </p>
            </div>
          ) : (
            matchedIdeas.map((idea) => {
              const stars = Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className={`w-3 h-3 ${
                    idx < idea.viabilityScore
                      ? "text-amber-400 fill-amber-400"
                      : "text-slate-700"
                  }`}
                />
              ));

              return (
                <button
                  key={idea.id}
                  onClick={() => onSelectIdea(idea)}
                  className="w-full text-left bg-slate-900 hover:bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 p-4 rounded-2xl transition-all cursor-pointer flex gap-4 hover:shadow-xl relative overflow-hidden group"
                >
                  {/* Subtle hover gradient indicator */}
                  <div className="absolute top-0 bottom-0 left-0 w-1 bg-amber-500 transform scale-y-0 group-hover:scale-y-100 transition-transform origin-top"></div>

                  <div className="flex-1">
                    {/* Category tag */}
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[9px] font-mono uppercase bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded-md font-semibold">
                        {idea.category}
                      </span>
                      {/* Moniepoint indicator icon */}
                      <span className="flex items-center gap-1 text-[8px] font-mono text-slate-500 uppercase">
                        <BookOpen className="w-2.5 h-2.5 text-slate-600" />
                        Grounded data
                      </span>
                    </div>

                    {/* Idea names */}
                    <h3 className="text-sm font-bold text-slate-100 group-hover:text-amber-400 transition-colors">
                      {language === "ig" ? idea.nameIg : idea.name}
                    </h3>
                    {language === "ig" && (
                      <p className="text-[10px] text-slate-500 font-medium">
                        {idea.name}
                      </p>
                    )}

                    {/* Pricing metrics */}
                    <div className="grid grid-cols-2 gap-2 mt-3 pt-2.5 border-t border-slate-800/60 text-[11px] font-mono">
                      <div>
                        <span className="text-slate-500 block uppercase text-[8px] tracking-wider">
                          {language === "ig" ? "Ego Mbido:" : "Cost To Start:"}
                        </span>
                        <strong className="text-slate-300">
                          ₦{idea.startCapitalMin.toLocaleString()} - ₦{idea.startCapitalMax.toLocaleString()}
                        </strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block uppercase text-[8px] tracking-wider">
                          {language === "ig" ? "Uru n'ụbọchị:" : "Typical Profit:"}
                        </span>
                        <strong className="text-emerald-400">
                          {language === "ig" ? "₦2.5k - ₦9k/ụbọchị" : idea.dailyProfitRange.replace(" (Estimated Range)", "")}
                        </strong>
                      </div>
                    </div>

                    {/* Viability rating stars */}
                    <div className="flex items-center gap-1.5 mt-3">
                      <div className="flex gap-0.5">{stars}</div>
                      <span className="text-[9px] text-slate-500 font-mono">
                        ({idea.viabilityScore}.0 Viability)
                      </span>
                    </div>
                  </div>

                  {/* Forward arrow */}
                  <div className="flex items-center justify-center text-slate-500 group-hover:text-amber-400 transition-colors pl-2">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Footer support citation */}
      <div className="mt-4 pt-3 border-t border-slate-900 text-[10px] text-slate-500 font-mono flex items-center gap-1.5 text-center justify-center">
        <Award className="w-3.5 h-3.5 text-amber-500/75" />
        <span>Sourced from Moniepoint's Informal Economy report metrics.</span>
      </div>
    </div>
  );
}
