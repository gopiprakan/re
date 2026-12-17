import { FileText } from 'lucide-react';
import { ResumeViewer } from '../ResumeViewer';

export function ResumeSection() {
  return (
    <section id="resume" className="py-24 relative z-10 border-t border-[#E9E5DE] gpu-accelerated">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF5722]/10 border border-[#FF5722]/30 text-[#FF5722] text-xs font-mono">
            <FileText className="w-3.5 h-3.5" />
            <span>CURRICULUM VITAE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#111820]">
            PROFESSIONAL <span className="text-gradient-google">RESUME</span>
          </h2>
          <p className="text-sm font-mono text-[#111820]/70">
            View my one-page résumé or read the text summary on your phone.
          </p>
        </div>

        <div className="flex flex-col h-[78dvh] min-h-[480px] max-h-[800px] p-4 sm:p-6 rounded-3xl border border-[#E9E5DE] bg-white shadow-card">
          <ResumeViewer />
        </div>
      </div>
    </section>
  );
}
