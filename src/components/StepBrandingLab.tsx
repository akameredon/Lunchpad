import React, { useState, useEffect } from "react";
import { BrandingConcept, BusinessIdea, Language, Order, ValidationResult } from "../types";
import { ArrowLeft, Sparkles, Sliders, Check, ShoppingCart, Info, RefreshCw, Layers, Camera, Upload, X, Eye, Volume2 } from "lucide-react";
import BrandingSticker, { LucideIconMapper } from "./BrandingSticker";

interface StepBrandingLabProps {
  language: Language;
  idea: BusinessIdea;
  validation: ValidationResult;
  onBack: () => void;
  onOrderPlaced: (order: Order) => void;
}

export default function StepBrandingLab({
  language,
  idea,
  validation,
  onBack,
  onOrderPlaced
}: StepBrandingLabProps) {
  const [loading, setLoading] = useState(true);
  const [concept, setConcept] = useState<BrandingConcept | null>(null);
  const [showEditor, setShowEditor] = useState(false);

  // Custom Backdrop States
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [flashActive, setFlashActive] = useState(false);

  // Sticker Order details
  const [quantity, setQuantity] = useState<number>(250);
  const [phoneInput, setPhoneInput] = useState<string>("");
  const [orderSubmitting, setOrderSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  // Editable brand states
  const [editableName, setEditableName] = useState("");
  const [editableSlogan, setEditableSlogan] = useState("");
  const [selectedShape, setSelectedShape] = useState<any>("leaf-contour");
  const [selectedPrimaryColor, setSelectedPrimaryColor] = useState("#F59E0B");
  const [selectedSecondaryColor, setSelectedSecondaryColor] = useState("#15803D");
  const [selectedIcon, setSelectedIcon] = useState("Sprout");

  // Load and generate the branding via Gemini
  useEffect(() => {
    let active = true;
    setLoading(true);

    async function generateBranding() {
      try {
        const response = await fetch("/api/generate-branding", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ideaName: idea.name,
            packagingDescription: idea.containerType,
            language: language
          })
        });

        if (!response.ok) throw new Error("Branding generation failed");
        const data = await response.json();

        if (active) {
          const generated: BrandingConcept = {
            id: Math.random().toString(),
            ideaId: idea.id,
            brandName: data.brandName,
            brandNameIg: data.brandNameIg,
            slogan: data.slogan,
            sloganIg: data.sloganIg,
            stickerShape: data.stickerShape || "leaf-contour",
            primaryColor: data.primaryColor || "#F59E0B",
            secondaryColor: data.secondaryColor || "#15803D",
            iconType: data.iconType || "Sprout",
            packagingStyle: data.packagingStyle,
            packagingStyleIg: data.packagingStyleIg,
            stickerPosition: data.stickerPosition || "center",
            description: data.description,
            descriptionIg: data.descriptionIg
          };

          setConcept(generated);
          
          // Seed editor values
          setEditableName(language === "ig" ? generated.brandNameIg : generated.brandName);
          setEditableSlogan(language === "ig" ? generated.sloganIg : generated.slogan);
          setSelectedShape(generated.stickerShape);
          setSelectedPrimaryColor(generated.primaryColor);
          setSelectedSecondaryColor(generated.secondaryColor);
          setSelectedIcon(generated.iconType);

          setLoading(false);
        }
      } catch (err) {
        console.error(err);
        if (active) {
          // Fallback standard concept if API fails
          const fallback: BrandingConcept = {
            id: Math.random().toString(),
            ideaId: idea.id,
            brandName: `Ngozi's Tasty ${idea.name.split(" ").slice(-1)[0]}`,
            brandNameIg: `Ngozi Diụto ${idea.nameIg.split(" ").slice(-1)[0]}`,
            slogan: "Fresh, Nutritious, and Spiced with Love!",
            sloganIg: "Ọhụrụ, Na-edozi Ahụ, na Di ụtọ!",
            stickerShape: "leaf-contour",
            primaryColor: "#EAB308",
            secondaryColor: "#15803D",
            iconType: "Sprout",
            packagingStyle: idea.containerType,
            packagingStyleIg: idea.containerTypeIg,
            stickerPosition: "center",
            description: "Beautiful clean wrapper with standard Anambra traditional leaves style. Premium gloss sticker.",
            descriptionIg: "Ihe nkwakọba dị ọcha mara mma nwere ụdị akwụkwọ nri Anambra. Sticker mara mma n'elu."
          };
          setConcept(fallback);
          
          setEditableName(language === "ig" ? fallback.brandNameIg : fallback.brandName);
          setEditableSlogan(language === "ig" ? fallback.sloganIg : fallback.slogan);
          setSelectedShape(fallback.stickerShape);
          setSelectedPrimaryColor(fallback.primaryColor);
          setSelectedSecondaryColor(fallback.secondaryColor);
          setSelectedIcon(fallback.iconType);

          setLoading(false);
        }
      }
    }

    generateBranding();

    return () => {
      active = false;
    };
  }, [idea.id, language]);

  // Calculate prices (Naira)
  const getPriceEstimate = (qty: number) => {
    if (qty === 100) return 9000;
    if (qty === 250) return 18000;
    if (qty === 500) return 32000;
    return qty * 65; // custom qty rate
  };

  const handleOrderSubmit = () => {
    if (!phoneInput.trim()) {
      return;
    }
    setOrderSubmitting(true);

    const mockOrder: Order = {
      id: "ORD-" + Math.floor(1000 + Math.random() * 9000),
      phone: phoneInput,
      ideaName: idea.name,
      brandName: editableName,
      stickerShape: selectedShape,
      quantity: quantity,
      priceEstimate: getPriceEstimate(quantity),
      status: "pending",
      createdAt: new Date().toLocaleDateString()
    };

    setTimeout(() => {
      setOrderSubmitting(false);
      setOrderSuccess(true);
      onOrderPlaced(mockOrder);
    }, 1500);
  };

  // Text-to-Speech audio assistant
  const speakBrandConcept = () => {
    if (!concept) return;
    const voiceText = language === "ig"
      ? `Aha brand ọhụrụ gị bụ ${editableName}. Slogan gị bụ: ${editableSlogan}. Anyị ga-ebipụta ya n'ụdị sticker ${selectedShape.replace("-", " ")}.`
      : `Your new brand name is ${editableName}. Slogan: ${editableSlogan}. We will print this on a custom ${selectedShape.replace("-", " ")} die-cut sticker.`;

    window.speechSynthesis?.cancel();
    const utterance = new SpeechSynthesisUtterance(voiceText);
    utterance.lang = language === "ig" ? "ig-NG" : "en-NG";
    window.speechSynthesis?.speak(utterance);
  };

  // Handle true custom file uploads
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setCustomImage(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  // Simulated Camera Snapshot with realistic local product backdrops
  const triggerCameraCountdown = () => {
    setCameraActive(true);
    setCountdown(3);

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev === null || prev <= 1) {
          clearInterval(interval);
          // Shutter flash effect
          setFlashActive(true);
          setTimeout(() => setFlashActive(false), 150);
          setCameraActive(false);

          // Select realistic context photo based on category
          let demoPhoto = "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=600&auto=format&fit=crop"; // food plate
          const nameLower = idea.name.toLowerCase();
          if (nameLower.includes("okpa")) {
            demoPhoto = "https://images.unsplash.com/photo-1564758564527-b97d79cb27c1?w=600&auto=format&fit=crop"; // green leaves wrap context
          } else if (nameLower.includes("akara")) {
            demoPhoto = "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=600&auto=format&fit=crop"; // paper bag on kitchen table
          } else if (nameLower.includes("chin") || nameLower.includes("kuli")) {
            demoPhoto = "https://images.unsplash.com/photo-1536680465769-2365207b035e?w=600&auto=format&fit=crop"; // clean jar and nuts
          } else if (nameLower.includes("soup")) {
            demoPhoto = "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&auto=format&fit=crop"; // soup bowl layout
          }

          setCustomImage(demoPhoto);
          return null;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Keep live preview concept sync
  const liveConcept: BrandingConcept | null = concept
    ? {
        ...concept,
        brandName: editableName,
        slogan: editableSlogan,
        stickerShape: selectedShape,
        primaryColor: selectedPrimaryColor,
        secondaryColor: selectedSecondaryColor,
        iconType: selectedIcon
      }
    : null;

  return (
    <div className="flex-grow flex flex-col justify-between p-6">
      {/* Navigation Header */}
      <div className="flex items-center gap-2 border-b border-slate-900 pb-3 mb-4">
        <button
          onClick={onBack}
          className="text-slate-400 hover:text-slate-200 p-1 rounded-full cursor-pointer hover:bg-slate-900"
          disabled={orderSuccess}
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <span className="text-slate-500 font-mono text-[10px] uppercase">
          {language === "ig" ? "NKE ANỌ: MEKỌBA BRAND GỊ" : "STEP 4: BRANDING GENERATOR"}
        </span>
      </div>

      {loading ? (
        /* LOADING */
        <div className="flex-grow flex flex-col items-center justify-center py-12 gap-4">
          <div className="relative w-16 h-16 flex items-center justify-center">
            <span className="absolute animate-spin h-12 w-12 rounded-full border-t-2 border-amber-500 border-r-transparent"></span>
            <RefreshCw className="w-6 h-6 text-amber-400 animate-spin" />
          </div>
          <div className="text-center">
            <p className="text-sm text-slate-200 font-medium animate-pulse">
              {language === "ig" ? "Ndị AI na-emepụta aha na sticker kwesịrị ekwesị..." : "Generating custom brand options & stickers..."}
            </p>
            <p className="text-[11px] text-slate-500 font-mono mt-1">
              Designing custom leaf & waves die-cut geometries...
            </p>
          </div>
        </div>
      ) : orderSuccess ? (
        /* ORDER SUCCESS SCREEN */
        <div className="flex-grow flex flex-col items-center justify-center py-8 text-center">
          <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center border border-emerald-500/30 mb-4 animate-bounce">
            <Check className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-100">
            {language === "ig" ? "Edobela Atụmatụ Sticker!" : "Sticker Order Placed!"}
          </h3>
          <p className="text-xs text-slate-400 mt-2 max-w-[280px] leading-relaxed mx-auto">
            {language === "ig"
              ? `Aha brand gị: "${editableName}". anyị ga-akpọ gị na nọmba +234 ${phoneInput} iji hazie mbipụta na Anambra!`
              : `Your brand design "${editableName}" is routed directly to the print workshop. We will contact you at +234 ${phoneInput} to coordinate die-cut sticker production!`}
          </p>

          <div className="bg-slate-900/60 border border-slate-900 rounded-2xl p-4 mt-6 text-left w-full font-mono text-xs">
            <p className="text-slate-500 flex justify-between">
              Order Ref: <span className="text-slate-300 font-bold">ORD-{(Math.random() * 900).toFixed(0)}</span>
            </p>
            <p className="text-slate-500 flex justify-between mt-1">
              Quantity: <span className="text-slate-300">{quantity} die-cut stickers</span>
            </p>
            <p className="text-slate-500 flex justify-between mt-1">
              Sticker Shape: <span className="text-slate-300 capitalize">{selectedShape.replace("-", " ")}</span>
            </p>
            <p className="text-slate-500 flex justify-between mt-2 pt-2 border-t border-slate-800">
              Total Cost: <span className="text-emerald-400 font-black">₦{getPriceEstimate(quantity).toLocaleString()}</span>
            </p>
          </div>

          <p className="text-[10px] text-amber-500/80 font-mono mt-6">
            ✓ Routed directly to founder's print workflow.
          </p>
        </div>
      ) : (
        /* ACTIVE BRAND LAB */
        <div className="flex-grow flex flex-col gap-4 overflow-visible">
          {/* A. Live Visual Mockup Preview */}
          <div className="relative rounded-3xl overflow-hidden">
            {/* Camera countdown flash overlay */}
            {cameraActive && (
              <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md z-40 flex flex-col items-center justify-center text-slate-100">
                <span className="text-6xl font-black text-amber-500 animate-bounce">{countdown}</span>
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mt-2">
                  {language === "ig" ? "Kwadebe ite ma ọ bụ rọba gị..." : "Hold packaging in camera center..."}
                </p>
              </div>
            )}

            {flashActive && (
              <div className="absolute inset-0 bg-white z-50 animate-fade-out duration-150"></div>
            )}

            <BrandingSticker concept={liveConcept!} containerType={idea.containerType} customImage={customImage} />
            
            {/* Live custom toggle button */}
            <button
              onClick={() => setShowEditor(!showEditor)}
              className="absolute top-4 right-4 bg-slate-950/85 hover:bg-slate-950 border border-slate-800 hover:border-amber-500/40 p-2 rounded-xl text-amber-400 z-30 flex items-center gap-1.5 text-xs cursor-pointer select-none font-mono transition-all"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>{showEditor ? (language === "ig" ? "Mechie" : "Close Lab") : (language === "ig" ? "Mezie" : "Customize")}</span>
            </button>

            {/* Clear custom backdrop button */}
            {customImage && (
              <button
                onClick={() => setCustomImage(null)}
                className="absolute top-4 left-4 bg-red-950/90 hover:bg-red-900 border border-red-800 p-2 rounded-xl text-red-200 z-30 flex items-center gap-1 text-[10px] cursor-pointer font-mono transition-colors"
                title="Reset to 3D model vector"
              >
                <X className="w-3.5 h-3.5" />
                <span>{language === "ig" ? "Hapụ rọba" : "Clear Photo"}</span>
              </button>
            )}
          </div>

          {/* Premium Packaging & Multi-sensory Interactive Controls Row */}
          <div className="grid grid-cols-3 gap-2 shrink-0">
            {/* TTS Speak Button */}
            <button
              onClick={speakBrandConcept}
              className="bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-amber-500/30 text-amber-400 font-mono text-[10px] py-2.5 px-1.5 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>{language === "ig" ? "Gụọ Aha" : "Listen Brand"}</span>
            </button>

            {/* Mock Camera Snapshot Button */}
            <button
              onClick={triggerCameraCountdown}
              disabled={cameraActive}
              className="bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-amber-500/30 text-emerald-400 font-mono text-[10px] py-2.5 px-1.5 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-colors disabled:opacity-40"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>{language === "ig" ? "Snap rọba" : "Snap Camera"}</span>
            </button>

            {/* Real File Upload Button */}
            <label className="bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-amber-500/30 text-blue-400 font-mono text-[10px] py-2.5 px-1.5 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-colors text-center select-none">
              <Upload className="w-3.5 h-3.5" />
              <span>{language === "ig" ? "Kpoo Foto" : "Upload File"}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>

          {/* B. Slide-out Customizer panel */}
          {showEditor ? (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 flex flex-col gap-3 animate-pulse-once">
              <h4 className="text-[10px] font-mono uppercase tracking-wider text-amber-400 flex items-center gap-1.5 border-b border-slate-800 pb-2">
                <Sliders className="w-3.5 h-3.5" />
                {language === "ig" ? "MEZIE BRAND GỊ (EDITOR)" : "LIVE CUSTOMIZER LAB"}
              </h4>

              <div className="grid grid-cols-2 gap-3">
                {/* Edit Brand Name */}
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-mono uppercase tracking-wider text-slate-500">
                    {language === "ig" ? "Aha Brand gị:" : "Brand Name:"}
                  </label>
                  <input
                    type="text"
                    value={editableName}
                    onChange={(e) => setEditableName(e.target.value)}
                    className="bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-xs text-slate-100 font-bold focus:outline-none focus:border-amber-500/30"
                  />
                </div>

                {/* Edit Slogan */}
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-mono uppercase tracking-wider text-slate-500">
                    Slogan / Tagline:
                  </label>
                  <input
                    type="text"
                    value={editableSlogan}
                    onChange={(e) => setEditableSlogan(e.target.value)}
                    className="bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500/30"
                  />
                </div>
              </div>

              {/* Adjust Sticker shape */}
              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-mono uppercase tracking-wider text-slate-500">
                  {language === "ig" ? "Ụdị Sticker (Die-Cut shape):" : "Custom Die-Cut Shape:"}
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(["leaf-contour", "burst-contour", "wave-contour", "shield-contour", "badge-contour", "circle-contour"] as const).map((shape) => (
                    <button
                      key={shape}
                      type="button"
                      onClick={() => setSelectedShape(shape)}
                      className={`py-1 px-1.5 text-[9px] font-mono rounded-lg border capitalize transition-colors cursor-pointer ${
                        selectedShape === shape
                          ? "bg-amber-500/10 border-amber-500 text-amber-400"
                          : "bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-300"
                      }`}
                    >
                      {shape.replace("-contour", "")}
                    </button>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="text-[9px] font-mono uppercase tracking-wider text-slate-500 block mb-1">
                    Sticker Color:
                  </label>
                  <div className="flex gap-1.5">
                    {["#F59E0B", "#EF4444", "#3B82F6", "#10B981", "#EC4899"].map((c) => (
                      <button
                        key={c}
                        onClick={() => setSelectedPrimaryColor(c)}
                        className={`w-5 h-5 rounded-full border transition-transform cursor-pointer ${
                          selectedPrimaryColor === c ? "scale-110 border-white" : "border-transparent"
                        }`}
                        style={{ backgroundColor: c }}
                      ></button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[9px] font-mono uppercase tracking-wider text-slate-500 block mb-1">
                    Text / Icon Color:
                  </label>
                  <div className="flex gap-1.5">
                    {["#15803D", "#1E293B", "#FFFFFF", "#7F1D1D", "#0F172A"].map((c) => (
                      <button
                        key={c}
                        onClick={() => setSelectedSecondaryColor(c)}
                        className={`w-5 h-5 rounded-full border transition-transform cursor-pointer ${
                          selectedSecondaryColor === c ? "scale-110 border-white" : "border-transparent"
                        }`}
                        style={{ backgroundColor: c }}
                      ></button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Icon map */}
              <div className="flex flex-col gap-1.5 pt-1">
                <label className="text-[9px] font-mono uppercase tracking-wider text-slate-500">
                  Logo Symbol:
                </label>
                <div className="flex gap-2">
                  {Object.keys(LucideIconMapper).slice(0, 7).map((iconName) => {
                    const Icon = LucideIconMapper[iconName];
                    return (
                      <button
                        key={iconName}
                        onClick={() => setSelectedIcon(iconName)}
                        className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                          selectedIcon === iconName
                            ? "bg-amber-500/10 border-amber-500 text-amber-400"
                            : "bg-slate-950 border-slate-850 text-slate-500"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            /* DESCRIPTION DISPLAY */
            <div className="bg-slate-900/40 border border-slate-900 p-4 rounded-2xl">
              <p className="text-xs text-slate-400 leading-relaxed italic">
                {language === "ig" ? concept.descriptionIg : concept.description}
              </p>
              <div className="flex items-center gap-2 mt-2.5 pt-2.5 border-t border-slate-900 text-[10px] text-slate-500 font-mono">
                <Info className="w-3.5 h-3.5 text-amber-500" />
                <span>
                  {language === "ig"
                    ? `Ejiri: ${concept.packagingStyleIg}`
                    : `Packaged on: ${concept.packagingStyle}`}
                </span>
              </div>
            </div>
          )}

          {/* C. Physical Die-Cut Order Form */}
          <div className="bg-slate-900/60 border border-slate-900 p-4 rounded-3xl mt-2">
            <h4 className="text-xs font-bold text-slate-100 flex items-center gap-2">
              <ShoppingCart className="w-4 h-4 text-amber-500 animate-pulse" />
              {language === "ig" ? "Tụọ Atụmatụ Sticker na Anambra" : "Order Custom Stickers"}
            </h4>
            <p className="text-[10px] text-slate-400 mt-1">
              {language === "ig"
                ? "Bipụta akara sticker pụrụ iche die-cut maka ahịa gị. Tụọ n'okpuru:"
                : "Perfect print and die-cut calibration for your bags. Sourced at best rates:"}
            </p>

            {/* Quantity Selector Presets */}
            <div className="grid grid-cols-3 gap-2 mt-3.5">
              {[100, 250, 500].map((qty) => (
                <button
                  key={qty}
                  onClick={() => setQuantity(qty)}
                  className={`py-2 rounded-xl border font-mono text-center transition-colors cursor-pointer ${
                    quantity === qty
                      ? "bg-emerald-500/10 border-emerald-500 text-emerald-400 font-bold"
                      : "bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-300"
                  }`}
                >
                  <span className="block text-xs font-bold">{qty} pcs</span>
                  <span className="text-[9px] opacity-75">₦{getPriceEstimate(qty).toLocaleString()}</span>
                </button>
              ))}
            </div>

            {/* Direct Order inputs */}
            <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-slate-850">
              <label className="text-[9px] font-mono uppercase tracking-wider text-slate-500">
                {language === "ig" ? "Akara ekwentị gị (iji kwado mbipụta):" : "Your Phone (to coordinate print setup):"}
              </label>
              <div className="flex gap-2">
                <input
                  type="tel"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value.replace(/[^0-9]/g, ""))}
                  placeholder="e.g. 08012345678"
                  className="flex-1 bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-amber-500/30 font-mono"
                />
                <button
                  onClick={handleOrderSubmit}
                  disabled={orderSubmitting || !phoneInput.trim()}
                  className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors disabled:opacity-40 flex items-center gap-1.5"
                >
                  {orderSubmitting ? (
                    <span className="h-3.5 w-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
                  ) : (
                    <>
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>{language === "ig" ? "Tụọ Taa" : "Order"}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
