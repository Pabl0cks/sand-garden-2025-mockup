"use client";

import { motion } from "framer-motion";
import { closingStats, brandInfo } from "@/lib/data";
import { AnimatedCounter } from "../ui/AnimatedCounter";
import { Heart, Github, ExternalLink, Sparkles } from "lucide-react";

// Confetti particle component
function Confetti() {
  const colors = ["#8B5CF6", "#10B981", "#F59E0B", "#22D3EE"];
  const particles = [
    { left: 5 }, { left: 12 }, { left: 19 }, { left: 26 }, { left: 33 },
    { left: 40 }, { left: 47 }, { left: 54 }, { left: 61 }, { left: 68 },
    { left: 75 }, { left: 82 }, { left: 89 }, { left: 96 }, { left: 8 },
    { left: 15 }, { left: 22 }, { left: 29 }, { left: 36 }, { left: 43 },
    { left: 50 }, { left: 57 }, { left: 64 }, { left: 71 }, { left: 78 },
    { left: 85 }, { left: 92 }, { left: 3 }, { left: 38 }, { left: 73 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((pos, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            backgroundColor: colors[i % colors.length],
            left: `${pos.left}%`,
            top: "-10%",
          }}
          initial={{ y: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: ["0vh", "110vh"],
            opacity: [0, 1, 1, 0],
            rotate: [0, 360 * (i % 2 === 0 ? 1 : -1)],
          }}
          transition={{
            duration: 3 + (i % 5) * 0.4,
            delay: (i % 10) * 0.2,
            repeat: Infinity,
            repeatDelay: 5,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}


export function Closing() {
  const links = [
    { label: "BuidlGuidl", href: "https://buidlguidl.com", icon: ExternalLink },
    { label: "Speedrun Ethereum", href: "https://speedrunethereum.com", icon: ExternalLink },
    { label: "Scaffold-ETH", href: "https://scaffoldeth.io", icon: ExternalLink },
    { label: "GitHub", href: "https://github.com/buidlguidl", icon: Github },
  ];

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 overflow-hidden">
      <Confetti />

      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Celebration icon */}
        <motion.div
          className="mb-6"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", duration: 0.8 }}
        >
          <div className="inline-flex p-4 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30">
            <Sparkles className="text-primary" size={36} />
          </div>
        </motion.div>

        {/* Synthesizing statement - without grant amounts */}
        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-text-primary mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <AnimatedCounter end={closingStats.developersReached} className="text-gradient" /> developers reached.
          <br />
          <AnimatedCounter end={closingStats.challengeSubmissions} className="text-terminal" /> challenges completed.
          <br />
          <AnimatedCounter end={closingStats.repositoriesCreated} className="text-secondary" /> projects launched.
        </motion.h2>

        {/* Thank you message */}
        <motion.p
          className="text-lg text-text-secondary max-w-2xl mx-auto mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Thank you to our grant providers — the Ethereum Foundation, ENS, Arbitrum,
          and everyone who believes in open-source education. Your support makes this possible.
        </motion.p>

        {/* CTA Links */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-white/10 text-text-primary text-sm hover:border-primary/50 hover:bg-primary/10 transition-all"
            >
              <link.icon size={14} className="text-text-secondary group-hover:text-primary transition-colors" />
              <span>{link.label}</span>
            </a>
          ))}
        </motion.div>

        {/* Footer */}
        <motion.div
          className="flex flex-col items-center gap-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="flex items-center gap-2 text-text-secondary text-sm">
            <span>Made with</span>
            <Heart className="text-red-500 fill-current" size={14} />
            <span>by {brandInfo.name}</span>
          </div>

          <div className="text-xs text-text-secondary/60">
            © {brandInfo.year} {brandInfo.name} • {brandInfo.tagline}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
