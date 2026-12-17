import React from 'react';
import { motion } from 'framer-motion';
import { Share2, Github, Linkedin, Instagram, ExternalLink } from 'lucide-react';
import { SOCIAL_PLATFORMS_DATA } from '../../data/socialData';
import { audioController } from '../../utils/AudioController';
import { BrandLogoMap } from '../utils/BrandLogos';

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Github, Linkedin, Instagram
};

export const SocialDashboardSection: React.FC = React.memo(() => {
  return (
    <section id="social-dashboard" className="py-24 relative z-10 border-t border-[#E9E5DE] gpu-accelerated">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF5722]/10 border border-[#FF5722]/30 text-[#FF5722] text-xs font-mono">
            <Share2 className="w-3.5 h-3.5 text-[#FF5722]" />
            <span>SOCIAL HUB</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#111820]">
            SOCIAL <span className="text-gradient-google">PROFILES</span>
          </h2>
          <p className="text-sm font-mono text-[#111820]/70">
            Find my work on GitHub or get in touch on LinkedIn.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOCIAL_PLATFORMS_DATA.map((platform, idx) => {
            const IconComponent = ICON_MAP[platform.iconName] || Share2;
            return (
              <motion.div
                key={platform.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -6 }}
                className="bg-white p-6 rounded-3xl border border-[#E9E5DE] shadow-card hover:shadow-card-hover space-y-5 flex flex-col justify-between relative overflow-hidden group transition-all duration-300"
              >
                {/* Ambient Subtle Color Glow */}
                <div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl opacity-10 group-hover:opacity-20 transition-opacity"
                  style={{ backgroundColor: platform.color }}
                />

                <div className="space-y-4">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="p-2.5 w-11 h-11 rounded-2xl border border-[#E9E5DE] text-[#111820] transition-transform group-hover:scale-105 flex items-center justify-center bg-[#F7F5F1] shrink-0"
                      >
                        {(() => {
                          const LogoComponent = BrandLogoMap[platform.id];
                          return LogoComponent ? (
                            <LogoComponent className="w-6 h-6 object-contain" />
                          ) : (
                            <IconComponent className="w-5 h-5" />
                          );
                        })()}
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-base text-[#111820] group-hover:text-[#FF5722] transition-colors">
                          {platform.name}
                        </h3>
                        <span className="text-xs font-mono break-all text-[#111820]/60">{platform.username}</span>
                      </div>
                    </div>

                    <a
                      aria-label={platform.name}
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => audioController.playClick()}
                      className="p-2 rounded-xl bg-[#F7F5F1] border border-[#E9E5DE] text-[#111820]/70 hover:text-[#FF5722] hover:border-[#FF5722]/30 transition-all shadow-sm"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  <p className="text-sm leading-relaxed text-[#111820]/75">{platform.description}</p>
                </div>

                {/* Open Profile Button */}
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => audioController.playClick()}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#F7F5F1] border border-[#E9E5DE] text-[#FF5722] font-mono text-xs font-semibold hover:bg-[#FF5722] hover:text-white transition-all shadow-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open {platform.name}</span>
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
});

SocialDashboardSection.displayName = 'SocialDashboardSection';
