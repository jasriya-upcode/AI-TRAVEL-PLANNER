import { MapPin, ArrowRight } from "lucide-react";
import { BentoCard } from "@/components/ui/BentoCard";

export function SavedTripsWidget() {
  const trips = [
    { name: "Paris, France", date: "May 2026", status: "Draft", img: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=600&auto=format&fit=crop" },
    { name: "Bali, Indonesia", date: "Aug 2026", status: "Ready", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=600&auto=format&fit=crop" }
  ];

  return (
    <BentoCard colSpan="4" rowSpan="2" className="p-8 flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-bold text-white flex items-center gap-3">
          <MapPin className="w-6 h-6 text-purple-400" />
          Saved Trips
        </h3>
        <button className="text-sm font-medium text-gray-400 hover:text-white transition-colors">View All</button>
      </div>
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
        {trips.map((trip, i) => (
          <div key={i} className="relative rounded-2xl overflow-hidden hover:opacity-90 transition-opacity cursor-pointer group/trip flex flex-col justify-between p-5 min-h-[140px] shadow-lg">
            <img src={trip.img} alt={trip.name} className="absolute inset-0 w-full h-full object-cover group-hover/trip:scale-110 transition-transform duration-700 ease-out" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
            
            <div className="relative z-10">
              <h4 className="text-xl font-bold text-white mb-1 group-hover/trip:text-purple-300 transition-colors">{trip.name}</h4>
              <p className="text-sm text-gray-300">{trip.date}</p>
            </div>
            <div className="relative z-10 mt-4 flex justify-between items-end">
              <span className={`px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md ${trip.status === 'Ready' ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-500/40' : 'bg-black/50 text-gray-300 border border-white/20'}`}>
                {trip.status}
              </span>
              <ArrowRight className="w-5 h-5 text-white/70 group-hover/trip:text-white group-hover/trip:translate-x-1 transition-all" />
            </div>
          </div>
        ))}
      </div>
    </BentoCard>
  );
}
