export type Role = {
  company: string;
  role: string;
  dates: string;
  logo?: string;
  summary: string;
  tags: string[];
  highlights: string[];
};

export const roles: Role[] = [
  {
    company: 'MapLarge',
    role: 'Senior Software Architect',
    dates: '2026 — Present',
    summary:
      'Architecture, system design, and hands-on development on an established product codebase.',
    tags: ['Architecture', 'System Design', 'Integrations', 'AI-Assisted Development'],
    highlights: [
      'Architecture and system design, application and integration development, code reviews, testing, deployment support, and coordination across teams.',
      'Use AI coding agents as part of the day-to-day development workflow while implementing and iterating on software changes.',
    ],
  },
  {
    company: 'Configit, Inc.',
    role: 'Principal Software Consultant',
    dates: '2023 — 2026',
    logo: '/configit.jpg',
    summary:
      'Led customer-facing implementation work, architecture decisions, integration strategy, and complex technical problem solving across enterprise configuration solutions.',
    tags: ['Architecture', 'Enterprise SaaS', 'Integrations', 'Performance'],
    highlights: [
      'Led implementation of enterprise configuration platforms for complex customer environments.',
      'Designed scalable architecture for customer-specific solutions involving business rules, integrations, and data-heavy workflows.',
      'Collaborated with global teams, customers, architects, and stakeholders to translate requirements into maintainable technical direction.',
      'Debugged complex system issues across full-stack environments, including backend logic, SQL, integrations, and frontend workflows.',
      'Improved reliability, maintainability, and performance of production systems through focused refactoring and architectural improvements.',
      'Contributed to CI/CD standards, GitHub Actions rollout, SonarCloud scans, test coverage visibility, license checks, and third-party notice automation.',
    ],
  },
  {
    company: 'Configit, Inc.',
    role: 'Senior Software Consultant',
    dates: '2019 — 2023',
    logo: '/configit.jpg',
    summary:
      'Built and delivered enterprise SaaS solutions while contributing to integrations, architecture discussions, delivery processes, and production support.',
    tags: ['C#', '.NET', 'SQL', 'CI/CD'],
    highlights: [
      'Built full-stack features for enterprise SaaS platforms using C#, .NET, SQL, and modern frontend technologies.',
      'Designed and implemented integrations with customer systems and external enterprise platforms.',
      'Maintained CI/CD pipelines and deployment automation for the delivery organization.',
      'Participated in architecture, design, and code review discussions to improve quality and consistency across solutions.',
      'Supported customer-facing delivery work by troubleshooting production issues and translating business needs into software changes.',
    ],
  },
  {
    company: 'Configit, Inc.',
    role: 'Software Engineer',
    dates: '2016 — 2019',
    logo: '/configit.jpg',
    summary:
      'Developed enterprise software components and built a strong foundation in full-stack development, SQL-backed business logic, and customer implementation work.',
    tags: ['C#', 'SQL', 'Enterprise Software', 'Support'],
    highlights: [
      'Developed enterprise software components using C# and SQL within large customer implementation projects.',
      'Delivered new features and system enhancements while maintaining reliability of existing production systems.',
      'Assisted with troubleshooting and resolving issues reported by customers and internal teams.',
      'Contributed to collaborative development practices including testing, code reviews, and technical documentation.',
    ],
  },
  {
    company: 'Universal Avionics Systems, Corp.',
    role: 'Software Engineer',
    dates: '2013 — 2016',
    logo: '/universal-avionics-logo.png',
    summary:
      'Built software for high-reliability avionics testing environments where quality, verification, repeatability, and diagnostic precision mattered.',
    tags: ['Testing Tools', 'Diagnostics', 'Reliability', 'Automation'],
    highlights: [
      'Developed automated testing software used to validate avionics hardware functionality.',
      'Maintained and enhanced shared testing libraries used across multiple avionics validation systems.',
      'Built diagnostic tools that improved reliability of automated testing processes.',
      'Worked within a high-reliability engineering environment requiring strict quality and verification standards.',
    ],
  },
  {
    company: 'Windham Brannon, P.C.',
    role: 'Internal Developer Intern',
    dates: '2012',
    logo: '/windham_brannon_logo.jpg',
    summary:
      'Created internal web tools and reporting automation that supported operational workflows and SQL-based financial reporting.',
    tags: ['Internal Tools', 'SQL Reports', 'Automation', 'Web Apps'],
    highlights: [
      'Developed and maintained internal web tools that supported daily operations across the firm.',
      'Contributed to Intraweb, an internal system providing employee information and operational functionality.',
      'Built an automated reporting tool that generated SQL-based financial reports and distributed them to clients via email.',
      'Assisted with maintenance and improvements to internal business systems.',
    ],
  },
];
