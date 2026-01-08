"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "../ui/SectionWrapper";
import { AnimatedCounter } from "../ui/AnimatedCounter";
import { ecosystemProjects, farcasterExperiments, sideProjects, stats } from "@/lib/data";
import {
  Briefcase,
  Globe,
  Sword,
  Flame,
  Package,
  ExternalLink,
  Sparkles,
  Gamepad2
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Briefcase,
  Globe,
  Sword,
  Flame,
};

export function EcosystemContributions() {
  return (
    <SectionWrapper id="ecosystem" className="bg-surface/30">
      <div className="max-w-6xl mx-auto w-full">
        {/* Section header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Package className="text-secondary" size={28} />
            <span className="text-secondary font-mono text-sm">06 / Ecosystem</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-text-primary mb-4">
            Ecosystem Contributions
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl">
            Tools, packages, and projects shipped across the Ethereum ecosystem.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {ecosystemProjects.map((project, index) => {
            const Icon = iconMap[project.icon] || Package;
            return (
              <motion.a
                key={project.title}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-surface rounded-xl p-5 border border-white/5 hover:border-primary/20 transition-all hover:-translate-y-1"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Icon className="text-primary" size={20} />
                  </div>
                  <ExternalLink
                    className="text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity"
                    size={16}
                  />
                </div>

                <h3 className="text-lg font-display font-semibold text-text-primary mb-1 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-text-secondary text-sm mb-3">
                  {project.description}
                </p>

                <div className="text-lg font-semibold text-secondary">
                  {project.title === "Burner Connector" ? (
                    <>
                      <AnimatedCounter end={stats.burnerConnector.npmDownloads} />
                      <span className="text-text-secondary text-sm font-normal ml-1">npm downloads</span>
                    </>
                  ) : (
                    project.stat
                  )}
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Two column: Farcaster + Side projects */}
        <div className="grid md:grid-cols-2 gap-4">
          {/* Farcaster experiments */}
          <motion.div
            className="bg-surface rounded-xl p-5 border border-white/5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 rounded-lg bg-primary/20">
                <Gamepad2 className="text-primary" size={18} />
              </div>
              <h3 className="text-sm font-display font-semibold text-text-primary">
                Farcaster Experiments
              </h3>
            </div>

            <div className="space-y-2">
              {farcasterExperiments.map((experiment, index) => (
                <motion.div
                  key={experiment.title}
                  className="p-3 rounded-lg bg-surface-light/50 border border-white/5"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.08 }}
                >
                  <div className="font-medium text-text-primary text-sm">{experiment.title}</div>
                  <div className="text-text-secondary text-xs">{experiment.description}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Side projects */}
          <motion.div
            className="bg-surface rounded-xl p-5 border border-white/5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 rounded-lg bg-secondary/20">
                <Sparkles className="text-secondary" size={18} />
              </div>
              <h3 className="text-sm font-display font-semibold text-text-primary">
                Side Projects
              </h3>
            </div>

            <div className="space-y-2">
              {sideProjects.map((project, index) => (
                <motion.a
                  key={project.title}
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-3 rounded-lg bg-surface-light/50 border border-white/5 hover:border-secondary/20 transition-colors group"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.08 }}
                >
                  <div className="font-medium text-text-primary text-sm group-hover:text-secondary transition-colors">
                    {project.title}
                  </div>
                  <div className="text-text-secondary text-xs">{project.description}</div>
                  {project.date && (
                    <div className="text-text-secondary/60 text-xs mt-1">{project.date}</div>
                  )}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
