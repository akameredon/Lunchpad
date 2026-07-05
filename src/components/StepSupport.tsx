import React, { useState } from "react";
import { Language, SupportMessage } from "../types";
import { ArrowLeft, MessageSquare, Volume2, Sparkles, Send, Mic, Play } from "lucide-react";
import VoiceButton from "./VoiceButton";

interface StepSupportProps {
  language: Language;
  onBack: () => void;
}

export default function StepSupport({ language, onBack }: StepSupportProps) {
  const [messages, setMessages] = useState<SupportMessage[]>([
    {
      id: "1",
      sender: "system",
      text:
        language === "ig"
          ? "Ndụọ n'atụrụ ndụ! A bụ m onye inyeaka Launchpad gị. Kedu ka m ga-esi nyere gị aka na mbido ahịhia gị ma ọ bụ sticker?"
          : "Welcome! I am your Launchpad Assistant. Speak or type your question about starting up, registration, or sticker printing!",
      createdAt: "Now"
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleVoiceTranscript = (data: { transcription: string }) => {
    if (!data.transcription) return;
    handleUserMessage(data.transcription);
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    const txt = inputText;
    setInputText("");
    handleUserMessage(txt);
  };

  const handleUserMessage = (text: string) => {
    const userMsg: SupportMessage = {
      id: Math.random().toString(),
      sender: "user",
      text: text,
      createdAt: "Now"
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // Call simple simulation answer based on topic
    setTimeout(() => {
      let answerText = "";
      if (language === "ig") {
        if (text.toLowerCase().includes("sticker") || text.toLowerCase().includes("bipụta")) {
          answerText = "Sticker anyị bụ ezigbo die-cut na-anaghị emebi emebi n'ihi mmiri. Anyị ga-ebipụta ya n'ime ụbọchị abụọ ma zipụ ya n'Anambra!";
        } else if (text.toLowerCase().includes("ego") || text.toLowerCase().includes("capital")) {
          answerText = "I nwere ike iji obere ego mbido bido, dịka ₦15,000 maka ọkpa ma ọ bụ ₦20,000 maka akara. Ihe kacha mkpa bụ ka ebe gị dị ọcha!";
        } else {
          answerText = "Ọmarịcha ajụjụ! Anyị ga-enyocha atụmatụ kacha mma maka gị n'ahịa Onitsha. Biko pịa tụọ sticker iji bido!";
        }
      } else {
        if (text.toLowerCase().includes("sticker") || text.toLowerCase().includes("print")) {
          answerText = "Our custom die-cut stickers are waterproof and premium quality. Standard production takes 2 days and can be delivered anywhere in Awka or Onitsha!";
        } else if (text.toLowerCase().includes("capital") || text.toLowerCase().includes("money")) {
          answerText = "With ₦15,000 - ₦25,000 you can successfully launch an Okpa or Akara fried breakfast brand. Hygiene and visual branding are key to attracting customers!";
        } else if (text.toLowerCase().includes("register") || text.toLowerCase().includes("cac")) {
          answerText = "You don't need a formal CAC business registration to start selling locally. Launch first, build trust with custom stickers, and register later once you hit stable margins!";
        } else {
          answerText = "Great question! Let's get your business started with clean packaging. We are matching you with local raw suppliers in Anambra at best rates.";
        }
      }

      const replyMsg: SupportMessage = {
        id: Math.random().toString(),
        sender: "agent",
        text: answerText,
        createdAt: "Now"
      };

      setMessages((prev) => [...prev, replyMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-6 h-full relative">
      {/* Top Banner Navigation */}
      <div className="flex items-center gap-2 border-b border-slate-900 pb-3 mb-4 shrink-0">
        <button
          onClick={onBack}
          className="text-slate-400 hover:text-slate-200 p-1 rounded-full cursor-pointer hover:bg-slate-900"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <span className="text-slate-500 font-mono text-[10px] uppercase">
          {language === "ig" ? "NKE ISE: INYEAka LAUNCHPAD" : "STEP 5: VOICE ASSISTANCE HELP"}
        </span>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-3.5 pr-1 py-1 flex flex-col justify-end">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col max-w-[85%] ${
              msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
            }`}
          >
            <div
              className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                msg.sender === "user"
                  ? "bg-amber-500 text-slate-950 font-medium rounded-tr-none"
                  : msg.sender === "system"
                  ? "bg-slate-900 text-slate-400 rounded-tl-none border border-slate-800"
                  : "bg-gradient-to-tr from-slate-900 to-slate-950 text-slate-200 border border-slate-850 rounded-tl-none"
              }`}
            >
              {msg.text}
            </div>
            <span className="text-[9px] text-slate-600 font-mono mt-1 px-1">
              {msg.sender === "user" ? "You" : "Launchpad AI"}
            </span>
          </div>
        ))}

        {isTyping && (
          <div className="mr-auto flex items-center gap-1.5 bg-slate-900 px-4 py-2.5 rounded-2xl border border-slate-850">
            <span className="h-1.5 w-1.5 bg-amber-400 rounded-full animate-bounce"></span>
            <span className="h-1.5 w-1.5 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></span>
            <span className="h-1.5 w-1.5 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></span>
          </div>
        )}
      </div>

      {/* Mic Input visual */}
      <div className="border-t border-slate-900 pt-4 mt-4 flex flex-col gap-3 shrink-0">
        
        {/* Real Microphones record */}
        <div className="bg-slate-900/40 rounded-2xl p-3 flex flex-col items-center border border-slate-900">
          <VoiceButton
            language={language}
            onTranscriptComplete={handleVoiceTranscript}
            placeholderText="Speak your help question..."
            placeholderTextIg="Kwuo ajụjụ inyeaka gị..."
          />
        </div>

        {/* Text backup input */}
        <div className="flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={language === "ig" ? "Pịnye ajụjụ..." : "Or type question..."}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSendMessage();
            }}
            className="flex-1 bg-slate-900 border border-slate-800 focus:outline-none focus:border-amber-500/40 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 placeholder:text-slate-700"
          />
          <button
            onClick={handleSendMessage}
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 p-2.5 rounded-xl cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
