"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "../ui/SectionWrapper";
import { AnimatedCounter } from "../ui/AnimatedCounter";
import { ensGrantsFeatures, ensGrantsStats, arbitrumProjects } from "@/lib/data";
import { Coins, FileCheck, Users, Wrench, ArrowRight, CheckCircle } from "lucide-react";

export function GrantsCollaboration() {
  return (
    <SectionWrapper id="grants" className="bg-surface/30">
      <div className="max-w-6xl mx-auto w-full">
        {/* Section header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Wrench className="text-secondary" size={28} />
            <span className="text-secondary font-mono text-sm">04 / Collaborations</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-text-primary mb-4">
            Grant Infrastructure and Collaborations
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl">
            Building the tech that powers ecosystem grant programs.
          </p>
        </motion.div>

        {/* Two main cards */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* ENS Builder Grants - Emphasize we built the tech */}
          <motion.div
            className="bg-surface rounded-2xl p-6 border border-white/5 relative overflow-hidden"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* ENS brand accent */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-500/20 to-transparent rounded-bl-full" />

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-medium">
                  Platform Built
                </span>
              </div>
              <h3 className="text-2xl font-display font-bold text-text-primary mb-4">
                ENS Builder Grants
              </h3>

              {/* Stats grid */}
              <div className="grid grid-cols-3 gap-3 mb-5">
                <div className="p-3 rounded-xl bg-surface-light text-center">
                  <div className="text-xl font-bold text-text-primary">
                    <AnimatedCounter end={ensGrantsStats.visitors} />
                  </div>
                  <div className="text-xs text-text-secondary">visitors</div>
                </div>
                <div className="p-3 rounded-xl bg-surface-light text-center">
                  <div className="text-xl font-bold text-text-primary">
                    <AnimatedCounter end={ensGrantsStats.applications} />
                  </div>
                  <div className="text-xs text-text-secondary">applications</div>
                </div>
                <div className="p-3 rounded-xl bg-surface-light text-center">
                  <div className="text-xl font-bold text-text-primary">
                    <AnimatedCounter end={ensGrantsStats.approved} />
                  </div>
                  <div className="text-xs text-text-secondary">approved</div>
                </div>
              </div>

              {/* Features we built */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-wider">
                  Features We Shipped
                </h4>
                {ensGrantsFeatures.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    className="flex items-start gap-2 p-2 rounded-lg bg-surface-light/50"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <CheckCircle className={`mt-0.5 flex-shrink-0 ${feature.highlight ? "text-accent" : "text-secondary"}`} size={14} />
                    <div>
                      <div className="text-text-primary text-sm font-medium">{feature.title}</div>
                      <div className="text-text-secondary text-xs">{feature.description}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Arbitrum Collaboration */}
          <motion.div
            className="bg-surface rounded-2xl p-6 border border-white/5 relative overflow-hidden"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Arbitrum brand accent */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-cyan-500/20 to-transparent rounded-bl-full" />

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-1 rounded-full bg-terminal/20 text-terminal text-xs font-medium">
                  Active Cohort
                </span>
              </div>
              <h3 className="text-2xl font-display font-bold text-text-primary mb-4">
                Arbitrum Collaboration
              </h3>

              <p className="text-text-secondary text-sm mb-5">
                Launched the Arbitrum Cohort to build dapps on Arbitrum with Sand Garden support.
              </p>

              {/* Projects in progress */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-wider">
                  Projects in Progress
                </h4>

                {arbitrumProjects.map((project, index) => (
                  <motion.a
                    key={project.title}
                    href={project.link || "#"}
                    target={project.link ? "_blank" : undefined}
                    rel={project.link ? "noopener noreferrer" : undefined}
                    className="block p-4 rounded-xl bg-surface-light border border-white/5 hover:border-terminal/20 transition-colors group"
                    whileHover={{ x: 4 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-text-primary group-hover:text-terminal transition-colors">
                          {project.title}
                        </div>
                        <div className="text-sm text-text-secondary">
                          {project.description}
                        </div>
                        <div className="text-xs text-accent mt-1">{project.status}</div>
                      </div>
                      <ArrowRight className="text-text-secondary group-hover:text-terminal transition-colors" size={16} />
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
