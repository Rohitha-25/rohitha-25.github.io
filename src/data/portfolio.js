export const personal = {
  name:      'Rohitha Ponnapalli',
  initials:  'Rohitha Ponnapalli',
  role:      'Software Engineer | AI & Identity Security',
  tagline:   'Engineering what\'s next.',
  bio: [
    'I\'m a Software Engineer experienced in building full-stack applications, REST APIs, and AI-powered systems using Java, Spring Boot, React.js, Python, and relational databases. My work spans backend development, secure authentication and authorization, cloud deployment, and AI-integrated systems, including RAG pipelines and agentic AI workflows.',
    'I\'m particularly interested in the intersection of AI and identity security. Through hands-on projects, I\'ve explored OAuth 2.0/OIDC, Okta and Auth0 integrations, privileged access management, LLM integration, and multi-agent systems. I enjoy learning by building, experimenting with new technologies, and turning ideas into practical solutions.',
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
    stack:  ['Java', 'Spring Boot', 'React.js', 'MySQL', 'RESTful APIs', 'AWS', 'Docker'],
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
    color: 'bg-warm-100',
  },
  {
    id:    3,
    name:  'Seek AI — Document Query Application',
    desc: 'A secure full-stack RAG application for querying uploaded documents using natural language. Users authenticate with JWT, upload documents, and receive context-grounded answers through a pipeline powered by Apache Tika, Gemini embeddings, similarity search, and Google Gemini.',
    tags: [
      'Spring Boot',
      'Spring Security',
      'Spring AI',
      'React.js',
      'TypeScript',
      'PostgreSQL',
      'JWT',
      'Apache Tika',
      'Google Gemini',
    ],
    repo:  'https://github.com/Rohitha-25/Seek-AI-Backend',
    color: 'bg-cream-200',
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
    category: 'Programming Languages',
    items: ['Python', 'Java', 'JavaScript', 'TypeScript'],
  },
  {
    category: 'Frameworks & APIs',
    items: [
      'Spring Boot',
      'Spring Security',
      'React.js',
      'Next.js',
      'FastAPI',
      'JPA/Hibernate',
      'RESTful APIs',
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
    category: 'Security & IAM',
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
    category: 'Databases',
    items: [
      'Oracle SQL',
      'MySQL',
      'PostgreSQL',
      'MongoDB',
    ],
  },
  {
    category: 'Cloud & Tools',
    items: [
      'AWS (EC2, S3, Elastic Beanstalk)',
      'Docker',
      'Git',
    ],
  },
]
