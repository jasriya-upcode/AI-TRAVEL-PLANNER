"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Send, Minimize2, Maximize2, Zap, RefreshCw } from "lucide-react";
import { useTripStore } from "@/store/tripStore";

export function AICopilotPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const { activeTripId, destination, budget, optimizeTrip, regenerateDay } = useTripStore();

  const handleToggle = () => {
    if (isOpen) {
      if (isMinimized) {
        setIsMinimized(false);
      } else {
        setIsOpen(false);
      }
    } else {
      setIsOpen(true);
      setIsMinimized(false);
    }
  };

  const isContextAware = !!activeTripId;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ 
              opacity: 1, 
              y: isMinimized ? 20 : 0, 
              scale: 1,
              height: isMinimized ? "auto" : "500px" 
            }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className={`mb-4 w-[90vw] sm:w-[400px] bg-zinc-900/90 backdrop-blur-3xl border border-white/10 shadow-2xl overflow-hidden flex flex-col origin-bottom-right ${isMinimized ? 'rounded-2xl' : 'rounded-3xl'}`}
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-white/10 bg-white/5 flex items-center justify-between cursor-pointer" onClick={() => setIsMinimized(!isMinimized)}>
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <div>
                  <h3 className="font-semibold text-white leading-tight">AI Trip Copilot</h3>
                  {isContextAware && !isMinimized && (
                    <p className="text-xs text-emerald-400 font-medium">Analyzing {destination}</p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={(e) => { e.stopPropagation(); setIsMinimized(!isMinimized); }} className="text-gray-400 hover:text-white transition-colors">
                  {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                </button>
                <button onClick={(e) => { e.stopPropagation(); setIsOpen(false); }} className="text-gray-400 hover:text-white transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Chat Body */}
            {!isMinimized && (
              <>
                <div className="flex-1 p-5 overflow-y-auto space-y-4 scrollbar-hide flex flex-col">
                  {/* Greeting Bubble */}
                  <div className="bg-purple-500/10 border border-purple-500/20 rounded-2xl rounded-tl-sm p-4 self-start max-w-[85%]">
                    {isContextAware ? (
                      <p className="text-sm text-gray-200">
                        I'm monitoring your trip to <strong className="text-white">{destination}</strong>. Your current budget is <strong className="text-emerald-400">{budget}</strong>. 
                        Would you like me to optimize the route or find cheaper alternatives?
                      </p>
                    ) : (
                      <p className="text-sm text-gray-200">
                        Hello! I'm your AI Travel Copilot. You don't have a trip selected right now. Where would you like to explore today?
                      </p>
                    )}
                  </div>

                  {/* Context Actions (Only if inside a trip) */}
                  {isContextAware && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      <button 
                        onClick={() => { optimizeTrip(); }}
                        className="flex items-center gap-1.5 px-3 py-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 hover:from-blue-600/40 hover:to-purple-600/40 border border-purple-500/30 rounded-xl text-xs font-medium text-white transition-all"
                      >
                        <Zap className="w-3.5 h-3.5 text-yellow-400" /> Optimize Trip
                      </button>
                      <button 
                        onClick={() => { regenerateDay(); }}
                        className="flex items-center gap-1.5 px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-medium text-white transition-all"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-blue-400" /> Regenerate Day
                      </button>
                    </div>
                  )}
                </div>

                {/* Input Area */}
                <div className="p-4 border-t border-white/10 bg-black/40">
                  <div className="relative flex items-center">
                    <input 
                      type="text" 
                      placeholder={isContextAware ? "Ask about this itinerary..." : "Ask anything..."}
                      className="w-full bg-white/5 border border-white/10 rounded-full pl-4 pr-12 py-3 text-sm focus:outline-none focus:border-purple-500/50 text-white placeholder-gray-500 transition-colors"
                    />
                    <button className="absolute right-1.5 w-9 h-9 bg-purple-600 rounded-full flex items-center justify-center hover:bg-purple-500 transition-colors">
                      <Send className="w-4 h-4 text-white -ml-0.5" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleToggle}
        className={`relative flex items-center gap-3 px-5 h-14 rounded-full shadow-2xl transition-all duration-300 ${
          isOpen && !isMinimized ? "bg-zinc-800 text-white" : "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-[0_0_40px_rgba(168,85,247,0.4)]"
        }`}
      >
        {isOpen && !isMinimized ? (
          <X className="w-6 h-6" />
        ) : (
          <>
            <Sparkles className="w-6 h-6" />
            <span className="font-bold tracking-wide pr-1 hidden sm:block">Copilot</span>
          </>
        )}
        
        {/* Unread dot indicator */}
        {!isOpen && isContextAware && (
          <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 border-2 border-black rounded-full animate-pulse" />
        )}
      </motion.button>
    </div>
  );
}
