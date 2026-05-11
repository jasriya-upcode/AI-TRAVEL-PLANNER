"use client";

import { use } from "react";
import { motion } from "framer-motion";
import { 
  MapPin, 
  Calendar, 
  Clock, 
  Wallet, 
  CloudSun, 
  ArrowLeft, 
  Share2, 
  Star,
  Info,
  Navigation,
  CheckCircle2,
  Camera,
  Coffee,
  Sparkles
} from "lucide-react";
import Link from "next/link";
import { InteractiveMap } from "@/features/map/components/InteractiveMap";

// --- Mock Data ---
const EXPERIENCE_DATA = {
  id: "exp-1",
  title: "Mount Fuji Day Trip",
  date: "October 18, 2026",
  location: "Yamanashi, Japan",
  duration: "12 Hours",
  cost: "$120 per person",
  rating: 4.9,
  image: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?q=80&w=2000&auto=format&fit=crop",
  weather: {
    temp: "14°C",
    condition: "Sunny",
    icon: CloudSun
  },
  timeline: [
    { time: "07:00 AM", title: "Depart from Tokyo", desc: "Meet at Shinjuku Station for the express bus.", icon: Navigation },
    { time: "09:30 AM", title: "Lake Kawaguchi", desc: "Arrive at the lake for panoramic views of the mountain.", icon: Camera },
    { time: "12:30 PM", title: "Traditional Lunch", desc: "Enjoy Houtou noodles at a local mountainside eatery.", icon: Coffee },
    { time: "02:30 PM", title: "Chureito Pagoda", desc: "The iconic 5-story pagoda overlook.", icon: MapPin },
    { time: "05:00 PM", title: "Return Journey", desc: "Relax on the way back to the city.", icon: Navigation }
  ],
  aiTips: [
    "Bring a light jacket as it gets windy near the lake.",
    "Best photos are taken before 10 AM before clouds roll in.",
    "Try the local peach-flavored soft serve!"
  ]
};

export default function ExperienceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const data = EXPERIENCE_DATA; // In a real app, fetch based on resolvedParams.id

  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden">
      
      {/* HERO SECTION */}
      <section className="relative h-[70vh] w-full overflow-hidden">
        <motion.img 
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.7 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src={data.image} 
          alt={data.title} 
          className="absolute inset-0 w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        
        {/* Floating Header */}
        <div className="absolute top-8 left-8 right-8 z-20 flex justify-between items-center">
          <Link href="/dashboard">
            <button className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all">
              <ArrowLeft className="w-6 h-6" />
            </button>
          </Link>
          <div className="flex gap-4">
            <button className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all">
              <Share2 className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all">
              <Star className="w-5 h-5 text-yellow-400" />
            </button>
          </div>
        </div>

        <div className="absolute bottom-16 left-8 right-8 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="px-4 py-1 rounded-full bg-purple-600 text-[10px] font-black uppercase tracking-widest">Featured Experience</span>
              <div className="flex items-center gap-1 text-yellow-400">
                <Star className="w-4 h-4 fill-yellow-400" />
                <span className="text-sm font-bold">{data.rating}</span>
              </div>
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6">{data.title}</h1>
            <div className="flex flex-wrap gap-6 text-gray-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-purple-400" />
                <span className="font-bold">{data.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-400" />
                <span className="font-bold">{data.date}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CONTENT GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* LEFT: Timeline & Details */}
          <div className="lg:col-span-2 space-y-16">
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <div className="p-6 bg-white/5 border border-white/10 rounded-[2rem] flex flex-col items-center text-center">
                <Clock className="w-6 h-6 text-blue-400 mb-2" />
                <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest mb-1">Duration</span>
                <span className="text-white font-bold">{data.duration}</span>
              </div>
              <div className="p-6 bg-white/5 border border-white/10 rounded-[2rem] flex flex-col items-center text-center">
                <Wallet className="w-6 h-6 text-emerald-400 mb-2" />
                <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest mb-1">Est. Cost</span>
                <span className="text-white font-bold">{data.cost}</span>
              </div>
              <div className="p-6 bg-white/5 border border-white/10 rounded-[2rem] flex flex-col items-center text-center col-span-2 md:col-span-1">
                <data.weather.icon className="w-6 h-6 text-yellow-400 mb-2" />
                <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest mb-1">Forecast</span>
                <span className="text-white font-bold">{data.weather.temp}, {data.weather.condition}</span>
              </div>
            </div>

            {/* Vertical Timeline */}
            <div>
              <h2 className="text-3xl font-bold mb-10">Experience Timeline</h2>
              <div className="space-y-12 relative">
                <div className="absolute left-[27px] top-4 bottom-4 w-px bg-white/10" />
                {data.timeline.map((item, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    key={i} 
                    className="flex gap-8 relative z-10"
                  >
                    <div className="w-14 h-14 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <div className="text-purple-400 font-black text-xs uppercase tracking-widest mb-1">{item.time}</div>
                      <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* AI Tips */}
            <div className="p-10 bg-gradient-to-br from-purple-900/20 to-blue-900/20 border border-purple-500/20 rounded-[3rem] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 blur-3xl rounded-full" />
              <div className="flex items-center gap-3 mb-8">
                <Sparkles className="w-6 h-6 text-purple-400" />
                <h3 className="text-2xl font-bold text-white">AI-Generated Tips</h3>
              </div>
              <div className="space-y-4">
                {data.aiTips.map((tip, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-gray-300 italic">"{tip}"</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Map & Actions */}
          <div className="space-y-8">
            <div className="sticky top-32">
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Navigation className="w-5 h-5 text-purple-400" /> Interactive Route
                </h3>
                <div className="rounded-[2.5rem] overflow-hidden border border-white/10 h-[400px]">
                  <InteractiveMap itinerary={data.timeline as any} />
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] space-y-6">
                <div className="flex items-center gap-3 text-sm text-gray-400">
                  <Info className="w-4 h-4" />
                  Prices and weather are live estimates.
                </div>
                <button className="w-full py-5 bg-white text-black font-black text-lg rounded-2xl hover:bg-gray-200 transition-all shadow-xl">
                  Book Experience
                </button>
                <button className="w-full py-5 bg-white/5 border border-white/10 text-white font-black text-lg rounded-2xl hover:bg-white/10 transition-all">
                  Add to My Trip
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
