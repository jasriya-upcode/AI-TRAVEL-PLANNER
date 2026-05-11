"use client";

import { motion } from "framer-motion";
import { 
  CheckCircle2, 
  ArrowLeft, 
  Activity, 
  Sparkles, 
  AlertTriangle, 
  CloudSun, 
  Wallet, 
  Zap, 
  Info,
  ChevronRight,
  MapPin,
  Clock,
  ThumbsUp
} from "lucide-react";
import Link from "next/link";

const HEALTH_FACTORS = [
  { name: "Weather Impact", score: 95, icon: CloudSun, color: "text-blue-400", bg: "bg-blue-400/10", status: "Optimal" },
  { name: "Budget Health", score: 68, icon: Wallet, color: "text-emerald-400", bg: "bg-emerald-400/10", status: "On Track" },
  { name: "Activity Balance", score: 45, icon: Activity, color: "text-orange-400", bg: "bg-orange-400/10", status: "High Intensity" },
];

export default function TripHealthPage() {
  return (
    <div className="min-h-screen bg-black text-white p-8 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-emerald-500/5 blur-[150px] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <header className="flex items-center gap-4 mb-16">
          <Link href="/dashboard">
            <button className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all">
              <ArrowLeft className="w-6 h-6" />
            </button>
          </Link>
          <div>
            <h1 className="text-4xl font-black tracking-tight">Trip Health Intelligence</h1>
            <p className="text-gray-400">Monitoring logistics, weather, and budget in real-time.</p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Health Score Section */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="relative w-64 h-64 mb-10">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="128"
                  cy="128"
                  r="120"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="transparent"
                  className="text-white/5"
                />
                <motion.circle
                  cx="128"
                  cy="128"
                  r="120"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="transparent"
                  strokeDasharray={753.6}
                  initial={{ strokeDashoffset: 753.6 }}
                  animate={{ strokeDashoffset: 753.6 * (1 - 0.88) }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="text-emerald-500 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-7xl font-black">88</span>
                <span className="text-xs font-black uppercase tracking-widest text-emerald-400">Stable</span>
              </div>
            </div>
            
            <div className="w-full space-y-4">
              <div className="p-6 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-gray-500" />
                  <span className="text-sm font-bold">Next Update</span>
                </div>
                <span className="text-xs font-black text-emerald-400">IN 12 MIN</span>
              </div>
              <button className="w-full py-5 bg-white text-black font-black rounded-2xl flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform shadow-xl">
                <Zap className="w-5 h-5" /> Full Diagnostics
              </button>
            </div>
          </div>

          {/* Breakdown & Insights Section */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Factor Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {HEALTH_FACTORS.map((factor, i) => (
                <motion.div 
                  key={factor.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-white/5 border border-white/10 rounded-[2.5rem] relative overflow-hidden group"
                >
                  <div className={`absolute top-0 right-0 w-16 h-16 ${factor.bg} blur-2xl rounded-full`} />
                  <factor.icon className={`w-8 h-8 ${factor.color} mb-6`} />
                  <h3 className="text-sm font-black text-white uppercase tracking-widest mb-1">{factor.name}</h3>
                  <div className="flex items-end gap-2 mb-4">
                    <span className="text-3xl font-black">{factor.score}%</span>
                    <span className={`text-[10px] font-black uppercase tracking-widest ${factor.color} mb-1`}>{factor.status}</span>
                  </div>
                  <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className={`h-full ${factor.color.replace('text', 'bg')} w-[${factor.score}%] rounded-full`} />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* AI Intelligence Hub */}
            <div className="p-10 bg-gradient-to-br from-blue-900/20 via-zinc-900 to-black border border-blue-500/20 rounded-[3.5rem] relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-blue-500/10 blur-[80px] rounded-full" />
              <div className="flex items-center gap-3 mb-10">
                <Sparkles className="w-7 h-7 text-blue-400" />
                <h2 className="text-2xl font-bold">AI Trip Specialist Suggestions</h2>
              </div>

              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-6 h-6 text-orange-400" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-2">Rest Day Recommended</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      "You have 4 consecutive high-intensity activity days. To avoid burnout, I suggest converting Friday into a 'Zen Day' with spa or park activities."
                    </p>
                    <button className="mt-4 px-6 py-2 bg-white/5 border border-white/10 rounded-full text-xs font-bold hover:bg-white/10 transition-all flex items-center gap-2">
                      Apply Suggestion <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center shrink-0">
                    <ThumbsUp className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-2">Optimal Weather Window</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      "Weather for your Mt. Fuji trip is now 95% optimal. No adjustments needed to your current timeline."
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Critical Alerts */}
            <div className="p-8 bg-red-500/5 border border-red-500/10 rounded-[2.5rem] flex items-center gap-6">
              <div className="w-14 h-14 rounded-full bg-red-500/20 flex items-center justify-center shrink-0">
                <Info className="w-7 h-7 text-red-500" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-red-400">Budget Warning</h4>
                <p className="text-gray-400 text-sm">Category "Food" is projected to exceed limit by 15%. Consider the "Budget Optimization" tool.</p>
              </div>
              <button className="ml-auto px-6 py-3 bg-red-500 text-white font-black rounded-xl text-sm hover:scale-105 transition-transform shrink-0">
                Resolve Now
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
