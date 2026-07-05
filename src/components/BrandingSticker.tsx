import React from "react";
import { Flame, Sprout, Soup, Heart, Cookie, Coffee, HelpCircle, Award, Sun, Zap } from "lucide-react";
import { BrandingConcept } from "../types";

interface BrandingStickerProps {
  concept: BrandingConcept;
  containerType: string;
  customImage?: string | null;
}

// Map icon string names to real Lucide icons
export const LucideIconMapper: Record<string, React.ComponentType<any>> = {
  Flame: Flame,
  Sprout: Sprout,
  Soup: Soup,
  Heart: Heart,
  Cookie: Cookie,
  Coffee: Coffee,
  Award: Award,
  Sun: Sun,
  Zap: Zap
};

export default function BrandingSticker({ concept, containerType, customImage }: BrandingStickerProps) {
  const {
    brandName,
    slogan,
    stickerShape,
    primaryColor,
    secondaryColor,
    iconType,
    stickerPosition
  } = concept;

  const IconComponent = LucideIconMapper[iconType] || Sprout;

  // Render SVG paths for custom die-cut sticker shapes
  // These represent physically producible die-cuts
  const renderStickerShape = () => {
    switch (stickerShape) {
      case "leaf-contour":
        return (
          <svg className="w-full h-full drop-shadow-xl" viewBox="0 0 200 200">
            {/* Soft border outer cut path */}
            <path
              d="M 100 10 C 160 50, 190 100, 100 190 C 10 100, 40 50, 100 10 Z"
              fill={secondaryColor}
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeDasharray="4 2"
            />
            {/* Inner sticker body */}
            <path
              d="M 100 16 C 150 53, 178 98, 100 180 C 22 98, 50 53, 100 16 Z"
              fill={primaryColor}
            />
          </svg>
        );

      case "burst-contour":
        return (
          <svg className="w-full h-full drop-shadow-xl" viewBox="0 0 200 200">
            {/* Outer cut path (Spiky starburst) */}
            <polygon
              points="100,10 120,40 150,30 145,60 175,70 155,95 180,120 150,130 155,160 125,155 115,185 100,170 85,185 75,155 45,160 50,130 20,120 45,95 25,70 55,60 50,30 80,40"
              fill={secondaryColor}
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeDasharray="4 2"
            />
            {/* Inner starburst */}
            <polygon
              points="100,16 117,43 144,34 140,61 167,70 149,93 171,115 144,124 149,151 122,147 113,174 100,160 87,174 78,147 51,151 56,124 29,115 51,93 33,70 60,61 56,34 83,43"
              fill={primaryColor}
            />
          </svg>
        );

      case "wave-contour":
        return (
          <svg className="w-full h-full drop-shadow-xl" viewBox="0 0 200 200">
            {/* Outer cut path (Scalloped wave edge) */}
            <path
              d="M 100 15 C 120 10, 140 25, 155 40 C 170 55, 185 75, 180 95 C 175 115, 185 135, 170 150 C 155 165, 135 175, 115 180 C 95 185, 75 175, 60 170 C 45 165, 25 175, 15 155 C 5 135, 15 115, 15 95 C 15 75, 5 55, 20 40 C 35 25, 55 15, 75 20 C 85 22, 95 18, 100 15 Z"
              fill={secondaryColor}
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeDasharray="4 2"
            />
            {/* Inner scallop */}
            <path
              d="M 100 21 C 118 16, 136 29, 150 43 C 164 57, 177 75, 173 93 C 169 111, 178 129, 165 143 C 152 157, 133 166, 115 171 C 97 176, 79 167, 65 162 C 51 157, 33 166, 23 148 C 13 130, 22 111, 22 93 C 22 75, 13 57, 26 43 C 39 29, 58 20, 76 25 C 85 27, 94 23, 100 21 Z"
              fill={primaryColor}
            />
          </svg>
        );

      case "shield-contour":
        return (
          <svg className="w-full h-full drop-shadow-xl" viewBox="0 0 200 200">
            {/* Traditional Shield shape */}
            <path
              d="M 30 30 C 80 15, 120 15, 170 30 C 170 100, 150 150, 100 185 C 50 150, 30 100, 30 30 Z"
              fill={secondaryColor}
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeDasharray="4 2"
            />
            <path
              d="M 36 36 C 82 22, 118 22, 164 36 C 164 100, 145 145, 100 177 C 55 145, 36 100, 36 36 Z"
              fill={primaryColor}
            />
          </svg>
        );

      case "badge-contour":
        return (
          <svg className="w-full h-full drop-shadow-xl" viewBox="0 0 200 200">
            {/* Elegant Hexagonal Badge contour */}
            <polygon
              points="100,10 180,50 180,150 100,190 20,150 20,50"
              fill={secondaryColor}
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeDasharray="4 2"
            />
            <polygon
              points="100,17 172,53 172,147 100,183 28,147 28,53"
              fill={primaryColor}
            />
          </svg>
        );

      default: // circle-contour or rounded circular stamp
        return (
          <svg className="w-full h-full drop-shadow-xl" viewBox="0 0 200 200">
            {/* Rippled circle cut path */}
            <circle
              cx="100"
              cy="100"
              r="85"
              fill={secondaryColor}
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeDasharray="4 2"
            />
            <circle
              cx="100"
              cy="100"
              r="79"
              fill={primaryColor}
            />
          </svg>
        );
    }
  };

  // Render physical container based on product selection
  const renderPhysicalContainer = () => {
    if (customImage) {
      return (
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className="w-full h-full relative overflow-hidden rounded-2xl border border-slate-800">
            <img
              src={customImage}
              alt="Custom Packaging Backdrop"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Dark glass overlay for readability */}
            <div className="absolute inset-0 bg-slate-950/20 backdrop-brightness-75 pointer-events-none"></div>
          </div>
        </div>
      );
    }

    const isOkpa = containerType.toLowerCase().includes("okpa") || brandName.toLowerCase().includes("okpa");
    const isAkara = containerType.toLowerCase().includes("akara") || brandName.toLowerCase().includes("akara");
    const isSoup = containerType.toLowerCase().includes("soup") || brandName.toLowerCase().includes("soup");
    const isChinChin = containerType.toLowerCase().includes("chin") || brandName.toLowerCase().includes("chin");
    const isKuliKuli = containerType.toLowerCase().includes("kuli") || brandName.toLowerCase().includes("kuli");

    if (isOkpa) {
      // Traditional leafy parcel structure or kraft box
      return (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-56 h-56 bg-gradient-to-b from-green-800 to-green-950 rounded-[48%_52%_45%_55%_/_40%_60%_40%_60%] shadow-inner border-t-2 border-green-700 relative overflow-hidden flex items-center justify-center">
            {/* Leaf veins textures */}
            <div className="absolute top-0 bottom-0 left-1/2 w-[1.5px] bg-green-700/60 rotate-12"></div>
            <div className="absolute top-1/4 bottom-1/4 left-1/4 right-1/4 border-l border-green-700/30 rounded-full rotate-45"></div>
            <div className="absolute top-1/3 bottom-1/3 left-1/3 right-1/3 border-r border-green-700/30 rounded-full -rotate-45"></div>
            
            {/* Wrapped string string effect */}
            <div className="absolute w-[2px] h-full bg-amber-900/60 left-[45%] -rotate-6 shadow"></div>
            <div className="absolute h-[2px] w-full bg-amber-900/60 top-[55%] rotate-3 shadow"></div>
          </div>
        </div>
      );
    }

    if (isAkara) {
      // Kraft paper take-away bag
      return (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-48 h-64 bg-gradient-to-b from-amber-700 to-amber-900 rounded-2xl relative shadow-lg flex flex-col border border-amber-600/30">
            {/* Bag fold lines */}
            <div className="h-10 bg-amber-800 rounded-t-2xl border-b border-amber-600/30 shadow-inner flex items-center justify-center">
              <div className="w-16 h-3 bg-slate-950/20 rounded-full"></div>
            </div>
            <div className="flex-1 bg-gradient-to-tr from-amber-800 to-amber-900 flex items-center justify-center">
              <div className="w-[1px] h-full bg-amber-950/30 absolute left-8"></div>
              <div className="w-[1px] h-full bg-amber-950/30 absolute right-8"></div>
            </div>
          </div>
        </div>
      );
    }

    if (isSoup) {
      // Hot takeaway soup bowl with lid
      return (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            {/* Bowl Body (angled) */}
            <div className="w-56 h-40 bg-gradient-to-b from-slate-200 to-slate-400 rounded-b-[40px] shadow-2xl relative border-t-4 border-slate-100 flex items-center justify-center">
              {/* Liquid indicator inside bowl */}
              <div className="absolute inset-x-2 bottom-2 top-8 bg-gradient-to-b from-amber-950/40 to-slate-400 rounded-b-[32px]"></div>
            </div>
            {/* Transparent Lid Rim on top */}
            <div className="w-60 h-10 bg-slate-100/70 backdrop-blur-xs rounded-full border border-white/50 shadow-md absolute -top-5 left-1/2 -translate-x-1/2 flex items-center justify-center">
              <div className="w-52 h-6 bg-slate-200/50 rounded-full border border-slate-300"></div>
            </div>
          </div>
        </div>
      );
    }

    if (isChinChin || isKuliKuli) {
      // Beautiful clear glass/plastic jar with dark gold lid
      return (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative flex flex-col items-center">
            {/* Lid */}
            <div className="w-36 h-6 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 rounded-md border border-amber-400/40 shadow-md z-10"></div>
            {/* Jar glass body */}
            <div className="w-48 h-60 bg-slate-200/20 backdrop-blur-xs rounded-3xl border border-white/30 shadow-2xl relative overflow-hidden flex items-center justify-center">
              {/* Snacks inside the jar */}
              <div className="absolute bottom-2 inset-x-2 h-44 bg-gradient-to-t from-amber-800/80 to-amber-500/20 rounded-b-2xl p-4 flex flex-wrap gap-1.5 overflow-hidden items-end justify-center select-none opacity-90">
                {Array.from({ length: 45 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-3.5 h-3.5 bg-gradient-to-tr from-amber-600 to-amber-400 rounded-xs shadow-sm"
                    style={{
                      transform: `rotate(${Math.sin(i) * 45}deg) translateY(${Math.cos(i) * 4}px)`,
                      opacity: 0.8 + (i % 3) * 0.1
                    }}
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Default container: Modern eco Kraft Paper Container Wrap
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-48 h-48 bg-gradient-to-b from-amber-800/90 to-amber-950 rounded-[2rem] shadow-xl border border-amber-700/20 flex items-center justify-center relative overflow-hidden">
          <div className="absolute w-20 h-[500px] bg-slate-950/10 rotate-45 pointer-events-none"></div>
        </div>
      </div>
    );
  };

  // Sticker sizing and positioning
  const getStickerStyle = () => {
    switch (stickerPosition) {
      case "top":
        return "top-14 w-32 h-32";
      case "wrapped":
        return "bottom-6 left-6 right-6 h-36 opacity-95 scale-x-110";
      default:
        return "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32";
    }
  };

  return (
    <div className="w-full h-80 relative flex items-center justify-center overflow-hidden rounded-3xl border border-slate-900/50 bg-radial from-slate-900 to-slate-950 p-6 shadow-inner select-none">
      
      {/* Background radial lines and stars */}
      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:16px_16px]"></div>

      {/* 1. Render the physical container package */}
      {renderPhysicalContainer()}

      {/* 2. Overlaid Die-Cut sticker */}
      <div className={`absolute ${getStickerStyle()} flex items-center justify-center z-20 transition-all duration-300 transform`}>
        {/* Shape backdrop */}
        <div className="absolute inset-0">
          {renderStickerShape()}
        </div>

        {/* Sticker Content layer */}
        <div className="absolute inset-4 flex flex-col items-center justify-center text-center p-1.5">
          {/* Logo Icon */}
          <IconComponent
            className="w-5 h-5 mb-1 animate-pulse"
            style={{ color: secondaryColor }}
          />
          
          {/* Brand Name */}
          <h4
            className="text-[11px] font-sans font-black tracking-tight leading-none uppercase truncate max-w-[100px]"
            style={{ color: secondaryColor }}
          >
            {brandName}
          </h4>

          {/* Slogan */}
          <p
            className="text-[7px] font-mono font-medium tracking-wide mt-1 uppercase max-w-[90px] leading-tight line-clamp-2"
            style={{ color: secondaryColor, opacity: 0.85 }}
          >
            "{slogan}"
          </p>

          {/* Die-Cut Quality seal */}
          <div
            className="text-[5px] font-mono tracking-widest mt-1 uppercase opacity-60"
            style={{ color: secondaryColor }}
          >
            Premium Quality
          </div>
        </div>

        {/* Realistic glossy sticker glare shine effect */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none rotate-45"></div>
      </div>

      {/* Bottom badge overlay details */}
      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-mono text-slate-500 bg-slate-950/65 px-3 py-1.5 rounded-full border border-slate-900 backdrop-blur-xs z-30">
        <span className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: primaryColor }}></span>
          Shape: <strong className="text-slate-300 capitalize">{stickerShape.replace("-", " ")}</strong>
        </span>
        <span className="text-amber-500/80 uppercase font-semibold">Ordered feasibility ✓</span>
      </div>
    </div>
  );
}
