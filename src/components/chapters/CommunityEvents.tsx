"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "../ui/SectionWrapper";
import { devconnectHighlights, otherEvents } from "@/lib/data";
import { Calendar, MapPin, Users, Wrench, CheckCircle } from "lucide-react";

export function CommunityEvents() {
  return (
    <SectionWrapper id="community" className="bg-background">
      <div className="max-w-6xl mx-auto w-full">
        {/* Section header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Users className="text-primary" size={28} />
            <span className="text-primary font-mono text-sm">05 / Events</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-text-primary mb-4">
            Workshops & Events
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl">
            From screens to stages — building in person and connecting with developers.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Devconnect Buenos Aires highlight */}
          <motion.div
            className="relative bg-gradient-to-br from-primary/10 via-surface to-secondary/10 rounded-2xl p-6 border border-primary/20 overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Background accents */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />

            <div className="relative z-10">
              <div className="flex items-center gap-2 text-primary mb-3">
                <MapPin size={18} />
                <span className="font-medium text-sm">Featured Event</span>
              </div>

              <h3 className="text-2xl font-display font-bold text-text-primary mb-2">
                {devconnectHighlights.title}
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                {devconnectHighlights.location} • {devconnectHighlights.date}
              </p>

              {/* Duration highlight */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-medium mb-5">
                <Calendar size={14} />
                {devconnectHighlights.duration} full-time schedule
              </div>

              {/* Workshops */}
              <div>
                <div className="flex items-center gap-2 text-text-secondary mb-3">
                  <Wrench size={14} />
                  <span className="text-xs font-medium uppercase tracking-wider">Workshops by Sand Garden</span>
                </div>
                <div className="space-y-2">
                  {devconnectHighlights.workshops.map((workshop, index) => (
                    <motion.div
                      key={workshop}
                      className="flex items-center gap-2 p-2 rounded-lg bg-surface/50 border border-white/5"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      <CheckCircle className="text-secondary flex-shrink-0" size={14} />
                      <span className="text-text-primary text-sm">{workshop}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Other events */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-text-primary">Other Events</h4>

            {otherEvents.map((event, index) => (
              <motion.div
                key={event.name}
                className="bg-surface rounded-xl p-5 border border-white/5 hover:border-primary/20 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Calendar className="text-primary" size={18} />
                  </div>
                  <div>
                    <div className="font-semibold text-text-primary">{event.name}</div>
                    <div className="text-sm text-text-secondary">{event.date}</div>
                    <div className="text-sm text-text-secondary mt-1">{event.description}</div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Team workshops placeholder */}
            <motion.div
              className="bg-surface rounded-xl p-5 border border-white/5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-secondary/10">
                  <Users className="text-secondary" size={18} />
                </div>
                <div>
                  <div className="font-semibold text-text-primary">Personal Workshops</div>
                  <div className="text-sm text-text-secondary">Throughout 2025</div>
                  <div className="text-sm text-text-secondary mt-1">
                    Individual workshops by Sand Garden team members at various events
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
