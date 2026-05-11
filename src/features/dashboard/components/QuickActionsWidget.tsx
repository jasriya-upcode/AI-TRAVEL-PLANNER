"use client";

import { motion } from "framer-motion";
import { Camera, MapPin, Plus, Share2, Sparkles, Zap } from "lucide-react";
import { BentoCard } from "@/components/ui/BentoCard";

const ACTIONS = [
  { icon: Plus, label: "Add Moment", color: "bg-blue-500" },
  { icon: MapPin, label: "Find Near Me", color: "bg-emerald-500" },
  { icon: Sparkles, label: "Ask Aura", color: "bg-purple-500" },
  { icon: Share2, label: "Share Live", color: "bg-pink-500" },
];

export function QuickActionsWidget() {
  return (
    <BentoCard colSpan="2" rowSpan="1" className="p-6 flex flex-col justify-between">
      <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">Quick Control</h3>
      <div className="grid grid-cols-2 gap-3">
        {ACTIONS.map((action, i) => (
          <motion.button
            key={i}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 p-3 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all text-left"
          >
            <div className={`w-8 h-8 rounded-xl ${action.color}/20 flex items-center justify-center`}>
              <action.icon className={`w-4 h-4 ${action.color.replace('bg', 'text')}`} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-tighter text-white">{action.label}</span>
          </motion.button>
        ))}
      </div>
    </BentoCard>
  );
}
