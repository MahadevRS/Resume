export interface Project {
  name: string;
  points: string[];
  tags?: string[];
}

export interface TimelineEntry {
  title: string;
  organisation: string;
  /** Used in the career path tile. */
  shortName: string;
  /** Display text, e.g. "May 2026". */
  start: string;
  end: string;
  summary?: string;
  projects?: Project[];
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export const profile = {
  name: 'Mahadev R Saravad',
  role: 'SDE II · Full Stack Developer',
  pitch: 'I build secure identity and full stack web platforms.',
  summary:
    'Full stack developer working end to end with ASP.NET Core, React and SQL databases. My recent work covers identity and access management, single sign-on and cloud load testing. Before that I built enterprise, healthcare, HR and mobile products.',
  description:
    'Resume of Mahadev R Saravad, SDE II and full stack developer working with ASP.NET Core, React, TypeScript and AWS.',
};

export const focus = ['Identity & access management', 'Single sign-on', 'Cloud load testing'];

export const coreStack = ['ASP.NET Core', 'C#', 'React', 'TypeScript', 'Node.js', 'SQL Server', 'AWS', 'Material UI', 'REST APIs'];

export const links = [
  { label: 'Email', text: 'mahadevrsaravad@gmail.com', href: 'mailto:mahadevrsaravad@gmail.com' },
  { label: 'LinkedIn', text: 'linkedin.com/in/MahadevRS', href: 'https://www.linkedin.com/in/MahadevRS' },
  { label: 'GitHub', text: 'github.com/MahadevRS', href: 'https://github.com/MahadevRS' },
];

// This site is public. Describe employer work generically: no client names,
// internal product names, ticket IDs, security findings or unreleased work.
export const experience: TimelineEntry[] = [
  {
    title: 'SDE II',
    organisation: 'Surya Fintech',
    shortName: 'Surya',
    start: 'May 2026',
    end: 'Present',
    projects: [
      {
        name: 'Identity & access management platform',
        points: [
          'Implemented SAML single sign-on and single logout, with clear error handling for failed sign-ins.',
          'Added concurrent-session limits with real-time alerts when a session is invalidated.',
          'Built LDAP user search and user status synchronization.',
          'Delivered role-group management across APIs and UI, including admin-activity and user-population reports.',
          'Extended the user lifecycle with invitation cancellation, configurable maker-checker approval, and an all-users view with export.',
          'Added per-application licence validity, from the database and API through to the admin screens.',
          'Built a background worker that moves notifications into history storage.',
        ],
        tags: ['ASP.NET Core', 'C#', 'React', 'TypeScript', 'SAML', 'LDAP'],
      },
      {
        name: 'Cloud load-testing platform',
        points: [
          'Wrote load tests that simulate real user journeys, with on-demand pipelines for several environments.',
          'Created CloudWatch dashboards and per-run HTML reports with pass/fail verdicts.',
          'Added opt-in smoke load tests for pull-request environments.',
        ],
        tags: ['Artillery', 'Node.js', 'AWS Fargate', 'CloudWatch', 'S3', 'Bitbucket Pipelines'],
      },
    ],
  },
  {
    title: 'Senior Software Engineer',
    organisation: 'Softserve Global, Bangalore',
    shortName: 'Softserve',
    start: 'May 2023',
    end: 'Apr 2026',
    projects: [
      {
        name: 'Operations Workbench',
        points: [
          'Developed budgeting and forecasting modules for enterprise project planning and financial analysis.',
          'Centralized budgeting, forecasting and resource planning, giving projects clearer financial visibility.',
          'Built layered REST APIs with JWT-based authentication.',
          'Improved performance and stability through debugging, refactoring and better deployment workflows.',
        ],
        tags: ['ASP.NET Core', 'React', 'SQL Server', 'Material UI', 'IIS', 'Nginx'],
      },
      {
        name: 'Guardian (healthcare)',
        points: [
          'Developed patient demographics, family history and clinical documentation modules.',
          'Brought SSRS, Power BI and Excel reports into one reporting interface.',
          'Built reusable, responsive form components and improved search and navigation.',
        ],
        tags: ['ASP.NET Core', 'React', 'SQL Server'],
      },
      {
        name: 'PeopleXP (HRMS)',
        points: [
          'Implemented onboarding, core HR, timesheet and asset management modules.',
          'Built backend services for employee data, attendance and performance tracking.',
          'Improved authentication and session handling with modular microservice patterns.',
          'Supported migration from legacy HR systems to MERN-based microservices.',
        ],
        tags: ['MongoDB', 'Express.js', 'React', 'Node.js', 'PM2', 'Nginx'],
      },
      {
        name: 'Paatashala (mobile app)',
        points: [
          'Built APIs for attendance, communication, academic reports and GPS tracking.',
          'Developed the cross-platform app with push notifications, QR/barcode scanning, geolocation and camera features.',
          'Delivered production builds for the Play Store and App Store.',
        ],
        tags: ['ASP.NET Core', 'SQL Server', 'Angular', 'Ionic', 'Capacitor'],
      },
    ],
  },
  {
    title: 'Senior Engineer',
    organisation: 'Larsen & Toubro Limited, Construction',
    shortName: 'L&T',
    start: 'Aug 2021',
    end: 'Apr 2023',
    projects: [
      {
        name: 'Government Medical College & Hospital, Odisha',
        points: [
          'Handled client and subcontractor billing, work orders and invoicing.',
          'Tracked project costs and coordinated with teams to maintain schedule and budget.',
        ],
      },
    ],
  },
];

export const education: TimelineEntry[] = [
  {
    title: 'B.Tech in Civil Engineering',
    organisation: 'National Institute of Technology Karnataka (NITK), Surathkal',
    shortName: 'NITK',
    start: 'Jul 2017',
    end: 'May 2021',
    summary: 'CGPA: 8.72 / 10',
  },
];

export const skills: SkillGroup[] = [
  { name: 'Languages', items: ['C#', 'TypeScript', 'JavaScript', 'Java'] },
  { name: 'Frontend', items: ['React', 'Angular', 'Material UI', 'HTML5', 'CSS3'] },
  { name: 'Backend', items: ['ASP.NET Core', 'Node.js', 'Express.js', 'REST APIs'] },
  { name: 'Identity', items: ['SAML / SSO', 'LDAP', 'JWT'] },
  { name: 'Databases', items: ['SQL Server', 'MongoDB'] },
  { name: 'Cloud & testing', items: ['AWS Fargate', 'CloudWatch', 'S3', 'Artillery', 'CI/CD pipelines'] },
  { name: 'Tools', items: ['Git', 'Postman', 'Swagger', 'IIS', 'Nginx', 'PM2', 'Linux', 'Windows'] },
];
