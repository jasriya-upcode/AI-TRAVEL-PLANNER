"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X } from "lucide-react";

interface CreateTripModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreateTripModal({ isOpen, onClose }: CreateTripModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-lg bg-zinc-900 border border-white/10 rounded-3xl p-8 z-[70] shadow-2xl overflow-hidden"
          >
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-purple-600/30 blur-[100px] rounded-full pointer-events-none" />
            
            <div className="flex justify-between items-center mb-8 relative z-10">
              <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-purple-400" />
                New Trip
              </h2>
              <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6 relative z-10">
              <div>
                <label className="text-sm font-medium text-gray-400 mb-2 block">Where do you want to go?</label>
                <input type="text" placeholder="e.g., Amalfi Coast, Italy" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500/50" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-400 mb-2 block">Duration</label>
                <select className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500/50 appearance-none">
                  <option>1 Week</option>
                  <option>2 Weeks</option>
                  <option>Weekend</option>
                </select>
              </div>
              <button className="w-full bg-white text-black font-bold text-lg py-4 rounded-xl hover:bg-gray-200 transition-colors mt-4 flex items-center justify-center gap-2">
                Generate with AI <Sparkles className="w-5 h-5 text-purple-600" />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
