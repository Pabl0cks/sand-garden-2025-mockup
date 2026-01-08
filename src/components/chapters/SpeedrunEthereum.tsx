"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "../ui/SectionWrapper";
import { AnimatedCounter } from "../ui/AnimatedCounter";
import { StatCard } from "../ui/StatCard";
import { stats, speedrunFeatures } from "@/lib/data";
import { Rocket, TrendingUp, BookOpen, Users, Zap, CheckCircle } from "lucide-react";

// Simple bar chart for 2024 vs 2025 comparison
function GrowthChart() {
  const data = [
    { year: "2024", visitors: 53100, signups: 2660 },
    { year: "2025", visitors: 92400, signups: 5700 },
  ];

  const maxValue = 92400;

  return (
    <motion.div
      className="bg-surface rounded-2xl p-6 border border-white/5"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <h4 className="text-lg font-semibold text-text-primary mb-6">Year over Year Growth</h4>
      <div className="space-y-6">
        {data.map((item, index) => (
          <div key={item.year} className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-secondary font-mono">{item.year}</span>
              <span className="text-text-primary font-medium">
                {item.visitors.toLocaleString()} visitors
              </span>
            </div>
            <div className="h-3 bg-surface-light rounded-full overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${index === 0 ? "bg-text-secondary/30" : "bg-primary"}`}
                initial={{ width: 0 }}
                whileInView={{ width: `${(item.visitors / maxValue) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 + index * 0.2, ease: "easeOut" }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-2 text-secondary">
        <TrendingUp size={18} />
        <span className="text-sm font-medium">+74% visitor growth</span>
      </div>
    </motion.div>
  );
}

export function SpeedrunEthereum() {
  const { speedrunEthereum } = stats;

  // Top features to highlight
  const topFeatures = speedrunFeatures.slice(0, 6);

  return (
    <SectionWrapper id="speedrun" className="bg-background">
      <div className="max-w-6xl mx-auto w-full">
        {/* Section header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Rocket className="text-primary" size={28} />
            <span className="text-primary font-mono text-sm">01 / Flagship Product</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-text-primary mb-4">
            Speedrun Ethereum
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl">
            We transformed how developers learn Ethereum — with a complete v2 rebuild.
          </p>
        </motion.div>

        {/* Stats grid - 2 rows */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <StatCard
            value={<AnimatedCounter end={speedrunEthereum.uniqueVisitors} />}
            label="Unique visitors"
            sublabel={`+${speedrunEthereum.visitorGrowthYoY}% YoY`}
            delay={0.1}
          />
          <StatCard
            value={<AnimatedCounter end={speedrunEthereum.uniqueSignups} />}
            label="Unique signups"
            sublabel={`+${speedrunEthereum.signupGrowthYoY}% YoY`}
            delay={0.2}
          />
          <StatCard
            value={<AnimatedCounter end={speedrunEthereum.challengeSubmissions} />}
            label="Challenge submissions"
            sublabel={`from ${speedrunEthereum.usersSubmitting.toLocaleString()} users`}
            delay={0.3}
          />
          <StatCard
            value={<AnimatedCounter end={speedrunEthereum.solidityGuides} />}
            label="Solidity guides created"
            sublabel="~100% organic traffic ↑"
            delay={0.4}
          />
        </div>

        {/* Two column layout */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left: V2 Launch + Growth chart */}
          <div className="space-y-6">
            {/* V2 Launch highlight */}
            <motion.div
              className="bg-gradient-to-br from-primary/20 to-secondary/10 rounded-2xl p-6 border border-primary/20"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <Zap className="text-accent" size={24} />
                <span className="text-xl font-display font-bold text-text-primary">
                  Launched SRE v2
                </span>
              </div>
              <p className="text-text-secondary text-sm">
                Complete rebuild with Scaffold-ETH 2 — faster, more powerful learning experience.
              </p>
            </motion.div>

            <GrowthChart />
          </div>

          {/* Right: Feature list */}
          <motion.div
            className="bg-surface rounded-2xl p-6 border border-white/5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="text-primary" size={20} />
              <h4 className="text-lg font-semibold text-text-primary">Key Achievements</h4>
            </div>
            <div className="space-y-3">
              {topFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="flex items-start gap-3 p-3 rounded-lg bg-surface-light/50 hover:bg-surface-light transition-colors"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                >
                  <CheckCircle className="text-secondary mt-0.5 flex-shrink-0" size={16} />
                  <div>
                    <div className="text-text-primary text-sm font-medium">{feature.title}</div>
                    <div className="text-text-secondary text-xs">{feature.description}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
