import React, { useState, useRef, useEffect } from "react";
import { Mic, Square, Volume2, AlertCircle, Play, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Language } from "../types";

interface VoiceButtonProps {
  onTranscriptComplete: (data: { transcription: string; capital: number | null; businessInterest: string }) => void;
  language: Language;
  placeholderText?: string;
  placeholderTextIg?: string;
}

export default function VoiceButton({
  onTranscriptComplete,
  language,
  placeholderText = "Speak now...",
  placeholderTextIg = "Kwuo okwu ugbu a..."
}: VoiceButtonProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [simulationPrompt, setSimulationPrompt] = useState("");
  const [showSimModal, setShowSimModal] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);

  // Clean up streams on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const startRecording = async () => {
    setError(null);
    audioChunksRef.current = [];

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const mimeType = MediaRecorder.isTypeSupported("audio/webm")
        ? "audio/webm"
        : MediaRecorder.isTypeSupported("audio/ogg")
        ? "audio/ogg"
        : "audio/mp4";

      const mediaRecorder = new MediaRecorder(stream, { mimeType });
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        setIsProcessing(true);
        const audioBlob = new Blob(audioChunksRef.current, { type: mimeType });

        // Convert Blob to Base64
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
          const base64Url = reader.result as string;
          const base64Data = base64Url.split(",")[1]; // strip headers

          try {
            const response = await fetch("/api/voice-transcribe", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ audioData: base64Data, mimeType }),
            });

            if (!response.ok) throw new Error("Server failed to transcribe");
            const result = await response.json();
            onTranscriptComplete(result);
          } catch (e: any) {
            console.error(e);
            setError("Could not transcribe. Tap 'Simulate Speaking' below to try text input!");
          } finally {
            setIsProcessing(false);
          }
        };

        // Stop all tracks to release the microphone
        if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => track.stop());
          streamRef.current = null;
        }
      };

      mediaRecorder.start(250);
      setIsRecording(true);
    } catch (err: any) {
      console.warn("Microphone access failed, showing simulation interface:", err);
      // If mic fails or is in iframe without permission, trigger our beautiful simulation modal
      setShowSimModal(true);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleSimulatedSubmit = async (text: string, mockCapital: number | null, mockInterest: string) => {
    setIsProcessing(true);
    setShowSimModal(false);

    try {
      // Send simulate details to show loading spinner
      setTimeout(() => {
        onTranscriptComplete({
          transcription: text,
          capital: mockCapital,
          businessInterest: mockInterest
        });
        setIsProcessing(false);
      }, 1200);
    } catch (e) {
      setIsProcessing(false);
    }
  };

  const getSimulatedOptions = () => [
    {
      text: "I have ₦25,000 and want to sell Okpa",
      textIg: "Enwere m ₦25,000 m chọrọ ire Okpa",
      capital: 25000,
      interest: "Okpa"
    },
    {
      text: "I have ₦40,000 to fry Akara beans and pap",
      textIg: "Enwere m ₦40,000 m chọrọ ighe Akara",
      capital: 40000,
      interest: "Akara"
    },
    {
      text: "I have ₦15,000 to package spiced chin-chin",
      textIg: "Enwere m ₦15,000 m chọrọ ikwakọba Chin-chin",
      capital: 15000,
      interest: "Chin-Chin"
    }
  ];

  return (
    <div className="flex flex-col items-center justify-center w-full py-4 px-2">
      <AnimatePresence mode="wait">
        {isProcessing ? (
          <motion.div
            key="processing"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-3 text-amber-400 font-medium"
          >
            <div className="relative w-16 h-16 flex items-center justify-center">
              <span className="absolute animate-ping h-12 w-12 rounded-full bg-amber-500/30"></span>
              <Volume2 className="w-8 h-8 text-amber-400 animate-pulse" />
            </div>
            <p className="text-sm tracking-wide text-slate-300">
              {language === "ig" ? "Ndị AI na-ege ma na-asụgharị..." : "Gemini is translating your voice..."}
            </p>
          </motion.div>
        ) : isRecording ? (
          <motion.button
            key="recording"
            onClick={stopRecording}
            whileTap={{ scale: 0.92 }}
            className="flex flex-col items-center gap-4 bg-red-600 hover:bg-red-700 text-white p-7 rounded-full shadow-lg relative border-4 border-red-500/30"
          >
            <Square className="w-8 h-8 text-white fill-white animate-pulse" />
            <div className="absolute -top-1 px-3 py-1 bg-red-500 rounded-full text-[10px] uppercase font-bold tracking-wider animate-bounce">
              {language === "ig" ? "Hapụ ka I kwuchaa" : "Tap to Stop"}
            </div>
            {/* Visual sound waves animation */}
            <div className="absolute -inset-4 border border-red-500/20 rounded-full animate-ping pointer-events-none"></div>
            <div className="absolute -inset-8 border border-red-500/10 rounded-full animate-ping pointer-events-none" style={{ animationDelay: "0.5s" }}></div>
          </motion.button>
        ) : (
          <div className="flex flex-col items-center gap-4 w-full">
            <motion.button
              key="idle"
              onClick={startRecording}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center bg-gradient-to-tr from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 p-6 rounded-full shadow-xl relative cursor-pointer group"
            >
              <Mic className="w-8 h-8 text-slate-950 group-hover:scale-110 transition-transform" />
              {/* Soft glow animation */}
              <span className="absolute inset-0 rounded-full bg-amber-400/20 animate-pulse pointer-events-none"></span>
            </motion.button>
            <p className="text-[13px] text-slate-400 font-medium text-center">
              {language === "ig" ? placeholderTextIg : placeholderText}
            </p>
          </div>
        )}
      </AnimatePresence>

      {error && (
        <div className="mt-3 flex items-center gap-2 text-red-400 text-xs text-center px-4 bg-red-500/10 py-1.5 rounded-lg border border-red-500/20">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Manual or Simulated Text input option */}
      {!isRecording && !isProcessing && (
        <button
          onClick={() => setShowSimModal(true)}
          className="mt-5 text-[11px] text-amber-400/80 hover:text-amber-400 font-mono tracking-wider uppercase border border-slate-800 hover:border-amber-500/30 bg-slate-900/50 px-4 py-2 rounded-full transition-colors cursor-pointer"
        >
          {language === "ig" ? "Ka anyị pịnye ya pịnye (Enweghị igwe okwu)" : "Or choose custom text / voice mockup"}
        </button>
      )}

      {/* Beautiful Speech Simulation Modal */}
      <AnimatePresence>
        {showSimModal && (
          <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6 w-full max-w-sm"
            >
              <h3 className="text-base font-semibold text-slate-100 flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
                {language === "ig" ? "Pịnye ma ọ bụ Họrọ Okwu" : "Simulate / Enter Voice Input"}
              </h3>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                {language === "ig" ? "Ọ bụrụ na igwe okwu gị anaghị arụ ọrụ n'ihi permissions, ị nwere ike ịhọrọ ma ọ bụ pịnye n'okpuru ebe a:" : "Since mic permissions might be restricted in browser sandboxes, select a quick preset or type yours below:"}
              </p>

              {/* Presets */}
              <div className="flex flex-col gap-2.5 mb-4">
                {getSimulatedOptions().map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSimulatedSubmit(
                      language === "ig" ? opt.textIg : opt.text,
                      opt.capital,
                      opt.interest
                    )}
                    className="text-left text-xs bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 hover:border-amber-500/40 px-3.5 py-2.5 rounded-2xl transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <Play className="w-3 h-3 text-amber-400 shrink-0" />
                    <span className="line-clamp-2">{language === "ig" ? opt.textIg : opt.text}</span>
                  </button>
                ))}
              </div>

              {/* Custom Input */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                  {language === "ig" ? "Pịnye Okwu Pụrụ Iche gị" : "Or Type Custom Statement"}
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={simulationPrompt}
                    onChange={(e) => setSimulationPrompt(e.target.value)}
                    placeholder={language === "ig" ? "Ọmụmaatụ: Enwere m ₦30,000..." : "e.g. I have ₦30,000 and want chin-chin"}
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-amber-500/50"
                  />
                  <button
                    onClick={() => {
                      if (!simulationPrompt.trim()) return;
                      // Extract simple capital if exists in input
                      const parsedCapital = parseInt(simulationPrompt.replace(/[^0-9]/g, "")) || 25000;
                      handleSimulatedSubmit(simulationPrompt, parsedCapital, "Custom Business");
                    }}
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                  >
                    Ok
                  </button>
                </div>
              </div>

              <button
                onClick={() => setShowSimModal(false)}
                className="mt-5 w-full text-center text-xs text-slate-500 hover:text-slate-300 font-mono"
              >
                {language === "ig" ? "Mechie" : "Cancel"}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
