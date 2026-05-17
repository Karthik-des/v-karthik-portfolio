export const personal = {
  name: 'V Karthik',
  role: 'Full Stack Developer',
  avatar: '/Myimage.jpg',
  tagline: 'Building scalable digital products & immersive experiences',
  email: 'karthikvenkatesh7258@gmail.com',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  resumeUrl: '#resume',
  calendly: import.meta.env.VITE_CALENDLY_URL || 'https://calendly.com',
  available: true,
};

export const stats = [
  { label: 'Years Learning', value: 3, suffix: '+' },
  { label: 'Projects Completed', value: 12, suffix: '+' },
  { label: 'Technologies', value: 25, suffix: '+' },
];

export const techStack = [
  'React.js',
  'Node.js',
  'Spring Boot',
  'PostgreSQL',
  'TypeScript',
  'Three.js',
  'Tailwind',
  'AWS',
];

export const skills = {
  frontend: [
    { name: 'React.js', level: 92 },
    { name: 'Tailwind CSS', level: 95 },
    { name: 'JavaScript', level: 90 },
    { name: 'React Native', level: 85 },
    { name: 'Bootstrap', level: 80 },
  ],
  backend: [
    { name: 'Node.js', level: 90 },
    { name: 'Express.js', level: 88 },
    { name: 'Spring Boot', level: 85 },
    { name: 'Hibernate', level: 82 },
  ],
  database: [
    { name: 'MySQL', level: 88 },
    { name: 'PostgreSQL', level: 90 },
  ],
  tools: [
    { name: 'GitHub', level: 92 },
    { name: 'VS Code', level: 95 },
    { name: 'IntelliJ', level: 85 },
    { name: 'Eclipse', level: 78 },
  ],
};

export const projects = [
  {
    id: 'ai-resume',
    title: 'AI Resume Builder',
    subtitle: 'SaaS · AI-powered career platform',
    description:
      'AI-powered resume generation with secure auth, payments, and dynamic templates for modern job seekers.',
    tech: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MySQL'],
    features: [
      'AI-powered resume generation',
      'Secure authentication',
      'Payment integration',
      'Responsive modern UI',
      'Dynamic templates',
    ],
    metrics: { users: '2K+', uptime: '99.9%', templates: '15+' },
    gradient: 'from-blue-500/20 via-violet-500/20 to-fuchsia-500/20',
    accent: '#60a5fa',
    github: 'https://github.com',
    image: '/projects/resume.jpg',
  },
  {
    id: 'school-saas',
    title: 'School Management SaaS',
    subtitle: 'Enterprise · Education platform',
    description:
      'Full-stack school management with admin dashboards, RBAC, attendance, and marks management.',
    tech: ['React.js', 'Node.js', 'PostgreSQL'],
    features: [
      'Admin dashboards',
      'Teacher/student management',
      'Attendance tracking',
      'Marks management',
      'RBAC authentication',
    ],
    metrics: { modules: '8+', roles: '4', schools: '5+' },
    gradient: 'from-emerald-500/20 via-cyan-500/20 to-blue-500/20',
    accent: '#34d399',
    github: 'https://github.com',
    image: '/projects/school.jpg',
  },
  {
    id: 'fuel-order',
    title: 'Petrol & Diesel Ordering',
    subtitle: 'Enterprise · Fuel logistics',
    description:
      'Fuel ordering system with role-based access, payment management, and comprehensive admin dashboard.',
    tech: ['Spring Boot', 'Hibernate', 'JSP', 'MySQL'],
    features: [
      'Fuel ordering workflow',
      'Role-based access control',
      'Payment management',
      'Admin dashboard',
    ],
    metrics: { orders: '10K+', vendors: '20+', regions: '3' },
    gradient: 'from-amber-500/20 via-orange-500/20 to-red-500/20',
    accent: '#fbbf24',
    github: 'https://github.com',
    image: '/projects/fuel.jpg',
  },
  {
    id: 'dpc-ride',
    title: 'DPC Ride Sharing',
    subtitle: 'Mobile · Real-time mobility',
    description:
      'Ride booking app with GPS tracking, payment APIs, and real-time ride status updates.',
    tech: ['React Native', 'Node.js', 'PostgreSQL'],
    features: [
      'Ride booking',
      'GPS tracking',
      'Payment APIs',
      'Real-time status',
    ],
    metrics: { rides: '5K+', rating: '4.8', cities: '2' },
    gradient: 'from-violet-500/20 via-purple-500/20 to-pink-500/20',
    accent: '#a78bfa',
    github: 'https://github.com',
    image: '/projects/ride.jpg',
  },
];

export const experience = [
  {
    id: 'dpc-intern',
    role: 'Full Stack Development Intern',
    company: 'DPC Ride Sharing',
    period: '2024 — Present',
    highlights: [
      'Built full stack REST APIs for ride booking and user management',
      'Designed PostgreSQL schemas and backend services for real-time ride data',
      'Developed frontend integrations with GPS tracking and live status',
      'Collaborated on performance tuning, code reviews, and agile delivery',
      'Worked across the stack with cross-functional product teams',
    ],
  },
];

export const certifications = [
  {
    title: 'Java Full Stack Web Development',
    issuer: 'Professional Certification',
    badge: 'fullstack',
  },
  {
    title: 'Front-End Developer',
    issuer: 'Professional Certification',
    badge: 'frontend',
  },
  {
    title: 'HTML & CSS',
    issuer: 'Professional Certification',
    badge: 'web',
  },
  {
    title: 'Cloud Computing',
    issuer: 'NPTEL — Silver Medal',
    badge: 'cloud',
  },
];

export const navLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certs', label: 'Certs' },
  { id: 'contact', label: 'Contact' },
];

export const commandItems = [
  { id: 'hero', label: 'Go to Home', shortcut: 'H' },
  { id: 'about', label: 'Go to About', shortcut: 'A' },
  { id: 'skills', label: 'Go to Skills', shortcut: 'S' },
  { id: 'projects', label: 'Go to Projects', shortcut: 'P' },
  { id: 'experience', label: 'Go to Experience', shortcut: 'E' },
  { id: 'contact', label: 'Go to Contact', shortcut: 'C' },
  { id: 'resume', label: 'Download Resume', action: 'resume' },
  { id: 'theme', label: 'Toggle Theme', action: 'theme' },
];
