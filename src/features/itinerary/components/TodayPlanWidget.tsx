"use client";

import { motion } from "framer-motion";
import { Clock, MapPin, CheckCircle2, Circle, ChevronRight } from "lucide-react";
import { BentoCard } from "@/components/ui/BentoCard";

const TODAY_ACTIVITIES = [
  { time: "09:00", title: "Breakfast at Tsukiji", status: "completed", location: "Tsukiji Outer Market" },
  { time: "11:30", title: "Team Lab Planets", status: "current", location: "Toyosu" },
  { time: "14:00", title: "Sushi Workshop", status: "upcoming", location: "Ginza" },
  { time: "19:00", title: "Shibuya Sky Sunset", status: "upcoming", location: "Shibuya" },
];

export function TodayPlanWidget() {
  return (
    <BentoCard colSpan="2" rowSpan="2" className="p-8 flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-bold text-white">Today's Plan</h3>
          <p className="text-xs text-gray-500 uppercase font-black tracking-widest mt-1">Oct 18, 2026</p>
        </div>
        <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-[10px] font-black text-emerald-400 uppercase tracking-widest">
          2/4 Done
        </div>
      </div>

      <div className="flex-1 space-y-6 relative">
        {/* Timeline Line */}
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-white/5" />

        {TODAY_ACTIVITIES.map((activity, i) => (
          <div key={i} className="flex gap-4 relative z-10">
            <div className="mt-1.5">
              {activity.status === "completed" ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              ) : activity.status === "current" ? (
                <div className="w-4 h-4 rounded-full border-2 border-blue-500 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                </div>
              ) : (
                <Circle className="w-4 h-4 text-gray-700" />
              )}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <span className={`text-sm font-bold ${activity.status === 'completed' ? 'text-gray-500 line-through' : 'text-white'}`}>
                  {activity.title}
                </span>
                <span className="text-[10px] font-bold text-gray-600">{activity.time}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-gray-500 uppercase tracking-widest">
                <MapPin className="w-3 h-3" />
                {activity.location}
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="mt-8 w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-xs font-bold text-gray-300 hover:bg-white/10 hover:text-white transition-all flex items-center justify-center gap-2">
        Full Itinerary <ChevronRight className="w-4 h-4" />
      </button>
    </BentoCard>
  );
}
