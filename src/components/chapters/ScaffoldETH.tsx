"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "../ui/SectionWrapper";
import { AnimatedCounter } from "../ui/AnimatedCounter";
import { stats, scaffoldTimelineItems, scaffoldFeatures } from "@/lib/data";
import { Code2, GitBranch, Terminal, ChevronRight, Package, CheckCircle } from "lucide-react";

// Timeline component with progressive reveal
function Timeline() {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-4 top-0 bottom-0 w-px bg-surface-light" />

      <div className="space-y-4">
        {scaffoldTimelineItems.map((item, index) => (
          <motion.div
            key={item.date}
            className="relative pl-12"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
          >
            {/* Timeline dot */}
            <motion.div
              className="absolute left-2.5 top-1.5 w-3 h-3 rounded-full bg-terminal border-2 border-background"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.08 + 0.2 }}
            />

            {/* Content */}
            <div className="bg-surface rounded-lg p-3 border border-white/5 hover:border-terminal/20 transition-colors group">
              <div className="text-terminal text-xs font-mono mb-1">{item.date}</div>
              <div className="text-text-primary font-medium text-sm group-hover:text-terminal transition-colors">
                {item.title}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Repository heatmap visualization
function RepoHeatmap() {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const weeks = 52;

  const getIntensity = (weekIndex: number, dayIndex: number) => {
    const seed = (weekIndex * 7 + dayIndex) * 0.618033988749895;
    const pseudoRandom = seed - Math.floor(seed);
    return Math.min(pseudoRandom * (weekIndex / weeks) + 0.1, 1);
  };

  return (
    <motion.div
      className="bg-surface rounded-2xl p-4 border border-white/5"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-semibold text-text-primary">Repository Activity</h4>
        <div className="flex items-center gap-1 text-xs text-text-secondary">
          <span>Less</span>
          <div className="flex gap-0.5">
            {[0.1, 0.3, 0.5, 0.7, 1].map((opacity, i) => (
              <div key={i} className="w-2 h-2 rounded-sm bg-terminal" style={{ opacity }} />
            ))}
          </div>
          <span>More</span>
        </div>
      </div>

      <div className="flex gap-0.5 overflow-x-auto pb-2">
        {Array.from({ length: weeks }).map((_, weekIndex) => (
          <div key={weekIndex} className="flex flex-col gap-0.5">
            {Array.from({ length: 7 }).map((_, dayIndex) => {
              const intensity = getIntensity(weekIndex, dayIndex);
              return (
                <motion.div
                  key={dayIndex}
                  className="w-2 h-2 rounded-sm bg-terminal"
                  style={{ opacity: intensity }}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.1, delay: (weekIndex * 7 + dayIndex) * 0.001 }}
                />
              );
            })}
          </div>
        ))}
      </div>

      <div className="flex justify-between mt-2 text-xs text-text-secondary">
        {months.map((month) => (
          <span key={month}>{month}</span>
        ))}
      </div>
    </motion.div>
  );
}

export function ScaffoldETH() {
  const { scaffoldETH } = stats;
  const topFeatures = scaffoldFeatures.slice(0, 6);

  return (
    <SectionWrapper id="scaffold-eth" className="bg-surface/30">
      <div className="max-w-6xl mx-auto w-full">
        {/* Section header with terminal aesthetic */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Terminal className="text-terminal" size={28} />
            <span className="text-terminal font-mono text-sm">02 / Core Infrastructure</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-text-primary mb-4">
            Scaffold-ETH 2
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl">
            The foundation <span className="text-terminal font-mono">{scaffoldETH.repositoriesCreated.toLocaleString()}</span> projects were built on this year.
          </p>
        </motion.div>

        {/* Hero stat + Terminal */}
        <motion.div
          className="bg-gradient-to-br from-terminal/10 to-primary/5 rounded-2xl p-6 mb-8 border border-terminal/20"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-terminal/20">
                <GitBranch className="text-terminal" size={28} />
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-display font-bold text-text-primary">
                  <AnimatedCounter end={scaffoldETH.repositoriesCreated} duration={2} />
                </div>
                <div className="text-text-secondary text-sm">public repos created with SE-2 in 2025</div>
              </div>
            </div>
            <div className="flex-1 md:text-right">
              <div className="text-2xl font-bold text-secondary">
                {scaffoldETH.reposToElectricCapital.toLocaleString()}+
              </div>
              <div className="text-text-secondary text-sm">sent to Electric Capital</div>
            </div>
          </div>

          {/* Terminal command */}
          <div className="font-mono text-sm bg-background rounded-lg p-3 flex items-center gap-2 overflow-x-auto">
            <span className="text-terminal">$</span>
            <span className="text-text-secondary">npx create-eth@latest</span>
            <motion.span
              className="w-2 h-4 bg-terminal"
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          </div>
        </motion.div>

        {/* Three column layout */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Timeline */}
          <div>
            <h3 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
              <ChevronRight className="text-terminal" size={16} />
              2025 Releases
            </h3>
            <Timeline />
          </div>

          {/* Features list */}
          <motion.div
            className="bg-surface rounded-2xl p-5 border border-white/5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Package className="text-primary" size={18} />
              <h4 className="text-sm font-semibold text-text-primary">Key Achievements</h4>
            </div>
            <div className="space-y-2">
              {topFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="flex items-start gap-2 p-2 rounded-lg hover:bg-surface-light/50 transition-colors"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                >
                  <CheckCircle className={`mt-0.5 flex-shrink-0 ${feature.highlight ? "text-accent" : "text-secondary"}`} size={14} />
                  <div>
                    <div className="text-text-primary text-xs font-medium">{feature.title}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Heatmap + Scaffold-UI highlight */}
          <div className="space-y-4">
            <RepoHeatmap />

            {/* Scaffold-UI highlight */}
            <motion.div
              className="bg-gradient-to-br from-primary/10 to-secondary/5 rounded-xl p-4 border border-primary/20"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Code2 className="text-primary" size={18} />
                <span className="font-semibold text-text-primary text-sm">Scaffold-UI Launch</span>
              </div>
              <p className="text-text-secondary text-xs">
                3 npm packages: components, hooks, debug-contracts
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
