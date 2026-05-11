"use client";

import { motion } from "framer-motion";
import { 
  CloudSun, 
  Droplets, 
  Wind, 
  Thermometer, 
  Umbrella, 
  Sparkles, 
  Shirt, 
  AlertTriangle,
  ChevronRight
} from "lucide-react";
import { BentoCard } from "@/components/ui/BentoCard";

const MOCK_FORECAST = [
  { day: "Tue", temp: "21°", icon: CloudSun },
  { day: "Wed", temp: "19°", icon: Droplets },
  { day: "Thu", temp: "22°", icon: CloudSun },
  { day: "Fri", temp: "24°", icon: CloudSun },
];

export function WeatherWidget() {
  return (
    <BentoCard colSpan="3" rowSpan="2" className="p-0 overflow-hidden group">
      <div className="h-full flex flex-col md:flex-row">
        
        {/* LEFT: Main Weather Display */}
        <div className="flex-1 bg-gradient-to-br from-blue-600/20 via-indigo-900/40 to-black p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/10 relative overflow-hidden">
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/10 blur-3xl rounded-full" />
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-sm font-black uppercase tracking-widest text-blue-400 mb-1">Live Intelligence</p>
                <h3 className="text-3xl font-bold text-white">Tokyo, Japan</h3>
              </div>
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              >
                <CloudSun className="w-16 h-16 text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.4)]" />
              </motion.div>
            </div>

            <div className="flex items-end gap-4 mb-8">
              <motion.span 
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-7xl font-black text-white tracking-tighter"
              >
                22°
              </motion.span>
              <div className="flex flex-col mb-2">
                <span className="text-xl font-bold text-gray-400">Sunny</span>
                <span className="text-xs font-medium text-gray-500 uppercase tracking-widest">Feels like 24°</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 text-gray-500 mb-1">
                  <Droplets className="w-3 h-3" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Humidity</span>
                </div>
                <span className="text-white font-bold">45%</span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 text-gray-500 mb-1">
                  <Wind className="w-3 h-3" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Wind</span>
                </div>
                <span className="text-white font-bold">12 km/h</span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 text-gray-500 mb-1">
                  <Umbrella className="w-3 h-3" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Precip.</span>
                </div>
                <span className="text-white font-bold">5%</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between group/more cursor-pointer">
            <span className="text-xs font-bold text-gray-400 group-hover/more:text-white transition-colors">See Detailed Forecast</span>
            <ChevronRight className="w-4 h-4 text-gray-600 group-hover/more:text-white transition-colors" />
          </div>
        </div>

        {/* RIGHT: AI Insights & Planning */}
        <div className="flex-1 bg-black/40 backdrop-blur-xl p-8 flex flex-col gap-6">
          
          {/* AI Travel Advice */}
          <div className="p-5 bg-white/5 border border-white/5 rounded-3xl relative overflow-hidden">
             <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <h4 className="text-xs font-black uppercase tracking-widest text-white">AI Weather Insight</h4>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed italic">
              "Perfect day for the Tsukiji Market tour. Light crowds expected due to pleasant temperatures."
            </p>
          </div>

          {/* Outfit Suggestion */}
          <div className="flex items-center gap-4 p-5 bg-white/5 border border-white/5 rounded-3xl">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center">
              <Shirt className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">What to Wear</h4>
              <p className="text-white text-sm font-bold">Light linen shirt + Sunglasses</p>
            </div>
          </div>

          {/* Trip Impact */}
          <div className="flex items-center gap-4 p-5 bg-orange-500/5 border border-orange-500/10 rounded-3xl">
            <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-widest text-orange-500 mb-1">Itinerary Impact</h4>
              <p className="text-white text-sm font-bold">Outdoor activities: Optimal</p>
            </div>
          </div>

          {/* Mini Forecast */}
          <div className="mt-auto">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-4">4-Day Outlook</h4>
            <div className="flex justify-between">
              {MOCK_FORECAST.map((f, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <span className="text-[10px] font-bold text-gray-600">{f.day}</span>
                  <f.icon className="w-5 h-5 text-gray-400" />
                  <span className="text-xs font-black text-white">{f.temp}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </BentoCard>
  );
}
