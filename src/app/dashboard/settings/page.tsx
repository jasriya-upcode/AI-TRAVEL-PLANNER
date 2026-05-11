"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, 
  Compass, 
  Sparkles, 
  Smile, 
  Bell, 
  Palette, 
  ShieldCheck, 
  Cpu,
  ChevronRight,
  X,
  Check
} from "lucide-react";

// --- Types & Data ---

interface SettingSection {
  id: string;
  title: string;
  description: string;
  icon: any;
  color: string;
}

const SETTINGS_SECTIONS: SettingSection[] = [
  { 
    id: "profile", 
    title: "Profile & Account", 
    description: "Manage your personal information and security settings.", 
    icon: User, 
    color: "text-blue-400" 
  },
  { 
    id: "travel", 
    title: "Travel Preferences", 
    description: "Set your default travel style, dietary needs, and pace.", 
    icon: Compass, 
    color: "text-emerald-400" 
  },
  { 
    id: "ai", 
    title: "AI Personalization", 
    description: "Configure how the AI learns your tastes and habits.", 
    icon: Sparkles, 
    color: "text-purple-400" 
  },
  { 
    id: "mood", 
    title: "Mood Preferences", 
    description: "Fine-tune the Mood-Based Engine recommendations.", 
    icon: Smile, 
    color: "text-pink-400" 
  },
  { 
    id: "notifications", 
    title: "Notifications", 
    description: "Stay updated on flight changes and AI suggestions.", 
    icon: Bell, 
    color: "text-yellow-400" 
  },
  { 
    id: "appearance", 
    title: "Appearance", 
    description: "Customize the look and feel of your command center.", 
    icon: Palette, 
    color: "text-cyan-400" 
  },
  { 
    id: "privacy", 
    title: "Privacy & Data", 
    description: "Control your data visibility and export your history.", 
    icon: ShieldCheck, 
    color: "text-red-400" 
  },
  { 
    id: "copilot", 
    title: "Copilot Settings", 
    description: "Adjust the responsiveness and focus of your AI Copilot.", 
    icon: Cpu, 
    color: "text-indigo-400" 
  },
];

// --- Reusable Toggle Component ---
function Toggle({ enabled, onChange }: { enabled: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className={`w-12 h-6 rounded-full transition-colors relative flex items-center px-1 ${
        enabled ? "bg-purple-600" : "bg-white/10"
      }`}
    >
      <motion.div
        animate={{ x: enabled ? 24 : 0 }}
        className="w-4 h-4 rounded-full bg-white shadow-lg"
      />
    </button>
  );
}

export default function SettingsPage() {
  const [activePanel, setActivePanel] = useState<SettingSection | null>(null);
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    "ai-learning": true,
    "push-notif": true,
    "dark-mode": true,
    "data-sharing": false,
    "copilot-voice": false,
  });

  const toggleSetting = (id: string) => {
    setToggles(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="w-full min-h-screen pb-32">
      {/* BACKGROUND DECORATION */}
      <div className="fixed top-0 right-0 w-[40vw] h-[40vw] bg-purple-600/5 blur-[120px] pointer-events-none z-0" />
      <div className="fixed bottom-0 left-0 w-[40vw] h-[40vw] bg-blue-600/5 blur-[120px] pointer-events-none z-0" />

      <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-8 relative z-10">
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">Settings</h1>
          <p className="text-gray-400 mt-2">Manage your travel ecosystem and AI behavior.</p>
        </header>

        {/* SETTINGS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SETTINGS_SECTIONS.map((section, idx) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -5, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
              onClick={() => setActivePanel(section)}
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-3xl cursor-pointer transition-colors group flex items-start gap-5 shadow-lg"
            >
              <div className={`p-4 rounded-2xl bg-white/5 border border-white/5 ${section.color} group-hover:scale-110 transition-transform`}>
                <section.icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-1">{section.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{section.description}</p>
              </div>
              <div className="self-center">
                <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* SLIDE-IN PANEL (DRAWER) */}
      <AnimatePresence>
        {activePanel && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePanel(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 h-full w-full max-w-lg bg-zinc-900 border-l border-white/10 z-[110] shadow-2xl p-8 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl bg-white/5 border border-white/5 ${activePanel.color}`}>
                    <activePanel.icon className="w-6 h-6" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">{activePanel.title}</h2>
                </div>
                <button 
                  onClick={() => setActivePanel(null)}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-8">
                {activePanel.id === "profile" && (
                  <div className="space-y-6">
                    <div className="flex items-center gap-6 p-6 bg-white/5 rounded-3xl border border-white/5">
                      <div className="w-20 h-20 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-2xl font-bold">
                        TU
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-bold text-white">Test User</h4>
                        <p className="text-gray-400">test@example.com</p>
                        <button className="mt-2 text-sm text-purple-400 hover:text-purple-300 font-medium">Change Avatar</button>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm text-gray-400 mb-2 block">Full Name</label>
                        <input type="text" defaultValue="Test User" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500/50" />
                      </div>
                      <div>
                        <label className="text-sm text-gray-400 mb-2 block">Email Address</label>
                        <input type="email" defaultValue="test@example.com" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500/50" />
                      </div>
                    </div>
                  </div>
                )}

                {activePanel.id === "ai" && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-6 bg-white/5 rounded-3xl border border-white/5">
                      <div>
                        <h4 className="text-white font-bold">Continuous Learning</h4>
                        <p className="text-sm text-gray-400">Allow AI to study your trip patterns.</p>
                      </div>
                      <Toggle enabled={toggles["ai-learning"]} onChange={() => toggleSetting("ai-learning")} />
                    </div>
                    <div className="flex items-center justify-between p-6 bg-white/5 rounded-3xl border border-white/5">
                      <div>
                        <h4 className="text-white font-bold">Smart Suggestions</h4>
                        <p className="text-sm text-gray-400">Enable real-time dynamic rerouting.</p>
                      </div>
                      <Toggle enabled={true} onChange={() => {}} />
                    </div>
                  </div>
                )}

                {activePanel.id === "copilot" && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-6 bg-white/5 rounded-3xl border border-white/5">
                      <div>
                        <h4 className="text-white font-bold">Voice Interface</h4>
                        <p className="text-sm text-gray-400">Interact with Copilot via voice commands.</p>
                      </div>
                      <Toggle enabled={toggles["copilot-voice"]} onChange={() => toggleSetting("copilot-voice")} />
                    </div>
                    <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                      <h4 className="text-white font-bold mb-4">Focus Mode</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {["Budget", "Experience", "Efficiency", "Local Secrets"].map(mode => (
                          <button key={mode} className={`p-3 rounded-xl border text-sm font-medium transition-all ${mode === "Experience" ? "bg-white text-black border-white" : "bg-black/40 border-white/10 text-gray-400"}`}>
                            {mode}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Default Placeholder Content for other panels */}
                {["travel", "mood", "notifications", "appearance", "privacy"].includes(activePanel.id) && (
                  <div className="bg-white/5 rounded-3xl p-12 text-center border border-white/5">
                    <div className={`w-16 h-16 rounded-full bg-white/5 mx-auto flex items-center justify-center mb-4 ${activePanel.color}`}>
                      <activePanel.icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-white font-bold mb-2">{activePanel.title} Settings</h3>
                    <p className="text-gray-400 text-sm">Advanced configuration for this section is coming soon in the next update.</p>
                  </div>
                )}

                <div className="pt-12">
                  <button 
                    onClick={() => setActivePanel(null)}
                    className="w-full py-4 bg-white text-black rounded-2xl font-bold text-lg hover:bg-gray-200 transition-colors shadow-lg flex items-center justify-center gap-2"
                  >
                    Save Changes <Check className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
