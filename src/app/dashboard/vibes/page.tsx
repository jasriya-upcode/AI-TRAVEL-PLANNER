"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CloudRain, 
  PartyPopper, 
  Utensils, 
  Heart, 
  Mountain, 
  Sparkles, 
  Search, 
  ArrowRight,
  MapPin,
  Camera,
  Coffee,
  Shirt,
  Info,
  Loader2
} from "lucide-react";
import { useRouter } from "next/navigation";

// --- Mock Data & Types ---
type Mood = "Rainy" | "Festive" | "Food" | "Romantic" | "Adventure" | "Spiritual" | "Custom";

interface MoodData {
  id: Mood;
  label: string;
  icon: any;
  color: string;
  bgGradient: string;
}

const MOODS: MoodData[] = [
  { id: "Rainy", label: "Cozy & Rainy", icon: CloudRain, color: "text-blue-400", bgGradient: "from-slate-900 via-blue-900 to-black" },
  { id: "Festive", label: "Festive & Loud", icon: PartyPopper, color: "text-yellow-400", bgGradient: "from-orange-900 via-purple-900 to-black" },
  { id: "Food", label: "Culinary Journey", icon: Utensils, color: "text-orange-400", bgGradient: "from-red-900 via-orange-900 to-black" },
  { id: "Romantic", label: "Romantic Escape", icon: Heart, color: "text-pink-400", bgGradient: "from-pink-900 via-rose-900 to-black" },
  { id: "Adventure", label: "Wild Adventure", icon: Mountain, color: "text-emerald-400", bgGradient: "from-green-900 via-emerald-900 to-black" },
  { id: "Spiritual", label: "Peace & Spiritual", icon: Sparkles, color: "text-purple-400", bgGradient: "from-indigo-900 via-purple-900 to-black" },
];

interface AIResult {
  destinations: { name: string; desc: string; img: string }[];
  places: string[];
  food: string[];
  clothing: string[];
  tips: string[];
}

// Mock AI Generator
const generateMoodPlan = async (mood: string, customText: string): Promise<AIResult> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (mood === "Romantic" || customText.toLowerCase().includes("love")) {
        resolve({
          destinations: [
            { name: "Kyoto, Japan", desc: "Cherry blossoms and quiet temples.", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop" },
            { name: "Santorini, Greece", desc: "Sunsets over the caldera.", img: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=800&auto=format&fit=crop" }
          ],
          places: ["Arashiyama Bamboo Grove", "Oia Sunset Viewpoint", "Private Boat Tour"],
          food: ["Candlelight Sushi Dinner", "Greek Wine Tasting", "Mochi Desserts"],
          clothing: ["Elegant evening wear", "Comfortable walking shoes", "Light jacket"],
          tips: ["Book dinners 2 weeks in advance", "Wake up early to avoid crowds", "Rent a private photographer"]
        });
      } else if (mood === "Rainy" || customText.toLowerCase().includes("rain")) {
        resolve({
          destinations: [
            { name: "Seattle, USA", desc: "Coffee shops and endless drizzle.", img: "https://images.unsplash.com/photo-1502175353174-a7a70e73b362?q=80&w=800&auto=format&fit=crop" },
            { name: "Bergen, Norway", desc: "Moody fjords and cozy cabins.", img: "https://images.unsplash.com/photo-1513026705753-bc3fffca8bf4?q=80&w=800&auto=format&fit=crop" }
          ],
          places: ["Pike Place Market", "Fjord Cruise", "Local Art Museums"],
          food: ["Hot Clam Chowder", "Cinnamon Rolls", "Artisan Coffee"],
          clothing: ["Waterproof trench coat", "Sturdy rain boots", "Warm woolen sweaters"],
          tips: ["Embrace the indoors", "Always carry a compact umbrella", "Visit museums during heavy downpours"]
        });
      } else {
        // Default / Adventure fallback
        resolve({
          destinations: [
            { name: "Bali, Indonesia", desc: "Lush jungles and vibrant culture.", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop" }
          ],
          places: ["Ubud Monkey Forest", "Tegallalang Rice Terrace", "Mount Batur Sunrise"],
          food: ["Nasi Goreng", "Fresh Coconut Water", "Babi Guling"],
          clothing: ["Breathable linen shirts", "Hiking boots", "Swimwear"],
          tips: ["Rent a scooter for flexibility", "Carry bug spray", "Respect local temple dress codes"]
        });
      }
    }, 2000); // 2 second fake AI latency
  });
};

export default function VibesPage() {
  const router = useRouter();
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [customMood, setCustomMood] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<AIResult | null>(null);

  const activeTheme = selectedMood 
    ? MOODS.find(m => m.id === selectedMood)?.bgGradient 
    : "from-black via-zinc-900 to-black";

  const handleGenerate = async () => {
    if (!selectedMood && !customMood) return;
    setIsGenerating(true);
    const data = await generateMoodPlan(selectedMood || "Custom", customMood);
    setResult(data);
    setIsGenerating(false);
  };

  const handlePlanTrip = () => {
    // Redirect to trip generation with context
    // In a real app, you would pass state via Zustand or URL params
    router.push("/dashboard/generate");
  };

  return (
    <div className={`min-h-screen w-full transition-colors duration-1000 bg-gradient-to-br ${activeTheme} relative overflow-x-hidden`}>
      
      {/* Dynamic Ambient Effects */}
      <div className="absolute inset-0 z-0 opacity-50 mix-blend-overlay pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/stardust.png")' }} />

      <div className="relative z-10 max-w-6xl mx-auto pt-8 pb-32 px-4 sm:px-8">
        
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div 
              key="selection"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              className="flex flex-col items-center justify-center min-h-[70vh]"
            >
              <div className="text-center mb-12">
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="w-20 h-20 bg-white/5 border border-white/10 rounded-3xl mx-auto flex items-center justify-center mb-6 shadow-2xl"
                >
                  <Sparkles className="w-10 h-10 text-purple-400" />
                </motion.div>
                <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-4">What's your vibe?</h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">Skip the map. Tell us how you want to feel, and our AI will engineer the perfect travel experience for your current mood.</p>
              </div>

              {/* Mood Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-4xl mb-8">
                {MOODS.map((mood) => {
                  const isSelected = selectedMood === mood.id;
                  return (
                    <motion.div
                      key={mood.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedMood(mood.id)}
                      className={`cursor-pointer rounded-3xl p-6 border transition-all duration-300 flex flex-col items-center text-center gap-4 ${
                        isSelected 
                          ? "bg-white/20 border-white/50 shadow-[0_0_30px_rgba(255,255,255,0.2)]" 
                          : "bg-white/5 border-white/10 hover:bg-white/10"
                      }`}
                    >
                      <mood.icon className={`w-10 h-10 ${mood.color}`} />
                      <span className="font-bold text-white text-lg">{mood.label}</span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Custom Input */}
              <div className="w-full max-w-4xl relative">
                <input 
                  type="text"
                  value={customMood}
                  onChange={(e) => setCustomMood(e.target.value)}
                  placeholder="Or describe it: 'I want to read books in a quiet cabin...'"
                  className="w-full bg-white/5 border border-white/10 rounded-full px-8 py-5 text-lg text-white placeholder-gray-500 focus:outline-none focus:bg-white/10 focus:border-purple-500/50 transition-all shadow-xl"
                  onFocus={() => setSelectedMood(null)}
                />
                <button 
                  onClick={handleGenerate}
                  disabled={isGenerating || (!selectedMood && !customMood)}
                  className="absolute right-3 top-3 bottom-3 px-8 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Search className="w-4 h-4" /> Discover</>}
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="results"
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, type: "spring", bounce: 0.2 }}
              className="w-full"
            >
              <div className="flex items-center justify-between mb-12">
                <div>
                  <span className="px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm font-bold text-white mb-4 inline-block">
                    {selectedMood || "Custom Vibe"} Match
                  </span>
                  <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight">Your engineered escape.</h2>
                </div>
                <button 
                  onClick={() => setResult(null)}
                  className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors"
                >
                  Change Mood
                </button>
              </div>

              {/* Top Destinations */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {result.destinations.map((dest, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + (i * 0.1) }}
                    key={i} 
                    className="relative h-[300px] rounded-[2.5rem] overflow-hidden group shadow-2xl"
                  >
                    <img src={dest.img} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                    <div className="absolute bottom-8 left-8 right-8">
                      <h3 className="text-3xl font-bold text-white mb-2">{dest.name}</h3>
                      <p className="text-gray-300">{dest.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* AI Recommendations Bento Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 shadow-xl"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <Camera className="w-6 h-6 text-purple-400" />
                    <h3 className="text-xl font-bold text-white">Must Visit</h3>
                  </div>
                  <ul className="space-y-4">
                    {result.places.map((place, i) => (
                      <li key={i} className="flex items-center gap-3 text-gray-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-purple-400" /> {place}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 shadow-xl"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <Coffee className="w-6 h-6 text-orange-400" />
                    <h3 className="text-xl font-bold text-white">Culinary Vibes</h3>
                  </div>
                  <ul className="space-y-4">
                    {result.food.map((food, i) => (
                      <li key={i} className="flex items-center gap-3 text-gray-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-orange-400" /> {food}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 shadow-xl flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <Shirt className="w-6 h-6 text-blue-400" />
                      <h3 className="text-xl font-bold text-white">What to Pack</h3>
                    </div>
                    <ul className="space-y-4 mb-8">
                      {result.clothing.map((item, i) => (
                        <li key={i} className="flex items-center gap-3 text-gray-300">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-400" /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-black/30 rounded-2xl p-4 border border-white/5">
                    <p className="text-sm text-gray-400 flex items-start gap-2">
                      <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      {result.tips[0]}
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Action Button */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
                className="mt-12 text-center"
              >
                <button 
                  onClick={handlePlanTrip}
                  className="inline-flex items-center justify-center gap-3 px-12 py-5 bg-white text-black rounded-full font-bold text-xl hover:scale-105 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.3)]"
                >
                  Plan This Trip <ArrowRight className="w-6 h-6" />
                </button>
              </motion.div>

            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
