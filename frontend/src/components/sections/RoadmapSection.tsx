'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { ROADMAP_PHASES } from '@/lib/constants';
import { motion } from 'framer-motion';
import { FiCheck, FiClock, FiArrowRight } from 'react-icons/fi';

const statusStyles = {
  completed: { bg: 'bg-zumma-green/20', border: 'border-zumma-green/40', text: 'text-zumma-green', icon: FiCheck },
  'in-progress': { bg: 'bg-zumma-purple/20', border: 'border-zumma-purple/40', text: 'text-zumma-purple', icon: FiClock },
  upcoming: { bg: 'bg-zumma-text-muted/10', border: 'border-zumma-border', text: 'text-zumma-text-muted', icon: FiArrowRight },
};

export function RoadmapSection() {
  return (
    <section id="roadmap" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-10" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-zumma-purple/5 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          title="Roadmap"
          subtitle="Our strategic journey towards building the ultimate DeFi ecosystem."
          gradient="purple"
        />

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-zumma-purple via-zumma-gold to-zumma-purple/20 md:-translate-x-px" />

          <div className="space-y-12 md:space-y-16">
            {ROADMAP_PHASES.map((phase, index) => {
              const style = statusStyles[phase.status];
              const isEven = index % 2 === 0;

              return (
                <ScrollReveal
                  key={phase.phase}
                  direction={isEven ? 'left' : 'right'}
                  delay={index * 0.1}
                >
                  <div className={`relative flex items-start gap-8 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-row`}>
                    {/* Timeline dot */}
                    <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                      <motion.div
                        className={`w-8 h-8 rounded-full ${style.bg} ${style.border} border-2 flex items-center justify-center`}
                        whileHover={{ scale: 1.3 }}
                      >
                        <style.icon className={`w-4 h-4 ${style.text}`} />
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${isEven ? 'md:pr-8' : 'md:pl-8'}`}>
                      <motion.div
                        className={`glass-card p-6 relative overflow-hidden group`}
                        whileHover={{ y: -5 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      >
                        {/* Progress bar */}
                        {phase.progress > 0 && (
                          <div className="absolute top-0 left-0 right-0 h-1 bg-zumma-dark">
                            <motion.div
                              className="h-full bg-gradient-to-r from-zumma-purple to-zumma-gold"
                              initial={{ width: 0 }}
                              whileInView={{ width: `${phase.progress}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1.5, delay: 0.3, ease: 'easeOut' }}
                            />
                          </div>
                        )}

                        <div className="flex items-center justify-between mb-3">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${style.bg} ${style.text} ${style.border} border`}>
                            <style.icon className="w-3 h-3" />
                            {phase.status === 'in-progress' ? 'In Progress' : phase.status === 'completed' ? 'Completed' : 'Upcoming'}
                          </span>
                          <span className="text-zumma-text-muted text-sm font-mono">{phase.quarter}</span>
                        </div>

                        <h3 className="font-heading font-bold text-xl mb-1 text-white">
                          {phase.phase}: {phase.title}
                        </h3>

                        {phase.progress > 0 && (
                          <p className="text-zumma-text-muted text-xs mb-3">{phase.progress}% complete</p>
                        )}

                        <ul className="space-y-2">
                          {phase.items.map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-zumma-text-dim">
                              <span className={`mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                                phase.status === 'completed' ? 'bg-zumma-green' :
                                phase.status === 'in-progress' && i < phase.items.length * (phase.progress / 100)
                                  ? 'bg-zumma-purple' : 'bg-zumma-text-muted/30'
                              }`} />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
