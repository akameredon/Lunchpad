import React from "react";
import { Sparkles, Wifi } from "lucide-react";

interface MobileFrameProps {
  children: React.ReactNode;
}

export default function MobileFrame({ children }: MobileFrameProps) {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-0 sm:p-4 md:p-8 font-sans">
      {/* Outer Glow Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl -z-10 animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl -z-10 animate-pulse pointer-events-none" style={{ animationDelay: "2s" }}></div>

      {/* Main viewport frame */}
      <div className="w-full max-w-md h-[100vh] sm:h-[840px] bg-slate-950 border-0 sm:border-8 border-slate-800 rounded-none sm:rounded-[36px] shadow-2xl relative overflow-hidden flex flex-col">
        {/* Mobile Status Bar (Top) */}
        <div className="bg-slate-950 px-6 pt-3 pb-1 flex items-center justify-between text-[11px] text-slate-500 font-mono select-none border-b border-slate-900">
          <div className="font-semibold tracking-wider">LAUNCHPAD NG</div>
          <div className="flex items-center gap-1.5">
            <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
            <Wifi className="w-3.5 h-3.5 text-slate-400" />
            <span>3G/4G</span>
          </div>
        </div>

        {/* Dynamic content scrollable area */}
        <div className="flex-1 overflow-y-auto bg-slate-950 text-slate-100 flex flex-col relative">
          {children}
        </div>

        {/* Mobile Navigation Indicator Bar (Bottom) */}
        <div className="bg-slate-950 py-2.5 flex items-center justify-center border-t border-slate-900 select-none">
          <div className="w-28 h-1 bg-slate-700 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
