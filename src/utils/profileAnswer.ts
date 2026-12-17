import { PORTFOLIO_DATA } from '../data/portfolioData';

export function profileAnswer(question: string) {
  const { personal, education, projects, achievements, skills, experience, certificates } = PORTFOLIO_DATA;
  const q = question.toLowerCase();
  const project = projects.find(p => q.includes(p.title.toLowerCase()) || q.includes(p.id))
    ?? (q.includes('traffic') ? projects.find(p => p.id === 'ai-traffic') : undefined);
  if (project) return [project.title, project.shortDescription, project.techStack.join(', '), project.liveUrl || project.githubUrl].filter(Boolean).join('\n');
  if (/contact|hire|email|phone|location|linkedin|github/.test(q)) {
    return [personal.email, personal.phone, personal.location, personal.linkedin, personal.github].join('\n');
  }
  if (/education|degree|cgpa|college|graduat|study/.test(q)) {
    const degree = education[0];
    return [degree.degree, degree.institution, degree.location, degree.duration, 'CGPA ' + degree.cgpa].join(' · ');
  }
  if (/experience|intern|work|logicveda|frontline|zaro/.test(q)) {
    return experience.map(job => job.company + ' · ' + job.role + ' (' + job.period + ')\n' + job.description.join(' ')).join('\n\n');
  }
  if (/certif|credential|course/.test(q)) return certificates.map(c => c.title + ' · ' + c.issuer).join('\n');
  if (/achievement|hackathon|sih|award|ideathon|bharat/.test(q)) {
    return achievements.map(a => a.title + ' (' + a.date + ') · ' + a.rank).join('\n');
  }
  if (/project|chat|build/.test(q)) return projects.slice(0, 4).map(p => p.title + ' — ' + p.shortDescription).join('\n\n');
  if (/skill|tech|stack|language/.test(q)) return skills.map(group => group.skills.map(s => s.name).join(', ')).join('\n');
  if (/resume|résumé|\bcv\b/.test(q)) return 'Choose View Resume on the homepage, then Download PDF for the one-page résumé.';
  return personal.name + ' · ' + personal.title + '\n' + personal.bio;
}
