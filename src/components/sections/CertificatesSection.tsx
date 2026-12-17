import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

export const CertificatesSection: React.FC = React.memo(() => {
  return (
    <section id="certificates" className="py-24 relative z-10 border-t border-[#E9E5DE] gpu-accelerated">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF5722]/10 border border-[#FF5722]/30 text-[#FF5722] text-xs font-mono">
            <Award className="w-3.5 h-3.5" />
            <span>PROFESSIONAL DEVELOPMENT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#111820]">
            CERTIFICATE <span className="text-gradient-google">GALLERY</span>
          </h2>
          <p className="text-sm font-mono text-[#111820]/70">
            My training in cloud computing, programming and data analysis.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PORTFOLIO_DATA.certificates.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-white p-6 rounded-3xl border border-[#E9E5DE] shadow-card hover:shadow-card-hover flex flex-col justify-between space-y-5 transition-all duration-300"
            >
              <Award className="w-8 h-8 text-[#FF5722]" />
              <h3 className="text-lg font-display font-bold text-[#111820]">{cert.title}</h3>
              <p className="text-sm text-[#111820]/75">{cert.issuer}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-8 text-center space-y-3">
          <h3 className="font-semibold">Google Cloud Skills Boost</h3>
          <p className="text-sm text-[#111820]/75">Introduction to Large Language Models · Introduction to Generative AI · Introduction to Responsible AI · AI Boost Bites: Presentation Scripts with Gemini</p>
          <a href={PORTFOLIO_DATA.codingProfiles.find(p => p.platform === 'google-skill-boost')?.profileUrl}
            target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[#BB401B] hover:underline">
            View my Google Skills badges <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </section>
  );
});

CertificatesSection.displayName = 'CertificatesSection';
