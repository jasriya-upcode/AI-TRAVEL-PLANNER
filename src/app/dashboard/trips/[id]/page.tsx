"use client";

import { useEffect, use } from "react";
import { Calendar, Wallet, CloudSun, GripVertical, Navigation, Info, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useTripStore, ItineraryItem } from "@/store/tripStore";
import { InteractiveMap } from "@/features/map/components/InteractiveMap";

const initialData = [
  { id: "1", time: "09:00 AM", title: "Visit Tokyo Tower", description: "Iconic red tower with city views.", cost: "$15" },
  { id: "2", time: "12:30 PM", title: "Lunch at Tsukiji Market", description: "Fresh sushi and street food.", cost: "$35" },
  { id: "3", time: "03:00 PM", title: "Senso-ji Temple", description: "Historic Buddhist temple in Asakusa.", cost: "Free" },
  { id: "4", time: "07:00 PM", title: "Shibuya Crossing & Dinner", description: "Experience the busiest intersection.", cost: "$40" },
];

export default function TripDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const { setActiveTrip, clearActiveTrip, itinerary, updateItinerary, budget, destination } = useTripStore();

  useEffect(() => {
    // On Mount: Set context in Zustand so Copilot picks it up
    setActiveTrip(resolvedParams.id, {
      destination: "Tokyo, Japan",
      budget: "$1,250",
      duration: "3 Days",
      itinerary: initialData
    });

    return () => {
      // On Unmount: Clear context so Copilot reverts to general mode
      clearActiveTrip();
    };
  }, [resolvedParams.id, setActiveTrip, clearActiveTrip]);

  return (
    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 pb-32">
      {/* Left Column: Itinerary & Details */}
      <div className="flex-1 space-y-8">
        
        {/* Header Info */}
        <div>
          <Link href="/dashboard" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6 text-sm font-medium">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">{destination || "Tokyo, Japan"}</h1>
            <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full text-xs font-semibold">AI Generated</span>
          </div>
          <p className="text-gray-400 flex items-center gap-2 font-medium">
            <Calendar className="w-4 h-4 text-purple-400" /> Oct 15 - Oct 18, 2026 • 3 Days • Couple
          </p>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-zinc-900/50 backdrop-blur-xl border border-white/5 rounded-3xl p-5">
            <Wallet className="w-6 h-6 text-emerald-400 mb-3" />
            <p className="text-xs text-gray-500 font-medium">Est. Budget</p>
            <p className="text-2xl font-bold text-white transition-all">{budget}</p>
          </div>
          <div className="bg-zinc-900/50 backdrop-blur-xl border border-white/5 rounded-3xl p-5">
            <CloudSun className="w-6 h-6 text-yellow-400 mb-3" />
            <p className="text-xs text-gray-500 font-medium">Weather</p>
            <p className="text-2xl font-bold text-white">22°C</p>
          </div>
          <div className="bg-zinc-900/50 backdrop-blur-xl border border-white/5 rounded-3xl p-5">
            <Map className="w-6 h-6 text-blue-400 mb-3" />
            <p className="text-xs text-gray-500 font-medium">Total Places</p>
            <p className="text-2xl font-bold text-white">{itinerary.length}</p>
          </div>
          <div className="bg-zinc-900/50 backdrop-blur-xl border border-white/5 rounded-3xl p-5">
            <Navigation className="w-6 h-6 text-purple-400 mb-3" />
            <p className="text-xs text-gray-500 font-medium">Transport</p>
            <p className="text-2xl font-bold text-white">Subway</p>
          </div>
        </div>

        {/* Itinerary Drag & Drop */}
        <div className="bg-zinc-900/30 backdrop-blur-xl border border-white/5 rounded-[2rem] p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Day 1 Itinerary</h2>
            <p className="text-sm text-gray-400 flex items-center gap-1 font-medium bg-black/40 px-3 py-1.5 rounded-full">
              <Info className="w-4 h-4 text-purple-400" /> Drag to reorder
            </p>
          </div>

          {itinerary.length === 0 ? (
            <div className="text-center py-10 text-gray-500">Loading itinerary...</div>
          ) : (
            <Reorder.Group axis="y" values={itinerary} onReorder={updateItinerary} className="space-y-4">
              {itinerary.map((item: ItineraryItem) => (
                <Reorder.Item 
                  key={item.id} 
                  value={item} 
                  className="bg-black/40 backdrop-blur-md border border-white/5 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4 cursor-grab active:cursor-grabbing hover:border-purple-500/30 hover:bg-white/5 transition-colors relative group"
                >
                  <div className="hidden sm:flex absolute left-[-16px] opacity-0 group-hover:opacity-100 transition-opacity">
                    <GripVertical className="text-gray-500" />
                  </div>
                  
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <div className="flex flex-col items-center justify-center bg-zinc-900/80 rounded-xl px-4 py-3 border border-white/5 min-w-[90px]">
                      <span className="text-sm font-bold text-purple-400">{item.time.split(' ')[0]}</span>
                      <span className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">{item.time.split(' ')[1]}</span>
                    </div>
                    <div className="flex-1 sm:hidden">
                      <h3 className="font-bold text-white text-lg">{item.title}</h3>
                    </div>
                  </div>

                  <div className="flex-1 hidden sm:block">
                    <h3 className="font-bold text-white text-lg mb-1 group-hover:text-purple-300 transition-colors">{item.title}</h3>
                    <p className="text-sm text-gray-400">{item.description}</p>
                  </div>

                  <div className="text-left sm:text-right mt-2 sm:mt-0">
                    <span className="text-sm font-bold text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded-lg border border-emerald-500/20">{item.cost}</span>
                  </div>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          )}
        </div>
      </div>

      {/* Right Column: Map Integration Placeholder */}
      <div className="lg:w-[400px] xl:w-[500px] sticky top-24">
        <InteractiveMap itinerary={itinerary} />
      </div>
    </div>
  );
}
