import { motion } from "framer-motion";
import { ReactNode } from "react";

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  colSpan?: "1" | "2" | "3" | "4" | "full";
  rowSpan?: "1" | "2" | "full";
  gradient?: boolean;
}

const cardItem = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export function BentoCard({ children, className = "", colSpan = "1", rowSpan = "1", gradient = false }: BentoCardProps) {
  const colSpanClasses = {
    "1": "md:col-span-1",
    "2": "md:col-span-2 lg:col-span-2",
    "3": "md:col-span-3 lg:col-span-3",
    "4": "md:col-span-4 lg:col-span-4",
    "full": "w-full h-full",
  };

  const rowSpanClasses = {
    "1": "row-span-1",
    "2": "row-span-2",
    "full": "",
  };

  return (
    <motion.div
      variants={cardItem}
      className={`group relative overflow-hidden rounded-3xl backdrop-blur-xl border border-white/5 transition-colors ${colSpanClasses[colSpan]} ${rowSpanClasses[rowSpan]} ${gradient ? "bg-gradient-to-br from-white/10 to-transparent" : "bg-zinc-900/50 hover:bg-zinc-900"} ${className}`}
    >
      {children}
    </motion.div>
  );
}
