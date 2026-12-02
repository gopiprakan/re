import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

interface HeroProps {
  onOpenResumeModal: () => void;
  onSectionChange: (id: string) => void;
}

const person = PORTFOLIO_DATA.personal;
const metrics = [
  ['Projects Completed', person.stats.projectsCompleted],
  ['Hackathons Won', person.stats.hackathonsWon],
  ['Certifications', person.stats.certificationsCount],
  ['Technologies', person.stats.technologiesMastered],
] as const;

export function HeroSection({ onOpenResumeModal, onSectionChange }: HeroProps) {
  const section = useRef<HTMLElement>(null);
  const [role, setRole] = useState(0);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] });
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, 88]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -52]);
  const ringAngle = useTransform(scrollYProgress, [0, 1], [-14, 19]);

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => setRole(current => (current + 1) % person.typingTitles.length), 3300);
    return () => window.clearInterval(timer);
  }, [reduced]);

  return <section className="portrait-hero" ref={section} id="home">
    <div className="portrait-grid">
      <div className="hero-copy">
        <p className="availability"><i />Available for AI & full-stack roles / hackathons</p>
        <h1><small>Hi, I’m</small>{person.name}</h1>
        <p className="rotating-role"><span aria-hidden="true">/</span><span key={role}>{person.typingTitles[role]}</span></p>
        <p className="hero-bio">{person.bio}</p>
        <div className="hero-buttons">
          <button onClick={() => onSectionChange('projects')}>View projects <ArrowDown size={16}/></button>
          <button onClick={() => onSectionChange('contact')}>Hire me <ArrowUpRight size={16}/></button>
          <button onClick={onOpenResumeModal}><FileText size={15}/> View resume</button>
        </div>
      </div>
      <figure className="portrait-stage">
        <motion.div aria-hidden="true" className="portrait-back" style={{ y: reduced ? 0 : backgroundY }}/>
        <motion.div className="portrait-frame" style={{ y: reduced ? 0 : photoY }}>
          <img src={person.profileImage} alt={person.name} width="480" height="620" fetchPriority="high" />
        </motion.div>
        <motion.div aria-hidden="true" className="orbit-line" style={{ rotate: reduced ? -14 : ringAngle }}/>
        <figcaption>{person.location}</figcaption>
      </figure>
    </div>
    <dl className="hero-metrics">{metrics.map(([label, value]) =>
      <div key={label}><dt>{label}</dt><dd>{value}<span>+</span></dd></div>
    )}</dl>
  </section>;
}
