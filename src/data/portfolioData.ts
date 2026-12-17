export interface Project {
  id: string;
  title: string;
  category: 'AI & ML' | 'Full-Stack';
  shortDescription: string;
  fullDescription: string;
  problemStatement: string;
  solution: string;
  features: string[];
  techStack: string[];
  architecture: string;
  challenges: string;
  image: string;
  screenshots: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  competition: string;
  date: string;
  description: string;
  rank: string;
}

export interface SkillCategory {
  category: string;
  skills: { name: string; icon: string; description: string }[];
}

const base = import.meta.env.BASE_URL;
const education = {
  id: 'edu-vsb-aids',
  institution: 'V.S.B. Engineering College',
  degree: 'B.Tech in Artificial Intelligence and Data Science',
  duration: '2023 – 2027',
  cgpa: '7.71 / 10',
  location: 'Karur, Tamil Nadu, India',
  highlights: [
    'My coursework covers machine learning, neural networks, natural language processing and computer vision.',
    'I applied computer vision to traffic control and presented the project at Bharat Mandapam in New Delhi in 2026.'
  ]
};

export const PORTFOLIO_DATA = {
  personal: {
    name: 'Gopiprakan S',
    title: 'Freelance Full-Stack Developer · AI & Data Science Student',
    typingTitles: ['Full-Stack Developer', 'AI & Data Science Student', 'Web Intern at LogicVeda', 'Founder of ZARO'],
    bio: 'I’m a freelance full-stack developer and AI & Data Science student in Karur. I use React and TypeScript to build tools like AptiZaro for placement practice and DeskOps for support teams.',
    careerObjective: 'I’m looking for a full-stack role where I can work on both the interface people use and the APIs that power it.',
    profileImage: base + 'profile.jpg',
    email: 'gopiprakan2006@gmail.com',
    phone: '+91 9043379569',
    location: education.location,
    resumeUrl: base + 'resume.pdf?v=f117252a',
    github: 'https://github.com/gopiprakan',
    linkedin: 'https://www.linkedin.com/in/gopiprakan-s-98ab41292/'
  },

  education: [education],

  skills: [
    {
      category: 'Programming Languages',
      skills: [
        { name: 'TypeScript', icon: 'FileCode', description: 'Typed React components and API request models' },
        { name: 'JavaScript', icon: 'Code', description: 'Game logic, events and asynchronous requests' },
        { name: 'Python', icon: 'Terminal', description: 'Computer vision, data analysis and web APIs' },
        { name: 'Java', icon: 'Cpu', description: 'Object-oriented programming and data structures' },
        { name: 'SQL', icon: 'Database', description: 'Relational queries, joins and schema design' }
      ]
    },
    {
      category: 'Frontend',
      skills: [
        { name: 'React.js', icon: 'Layout', description: 'Reusable components, hooks and state management' },
        { name: 'HTML5 & CSS3', icon: 'Globe', description: 'Semantic markup, Grid and Flexbox' },
        { name: 'Tailwind CSS', icon: 'Palette', description: 'Responsive layouts and component styling' },
        { name: 'Bootstrap', icon: 'Layers', description: 'Mobile layouts and forms' }
      ]
    },
    {
      category: 'Backend',
      skills: [
        { name: 'Node.js & Express.js', icon: 'Server', description: 'REST APIs and ticket workflow validation' },
        { name: 'Prisma', icon: 'Database', description: 'PostgreSQL models and typed database queries' },
        { name: 'Authentication', icon: 'Shield', description: 'JWT, Supabase Auth and user sessions' },
        { name: 'FastAPI & Flask', icon: 'Zap', description: 'Python services for interviews and traffic analysis' }
      ]
    },
    {
      category: 'AI & Machine Learning',
      skills: [
        { name: 'Computer Vision', icon: 'Search', description: 'Vehicle detection and counting with YOLO and OpenCV' },
        { name: 'Machine Learning', icon: 'Brain', description: 'Neural networks and classification' },
        { name: 'Natural Language Processing', icon: 'Bot', description: 'Intent recognition and text analysis' },
        { name: 'Generative AI', icon: 'Sparkles', description: 'Interview questions and feedback with Gemini' }
      ]
    },
    {
      category: 'Databases & Cloud',
      skills: [
        { name: 'PostgreSQL & MySQL', icon: 'Database', description: 'User records, game scores and ticket history' },
        { name: 'Supabase & Firebase', icon: 'Cloud', description: 'Sign-in, user data and real-time updates' },
        { name: 'AWS & Google Cloud', icon: 'Box', description: 'Cloud computing fundamentals' },
        { name: 'Cloudflare Pages & Vercel', icon: 'Globe', description: 'Deployment and hosting for web apps' }
      ]
    },
    {
      category: 'Tools & DevOps',
      skills: [
        { name: 'Git & GitHub', icon: 'GitBranch', description: 'Version control and team collaboration' },
        { name: 'Docker', icon: 'Box', description: 'Local database and service containers' },
        { name: 'VS Code & Postman', icon: 'Sliders', description: 'Debugging, problem solving and API testing' },
        { name: 'Windows & Linux', icon: 'Terminal', description: 'Development environments and command-line tools' }
      ]
    }
  ] satisfies SkillCategory[],

  projects: [
    {
      id: 'aptizaro',
      title: 'AptiZaro',
      category: 'Full-Stack',
      shortDescription: 'Students practise timed placement puzzles, then review their scores, accuracy and progress across sessions.',
      fullDescription: 'I built AptiZaro to help students practise aptitude questions in short, repeatable sessions.',
      problemStatement: 'A single score tells students little about how their speed and accuracy change over time.',
      solution: 'I built timed puzzles with automatic level progression and a personal history of completed sessions.',
      features: ['Timed reasoning and memory games', 'Automatic scoring and level progression', 'Private progress for each account', 'Prerendered pages and search metadata'],
      techStack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Cloudflare Pages'],
      architecture: 'React manages each round. Supabase Auth identifies the player, and PostgreSQL stores the results. Cloudflare Pages hosts the app.',
      challenges: 'Each puzzle has its own rules. The timer, scoring and session history need to behave consistently across games.',
      image: base + 'projects/aptizaro.svg',
      screenshots: [],
      githubUrl: 'https://github.com/zaroweb-in/Aptizaro',
      liveUrl: 'https://aptizaro.pages.dev/',
      featured: true
    },
    {
      id: 'mockora',
      title: 'Mockora',
      category: 'AI & ML',
      shortDescription: 'An AI interviewer asks technical questions based on a résumé, evaluates answers and emails a practice report.',
      fullDescription: 'I built Mockora so students can rehearse a technical interview using their own projects as the starting point.',
      problemStatement: 'A generic question bank rarely asks a candidate to explain decisions they made in their own projects.',
      solution: 'Mockora uses skills and projects from a résumé to tailor the interview. A virtual interviewer guides the session and gives feedback on each answer.',
      features: ['Résumé-based questions', 'Interactive interviewer avatar', 'Feedback on technical accuracy and communication', 'Email report with topics to review'],
      techStack: ['React', 'Python', 'FastAPI', 'Gemini', 'SMTP'],
      architecture: 'A React client presents the interview. The Python API prepares questions, requests evaluations from Gemini and sends the final report by email.',
      challenges: 'Feedback needs to separate technical gaps from communication issues so candidates know what to practise next.',
      image: base + 'projects/mockora.svg',
      screenshots: [],
      githubUrl: 'https://github.com/gopiprakan/mockora',
      liveUrl: 'https://mockora-eight.vercel.app/',
      featured: true
    },
    {
      id: 'ai-traffic',
      title: 'AI Traffic Optimization System',
      category: 'AI & ML',
      shortDescription: 'A four-way traffic dashboard counts vehicles and simulates green-light priority for emergency vehicles.',
      fullDescription: 'I presented this computer vision project at Bharat Mandapam, New Delhi, in 2026.',
      problemStatement: 'A fixed signal can leave an ambulance waiting while a nearly empty lane has a green light.',
      solution: 'I used video-based vehicle counts to adjust signal timing. In the simulation, an emergency alert gives the affected lane priority.',
      features: ['Four live lane views', 'Vehicle counts from video', 'Adaptive signal timing', 'Emergency priority simulation'],
      techStack: ['Python', 'OpenCV', 'YOLO', 'Flask', 'Socket.IO', 'React'],
      architecture: 'OpenCV and YOLO process the video feeds. Flask runs the signal logic and sends lane counts and signal changes to a React dashboard over Socket.IO.',
      challenges: 'The controller needs to resume normal traffic flow after an emergency override while accounting for the queues that formed.',
      image: base + 'projects/traffic.svg',
      screenshots: [],
      githubUrl: 'https://github.com/gopiprakan/ai-traffic',
      featured: true
    },
    {
      id: 'deskops',
      title: 'DeskOps',
      category: 'Full-Stack',
      shortDescription: 'A service desk where users report issues, technicians take assignments and teams track each ticket through resolution.',
      fullDescription: 'I worked on the ticketing API during my web development internship at LogicVeda.',
      problemStatement: 'Support teams need a reliable record of who owns a request and which actions are allowed next.',
      solution: 'I built REST endpoints that authenticate users, check ticket status changes and store updates in PostgreSQL.',
      features: ['JWT authentication', 'Ticket creation and assignment', 'Validated status changes', 'Ticket history'],
      techStack: ['TypeScript', 'Node.js', 'Express.js', 'Prisma', 'PostgreSQL', 'JWT'],
      architecture: 'Express routes pass authenticated requests to the ticket workflow. Prisma reads and writes the ticket records in PostgreSQL.',
      challenges: 'The API needs to reject invalid status changes while allowing an on-hold ticket to return to active work.',
      image: base + 'projects/deskops.svg',
      screenshots: [],
      githubUrl: 'https://github.com/gopiprakan/DeskOps',
      featured: false
    },
    {
      id: 'ai-software-engineer-agent',
      title: 'AutoDev AI',
      category: 'AI & ML',
      shortDescription: 'Autonomous AI Software Engineer Agent designed for automatic code generation and task execution.',
      fullDescription: 'Built an autonomous AI Software Engineer Agent in Python capable of understanding high-level developer goals, breaking down tasks, and writing functional code dynamically.',
      problemStatement: 'Software development workflows involve tedious boilerplate creation and repetitive code refactoring tasks.',
      solution: 'Engineered an agentic Python system utilizing LLM task loops and code execution sandboxes to automate end-to-end code creation.',
      features: [
        'Autonomous task breakdown & step planning',
        'Automatic code generation & execution validation',
        'Multi-agent role specialization loops',
        'Lightweight terminal and API control interface'
      ],
      techStack: ['Python', 'LLM Agents', 'FastAPI', 'Git', 'Tailwind CSS'],
      architecture: 'Agentic Python workflow using task planner modules, code generators, and execution validators.',
      challenges: 'Ensuring agent loop termination and handling code execution syntax errors gracefully.',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
      screenshots: [
        'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80'
      ],
      githubUrl: 'https://github.com/gopiprakan/AI-Software-Engineer-Agent--AutoDev-AI-',
      featured: false
    },
    {
      id: 'real-time-communication-app',
      title: 'Real-Time Chat',
      category: 'Full-Stack',
      shortDescription: 'Real-time chat application with Firebase authentication, instant messaging, and responsive UI.',
      fullDescription: 'Developed a real-time chat application using Firebase with secure user authentication and instant messaging, focusing on providing a smooth, low-latency responsive user experience.',
      problemStatement: 'Modern web platforms require real-time message delivery without page reloads and secure user authentication.',
      solution: 'Engineered a Firebase-backed React application utilizing Firestore real-time listeners and Firebase Auth for instant state synchronization.',
      features: [
        'Secure user registration & instant email authentication',
        'Real-time message synchronization with sub-second latency',
        'Mobile-first responsive UI with Tailwind CSS styling',
        'Active user status indicators & message timestamp history'
      ],
      techStack: ['TypeScript', 'React.js', 'Firebase Auth', 'Firestore', 'Tailwind CSS'],
      architecture: 'Client-side React SPA communicating with Google Firebase BaaS for authentication and Firestore streams.',
      challenges: 'Handling real-time state updates without re-rendering performance bottlenecks.',
      image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80',
      screenshots: [
        'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80'
      ],
      githubUrl: 'https://github.com/gopiprakan/real-time-communication-app',
      featured: false
    },
    {
      id: 'dharanikaa-water-supply',
      title: 'Dharanikaa Water Supply',
      category: 'Full-Stack',
      shortDescription: 'Commercial business website for water transport services developed under ZARO.',
      fullDescription: 'Designed and developed a responsive business web application for Dharanikaa Water Supply to streamline customer orders, showcase service routes, and facilitate instant contact.',
      problemStatement: 'Local utility & transport businesses lack digital presence to handle online service inquiries effectively.',
      solution: 'Created a sleek, mobile-optimized business web application with interactive service calculators and quick WhatsApp / call triggers.',
      features: [
        'Responsive commercial landing page',
        'Water delivery service route showcase',
        'Direct customer contact & inquiry forms',
        'ZARO client project delivery'
      ],
      techStack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Vercel'],
      architecture: 'Single-page business website with client-side interactive routing and direct contact triggers.',
      challenges: 'Optimizing mobile page load speeds for rural network connections.',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
      screenshots: [
        'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80'
      ],
      githubUrl: 'https://github.com/gopiprakan/Dharanikaa_Water_Supply',
      featured: false
    },
    {
      id: 'ai-chatbot-college-website',
      title: 'AI Chatbot for College Website',
      category: 'AI & ML',
      shortDescription: 'AI-powered chatbot using Python & NLP for automated college student query resolution.',
      fullDescription: 'Built an AI-powered chatbot using Python and NLP to answer student queries automatically, integrated directly into the college website for quick and efficient support.',
      problemStatement: 'Students and applicants encounter delays when attempting to find routine college information.',
      solution: 'Created an NLP intent-classification chatbot engine in Python integrated via web API endpoints.',
      features: [
        'Natural Language Processing (NLP) intent recognition',
        'Seamless integration into web portals via API',
        'Instant answers for admissions, courses, and events'
      ],
      techStack: ['Python', 'NLP', 'FastAPI', 'CSS', 'JavaScript'],
      architecture: 'Python backend handling NLP intent classification, serving responses to web chat widgets.',
      challenges: 'Training the NLP intent model to understand diverse student query phrasings.',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1200&q=80',
      screenshots: [
        'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1200&q=80'
      ],
      featured: false
    }
  ] as Project[],

  achievements: [
    {
      id: 'indian-innovation-event-2026',
      title: 'Indian Innovation Event',
      competition: 'Bharat Mandapam, New Delhi',
      date: '2026',
      rank: 'National showcase',
      description: 'I presented my AI Traffic Optimization System and demonstrated how a junction can give priority to emergency vehicles.'
    },
    {
      id: 'iiitm-ideathon',
      title: 'IIITM Ideathon',
      competition: 'National-level ideathon',
      date: '2025',
      rank: '5th place',
      description: 'I placed fifth in the national IIITM Ideathon, competing with teams from Tamil Nadu and across India.'
    },
    {
      id: 'sih-hackathon-2024',
      title: 'Smart India Hackathon',
      competition: 'V.S.B. Engineering College',
      date: '2024',
      rank: 'College shortlist',
      description: 'My team made the college shortlist for Smart India Hackathon with an AI project.'
    }
  ] satisfies Achievement[],

  certificates: [
    { title: 'Google Cloud Certification', issuer: 'Simplilearn' },
    { title: 'Java Foundation', issuer: 'Infosys Springboard' },
    { title: 'Power BI for Business Professionals', issuer: 'Infosys Springboard' },
    { title: 'Python Programming Certification', issuer: 'New Best & Best' }
  ],

  experience: [
    {
      id: 'logicveda',
      company: 'LogicVeda',
      role: 'Web Development Intern',
      period: 'Nov 2026 – Present',
      description: [
        'Built REST APIs for DeskOps, a ticketing platform for reporting and assigning service requests.',
        'Added JWT authentication and checks that prevent invalid ticket status changes.'
      ],
      skills: ['TypeScript', 'Express.js', 'PostgreSQL', 'Prisma', 'JWT']
    },
    {
      id: 'zaro',
      company: 'ZARO',
      role: 'Founder & Freelance Full-Stack Developer',
      period: 'Jun 2025 – Present',
      description: [
        'Design and build responsive websites for local businesses, including a service enquiry site for Dharanikaa Water Supply.',
        'Connect interfaces to APIs and databases, then deploy the sites.'
      ],
      skills: ['React.js', 'Node.js', 'Tailwind CSS', 'Firebase', 'Vercel']
    },
    {
      id: 'frontline',
      company: 'Frontline Technologies',
      role: 'Full Stack Development Intern',
      period: 'May 2023 – Jul 2024',
      description: [
        'Built web features that connected the frontend to the database.',
        'Tracked down bugs and worked with teammates to integrate fixes using Git.'
      ],
      skills: ['Frontend development', 'Database integration', 'Debugging', 'Git']
    }
  ],

  codingProfiles: [
    { name: 'GitHub', platform: 'github', username: 'gopiprakan', profileUrl: 'https://github.com/gopiprakan', badges: ['DeskOps', 'Mockora', 'AI Traffic'] },
    { name: 'LeetCode', platform: 'leetcode', username: 'wZeBSNNRFh', profileUrl: 'https://leetcode.com/u/wZeBSNNRFh/', badges: ['Data structures', 'Algorithms'] },
    { name: 'Kaggle', platform: 'kaggle', username: 'gopiprakan', profileUrl: 'https://www.kaggle.com/gopiprakan', badges: ['AI agents', 'Data analysis'] },
    { name: 'Google Developer', platform: 'google-developer', username: 'gopiprakan', profileUrl: 'https://g.dev/gopiprakan', badges: ['Google Developer Program', 'Cloud tools'] },
    { name: 'Google Skills Boost', platform: 'google-skill-boost', username: 'gopiprakan', profileUrl: 'https://www.skills.google/public_profiles/4dd21e0d-872d-4f20-9113-84fee8fd7f54', badges: ['Generative AI', 'Large language models', 'Responsible AI', 'AI Boost Bites'] }
  ]
};

// Use the same facts for the homepage, résumé summary and portfolio assistant.
export const highlights = [
  { label: 'Case studies', value: PORTFOLIO_DATA.projects.length },
  { label: 'Internships', value: PORTFOLIO_DATA.experience.filter(job => job.role.endsWith(' Intern')).length },
  { label: 'CGPA out of 10', value: education.cgpa.split(' ')[0] },
  { label: 'Graduation', value: education.duration.slice(-4) }
];
