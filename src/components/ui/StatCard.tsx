"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  value: ReactNode;
  label: string;
  sublabel?: string;
  icon?: LucideIcon;
  className?: string;
  delay?: number;
}

export function StatCard({
  value,
  label,
  sublabel,
  icon: Icon,
  className = "",
  delay = 0,
}: StatCardProps) {
  return (
    <motion.div
      className={`relative group p-6 rounded-2xl bg-surface border border-white/5 overflow-hidden ${className}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      {/* Glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Content */}
      <div className="relative z-10">
        {Icon && (
          <div className="mb-3 text-primary">
            <Icon size={24} />
          </div>
        )}
        <div className="text-3xl md:text-4xl font-display font-bold text-text-primary mb-2">
          {value}
        </div>
        <div className="text-text-secondary text-sm md:text-base">{label}</div>
        {sublabel && (
          <div className="text-secondary text-sm mt-1 font-medium">{sublabel}</div>
        )}
      </div>

      {/* Border glow on hover */}
      <div className="absolute inset-0 rounded-2xl border border-primary/0 group-hover:border-primary/30 transition-colors duration-300" />
    </motion.div>
  );
}
