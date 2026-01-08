"use client";

import { motion } from "framer-motion";
import { AnimatedCounter } from "../ui/AnimatedCounter";
import { ScrollIndicator } from "../ui/ScrollIndicator";
import { stats, brandInfo } from "@/lib/data";

// Particle background component
function ParticleBackground() {
  // Use deterministic positions based on index to avoid hydration mismatch
  const particles = [
    { left: 5, top: 15 }, { left: 12, top: 45 }, { left: 23, top: 72 },
    { left: 34, top: 28 }, { left: 45, top: 85 }, { left: 56, top: 12 },
    { left: 67, top: 55 }, { left: 78, top: 32 }, { left: 89, top: 68 },
    { left: 95, top: 8 }, { left: 8, top: 92 }, { left: 18, top: 38 },
    { left: 28, top: 62 }, { left: 42, top: 18 }, { left: 52, top: 78 },
    { left: 62, top: 42 }, { left: 72, top: 88 }, { left: 82, top: 22 },
    { left: 92, top: 58 }, { left: 48, top: 48 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Grid pattern */}
      <div className="absolute inset-0 bg-grid opacity-50" />

      {/* Radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]"
        style={{
          background: "radial-gradient(ellipse at center, rgba(139, 92, 246, 0.15) 0%, transparent 70%)"
        }}
      />

      {/* Floating particles */}
      {particles.map((pos, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-primary/30"
          style={{
            left: `${pos.left}%`,
            top: `${pos.top}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 3 + (i % 5) * 0.4,
            repeat: Infinity,
            delay: (i % 8) * 0.25,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}


export function Hero() {
  const heroStats = [
    {
      value: stats.hero.developersReached,
      suffix: "+",
      label: "developers reached",
    },
    {
      value: stats.hero.newBuildersOnboarded,
      suffix: "+",
      label: "new builders onboarded",
    },
    {
      value: stats.hero.growthYoY,
      suffix: "%",
      label: "growth year over year",
    },
  ];

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <ParticleBackground />

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Brand badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-primary/20 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
          <span className="text-sm font-medium text-text-secondary">{brandInfo.tagline}</span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-gradient">{brandInfo.name}</span>
          <br />
          <span className="text-text-primary text-4xl md:text-5xl lg:text-6xl">{brandInfo.year} Year in Review</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Building the tools and education that power the Ethereum developer ecosystem.
        </motion.p>

        {/* Hero stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12">
          {heroStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
            >
              <div className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-text-primary mb-2">
                <AnimatedCounter
                  end={stat.value}
                  suffix={stat.suffix}
                  duration={2.5}
                />
              </div>
              <div className="text-text-secondary text-sm md:text-base">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <ScrollIndicator />
    </div>
  );
}
