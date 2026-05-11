"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Volume2, VolumeX, MapPin, Calendar } from "lucide-react";

interface StorySlide {
  id: string;
  image: string;
  title: string;
  description: string;
  place?: string;
  date?: string;
}

interface StoryModeProps {
  isOpen: boolean;
  onClose: () => void;
  tripName: string;
}

const MOCK_SLIDES: StorySlide[] = [
  {
    id: "intro",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=2000&auto=format&fit=crop",
    title: "The Tokyo Chapter",
    description: "A journey through neon lights and ancient traditions.",
  },
  {
    id: "day1",
    image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=2000&auto=format&fit=crop",
    title: "Day 01: Neon Pulse",
    description: "The energy of Shibuya crossing felt like the heart of the world beating in sync.",
    place: "Shibuya, Tokyo",
    date: "Oct 15",
  },
  {
    id: "day2",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2000&auto=format&fit=crop",
    title: "Day 02: Silent Echoes",
    description: "Whispers of history in the quiet temples of Asakusa. A moment of pure zen.",
    place: "Senso-ji Temple",
    date: "Oct 16",
  },
  {
    id: "highlights",
    image: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?q=80&w=2000&auto=format&fit=crop",
    title: "Journey Reflections",
    description: "Tokyo wasn't just a destination; it was a feeling that stayed long after we left.",
  },
];

const SLIDE_DURATION = 5000;

export function StoryMode({ isOpen, onClose, tripName }: StoryModeProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    if (!isOpen) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (currentIndex < MOCK_SLIDES.length - 1) {
            setCurrentIndex(currentIndex + 1);
            return 0;
          } else {
            onClose();
            return 100;
          }
        }
        return prev + (100 / (SLIDE_DURATION / 100));
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isOpen, currentIndex, onClose]);

  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(0);
      setProgress(0);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && typeof window !== "undefined") {
      document.body.style.overflow = "hidden";
    } else if (typeof window !== "undefined") {
      document.body.style.overflow = "unset";
    }
    return () => {
      if (typeof window !== "undefined") document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleNext = () => {
    if (currentIndex < MOCK_SLIDES.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setProgress(0);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setProgress(0);
    }
  };

  const activeSlide = MOCK_SLIDES[currentIndex];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] bg-black flex flex-col justify-center items-center overflow-hidden"
        >
          {/* Progress Bars */}
          <div className="absolute top-4 left-4 right-4 z-[210] flex gap-1.5 h-1">
            {MOCK_SLIDES.map((_, idx) => (
              <div key={idx} className="flex-1 bg-white/20 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ 
                    width: idx === currentIndex ? `${progress}%` : idx < currentIndex ? "100%" : "0%" 
                  }}
                  className="h-full bg-white"
                />
              </div>
            ))}
          </div>

          {/* Top Controls */}
          <div className="absolute top-8 left-8 right-8 z-[210] flex justify-between items-center text-white">
            <div className="flex flex-col">
              <span className="text-xs font-black uppercase tracking-widest opacity-60">Reliving Story</span>
              <span className="text-sm font-bold">{tripName}</span>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsMuted(!isMuted)}
                className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-xl flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
              <button 
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-xl flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Slide Content */}
          <div className="relative w-full h-full flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0"
              >
                <motion.div
                  animate={{ scale: [1, 1.1] }}
                  transition={{ duration: SLIDE_DURATION / 1000, ease: "linear" }}
                  className="absolute inset-0"
                >
                  <img 
                    src={activeSlide.image} 
                    alt={activeSlide.title} 
                    className="w-full h-full object-cover" 
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />
              </motion.div>
            </AnimatePresence>

            <div className="relative z-[210] max-w-2xl px-8 text-center pointer-events-none">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  {activeSlide.place && (
                    <div className="flex items-center justify-center gap-2 text-purple-400 font-black tracking-widest text-xs uppercase mb-4">
                      <MapPin className="w-3 h-3" />
                      {activeSlide.place}
                    </div>
                  )}
                  <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-tight mb-6">
                    {activeSlide.title}
                  </h2>
                  <p className="text-lg md:text-xl text-gray-300 font-medium leading-relaxed">
                    {activeSlide.description}
                  </p>
                  {activeSlide.date && (
                    <div className="mt-8 flex items-center justify-center gap-2 text-gray-500 text-xs font-bold uppercase tracking-widest">
                      <Calendar className="w-3 h-3" />
                      {activeSlide.date}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Navigation Overlays (Tappable zones) */}
          <div className="absolute inset-0 z-[205] flex">
            <div className="w-1/2 h-full cursor-pointer" onClick={handlePrev} />
            <div className="w-1/2 h-full cursor-pointer" onClick={handleNext} />
          </div>

          {/* Navigation Buttons (Desktop) */}
          <div className="absolute bottom-12 left-12 right-12 z-[210] flex justify-between pointer-events-none">
            <button 
              onClick={handlePrev}
              className={`pointer-events-auto w-14 h-14 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors ${currentIndex === 0 ? 'opacity-20 cursor-not-allowed' : 'opacity-100'}`}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={handleNext}
              className="pointer-events-auto w-14 h-14 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
