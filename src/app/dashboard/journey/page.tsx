"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { 
  Compass, 
  MapPin, 
  Calendar, 
  Clock, 
  ChevronDown, 
  ArrowRight,
  Plane,
  Camera,
  Star
} from "lucide-react";
import Link from "next/link";
import { StoryMode } from "@/features/journey/components/StoryMode";

// --- Mock Data ---
interface JourneyEvent {
  id: string;
  type: "past" | "current" | "upcoming";
  title: string;
  destination: string;
  date: string;
  description: string;
  image: string;
  rating?: number;
}

const JOURNEY_DATA: JourneyEvent[] = [
  {
    id: "e1",
    type: "upcoming",
    title: "The Nordic Escape",
    destination: "Oslo, Norway",
    date: "Dec 2026",
    description: "Chasing the Northern Lights across the Arctic Circle.",
    image: "https://images.unsplash.com/photo-1513026705753-bc3fffca8bf4?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "e2",
    type: "current",
    title: "Cherry Blossom Season",
    destination: "Tokyo, Japan",
    date: "Current Trip",
    description: "Exploring the vibrant neon streets and quiet temples of Tokyo.",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "e3",
    type: "past",
    title: "The Riviera Dream",
    destination: "Nice, France",
    date: "July 2025",
    description: "Sun, sea, and the finest French cuisine along the coast.",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=1200&auto=format&fit=crop",
    rating: 5
  },
  {
    id: "e4",
    type: "past",
    title: "Island Hopping",
    destination: "Bali, Indonesia",
    date: "May 2024",
    description: "Finding zen in the lush jungles and blue waters of Bali.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop",
    rating: 4
  }
];

// --- Sub-components ---

function TimelineNode({ type }: { type: JourneyEvent["type"] }) {
  const colors = {
    upcoming: "bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.5)]",
    current: "bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.5)] animate-pulse",
    past: "bg-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.5)]"
  };

  return (
    <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white z-20 flex items-center justify-center">
      <div className={`w-full h-full rounded-full ${colors[type]}`} />
    </div>
  );
}

export default function JourneyPage() {
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const [selectedTripName, setSelectedTripName] = useState("");
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div ref={containerRef} className="w-full min-h-[200vh] bg-black text-white relative">
      {/* Background Aura */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-purple-900/10 via-black to-blue-900/10" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-8 relative z-10 py-16">
        <header className="text-center mb-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-6"
          >
            <Compass className="w-8 h-8 text-purple-400" />
          </motion.div>
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-4 italic">Journey</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Your life in motion. A visual timeline of everywhere you've been and everywhere you're going.
          </p>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="mt-12 flex justify-center"
          >
            <ChevronDown className="w-8 h-8 text-gray-600" />
          </motion.div>
        </header>

        <div className="relative">
          {/* Central Timeline Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-white/10 z-10" />
          <motion.div 
            style={{ scaleY, transformOrigin: "top" }}
            className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-emerald-500 to-purple-500 z-10"
          />

          <div className="space-y-64 pb-64">
            {JOURNEY_DATA.map((event, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={event.id} className="relative flex items-center justify-center">
                  <TimelineNode type={event.type} />
                  
                  <div className={`w-full flex ${isEven ? 'flex-row' : 'flex-row-reverse'} items-center`}>
                    <div className="w-1/2 flex justify-center px-8 md:px-16">
                      <motion.div
                        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="relative w-full aspect-[4/5] rounded-[3rem] overflow-hidden group shadow-2xl"
                      >
                        <img 
                          src={event.image} 
                          alt={event.title} 
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                        
                        <div className="absolute top-8 left-8">
                          <span className={`px-4 py-1.5 rounded-full text-xs font-bold backdrop-blur-md border ${
                            event.type === 'current' ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400' : 
                            event.type === 'upcoming' ? 'bg-blue-500/20 border-blue-500/30 text-blue-400' :
                            'bg-white/10 border-white/20 text-white'
                          }`}>
                            {event.date}
                          </span>
                        </div>

                        <div className="absolute bottom-8 left-8 right-8">
                          <div className="flex items-center gap-2 text-white/60 mb-2">
                            <MapPin className="w-4 h-4" />
                            <span className="text-sm font-medium">{event.destination}</span>
                          </div>
                          <h3 className="text-3xl font-bold text-white mb-4">{event.title}</h3>
                          <p className="text-gray-300 text-sm leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            {event.description}
                          </p>
                          <button 
                            onClick={() => {
                              setSelectedTripName(event.title);
                              setIsStoryOpen(true);
                            }}
                            className="flex items-center gap-2 text-white font-bold group/btn"
                          >
                            Relive Story <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform" />
                          </button>
                        </div>
                      </motion.div>
                    </div>

                    <div className="w-1/2 flex flex-col items-center justify-center px-8 md:px-16 text-center md:text-left">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                      >
                        {event.type === 'past' && (
                          <div className="flex gap-1 mb-4 justify-center md:justify-start">
                            {[...Array(event.rating)].map((_, i) => (
                              <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                            ))}
                          </div>
                        )}
                        <h4 className="text-5xl font-black text-white/5 uppercase tracking-widest mb-2 select-none">
                          {event.type}
                        </h4>
                        <div className="flex items-center gap-4 text-gray-500 mb-6 justify-center md:justify-start">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span className="text-xs font-bold uppercase">{event.date}</span>
                          </div>
                          <div className="w-1 h-1 rounded-full bg-gray-700" />
                          <div className="flex items-center gap-2">
                            <Plane className="w-4 h-4" />
                            <span className="text-xs font-bold uppercase">Travelled</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <footer className="text-center py-32 border-t border-white/5">
          <h3 className="text-3xl font-bold mb-6">Every trip is a new chapter.</h3>
          <Link href="/dashboard/generate">
            <button className="px-12 py-5 bg-white text-black rounded-full font-black text-xl hover:scale-105 transition-transform">
              Write Your Next Chapter
            </button>
          </Link>
        </footer>
      </div>

      <StoryMode 
        isOpen={isStoryOpen} 
        onClose={() => setIsStoryOpen(false)} 
        tripName={selectedTripName} 
      />
    </div>
  );
}
