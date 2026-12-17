import { useState } from 'react';
import { FileText, Download, Eye, ExternalLink } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const { personal, experience, projects, education, skills, certificates, achievements } = PORTFOLIO_DATA;

function ResumeSummary() {
  const degree = education[0];
  return (
    <article data-lenis-prevent tabIndex={0} aria-label="Résumé text summary"
      className="flex-1 min-h-0 overflow-y-auto rounded-2xl bg-[#F7F5F1] border border-[#E9E5DE] p-4 sm:p-7 space-y-6 text-sm leading-relaxed text-[#111820] [&_h4]:font-bold [&_h4]:text-[#B43C18] [&_h4]:mb-2">
      <div>
        <h3 className="text-2xl font-bold">{personal.name}</h3>
        <p className="font-semibold">{personal.title}</p>
        <p className="break-words">{personal.email} · {personal.phone} · {personal.location}</p>
        <p className="mt-3">{personal.bio}</p>
      </div>
      <div>
        <h4>Education</h4>
        <p>{degree.degree} · {degree.duration}</p>
        <p>{degree.institution}, Karur · CGPA {degree.cgpa}</p>
      </div>
      <div>
        <h4>Experience</h4>
        {experience.map(job => (
          <div key={job.id} className="mb-3">
            <p><strong>{job.role} · {job.company}</strong> · {job.period}</p>
            <p>{job.description.join(' ')}</p>
          </div>
        ))}
      </div>
      <div>
        <h4>Selected projects</h4>
        {projects.filter(project => project.featured).map(project =>
          <p className="mb-2" key={project.id}><strong>{project.title}</strong> — {project.shortDescription}</p>
        )}
      </div>
      <div>
        <h4>Technical skills</h4>
        {skills.map(group => <p key={group.category}><strong>{group.category}</strong> · {group.skills.map(s => s.name).join(', ')}</p>)}
      </div>
      <div>
        <h4>Certifications and achievements</h4>
        {certificates.map(cert => <p key={cert.title}>{cert.title} · {cert.issuer}</p>)}
        {achievements.map(item => <p key={item.id}>{item.title} · {item.rank} · {item.date}</p>)}
      </div>
    </article>
  );
}

export function ResumeViewer() {
  const [textMode, setTextMode] = useState(false);
  const button = 'inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E9E5DE] px-3 py-2 text-xs font-semibold hover:border-[#FF5722]';
  const active = ' bg-[#F7F5F1] text-[#B43C18] border-[#FF8A50]';
  return (
    <>
      <div className="flex flex-wrap items-center gap-2 pb-4">
        <button className={button + (!textMode ? active : '')} aria-pressed={!textMode} onClick={() => setTextMode(false)}>
          <Eye size={15} /> PDF Viewer
        </button>
        <button className={button + (textMode ? active : '')} aria-pressed={textMode} onClick={() => setTextMode(true)}>
          <FileText size={15} /> Text Summary
        </button>
        <a href={personal.resumeUrl} target="_blank" rel="noopener noreferrer" className={button + ' sm:ml-auto'}>
          <ExternalLink size={15} /> Open PDF
        </a>
        <a href={personal.resumeUrl} download="Gopiprakan_S_Resume.pdf" className={button + ' bg-[#CC4218] text-white hover:bg-[#A83210]'}>
          <Download size={15} /> Download PDF
        </a>
      </div>
      {textMode ? <ResumeSummary /> : (
        <iframe src={personal.resumeUrl + '#toolbar=1'} title="Gopiprakan S Resume PDF" loading="lazy"
          className="min-h-0 w-full flex-1 rounded-2xl border border-[#E9E5DE] bg-[#F7F5F1]" />
      )}
    </>
  );
}
