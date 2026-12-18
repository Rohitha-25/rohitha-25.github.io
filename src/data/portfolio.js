export const personal = {
  name:      'Rohitha Ponnapalli',
  initials:  'Rohitha Ponnapalli',
  role:      'Okta IAM | Identity Security | AI & Software Engineering',
  tagline:   'Engineering secure applications.',
  bio: [
    'I am an IAM enthusiast with a software engineering background and hands-on experience exploring the Okta platform. My work includes user and group management, OIDC application integration, OAuth 2.0 authentication flows, authorization servers, and identity automation using Okta Workflows.',
    'I am interested in the intersection of identity security and AI, particularly secure authentication, access governance, privileged access management, and AI agent security. I also enjoy building backend applications, REST APIs, and AI-powered systems using Java, Spring Boot, Python, and modern AI frameworks.'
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
    name:  'Okta IAM — Platform Administration & Identity Integration',
    desc:  'A hands-on exploration of the Okta Identity and Access Management platform, covering user and group management, OIDC applications, authentication policies, and authorization servers. Implemented and tested OAuth 2.0/OIDC authentication flows using Postman, and explored Okta Workflows, user-triggered automation, and OAuth connections.',
    tags: [
      'Okta',
      'IAM',
      'OAuth 2.0',
      'OIDC',
      'Authorization Servers',
      'Postman',
      'Okta Workflows',
      'System Log API',
    ],
    repo:  'https://github.com/Rohitha-25/Okta-IAM',
    color: 'bg-olive-100',
  },
  {
    id:    2,
    name:  'Privy — AI-Assisted Privileged Access Monitoring',
    desc:  'An AI-assisted privileged access monitoring system that integrates the Okta System Log API with Python and FastAPI to detect identity and authentication events. Uses LangGraph and Google Gemini to investigate security events and generate actionable recommendations for human review.',
    tags: [
      'Okta System Log API',
      'Python',
      'FastAPI',
      'LangGraph',
      'Google Gemini',
      'REST APIs',
      'Security Monitoring',
    ],
    repo:  'https://github.com/Rohitha-25/Privy',
    color: 'bg-warm-100',
  },
  {
    id:    3,
    name:  'SentinelAI — AI Agent Identity & Security',
    desc: 'A web platform built with Spring Boot and React.js featuring AI agent-based functionalities for performing user-requested tasks. Implements user authentication, JWT-based authorization, and role-based permissions to control access to application resources. Includes document retrieval and audit trail tracking to support information access and monitoring of agent activities.',
    tags: [
      'Spring Boot',
      'Spring Security',
      'Spring AI',
      'React.js',
      'PostgreSQL',
      'JWT',
      'RBAC',
      'RAG Document Retrieval',
      'Audit Trails',
    ],
    repo:  'https://github.com/Rohitha-25/SentinelAI-Backend',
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
    category: 'Okta Platform',
    items: [
      'User & Group Management',
      'OIDC Applications',
      'Application Assignments',
      'Authorization Servers',
      'Okta Workflows',
      'System Log API',
    ],
  },
  {
    category: 'IAM Fundamentals',
    items: [
      'Authentication',
      'Authorization',
      'SSO',
      'MFA',
      'RBAC',
      'ABAC',
      'Identity Lifecycle',
      'Least Privilege',
    ],
  },
  {
    category: 'Auth & Protocols',
    items: [
      'OAuth 2.0',
      'OIDC',
      'JWT',
      'Access Tokens',
      'API Scopes',
      'Client Authentication',
    ],
  },
  {
    category: 'Programming',
    items: ['Python', 'Java', 'Spring Boot', 'React.js', 'FastAPI'],
  },
  {
    category: 'AI, Data & Cloud',
    items: [
      'RAG',
      'LangGraph',
      'Google Gemini',
      'PostgreSQL',
      'MySQL',
      'AWS',
      'Git',
    ],
  },
]