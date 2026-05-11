"use client";

import { motion } from "framer-motion";
import { 
  Wallet, 
  ArrowLeft, 
  TrendingDown, 
  Sparkles, 
  PieChart, 
  Calendar, 
  ChevronRight,
  Zap,
  DollarSign,
  Coffee,
  Home,
  Plane,
  ShoppingBag
} from "lucide-react";
import Link from "next/link";

const CATEGORIES = [
  { name: "Stay", spent: 450, total: 600, color: "bg-blue-500", icon: Home },
  { name: "Food", spent: 220, total: 300, color: "bg-orange-500", icon: Coffee },
  { name: "Travel", spent: 180, total: 250, color: "bg-emerald-500", icon: Plane },
  { name: "Misc", spent: 0, total: 100, color: "bg-purple-500", icon: ShoppingBag },
];

const DAILY_SPEND = [
  { day: "Mon", amount: 120 },
  { day: "Tue", amount: 200 },
  { day: "Wed", amount: 150 },
  { day: "Thu", amount: 380 },
  { day: "Fri", amount: 0 },
];

export default function BudgetPage() {
  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="flex items-center gap-4 mb-12">
          <Link href="/dashboard">
            <button className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all">
              <ArrowLeft className="w-6 h-6" />
            </button>
          </Link>
          <div>
            <h1 className="text-4xl font-black tracking-tight">Trip Finance Studio</h1>
            <p className="text-gray-400">Real-time budget tracking & AI optimization</p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left: Visualization & Breakdown */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Main Budget Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-8 bg-gradient-to-br from-emerald-900/20 to-zinc-900 border border-emerald-500/20 rounded-[3rem] relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[100px]" />
              <div className="flex justify-between items-start mb-8">
                <div>
                  <span className="text-xs font-black uppercase tracking-widest text-emerald-400 mb-2 block">Total Spent</span>
                  <h2 className="text-6xl font-black">$850.00</h2>
                  <p className="text-gray-400 mt-2">Remaining: <span className="text-white font-bold">$400.00</span></p>
                </div>
                <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                  <TrendingDown className="w-8 h-8 text-emerald-400" />
                </div>
              </div>
              <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "68%" }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.5)]" 
                />
              </div>
              <div className="flex justify-between mt-4 text-xs font-bold text-gray-500 uppercase tracking-widest">
                <span>0%</span>
                <span>68% Utilized</span>
                <span>100%</span>
              </div>
            </motion.div>

            {/* Category Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CATEGORIES.map((cat, i) => (
                <motion.div 
                  key={cat.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-white/5 border border-white/10 rounded-3xl"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-10 h-10 rounded-xl ${cat.color}/20 flex items-center justify-center`}>
                      <cat.icon className={`w-5 h-5 text-${cat.color.split('-')[1]}-400`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-white">{cat.name}</span>
                        <span className="text-xs font-bold text-gray-400">${cat.spent} / ${cat.total}</span>
                      </div>
                      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div className={`h-full ${cat.color} w-[${(cat.spent/cat.total)*100}%] rounded-full`} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Spending Timeline */}
            <div className="p-8 bg-white/5 border border-white/10 rounded-[3rem]">
              <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-400" /> Daily Spending Timeline
              </h3>
              <div className="flex items-end justify-between h-48 gap-4 px-4">
                {DAILY_SPEND.map((d, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-4">
                    <div className="w-full relative group">
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${(d.amount / 400) * 100}%` }}
                        className="w-full bg-blue-500/20 group-hover:bg-blue-500/40 border-t-2 border-blue-400 rounded-t-xl transition-all"
                      />
                      {d.amount > 0 && (
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-black text-white bg-blue-600 px-2 py-1 rounded">
                          ${d.amount}
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] font-black uppercase text-gray-500 tracking-widest">{d.day}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: AI Insights & Actions */}
          <div className="space-y-8">
            
            {/* AI Insights */}
            <div className="p-8 bg-gradient-to-br from-purple-900/20 to-blue-900/20 border border-purple-500/20 rounded-[3rem] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 blur-3xl" />
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-6 h-6 text-purple-400" />
                <h3 className="text-xl font-bold">AI Financial Insight</h3>
              </div>
              <p className="text-gray-300 italic leading-relaxed mb-8">
                "You are spending 15% more on food than planned in Tokyo. I recommend exploring the Yurakucho district for premium but affordable dining options."
              </p>
              <div className="space-y-4">
                <button className="w-full p-4 bg-purple-600/20 border border-purple-500/30 text-purple-300 rounded-2xl text-sm font-bold flex items-center justify-between hover:bg-purple-600/30 transition-all">
                  Optimize Category: Food <Zap className="w-4 h-4" />
                </button>
                <button className="w-full p-4 bg-white/5 border border-white/10 text-white rounded-2xl text-sm font-bold flex items-center justify-between hover:bg-white/10 transition-all">
                  Generate Budget Report <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="p-8 bg-zinc-900 border border-white/10 rounded-[3rem] space-y-4">
              <h3 className="text-lg font-bold mb-4">Financial Controls</h3>
              <button className="w-full py-4 bg-white text-black font-black rounded-2xl hover:scale-[1.02] transition-transform">
                Add New Expense
              </button>
              <button className="w-full py-4 bg-red-500/10 border border-red-500/20 text-red-400 font-bold rounded-2xl hover:bg-red-500/20 transition-all">
                Reset Budget Goal
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
