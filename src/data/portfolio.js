export const personal = {
  name: 'V Karthik',
  role: 'Full Stack Developer & Freelancer',
  avatar: '/Myimage.jpg',
  tagline: 'Full Stack Developer with 1.5+ years of freelance & client project experience, now seeking a full-time role to build impactful products.',
  email: 'karthikvenkatesh7258@gmail.com',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  resumeUrl: '#resume',
  calendly: import.meta.env.VITE_CALENDLY_URL || 'https://calendly.com',
  available: true,
  status: 'Open to Full-Time Roles',
  experience: '1.5+',
  projectsDelivered: '12+',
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
  languages: [
    { name: 'JavaScript', level: 92, since: '2022' },
    { name: 'TypeScript', level: 85, since: '2023' },
    { name: 'Java', level: 88, since: '2021' },
    { name: 'Python', level: 75, since: '2023' },
    { name: 'PHP', level: 80, since: '2022' },
    { name: 'HTML5', level: 95, since: '2020' },
    { name: 'CSS3', level: 93, since: '2020' },
    { name: 'SQL', level: 90, since: '2021' },
  ],
  frontend: [
    { name: 'React.js', level: 92, since: '2022' },
    { name: 'Next.js', level: 88, since: '2023' },
    { name: 'React Native', level: 85, since: '2024' },
    { name: 'Tailwind CSS', level: 95, since: '2022' },
    { name: 'Bootstrap', level: 80, since: '2021' },
    { name: 'Redux', level: 82, since: '2023' },
  ],
  backend: [
    { name: 'Node.js', level: 90, since: '2022' },
    { name: 'Express.js', level: 88, since: '2022' },
    { name: 'Spring Boot', level: 85, since: '2021' },
    { name: 'Hibernate', level: 82, since: '2021' },
    { name: 'Laravel', level: 86, since: '2023' },
    { name: 'REST APIs', level: 92, since: '2022' },
  ],
  database: [
    { name: 'MySQL', level: 88, since: '2021' },
    { name: 'PostgreSQL', level: 90, since: '2022' },
  ],
  devops: [
    { name: 'Git', level: 92, since: '2021' },
    { name: 'Linux', level: 82, since: '2022' },
    { name: 'VS Code', level: 95, since: '2020' },
    { name: 'IntelliJ IDEA', level: 85, since: '2021' },
    { name: 'Postman', level: 90, since: '2022' },
  ],
};

export const projects = [
  {
    id: 'sampriti-botanicals',
    title: 'Sampriti Botanicals',
    subtitle: 'E-Commerce · International botanical brand platform',
    category: 'saas',
    description:
      'Full-stack international e-commerce platform for a premium botanical and wellness brand with product discovery, cart, checkout, PayPal payments, and custom admin dashboard.',
    tech: ['Next.js', 'Node.js', 'Express.js', 'MySQL', 'PayPal'],
    features: [
      'Product catalogue & category browsing',
      'Shopping cart & wishlist',
      'Customer accounts & checkout',
      'PayPal payment integration',
      'Custom admin dashboard',
      'Brand content sections (The House, Provenance, Archive)',
    ],
    image: '/sampriti.png',
    github: null,
    demo: 'https://sampritibotanicals.com/',
    idea:
      'A premium botanical brand needed a complete e-commerce platform that could handle international customers, product catalogues, and brand storytelling.',
    think:
      'Built a custom e-commerce solution rather than using Shopify or WooCommerce to give full control over the brand experience. Chose Next.js for SEO and performance.',
    design:
      'Brand-first design approach with dedicated sections for The House (brand story), Provenance (botanical sourcing), The Archive (botanical knowledge).',
    engineer:
      'Next.js frontend with Node.js + Express.js backend and MySQL database. REST API architecture. Implemented customer authentication, admin dashboard, PayPal payment integration.',
    ship:
      'Delivered a complete international e-commerce platform with product catalogue, shopping cart, wishlist, customer accounts, checkout, PayPal payments, and admin dashboard. Currently live.',
  },
  {
    id: 'vp-enterprises',
    title: 'VP Enterprises',
    subtitle: 'Web App · Photo gallery & order management system',
    category: 'enterprise',
    description:
      'Full-stack Laravel web application for a photo frame and album business with frame ordering, album requests, photo contests, and custom admin panel.',
    tech: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'Alpine.js', 'Vite'],
    features: [
      'Frame ordering system',
      'Album request management',
      'Photo contests with auto-ranking',
      'Promotional banners',
      'Reviews & comments',
      'Custom admin panel (100% custom)',
    ],
    image: '/vpenterprisses.png',
    github: null,
    demo: 'https://vpenterprisess.com/',
    idea:
      'VP Enterprises needed a digital platform for their photo frame and album business with guest-friendly design.',
    think:
      'Built a custom Laravel application with guest-friendly design. Chose WhatsApp as the order submission method to match the client\'s existing business flow.',
    design:
      'Clean, functional design with Tailwind CSS and Alpine.js. Real-time frame preview with zoom/rotate controls. Live price calculation for album requests.',
    engineer:
      'Laravel 13.22.0 with PHP 8.3.30 backend. MySQL database with 20+ tables. Blade templates with Alpine.js. Built 100% custom admin panel.',
    ship:
      'Delivered a complete business platform with frame ordering, album requests, photo contests with automatic ranking and certificate generation. Currently live.',
  },
  {
    id: 'school-saas',
    title: 'School Management SaaS',
    subtitle: 'Enterprise · Education platform',
    category: 'enterprise',
    description:
      'Full-stack school management with admin dashboards, RBAC, attendance, and marks management.',
    tech: ['React.js', 'Node.js', 'PostgreSQL'],
    features: [
      'Admin dashboards',
      'Teacher/student management',
      'Attendance tracking',
      'Marks management',
      'RBAC with 4 user roles',
    ],
    image: '/school-mng.png',
    github: null,
    demo: 'https://karthik-school-mng-sys.vercel.app/',
    idea:
      'Schools need a centralized system to manage students, teachers, attendance, and grades.',
    think:
      'Decided to build a modular system with role-based access control. Each module could be developed and deployed independently.',
    design:
      'Dashboard-focused design with clear data visualization. Admin, teacher, and student views with appropriate permissions.',
    engineer:
      'React frontend with Node.js backend and PostgreSQL database. Implemented RBAC with four user roles: admin, teacher, student, parent.',
    ship:
      'Delivered a complete school management system with admin dashboards, teacher/student management, attendance tracking, and marks management. Currently live.',
  },
  {
    id: 'ai-resume',
    title: 'AI Resume Builder',
    subtitle: 'SaaS · AI-powered career platform',
    category: 'saas',
    description:
      'AI-powered resume generation with secure auth, payments, and dynamic templates for modern job seekers.',
    tech: ['React.js', 'Node.js', 'MySQL', 'Stripe', 'OpenAI API'],
    features: [
      'AI-powered resume generation',
      '15+ professional templates',
      'Secure authentication',
      'Stripe payment integration',
      'Dynamic template rendering',
    ],
    image: '/airesume.png',
    github: null,
    demo: 'https://airesume.codespidey.com/',
    idea:
      'Job seekers spend hours formatting resumes across different templates. The goal was to build an AI-powered tool that automates formatting.',
    think:
      'Chose hybrid approach — AI generates structure, user controls content. Best balance of automation and personal control.',
    design:
      'Clean, professional aesthetic with mobile-first responsive design. Minimal steps to completion with clear visual hierarchy.',
    engineer:
      'React frontend, Node.js backend, MySQL database. Integrated OpenAI API for AI-powered content generation and Stripe for payment processing.',
    ship:
      'Delivered a working SaaS platform with AI resume generation, 15+ templates, secure authentication, and payment integration.',
  },
  {
    id: 'fuel-order',
    title: 'Petrol & Diesel Ordering',
    subtitle: 'Enterprise · Fuel logistics',
    category: 'enterprise',
    description:
      'Fuel ordering system with role-based access, payment management, and comprehensive admin dashboard.',
    tech: ['Spring Boot', 'Hibernate', 'JSP', 'MySQL'],
    features: [
      'Fuel ordering workflow',
      'Role-based access control',
      'Payment management',
      'Admin dashboard',
      'Order tracking',
    ],
    image: '/projects/fuel.svg',
    github: null,
    demo: null,
    idea:
      'Fuel distribution companies need an efficient way to manage orders, track deliveries, and handle payments.',
    think:
      'Built a Java-based enterprise solution using Spring Boot for the backend. Chose JSP for server-side rendering.',
    design:
      'Functional enterprise design focused on data entry efficiency. Clear forms, tables, and status indicators.',
    engineer:
      'Spring Boot backend with Hibernate ORM. JSP templates for the frontend. MySQL database with optimized queries.',
    ship:
      'Delivered a complete fuel ordering system with role-based access, payment management, and admin dashboard.',
  },
  {
    id: 'dpc-ride',
    title: 'DPC Ride Sharing',
    subtitle: 'Mobile · Real-time mobility',
    category: 'mobile',
    description:
      'Ride booking app with GPS tracking, payment APIs, and real-time ride status updates.',
    tech: ['React Native', 'Node.js', 'PostgreSQL'],
    features: [
      'Ride booking',
      'GPS tracking',
      'Payment APIs',
      'Real-time status updates',
    ],
    image: '/Dpc-live.mp4',
    github: null,
    demo: null,
    idea:
      'Build a ride-sharing platform that connects riders with drivers in real-time with GPS tracking and payment processing.',
    think:
      'Chose React Native for cross-platform mobile development. Node.js backend for real-time capabilities.',
    design:
      'Mobile-first design with intuitive ride booking flow. Real-time map integration with driver tracking.',
    engineer:
      'React Native mobile app with Node.js backend. Implemented GPS tracking, real-time ride status, and payment API integration.',
    ship:
      'Delivered a working ride-sharing app with GPS tracking, payment APIs, and real-time status updates.',
  },
];

export const experience = [
  {
    id: 'scaling',
    role: 'Scaling as Full Stack Developer',
    company: 'Freelance & Personal Projects',
    period: '2025',
    highlights: [
      'Building AI-powered products and enterprise-grade architectures',
      'Polishing UX with advanced animations and interactive experiences',
      'Expanding into full product lifecycle — design, development, deployment',
    ],
  },
  {
    id: 'dpc-intern',
    role: 'Full Stack Development Intern',
    company: 'DPC Ride Sharing',
    period: '2025',
    highlights: [
      'Built full stack REST APIs for ride booking and user management',
      'Designed PostgreSQL schemas and backend services for real-time ride data',
      'Developed frontend integrations with GPS tracking and live status',
      'Collaborated on performance tuning, code reviews, and agile delivery',
    ],
  },
  {
    id: 'saas-builder',
    role: 'SaaS Product Builder',
    company: 'Independent Projects',
    period: '2025',
    highlights: [
      'Shipped School Management SaaS — admin dashboards, RBAC, attendance & marks',
      'Built AI Resume Builder — OpenAI integration, Stripe payments, 15+ templates',
      'Full stack development from database design to deployment',
    ],
  },
  {
    id: 'foundations',
    role: 'Full Stack Foundations',
    company: 'Self-Learning',
    period: '2024',
    highlights: [
      'Learned React, Node.js, and database design end-to-end',
      'Built first projects — portfolio sites and REST APIs',
      'Mastered MySQL, PostgreSQL, and Express.js fundamentals',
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
