"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Calendar, DollarSign, Users, Sparkles, ArrowRight, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const steps = [
  { id: "destination", title: "Where to?", icon: MapPin },
  { id: "duration", title: "How long?", icon: Calendar },
  { id: "budget", title: "Budget", icon: DollarSign },
  { id: "travelers", title: "Who's going?", icon: Users },
];

export default function GenerateTripPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  
  const [formData, setFormData] = useState({
    destination: "",
    duration: "3",
    budget: "Moderate",
    travelers: "Couple",
  });

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      generateTrip();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const generateTrip = () => {
    setIsGenerating(true);
    // Simulate AI generation delay
    setTimeout(() => {
      setIsGenerating(false);
      // Redirect to a placeholder trip details page
      router.push("/dashboard/trips/new");
    }, 4000);
  };

  if (isGenerating) {
    return (
      <div className="h-[80vh] flex flex-col items-center justify-center text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="relative w-24 h-24 mb-8"
        >
          <div className="absolute inset-0 rounded-full border-t-2 border-r-2 border-purple-500 blur-[2px]" />
          <div className="absolute inset-2 rounded-full border-b-2 border-l-2 border-blue-500" />
          <Sparkles className="absolute inset-0 m-auto w-10 h-10 text-white" />
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-white mb-4"
        >
          AI is designing your perfect trip...
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-400 max-w-md"
        >
          Analyzing thousands of places, optimizing routes, and calculating the best budget options for {formData.destination}.
        </motion.p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-8">
      {/* Progress Bar */}
      <div className="mb-12 relative">
        <div className="flex justify-between relative z-10">
          {steps.map((step, index) => {
            const isActive = index === currentStep;
            const isCompleted = index < currentStep;
            
            return (
              <div key={step.id} className="flex flex-col items-center gap-2">
                <motion.div
                  initial={false}
                  animate={{
                    backgroundColor: isActive || isCompleted ? "#8b5cf6" : "#18181b",
                    borderColor: isActive || isCompleted ? "#8b5cf6" : "#3f3f46",
                    scale: isActive ? 1.2 : 1
                  }}
                  className="w-10 h-10 rounded-full border-2 flex items-center justify-center text-white transition-colors duration-300"
                >
                  <step.icon className="w-4 h-4" />
                </motion.div>
                <span className={`text-xs font-medium ${isActive ? 'text-purple-400' : 'text-gray-500'}`}>
                  {step.title}
                </span>
              </div>
            );
          })}
        </div>
        <div className="absolute top-5 left-0 right-0 h-[2px] bg-zinc-800 -z-0">
          <motion.div 
            className="h-full bg-purple-500"
            initial={{ width: "0%" }}
            animate={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Form Content */}
      <div className="bg-zinc-900/50 backdrop-blur-xl border border-white/5 rounded-3xl p-8 sm:p-12 min-h-[400px] flex flex-col shadow-2xl relative overflow-hidden">
        {/* Decorative Glow */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-purple-600/20 blur-[100px] rounded-full pointer-events-none" />
        
        <AnimatePresence mode="wait">
          {currentStep === 0 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1"
            >
              <h2 className="text-3xl font-bold text-white mb-2">Where do you want to go?</h2>
              <p className="text-gray-400 mb-8">Enter your dream destination.</p>
              
              <input
                type="text"
                value={formData.destination}
                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                placeholder="e.g. Tokyo, Japan"
                className="w-full bg-black/50 border border-white/10 rounded-xl px-6 py-4 text-xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                autoFocus
              />
            </motion.div>
          )}

          {currentStep === 1 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1"
            >
              <h2 className="text-3xl font-bold text-white mb-2">How many days?</h2>
              <p className="text-gray-400 mb-8">Select the duration of your trip.</p>
              
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="1"
                  max="30"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  className="w-full accent-purple-500"
                />
                <span className="text-3xl font-bold text-white w-20 text-center">
                  {formData.duration} <span className="text-lg text-gray-500">days</span>
                </span>
              </div>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1"
            >
              <h2 className="text-3xl font-bold text-white mb-2">What is your budget?</h2>
              <p className="text-gray-400 mb-8">This helps us recommend the right places.</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {["Budget", "Moderate", "Luxury"].map((budget) => (
                  <button
                    key={budget}
                    onClick={() => setFormData({ ...formData, budget })}
                    className={`py-4 rounded-xl border-2 transition-all ${
                      formData.budget === budget 
                        ? "border-purple-500 bg-purple-500/10 text-white" 
                        : "border-white/5 bg-black/50 text-gray-400 hover:border-white/20"
                    }`}
                  >
                    {budget}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {currentStep === 3 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1"
            >
              <h2 className="text-3xl font-bold text-white mb-2">Who is traveling?</h2>
              <p className="text-gray-400 mb-8">Select your travel companions.</p>
              
              <div className="grid grid-cols-2 gap-4">
                {["Solo", "Couple", "Family", "Friends"].map((type) => (
                  <button
                    key={type}
                    onClick={() => setFormData({ ...formData, travelers: type })}
                    className={`py-4 rounded-xl border-2 transition-all ${
                      formData.travelers === type 
                        ? "border-purple-500 bg-purple-500/10 text-white" 
                        : "border-white/5 bg-black/50 text-gray-400 hover:border-white/20"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mt-8 pt-8 border-t border-white/10">
          <button
            onClick={handleBack}
            className={`flex items-center gap-2 text-gray-400 hover:text-white transition-colors ${
              currentStep === 0 ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
          >
            <ArrowLeft className="w-5 h-5" /> Back
          </button>
          
          <button
            onClick={handleNext}
            disabled={currentStep === 0 && !formData.destination}
            className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {currentStep === steps.length - 1 ? (
              <>Generate Trip <Sparkles className="w-5 h-5 text-purple-600" /></>
            ) : (
              <>Continue <ArrowRight className="w-5 h-5" /></>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
