"use client";

import { motion } from "framer-motion";
import { Map } from "lucide-react";
import { ItineraryItem } from "@/store/tripStore";

interface InteractiveMapProps {
  itinerary: ItineraryItem[];
}

export function InteractiveMap({ itinerary }: InteractiveMapProps) {
  return (
    <div className="w-full h-[500px] lg:h-[calc(100vh-8rem)] bg-zinc-900 border border-white/5 rounded-[2.5rem] overflow-hidden relative shadow-2xl">
      <img 
        src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop" 
        alt="Map view" 
        className="w-full h-full object-cover opacity-60 mix-blend-luminosity"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />
      
      {/* Interactive Markers based on itinerary length */}
      {itinerary.map((_, index) => (
        <motion.div 
          key={index}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2 + (index * 0.1) }}
          className={`absolute w-8 h-8 bg-purple-600 rounded-full border-2 border-white shadow-[0_0_15px_rgba(168,85,247,0.6)] flex items-center justify-center cursor-pointer hover:scale-110 hover:bg-purple-500 transition-all z-10`}
          style={{
            top: `${30 + (index * 15)}%`,
            left: `${40 + (index % 2 === 0 ? 10 : -10)}%`
          }}
        >
          <span className="text-xs font-bold text-white">{index + 1}</span>
        </motion.div>
      ))}

      <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-xl border border-white/10 p-5 rounded-3xl">
        <h4 className="font-bold text-white mb-1 flex items-center gap-2"><Map className="w-4 h-4 text-purple-400" /> Interactive Route</h4>
        <p className="text-xs text-gray-400 leading-relaxed">Your AI-optimized route is displayed. Use the Copilot to re-route or find new places instantly.</p>
      </div>
    </div>
  );
}
