"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Compass, 
  Map, 
  Settings, 
  LayoutDashboard,
  Sparkles
} from "lucide-react";
import { AICopilotPanel } from "@/components/shared/AICopilotPanel";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "My Trips", href: "/dashboard/trips", icon: Map },
  { name: "Vibes", href: "/dashboard/vibes", icon: Sparkles },
  { name: "Journey", href: "/dashboard/journey", icon: Compass },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500/30 font-sans relative overflow-x-hidden">
      {/* Background Ambient Glows */}
      <div className="fixed top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-600/10 blur-[150px] pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-600/10 blur-[150px] pointer-events-none" />

      {/* Floating Top Navigation (Desktop) */}
      <nav className="hidden md:flex fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-white/5 backdrop-blur-2xl border border-white/10 px-6 py-3 rounded-full items-center gap-8 shadow-2xl">
        <Link href="/" className="flex items-center gap-2 mr-4">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center">
            <Compass className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold tracking-wide">Aura</span>
        </Link>

        <div className="flex items-center gap-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  isActive ? "text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="desktopNavBubble"
                    className="absolute inset-0 bg-white/10 rounded-full -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                {item.name}
              </Link>
            );
          })}
        </div>

        <div className="w-px h-6 bg-white/10 mx-2" />

        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-xs font-bold cursor-pointer hover:scale-105 transition-transform shadow-[0_0_15px_rgba(168,85,247,0.4)]">
          TU
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="pt-24 pb-24 md:pb-12 md:pt-32 px-4 sm:px-8 w-full mx-auto min-h-screen flex flex-col relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex-1"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-6 left-6 right-6 z-50 bg-zinc-900/80 backdrop-blur-2xl border border-white/10 p-2 rounded-2xl flex items-center justify-between shadow-2xl">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`relative flex flex-col items-center justify-center w-14 h-12 rounded-xl transition-colors ${
                isActive ? "text-purple-400" : "text-gray-500 hover:text-gray-300"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="mobileNavBubble"
                  className="absolute inset-0 bg-purple-500/10 rounded-xl border border-purple-500/20 -z-10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <item.icon className="w-5 h-5 mb-1" />
              <span className="text-[10px] font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Floating Global AI Copilot */}
      <AICopilotPanel />
    </div>
  );
}
