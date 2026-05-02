"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiSend, FiExternalLink } from "react-icons/fi";
import { FaRobot } from "react-icons/fa";

// 1. Define Types including optional Links
interface BotOption {
  id: string;
  label: string;
  response: string;
  link?: {
    text: string;
    url: string;
  };
}

interface Message {
  id: number;
  text: string;
  sender: "bot" | "user";
  link?: {
    text: string;
    url: string;
  };
}

// 2. Expanded Options with Page Links
const BOT_OPTIONS: BotOption[] = [
  { 
    id: "services", 
    label: "View Our Services", 
    response: "We offer end-to-end IT solutions including Web Dev, Mobile Apps, and AI. Check out our portfolio here:",
    link: { text: "Explore Services", url: "/services" }
  },
  { 
    id: "contact", 
    label: "Contact Support / Sales", 
    response: "We'd love to help! Please fill out our inquiry form so our team can get back to you with the right details.",
    link: { text: "Go to Contact Page", url: "/contact" }
  },
  { 
    id: "careers", 
    label: "Career Opportunities", 
    response: "Looking to join the VVSPL team? We are always looking for talent! View our open positions here:",
    link: { text: "View Openings", url: "/careers" }
  },
  { 
    id: "about", 
    label: "About VVSPL", 
    response: "VVSPL is a leader in digital transformation. Learn more about our mission and journey.",
    link: { text: "About Us", url: "/about" }
  },
];

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Hi! Welcome to VVSPL. How can I guide you today?", sender: "bot" },
  ]);
  const [showOptions, setShowOptions] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleOptionClick = (option: BotOption) => {
    const userMsg: Message = { id: Date.now(), text: option.label, sender: "user" };
    
    // Add User Message immediately
    setMessages((prev) => [...prev, userMsg]);
    setShowOptions(false);

    // Simulate a small delay for "bot thinking"
    setTimeout(() => {
      const botMsg: Message = { 
        id: Date.now() + 1, 
        text: option.response, 
        sender: "bot",
        link: option.link 
      };
      setMessages((prev) => [...prev, botMsg]);
      setShowOptions(true);
    }, 600);
  };

  return (
    <div className="fixed bottom-5 right-3 sm:left-6 sm:top-1/2 sm:-translate-y-1/2 sm:bottom-auto sm:right-auto z-[1000]">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-14 h-14 rounded-full bg-[#FF7E00] text-white shadow-xl hover:rotate-12 transition-all active:scale-90"
      >
        {isOpen ? <FiX size={28} /> : <FaRobot size={28} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: -20 }}
            animate={{ opacity: 1, scale: 1, x: 20 }}
            exit={{ opacity: 0, scale: 0.9, x: -20 }}
            className="absolute bottom-16 right-6 sm:left-full sm:top-1/2 sm:-translate-y-1/2 sm:bottom-auto w-[92vw] max-w-[360px] h-[75vh] sm:h-[550px] bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#044DB6] to-[#033a8a] p-5 text-white">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/10 rounded-lg">
                  <FaRobot size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-wide">VV Bot</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <p className="text-[10px] opacity-80 uppercase font-semibold">Online</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Chat Body */}
            <div ref={scrollRef} className="flex-1 p-3 sm:p-4 bg-slate-50 overflow-y-auto flex flex-col gap-4 scroll-smooth">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex flex-col gap-2 max-w-[85%] ${msg.sender === "user" ? "self-end" : "self-start"}`}
                >
                  <div className={`p-3 rounded-2xl text-[12px] sm:text-[13px] leading-relaxed shadow-sm ${
                    msg.sender === "bot"
                      ? "bg-white border border-slate-200 text-slate-700 rounded-tl-none"
                      : "bg-[#FF7E00] text-white rounded-tr-none"
                  }`}>
                    {msg.text}
                  </div>
                  
                  {/* Render Link if exists */}
                  {msg.link && (
                    <a 
                      href={msg.link.url}
                      className="flex items-center justify-center gap-2 py-2 px-4 bg-white border-2 border-[#044DB6] text-[#044DB6] rounded-xl text-[12px] font-bold hover:bg-[#044DB6] hover:text-white transition-all shadow-sm group"
                    >
                      {msg.link.text}
                      <FiExternalLink className="group-hover:translate-x-0.5 transition-transform" />
                    </a>
                  )}
                </motion.div>
              ))}

              {/* Action Buttons */}
              {showOptions && (
                <div className="flex flex-col gap-2 mt-2">
                  <p className="text-[10px] text-slate-400 font-bold ml-1 uppercase">Quick Actions</p>
                  <div className="flex flex-wrap gap-2">
                    {BOT_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => handleOptionClick(opt)}
                        className="text-[11px] sm:text-[12px] font-medium bg-white text-slate-700 border border-slate-200 py-2 px-3 sm:px-4 rounded-xl hover:border-[#FF7E00] hover:text-[#FF7E00] transition-all shadow-sm active:scale-95"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer Note */}
            <div className="p-4 sm:p-5 bg-white border-t border-slate-100 text-center">
              <p className="text-[10px] sm:text-[11px] text-slate-400 font-medium">
                Powered by VVSPL Digital Assistant
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Chatbot;