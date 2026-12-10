import type { PortfolioConfig } from '../types/portfolio';

/**
 * Portfolio Content Templates for Gautham Dilip
 * ---------------------------------------------------------------------------
 * All entries below are structured empty templates intentionally left free of
 * fabricated personal history, institutions, projects, awards, or metrics.
 *
 * Replace template values directly in this file, commit to GitHub, and deploy
 * seamlessly via Vercel. Set `isTemplate: false` (or remove the flag) once real
 * details are populated.
 */
export const portfolioData: PortfolioConfig = {
  navItems: [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Journey' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'achievements', label: 'Achievements' },
  ],

  profile: {
    fullName: 'Gautham Dilip',
    roleTitle: 'Computer Science Engineering Student',
    heroSummary:
      'Add a concise two-line engineering positioning statement describing your focus areas, systems you enjoy building, and what motivates your work.',
    aboutHeadline: 'Engineering foundations grounded in computer science.',
    aboutParagraphs: [
      'Template Paragraph 01: Introduce yourself as a Computer Science Engineering student—what drew you to software engineering, core systems, or interactive computing, and how you approach problem solving.',
      'Template Paragraph 02: Share your current academic interests, areas you are actively exploring (such as distributed systems, web architecture, machine learning, or developer tooling), and the kind of engineering teams you want to collaborate with.',
    ],
    focusAreas: [
      'Focus Area 01 (e.g., Full-Stack Systems)',
      'Focus Area 02 (e.g., Algorithms & Architecture)',
      'Focus Area 03 (e.g., Interactive Web Interfaces)',
    ],
    locationTemplate: 'City, Country (Template)',
    availabilityTemplate: 'Open to Internships & Collaborations (Template)',
  },

  education: [
    {
      id: 'edu-primary',
      institution: 'University / Institute Name (Template)',
      degree: 'B.E. / B.Tech in Computer Science and Engineering',
      period: 'YYYY — YYYY (Expected)',
      location: 'City, Country',
      highlights: [
        'Relevant Coursework: Data Structures, Algorithms, Operating Systems, Database Management, Computer Networks (customize with your completed courses).',
        'Academic Focus: Add thesis topic, honors, lab involvement, or relevant coursework highlights without fabricating metrics.',
      ],
      isTemplate: true,
    },
    {
      id: 'edu-secondary',
      institution: 'Prior School / Pre-University Institution (Template)',
      degree: 'Higher Secondary Education · Science & Mathematics',
      period: 'YYYY — YYYY',
      location: 'City, Country',
      highlights: [
        'Optional slot for secondary schooling, foundational CS electives, or competitive academic tracks.',
      ],
      isTemplate: true,
    },
  ],

  timeline: [
    {
      id: 'exp-01',
      role: 'Role Title / Internship Position (Template)',
      organization: 'Company, Lab, or Student Organization',
      category: 'Experience',
      period: 'Month YYYY — Month YYYY',
      summary:
        'Describe the engineering context, the system or product area you contributed to, and your primary technical ownership.',
      deliverables: [
        'Key Engineering Contribution 01: State what you built, refactored, or shipped.',
        'Key Engineering Contribution 02: Note collaboration, testing, or architectural improvements.',
      ],
      isTemplate: true,
    },
    {
      id: 'exp-02',
      role: 'Technical Club / Open-Source / Research Role (Template)',
      organization: 'Community, Department, or Program Name',
      category: 'Leadership',
      period: 'Month YYYY — Month YYYY',
      summary:
        'Use this slot for student developer communities, research assistantships, mentorship, or open-source maintenance.',
      deliverables: [
        'Initiative or Workshop 01: Summarize sessions led, repositories maintained, or prototypes built.',
        'Initiative or Workshop 02: Document engineering practices or peer collaboration outcomes.',
      ],
      isTemplate: true,
    },
    {
      id: 'exp-03',
      role: 'Foundational Milestone (Template)',
      organization: 'Computer Science Engineering Journey',
      category: 'Milestone',
      period: 'YYYY',
      summary:
        'Capture an early milestone—such as your first full-stack deployment, systems programming project, or university transition.',
      deliverables: [
        'Core Milestone Note: Add concrete context about how your technical workflow evolved.',
      ],
      isTemplate: true,
    },
  ],

  projects: [
    {
      id: 'project-case-01',
      indexLabel: '01',
      title: 'Featured Project Case Study 01',
      category: 'Systems & Web Architecture',
      timeframe: 'YYYY (Template)',
      featuredSpan: 'wide',
      tagline:
        'Template tagline: Summarize the core technical problem this project solves in one clear sentence.',
      summary:
        'A primary showcase slot designed for your flagship engineering build. Click to preview the full slide-over case study structure.',
      techStack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
      caseStudy: {
        overview:
          'Replace this overview with the project context: why you built it, who uses it, and what constraints shaped the technical direction.',
        problemStatement:
          'Define the concrete engineering bottleneck, workflow friction, or architectural gap this project addresses.',
        architecture: [
          'Client Layer: Describe state flow, rendering strategy, or UI responsiveness decisions.',
          'Service / API Layer: Outline endpoint structure, data validation, or background processing.',
          'Data & Deployment: Explain schema design, caching, and hosting setup.',
        ],
        engineeringDecisions: [
          'Trade-off 01: Explain why you chose a specific data structure, protocol, or framework over alternatives.',
          'Trade-off 02: Describe edge cases, performance profiling, or accessibility improvements implemented.',
        ],
        outcomeAndLearnings:
          'Document verified results, technical lessons learned, and what you would evolve in the next iteration.',
      },
      links: {
        githubUrl: '',
        liveUrl: '',
      },
      isTemplate: true,
    },
    {
      id: 'project-case-02',
      indexLabel: '02',
      title: 'Featured Project Case Study 02',
      category: 'Developer Tooling / AI / Backend',
      timeframe: 'YYYY (Template)',
      featuredSpan: 'standard',
      tagline:
        'Template tagline: Highlight the system mechanism, algorithm, or developer workflow behind this build.',
      summary:
        'Secondary case study slot ideal for CLI tools, API services, compilers, or applied machine learning pipelines.',
      techStack: ['Python', 'FastAPI', 'Docker', 'Redis'],
      caseStudy: {
        overview:
          'Provide a concise summary of the tool or service and the problem domain it targets.',
        problemStatement:
          'Articulate the technical challenge—such as latency, data normalization, or developer ergonomics.',
        architecture: [
          'Core Engine: Outline parsing, inference, or processing stages.',
          'Interface & Integration: Describe CLI flags, SDK surface, or API contracts.',
        ],
        engineeringDecisions: [
          'Key Choice 01: Detail concurrency, memory, or error-handling guarantees.',
          'Key Choice 02: Explain automated testing or benchmarking practices used.',
        ],
        outcomeAndLearnings:
          'Summarize what shipped, what benchmarks or tests confirmed, and your biggest engineering takeaway.',
      },
      links: {
        githubUrl: '',
        liveUrl: '',
      },
      isTemplate: true,
    },
    {
      id: 'project-case-03',
      indexLabel: '03',
      title: 'Featured Project Case Study 03',
      category: 'Interactive Computing / Full-Stack',
      timeframe: 'YYYY (Template)',
      featuredSpan: 'standard',
      tagline:
        'Template tagline: Describe the user interaction, real-time behavior, or core engineering craft.',
      summary:
        'Third featured case study slot ready for a real-time web app, graphics experiment, or collaborative platform.',
      techStack: ['React', 'TypeScript', 'Three.js', 'Tailwind CSS'],
      caseStudy: {
        overview:
          'Explain the creative and engineering goals behind this build.',
        problemStatement:
          'Identify the rendering, state synchronization, or UX challenge solved.',
        architecture: [
          'Rendering Pipeline: Note animation loops, canvas/DOM boundaries, or data syncing.',
          'Component Structure: Describe modular separation and accessibility support.',
        ],
        engineeringDecisions: [
          'Key Choice 01: Explain optimization steps that kept interactions smooth.',
          'Key Choice 02: Document how responsive layout and keyboard navigation were structured.',
        ],
        outcomeAndLearnings:
          'Share key takeaways from building and testing the interface end to end.',
      },
      links: {
        githubUrl: '',
        liveUrl: '',
      },
      isTemplate: true,
    },
  ],

  skillDomains: [
    {
      id: 'languages',
      label: 'Languages',
      description: 'Core programming languages used across coursework, algorithms, and production projects (customize with your stack).',
      items: [
        { name: 'Language Slot 01 (e.g., TypeScript)', context: 'Web applications & typed architectures', isTemplate: true },
        { name: 'Language Slot 02 (e.g., Python)', context: 'Scripting, backend services & ML prototyping', isTemplate: true },
        { name: 'Language Slot 03 (e.g., C / C++)', context: 'Systems coursework & algorithmic problem solving', isTemplate: true },
        { name: 'Language Slot 04 (e.g., Java / Go)', context: 'Object-oriented design & concurrent services', isTemplate: true },
      ],
    },
    {
      id: 'frontend',
      label: 'Frontend & Graphics',
      description: 'Interface engineering, responsive layout architecture, motion systems, and interactive web graphics.',
      items: [
        { name: 'Frontend Slot 01 (e.g., React)', context: 'Component architecture & state hooks', isTemplate: true },
        { name: 'Frontend Slot 02 (e.g., Next.js / Vite)', context: 'Modern build tooling & routing', isTemplate: true },
        { name: 'Frontend Slot 03 (e.g., Tailwind CSS)', context: 'Design systems & responsive tokens', isTemplate: true },
        { name: 'Frontend Slot 04 (e.g., Three.js / Motion)', context: 'Subtle 3D scenes & accessible animation', isTemplate: true },
      ],
    },
    {
      id: 'backend',
      label: 'Backend & Data',
      description: 'Server APIs, relational/non-relational modeling, authentication patterns, and system reliability.',
      items: [
        { name: 'Backend Slot 01 (e.g., Node.js / Express)', context: 'REST APIs & middleware pipelines', isTemplate: true },
        { name: 'Backend Slot 02 (e.g., PostgreSQL / SQL)', context: 'Relational modeling & query indexing', isTemplate: true },
        { name: 'Backend Slot 03 (e.g., MongoDB / Redis)', context: 'Document storage & caching layers', isTemplate: true },
        { name: 'Backend Slot 04 (e.g., GraphQL / WebSockets)', context: 'Real-time transport & typed contracts', isTemplate: true },
      ],
    },
    {
      id: 'tooling',
      label: 'DevOps & Tooling',
      description: 'Version control, containerization, CI/CD workflows, and cloud deployment tooling.',
      items: [
        { name: 'Tooling Slot 01 (e.g., Git & GitHub)', context: 'Branch workflows, PR reviews & actions', isTemplate: true },
        { name: 'Tooling Slot 02 (e.g., Vercel)', context: 'Automated preview & production deployments', isTemplate: true },
        { name: 'Tooling Slot 03 (e.g., Docker)', context: 'Reproducible local & server containers', isTemplate: true },
        { name: 'Tooling Slot 04 (e.g., Linux & Shell)', context: 'CLI automation & environment diagnostics', isTemplate: true },
      ],
    },
  ],

  achievements: [
    {
      id: 'ach-01',
      kind: 'Hackathon',
      title: 'Hackathon Entry Title (Template)',
      issuer: 'Event / Organizer Name',
      date: 'Month YYYY',
      description:
        'Describe the challenge track, what your team built within the sprint, and your specific technical contribution.',
      isTemplate: true,
    },
    {
      id: 'ach-02',
      kind: 'Certificate',
      title: 'Technical Certification Title (Template)',
      issuer: 'Issuing Organization / Platform',
      date: 'Month YYYY',
      description:
        'Document verified coursework or certification focus areas and include an optional credential verification link.',
      isTemplate: true,
    },
    {
      id: 'ach-03',
      kind: 'Achievement',
      title: 'Academic or Engineering Recognition (Template)',
      issuer: 'Institution / Competition Name',
      date: 'Month YYYY',
      description:
        'Reserve this slot for honors, scholarships, coding competition rankings, or open-source recognition.',
      isTemplate: true,
    },
  ],

  contact: {
    headline: 'Let us build something thoughtful.',
    lead: 'Update these static contact channels in the portfolio data file so recruiters, fellow engineers, and collaborators can reach you directly.',
    channels: [
      {
        id: 'email',
        label: 'Direct Email',
        value: 'your.email@example.com',
        href: 'mailto:your.email@example.com',
        actionType: 'copy-and-mailto',
        isTemplate: true,
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'github.com/your-username',
        href: '',
        actionType: 'external',
        isTemplate: true,
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'linkedin.com/in/your-profile',
        href: '',
        actionType: 'external',
        isTemplate: true,
      },
      {
        id: 'resume',
        label: 'Resume / CV',
        value: 'Add link to hosted PDF',
        href: '',
        actionType: 'external',
        isTemplate: true,
      },
    ],
  },
};
