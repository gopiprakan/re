import React from 'react';
import { motion } from 'framer-motion';
import { User, GraduationCap, Target, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

export const AboutSection: React.FC = React.memo(() => {
  return (
    <section id="about" className="py-24 relative z-10 border-t border-[#E9E5DE] gpu-accelerated">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF5722]/10 border border-[#FF5722]/30 text-[#FF5722] text-xs font-mono">
            <User className="w-3.5 h-3.5" />
            <span>MY BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#111820]">
            ABOUT <span className="text-gradient-google">GOPIPRAKAN</span>
          </h2>
          <p className="text-sm font-mono text-[#111820]/70">
            {PORTFOLIO_DATA.education[0].institution} · Karur · Class of 2027
          </p>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: 3D Frame Image Showcase */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto w-full max-w-80 h-96 rounded-3xl p-1 bg-gradient-to-br from-[#FF5722] via-[#FF8A50] to-[#FF5722] shadow-card-hover group">
              <div className="w-full h-full rounded-[22px] bg-white overflow-hidden relative border border-[#E9E5DE]">
                <img
                  src={PORTFOLIO_DATA.personal.profileImage}
                  alt="Gopiprakan S"
                  loading="lazy"
                  decoding="async"
                  width={320}
                  height={384}
                  className="w-full h-full object-cover filter brightness-105 contrast-105 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111820]/60 via-transparent to-transparent opacity-80" />

                {/* Floating CGPA Badge */}
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-white/95 backdrop-blur-md border border-[#E9E5DE] shadow-card flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-[#FF5722]" />
                    <span className="text-xs font-mono text-[#111820]">AI & Data Science Student</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-[#FF5722]">
                    CGPA {PORTFOLIO_DATA.education[0].cgpa}
                  </span>
                </div>
              </div>

              {/* Decorative Frame Overlay */}
              <div className="absolute -inset-4 border border-[#FF5722]/20 rounded-[36px] pointer-events-none -z-10 animate-spin-slow" />
            </div>
          </motion.div>

          {/* Right: Content & Objectives */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6 font-sans"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-display font-bold text-[#111820]">
                I build tools for students and support teams.
              </h3>
              <p className="text-[#111820]/75 text-sm leading-relaxed">
                I’m studying Artificial Intelligence and Data Science at V.S.B. Engineering College. I built AptiZaro so students can practise placement puzzles and track their progress. With Mockora, they can rehearse interviews using questions about their own projects.
              </p>
              <p className="text-[#111820]/75 text-sm leading-relaxed">
                At LogicVeda, I work on the DeskOps ticketing API. I wrote checks that decide when a ticket can move to the next stage. I also build websites for local businesses through ZARO, my freelance studio.
              </p>
            </div>

            {/* Career Objective Box */}
            <div className="p-5 rounded-2xl bg-white border border-[#E9E5DE] shadow-card space-y-2">
              <div className="flex items-center gap-2 text-[#FF5722] font-mono text-xs font-semibold">
                <Target className="w-4 h-4" />
                <span>WHAT I’M LOOKING FOR</span>
              </div>
              <p className="text-xs text-[#111820]/80 leading-relaxed italic">
                "{PORTFOLIO_DATA.personal.careerObjective}"
              </p>
            </div>

            {/* Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                'React interfaces and TypeScript',
                'REST APIs with Node.js and Express',
                'PostgreSQL and authentication',
                'Python and computer vision'
              ].map((pillar, i) => (
                <div key={i} className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-[#E9E5DE] text-xs text-[#111820] shadow-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#FF5722] shrink-0" />
                  <span>{pillar}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
});

AboutSection.displayName = 'AboutSection';
