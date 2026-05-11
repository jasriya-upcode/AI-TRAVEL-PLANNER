"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  Plus,
  Sparkles, 
  ArrowRight,
  Navigation,
  CheckCircle2,
  Calendar,
  Wallet,
  Clock,
  Zap,
  Map as MapIcon,
  Camera,
  LayoutDashboard
} from "lucide-react";
import { BentoCard } from "@/components/ui/BentoCard";
import Link from "next/link";
import { WeatherWidget } from "@/features/weather/components/WeatherWidget";
import { CreateTripModal } from "@/features/trip/components/CreateTripModal";
import { SavedTripsWidget } from "@/features/trip/components/SavedTripsWidget";
import { TodayPlanWidget } from "@/features/itinerary/components/TodayPlanWidget";
import { AIAlertsWidget } from "@/features/alerts/components/AIAlertsWidget";
import { QuickActionsWidget } from "@/features/dashboard/components/QuickActionsWidget";
import { useState } from "react";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function DashboardPage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-12 pb-32"
    >
      {/* SMART HEADER */}
      <motion.header variants={itemVariants} className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-8 md:p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-600/10 blur-[120px] -z-10" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/10 blur-[120px] -z-10" />
        
        <div className="space-y-2 relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[10px] font-black uppercase tracking-widest">
              Live: Active Journey
            </span>
            <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-400 text-[10px] font-black uppercase tracking-widest">
              Day 04 of 12
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none italic">
            Kon'nichiwa, Alex!
          </h1>
          <p className="text-xl text-gray-400 font-medium max-w-xl">
            You are currently in <span className="text-white font-bold">Tokyo, Japan</span>. Your next activity starts in 45 minutes.
          </p>
        </div>

        <div className="flex gap-3 relative z-10">
          <button 
            onClick={() => setIsCreateModalOpen(true)}
            className="px-8 py-5 bg-white text-black font-black rounded-3xl hover:bg-gray-200 transition-all shadow-2xl flex items-center gap-2"
          >
            <Plus className="w-6 h-6" /> Plan New
          </button>
          <button className="px-8 py-5 bg-white/5 border border-white/10 text-white font-black rounded-3xl hover:bg-white/10 transition-all">
            Settings
          </button>
        </div>
      </motion.header>

      {/* CONTROL CENTER GRID */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-8 auto-rows-[220px]">
        
        {/* ROW 1: TRIPS & WEATHER */}
        <SavedTripsWidget />
        <WeatherWidget />

        {/* ROW 2: TODAY & AI & ANALYTICS */}
        <TodayPlanWidget />
        
        {/* AI Chat Assistant Card */}
        <BentoCard colSpan="2" rowSpan="2" className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 border-purple-500/20 p-8 flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-purple-400" />
            </div>
            <h3 className="text-xl font-bold text-white">AI Assistant</h3>
          </div>
          <div className="flex-1 bg-black/40 rounded-2xl border border-white/5 p-4 flex flex-col justify-end">
            <div className="space-y-3 mb-4">
              <div className="bg-white/10 p-3 rounded-2xl rounded-tl-sm w-[85%] text-sm text-gray-200 border border-white/5">
                I've optimized your route for Shibuya tonight. Want to see the updated plan?
              </div>
            </div>
            <button className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl py-3 text-sm font-medium transition-colors flex items-center justify-between px-4">
              Reply to Aura... <Navigation className="w-4 h-4" />
            </button>
          </div>
        </BentoCard>

        {/* Budget Summary Card */}
        <Link href="/dashboard/budget" className="col-span-2 row-span-1">
          <BentoCard colSpan="full" rowSpan="full" className="p-6 flex flex-col justify-center hover:bg-white/10 transition-all group">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-400 flex items-center gap-2">
                <Wallet className="w-4 h-4 text-emerald-400" /> Budget
              </h3>
              <span className="text-emerald-400 text-[10px] font-black uppercase tracking-widest bg-emerald-400/10 px-2 py-0.5 rounded-full">On Track</span>
            </div>
            <div className="flex items-end gap-2">
              <h2 className="text-3xl font-bold text-white group-hover:text-emerald-400 transition-colors">$850</h2>
              <p className="text-gray-500 text-xs mb-1">/ $1.2k</p>
            </div>
            <div className="w-full h-1.5 bg-white/5 rounded-full mt-4 overflow-hidden">
              <div className="h-full bg-emerald-400 w-[68%] rounded-full shadow-[0_0_10px_rgba(52,211,153,0.5)]" />
            </div>
          </BentoCard>
        </Link>

        {/* Trip Health Card */}
        <Link href="/dashboard/health" className="col-span-2 row-span-1">
          <BentoCard colSpan="full" rowSpan="full" className="p-6 flex flex-col justify-center bg-gradient-to-br from-blue-600/10 to-transparent hover:bg-white/10 transition-all group">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-4 h-4 text-blue-400" />
              <h3 className="text-sm font-bold text-white">Trip Health</h3>
            </div>
            <div className="flex justify-between items-center text-xs space-x-4">
              <div className="flex-1 space-y-1">
                <div className="flex justify-between">
                  <span className="text-gray-400">Logistics</span>
                  <span className="text-emerald-400 font-bold">100%</span>
                </div>
                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-400 w-full" />
                </div>
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex justify-between">
                  <span className="text-gray-400">Exp</span>
                  <span className="text-blue-400 font-bold">85%</span>
                </div>
                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-400 w-[85%]" />
                </div>
              </div>
            </div>
          </BentoCard>
        </Link>

        {/* ROW 3: ALERTS & ACTIONS & MEMORY */}
        <AIAlertsWidget />
        <QuickActionsWidget />
        
        {/* Memory Snapshot Card */}
        <BentoCard colSpan="2" rowSpan="1" className="p-0 overflow-hidden relative group">
          <img 
            src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            alt="Memory"
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] p-6 flex flex-col justify-end">
            <div className="flex items-center gap-2 mb-1">
              <Camera className="w-4 h-4 text-pink-400" />
              <span className="text-[10px] font-black uppercase tracking-widest text-white">Memory Captured</span>
            </div>
            <h4 className="text-lg font-bold text-white">Asakusa Afternoon</h4>
          </div>
        </BentoCard>

      </motion.div>

      {/* UPCOMING EXPERIENCES */}
      <motion.section variants={itemVariants} className="pt-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-purple-400" /> Upcoming Experiences
          </h2>
          <Link href="/dashboard/trips" className="text-gray-500 hover:text-white transition-colors text-sm font-bold flex items-center gap-2">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="flex gap-8 overflow-x-auto pb-12 snap-x scrollbar-hide">
          {[
            { id: "exp-1", title: "Mount Fuji Day Trip", date: "Oct 18", img: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?q=80&w=600&auto=format&fit=crop" },
            { id: "exp-2", title: "Kyoto Temple Tour", date: "Oct 21", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600&auto=format&fit=crop" },
            { id: "exp-3", title: "Osaka Street Food", date: "Oct 24", img: "https://images.unsplash.com/photo-1570459027562-4a916cc6113f?q=80&w=600&auto=format&fit=crop" },
            { id: "exp-4", title: "Nara Deer Park", date: "Oct 25", img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=600&auto=format&fit=crop" }
          ].map((exp, i) => (
            <Link key={i} href={`/dashboard/experience/${exp.id}`} className="snap-start">
              <motion.div 
                whileHover={{ y: -10 }}
                className="min-w-[320px] h-[420px] rounded-[3rem] relative overflow-hidden group shadow-2xl border border-white/5"
              >
                <img src={exp.img} alt={exp.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <span className="px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-white mb-4 inline-block">
                    {exp.date}
                  </span >
                  <h4 className="text-3xl font-black text-white mb-2 leading-tight group-hover:text-purple-300 transition-colors">
                    {exp.title}
                  </h4>
                  <div className="flex items-center gap-2 text-gray-400 font-bold group-hover:text-white transition-colors">
                    Relive Details <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </motion.section>

      <CreateTripModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
    </motion.div>
  );
}
