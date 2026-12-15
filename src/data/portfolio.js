export const personal = {
  name:      'Rohitha Ponnapalli',
  initials:  'Rohitha Ponnapalli',
  role:      'Software Engineer | AI & Identity Security',
  tagline:   'Engineering what\'s next.',
  bio: [
    'I\'m a Software Engineer with experience building full-stack applications, REST APIs, and AI-powered systems using Java, Spring Boot, React.js, and Python. My work spans backend development, secure authentication and authorization, cloud deployment, and AI-integrated applications, including RAG pipelines and agentic AI workflows.',
    'I have hands-on experience exploring Identity and Access Management (IAM) through Okta and Auth0, working with OAuth 2.0, OIDC, JWT, MFA, and RBAC. I\'m particularly interested in the intersection of AI and identity security, including AI-agent governance, privileged access management, and secure application development. I enjoy learning by building and turning ideas into practical solutions.',
  ],
  location:  'Hyderabad, India',
  email:     'rohithaponnapalli25@gmail.com',
  photo:     '/photo/ro.jpg',
  socials: {
    LinkedIn: 'https://www.linkedin.com/in/rohithaponnapalli/',
    GitHub:   'https://github.com/Rohitha-25',
    Medium:   'https://medium.com/@rohithaponnapalli',
  },
}

export const experience = [
  {
    id: 1,
    role:     'Developer I - Software Engineering',
    company:  'UST',
    period:   'Mar 2025 — Jul 2025',
    location: 'Trivandrum, India',
    desc: [
      'Co-designed and developed QuickConnect, a full-stack home services platform covering authentication, service discovery, bookings, payments, reviews, and service provider workflows.',
      'Developed responsive React.js interfaces and integrated Spring Boot REST APIs using Axios; implemented SQL-based data management and supported Docker-based deployment on AWS Elastic Beanstalk.',
      'Completed a structured 5-month full-stack engineering training program gaining hands-on experience in Java, Spring Boot, React.js, SQL, REST API development, and cloud deployment.',
    ],
    stack:  ['Java', 'Spring Boot', 'React.js', 'MySQL', 'RESTful APIs', 'Docker', 'AWS'],
  },
]

export const projects = [
  {
    id:    1,
    name:  'A.E.G.I.S. — AI Enterprise Governance & Identity Security',
    desc: 'An Avengers-inspired multi-agent enterprise governance platform that brings specialized AI agents together to secure AI-driven operations. Implements OAuth 2.0/OIDC authentication, JWT-based authorization, RBAC, and least-privilege access, combining RAG-powered enterprise analysis, auditability, and privileged access workflows.',
    tags: [
      'Spring Boot',
      'Spring Security',
      'Spring AI',
      'React.js',
      'PostgreSQL',
      'Auth0',
      'Least Privilege',
      'PAM/JIT',
      'RAG',
      'Google Gemini',
    ],
    repo:  'https://github.com/Rohitha-25/Aegis-Backend',
    color: 'bg-olive-100',
  },
  {
    id:    2,
    name:  'Okta IAM — Hands-on Implementation',
    desc:  'A hands-on exploration of the Okta Identity and Access Management platform, covering user and group management, OIDC applications, authentication policies, and authorization servers. Implemented and tested OAuth 2.0/OIDC authentication flows using Postman, and explored Okta Workflows, user-triggered automation, inline hooks, OAuth connections, and key-based authentication.',
    tags: [
      'Okta',
      'IAM',
      'OAuth 2.0',
      'OIDC',
      'Authorization Servers',
      'Postman',
      'Okta Workflows',
      'Inline Hooks',
      'System Log API',
    ],
    repo:  'https://github.com/Rohitha-25/Okta-IAM',
    color: 'bg-warm-100',
  },
  {
    id:    3,
    name:  'Project P — AI-Assisted Privileged Access Monitoring',
    desc:  'An AI-assisted privileged access monitoring system that integrates the Okta System Log API with Python and FastAPI to detect identity and authentication events. Uses LangGraph and Google Gemini to investigate security events and generate actionable recommendations for human review.',
    tags: [
      'Okta IAM',
      'Python',
      'FastAPI',
      'LangGraph',
      'Google Gemini',
      'REST APIs',
      'Security Monitoring',
    ],
    repo:  'https://github.com/Rohitha-25/Project-P',
    color: 'bg-cream-100',
  },
  {
    id:    4,
    name:  'QuickConnect — Home Services Application',
    desc:  'A full-stack home services platform supporting service discovery, bookings, payments, reviews, and provider management. Implements JWT authentication, role-based authorization, OTP verification, and RESTful APIs for managing users, services, bookings, reviews, and payments.',
    tags: [
      'Spring Boot',
      'Spring Security',
      'JWT',
      'React.js',
      'MySQL',
      'REST APIs',
      'Google Gemini',
    ],
    repo:  'https://github.com/Rohitha-25/QuickConnect-Backend',
    color: 'bg-olive-100',
  },
]

export const skills = [
  {
    category: 'Identity & Security',
    items: [
      'Okta',
      'Auth0',
      'OAuth 2.0',
      'OIDC',
      'JWT',
      'MFA',
      'RBAC',
      'PAM/JIT',
    ],
  },
  {
    category: 'Okta Platform',
    items: [
      'User & Group Management',
      'OIDC Applications',
      'Okta Workflows',
      'System Log API',
    ],
  },
  {
    category: 'AI & Agentic Systems',
    items: [
      'RAG',
      'LangChain',
      'LangGraph',
      'Spring AI',
      'Google Gemini',
      'Embeddings',
      'Semantic Search',
    ],
  },
  {
    category: 'Programming Languages',
    items: ['Python', 'Java', 'JavaScript', 'TypeScript'],
  },
  {
    category: 'Frameworks & APIs',
    items: [
      'Spring',
      'React.js',
      'Next.js',
      'FastAPI',
      'JPA/Hibernate',
      'RESTful APIs',
    ],
  },
  {
    category: 'Databases',
    items: [
      'PostgreSQL',
      'MySQL',
      'Oracle SQL',
      'MongoDB',
    ],
  },
  {
    category: 'Cloud & Tools',
    items: [
      'AWS (EC2, S3, Elastic Beanstalk)',
      'Docker',
      'Git',
      'Postman',
    ],
  },
]
