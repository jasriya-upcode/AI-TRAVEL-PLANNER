"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  SlidersHorizontal, 
  Grid, 
  List, 
  MapPin, 
  Calendar, 
  Wallet, 
  Sparkles, 
  ArrowRight, 
  Trash2, 
  Plus,
  LayoutDashboard,
  CheckCircle2,
  Clock,
  ChevronDown,
  TrendingDown,
  Zap,
  MoreVertical
} from "lucide-react";
import { CreateTripModal } from "@/features/trip/components/CreateTripModal";

// --- Types ---
type TripStatus = "Active" | "Draft" | "Completed";

interface Trip {
  id: string;
  name: string;
  destination: string;
  date: string;
  budget: string;
  status: TripStatus;
  image: string;
  days: number;
  mood?: string;
  itineraryCount: number;
}

const MOCK_TRIPS: Trip[] = [
  {
    id: "1",
    name: "Autumn in Tokyo",
    destination: "Tokyo, Japan",
    date: "Oct 15 - Oct 25",
    budget: "$2,500",
    status: "Active",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=800&auto=format&fit=crop",
    days: 10,
    mood: "Festive",
    itineraryCount: 12
  },
  {
    id: "2",
    name: "Parisian Dream",
    destination: "Paris, France",
    date: "Dec 05 - Dec 12",
    budget: "$3,200",
    status: "Draft",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=800&auto=format&fit=crop",
    days: 7,
    mood: "Romantic",
    itineraryCount: 8
  },
  {
    id: "3",
    name: "Bali Zen",
    destination: "Bali, Indonesia",
    date: "May 20 - May 30",
    budget: "$1,800",
    status: "Completed",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop",
    days: 10,
    mood: "Spiritual",
    itineraryCount: 15
  },
  {
    id: "4",
    name: "Swiss Alps Adventure",
    destination: "Zermatt, Switzerland",
    date: "Feb 10 - Feb 17",
    budget: "$4,500",
    status: "Draft",
    image: "https://images.unsplash.com/photo-1502175353174-a7a70e73b362?q=80&w=800&auto=format&fit=crop",
    days: 7,
    mood: "Adventure",
    itineraryCount: 5
  }
];

export default function MyTripsPage() {
  const [trips, setTrips] = useState<Trip[]>(MOCK_TRIPS);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"All" | TripStatus>("All");
  const [viewMode, setViewMode] = useState<"grid" | "timeline">("grid");
  const [expandedTripId, setExpandedTripId] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const filteredTrips = trips.filter(trip => {
    const matchesSearch = trip.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         trip.destination.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === "All" || trip.status === activeTab;
    return matchesSearch && matchesTab;
  });

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setTrips(trips.filter(t => t.id !== id));
  };

  return (
    <div className="w-full min-h-screen pb-32">
      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-purple-600/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-blue-600/5 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 pt-8">
        {/* HEADER */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">My Trips Studio</h1>
            <p className="text-gray-400 mt-2">Manage your global travel ecosystem with AI precision.</p>
          </div>
          <button 
            onClick={() => setIsCreateModalOpen(true)}
            className="px-8 py-4 bg-white text-black font-bold rounded-2xl flex items-center gap-2 hover:bg-gray-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          >
            <Plus className="w-5 h-5" /> New Journey
          </button>
        </header>

        {/* CONTROLS */}
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-4 mb-8 flex flex-col lg:flex-row items-center gap-4 shadow-xl">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search by destination or trip name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/40 border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 transition-all"
            />
          </div>
          
          <div className="flex items-center gap-2 bg-black/40 border border-white/5 p-1.5 rounded-2xl w-full lg:w-auto">
            {["All", "Active", "Draft", "Completed"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  activeTab === tab ? "bg-white text-black shadow-lg" : "text-gray-400 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 bg-black/40 border border-white/5 p-1.5 rounded-2xl">
            <button 
              onClick={() => setViewMode("grid")}
              className={`p-2.5 rounded-xl transition-all ${viewMode === "grid" ? "bg-white/10 text-white" : "text-gray-500 hover:text-white"}`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setViewMode("timeline")}
              className={`p-2.5 rounded-xl transition-all ${viewMode === "timeline" ? "bg-white/10 text-white" : "text-gray-500 hover:text-white"}`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* TRIPS CONTENT */}
        <AnimatePresence mode="popLayout">
          <motion.div 
            layout
            className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}
          >
            {filteredTrips.map((trip) => (
              <motion.div
                key={trip.id}
                layoutId={`trip-${trip.id}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={expandedTripId !== trip.id ? { y: -8, scale: 1.02 } : {}}
                onClick={() => setExpandedTripId(expandedTripId === trip.id ? null : trip.id)}
                className={`relative overflow-hidden cursor-pointer group transition-all duration-500 shadow-2xl ${
                  expandedTripId === trip.id 
                    ? "col-span-full bg-zinc-900 border-white/20 rounded-[3rem] p-8" 
                    : "bg-white/5 border border-white/10 rounded-[2.5rem] p-6 hover:bg-white/10 hover:border-white/20"
                }`}
              >
                {/* Background image for grid view or collapsed state */}
                {expandedTripId !== trip.id && (
                  <div className="absolute inset-0 z-0 opacity-20 group-hover:opacity-30 transition-opacity">
                    <img src={trip.image} className="w-full h-full object-cover" alt="" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  </div>
                )}

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-3">
                      <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                        trip.status === "Active" ? "bg-emerald-500/20 border-emerald-500/30 text-emerald-400" :
                        trip.status === "Draft" ? "bg-yellow-500/20 border-yellow-500/30 text-yellow-400" :
                        "bg-blue-500/20 border-blue-500/30 text-blue-400"
                      }`}>
                        {trip.status}
                      </div>
                      {trip.mood && (
                        <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest text-gray-300">
                          {trip.mood} Vibe
                        </div>
                      )}
                    </div>
                    <button 
                      onClick={(e) => handleDelete(trip.id, e)}
                      className="p-2 rounded-full hover:bg-red-500/20 hover:text-red-400 text-gray-600 transition-all"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  {expandedTripId === trip.id ? (
                    <div className="flex flex-col lg:flex-row gap-12">
                      {/* Expanded Image */}
                      <div className="lg:w-1/3 aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl relative">
                        <img src={trip.image} className="w-full h-full object-cover" alt={trip.name} />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-6 left-6 right-6">
                           <div className="flex items-center gap-2 text-white/70 mb-2">
                            <MapPin className="w-4 h-4" />
                            <span className="text-sm font-bold uppercase tracking-wider">{trip.destination}</span>
                          </div>
                        </div>
                      </div>

                      {/* Expanded Content */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <input 
                            defaultValue={trip.name} 
                            onClick={(e) => e.stopPropagation()}
                            className="text-5xl font-black text-white bg-transparent border-none focus:outline-none focus:bg-white/5 rounded-xl px-2 -ml-2 mb-4 w-full"
                          />
                          
                          <div className="flex flex-wrap gap-6 mb-12">
                            <div className="flex items-center gap-3">
                              <Calendar className="w-5 h-5 text-purple-400" />
                              <div className="flex flex-col">
                                <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Duration</span>
                                <span className="text-white font-bold">{trip.date} ({trip.days} days)</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <Wallet className="w-5 h-5 text-emerald-400" />
                              <div className="flex flex-col">
                                <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Budget Summary</span>
                                <span className="text-white font-bold">{trip.budget} Est.</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <LayoutDashboard className="w-5 h-5 text-blue-400" />
                              <div className="flex flex-col">
                                <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Itinerary</span>
                                <span className="text-white font-bold">{trip.itineraryCount} Saved Points</span>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                            <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                              <h4 className="text-sm font-bold text-gray-400 mb-4 flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-purple-400" /> AI Suggestions
                              </h4>
                              <p className="text-xs text-gray-300 leading-relaxed italic">
                                "Based on your {trip.mood} vibe, I recommend visiting the Shinjuku Gyoen National Garden for the best autumn colors."
                              </p>
                            </div>
                            <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                              <h4 className="text-sm font-bold text-gray-400 mb-4 flex items-center gap-2">
                                <TrendingDown className="w-4 h-4 text-emerald-400" /> Budget Breakdown
                              </h4>
                              <div className="space-y-2">
                                <div className="flex justify-between text-[10px]">
                                  <span className="text-gray-500">Stays</span>
                                  <span className="text-white font-bold">$1,200</span>
                                </div>
                                <div className="flex justify-between text-[10px]">
                                  <span className="text-gray-500">Food</span>
                                  <span className="text-white font-bold">$800</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* AI ACTIONS */}
                        <div className="flex flex-wrap gap-3 mt-8">
                          <button onClick={(e) => e.stopPropagation()} className="px-6 py-3 bg-purple-600/20 border border-purple-500/30 text-purple-300 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-purple-600/40 transition-all">
                            <Zap className="w-4 h-4" /> Optimize Trip
                          </button>
                          <button onClick={(e) => e.stopPropagation()} className="px-6 py-3 bg-emerald-600/20 border border-emerald-500/30 text-emerald-300 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-emerald-600/40 transition-all">
                            <TrendingDown className="w-4 h-4" /> Reduce Budget
                          </button>
                          <button onClick={(e) => e.stopPropagation()} className="px-6 py-3 bg-white/5 border border-white/10 text-white rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-white/10 transition-all">
                            <Plus className="w-4 h-4" /> Add Activities
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">{trip.name}</h3>
                      <div className="flex items-center gap-2 text-gray-400 text-sm mb-6">
                        <MapPin className="w-4 h-4" /> {trip.destination}
                      </div>
                      
                      <div className="flex items-center justify-between mt-auto">
                        <div className="flex flex-col">
                          <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Budget</span>
                          <span className="text-white font-bold">{trip.budget}</span>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Date</span>
                          <span className="text-white font-bold">{trip.date}</span>
                        </div>
                      </div>

                      <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs font-bold text-gray-400">
                          <Clock className="w-4 h-4" /> {trip.days} Days
                        </div>
                        <motion.div 
                          whileHover={{ x: 5 }}
                          className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center"
                        >
                          <ArrowRight className="w-4 h-4 text-white" />
                        </motion.div>
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty State */}
        {filteredTrips.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-32 text-center"
          >
            <LayoutDashboard className="w-16 h-16 text-gray-700 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-white mb-2">No trips found</h3>
            <p className="text-gray-500 max-w-md mx-auto">Try adjusting your search or filters to find your journey.</p>
          </motion.div>
        )}
      </div>

      <CreateTripModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
    </div>
  );
}
