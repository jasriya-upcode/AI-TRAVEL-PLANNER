"use client";

import { motion } from "framer-motion";
import { Sparkles, AlertTriangle, Info, ArrowRight } from "lucide-react";
import { BentoCard } from "@/components/ui/BentoCard";

const ALERTS = [
  { type: "recommendation", title: "Sunset Opportunity", desc: "Clear skies tonight. Shibuya Sky tickets are still available.", color: "text-purple-400", bg: "bg-purple-400/10" },
  { type: "warning", title: "Train Delay", desc: "Yamanote Line is experiencing 15min delays. Plan accordingly.", color: "text-orange-400", bg: "bg-orange-400/10" },
];

export function AIAlertsWidget() {
  return (
    <BentoCard colSpan="2" rowSpan="1" className="p-6 flex flex-col justify-between group">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-4 h-4 text-purple-400" />
        <h3 className="text-sm font-bold text-white uppercase tracking-widest">AI Intelligence</h3>
      </div>
      
      <div className="space-y-4">
        {ALERTS.map((alert, i) => (
          <div key={i} className={`p-4 rounded-2xl ${alert.bg} border border-white/5 flex gap-3 items-start`}>
            {alert.type === 'warning' ? <AlertTriangle className={`w-4 h-4 ${alert.color}`} /> : <Info className={`w-4 h-4 ${alert.color}`} />}
            <div>
              <h4 className={`text-xs font-bold ${alert.color} mb-1`}>{alert.title}</h4>
              <p className="text-[10px] text-gray-400 leading-relaxed">{alert.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-gray-600 group-hover:text-purple-400 transition-colors cursor-pointer">
        View All Alerts <ArrowRight className="w-3 h-3" />
      </div>
    </BentoCard>
  );
}
