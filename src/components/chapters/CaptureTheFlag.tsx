"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "../ui/SectionWrapper";
import { AnimatedCounter } from "../ui/AnimatedCounter";
import { StatCard } from "../ui/StatCard";
import { stats, ctfEvents, ctfFeatures } from "@/lib/data";
import { Flag, Trophy, Target, Plane, CheckCircle, Users } from "lucide-react";

// Simplified world map with connection line
function WorldMap() {
  return (
    <motion.div
      className="relative bg-surface rounded-2xl p-6 border border-white/5 overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h4 className="text-lg font-semibold text-text-primary mb-4">CTF Goes Global</h4>

      {/* Stylized map representation */}
      <div className="relative h-40">
        {/* Background dots grid */}
        <div className="absolute inset-0 opacity-20">
          {Array.from({ length: 12 }).map((_, row) => (
            <div key={row} className="flex justify-between">
              {Array.from({ length: 20 }).map((_, col) => (
                <div key={col} className="w-1 h-1 rounded-full bg-text-secondary" />
              ))}
            </div>
          ))}
        </div>

        {/* Connection line */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 50">
          <motion.path
            d="M 75 20 Q 50 5 25 35"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="0.5"
            strokeDasharray="2,2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: 0.5 }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
        </svg>

        {/* Bangkok marker */}
        <motion.div
          className="absolute right-[20%] top-[30%]"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="relative">
            <div className="w-3 h-3 rounded-full bg-accent animate-ping absolute" />
            <div className="w-3 h-3 rounded-full bg-accent relative z-10" />
          </div>
          <div className="mt-1 text-xs text-accent font-medium whitespace-nowrap">Bangkok</div>
        </motion.div>

        {/* Buenos Aires marker */}
        <motion.div
          className="absolute left-[25%] bottom-[15%]"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 1.5 }}
        >
          <div className="relative">
            <div className="w-3 h-3 rounded-full bg-primary animate-ping absolute" />
            <div className="w-3 h-3 rounded-full bg-primary relative z-10" />
          </div>
          <div className="mt-1 text-xs text-primary font-medium whitespace-nowrap">Buenos Aires</div>
        </motion.div>

        {/* Airplane icon */}
        <motion.div
          className="absolute"
          initial={{ left: "70%", top: "25%" }}
          whileInView={{ left: "30%", top: "55%" }}
          viewport={{ once: true }}
          transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
        >
          <Plane className="text-text-secondary rotate-[220deg]" size={14} />
        </motion.div>
      </div>

      {/* Event cards */}
      <div className="grid grid-cols-2 gap-3 mt-4">
        {ctfEvents.map((event, index) => (
          <motion.div
            key={event.name}
            className={`p-3 rounded-xl border ${
              index === 0
                ? "bg-accent/10 border-accent/20"
                : "bg-primary/10 border-primary/20"
            }`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 + index * 0.2 }}
          >
            <div className="font-semibold text-text-primary text-sm">{event.name}</div>
            <div className="text-xs text-text-secondary mt-1">{event.location}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export function CaptureTheFlag() {
  const { ctf } = stats;

  return (
    <SectionWrapper id="ctf" className="bg-background">
      <div className="max-w-6xl mx-auto w-full">
        {/* Section header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Flag className="text-accent" size={28} />
            <span className="text-accent font-mono text-sm">03 / Gamified Learning</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-text-primary mb-4">
            Capture The Flag
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl">
            Web3 security challenges — now a permanent live platform.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left: Stats + Features */}
          <div className="space-y-4">
            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-3">
              <StatCard
                value={<AnimatedCounter end={ctf.uniqueVisitors} />}
                label="Visitors"
                icon={Target}
                delay={0.1}
              />
              <StatCard
                value={<AnimatedCounter end={ctf.flagsMinted} />}
                label="Flags minted"
                icon={Flag}
                delay={0.2}
              />
              <StatCard
                value={<AnimatedCounter end={ctf.teamsAtDevconnect} />}
                label="Teams competed"
                icon={Users}
                delay={0.3}
              />
            </div>

            {/* Features list */}
            <motion.div
              className="bg-surface rounded-2xl p-5 border border-white/5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h4 className="text-sm font-semibold text-text-primary mb-4">2025 Achievements</h4>
              <div className="space-y-2">
                {ctfFeatures.map((feature, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start gap-2 p-2 rounded-lg hover:bg-surface-light/50 transition-colors"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + index * 0.05 }}
                  >
                    <CheckCircle className="text-secondary mt-0.5 flex-shrink-0" size={14} />
                    <span className="text-text-primary text-xs">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Flags per user stat */}
            <motion.div
              className="bg-gradient-to-r from-accent/10 to-primary/10 rounded-xl p-4 border border-accent/20"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <div className="flex items-center gap-3">
                <Trophy className="text-accent" size={24} />
                <div>
                  <div className="text-2xl font-bold text-text-primary">{ctf.flagsPerActiveUser}</div>
                  <div className="text-text-secondary text-xs">average flags per active player</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: World map */}
          <WorldMap />
        </div>
      </div>
    </SectionWrapper>
  );
}
