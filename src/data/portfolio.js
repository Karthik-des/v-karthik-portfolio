export const personal = {
  name: 'V Karthik',
  role: 'Full Stack Developer & Freelancer',
  avatar: '/my_Photo.jpg',
  tagline: 'Full Stack Developer with 1.5+ years of freelance & client project experience, now seeking a full-time role to build impactful products.',
  email: 'karthikvenkatesh7258@gmail.com',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  resumeUrl: '#resume',
  calendly: import.meta.env.VITE_CALENDLY_URL || 'https://calendly.com',
  available: true,
  status: 'Open to Full-Time Roles',
  experience: '1.5+',
  projectsDelivered: '9+',
};

export const stats = [
  { label: 'Years Learning', value: 3, suffix: '+' },
  { label: 'Client Projects Delivered', value: 9, suffix: '+' },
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
    id: 'godavari-pushkaralu',
    title: 'Godavari Pushkaralu',
    subtitle: 'Mobile & Backend · Smart Pilgrim & Crowd Management Platform',
    category: 'mobile',
    description:
      'A mobile app and backend for pilgrims at the Godavari Pushkaralu festival. It helps them find places, navigate crowded areas safely, check crowd density, call emergency SOS, and report missing persons.',
    tech: ['React Native', 'Expo', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL'],
    features: [
      'Live pilgrim map & OSRM routing',
      'Real-time crowd level monitoring (LOW to CLOSED)',
      'One-tap Emergency SOS alerts',
      'Missing persons reporting desk with photo upload',
      'Bilingual support (English & Telugu)',
    ],
    image: '/projects/1.jpeg',
    screenshots: [
      '/projects/1.jpeg',
      '/projects/2.jpeg',
      '/projects/3.jpeg',
      '/projects/4.jpeg',
      '/projects/5.jpeg',
      '/projects/6.jpeg',
      '/projects/7.jpeg',
      '/projects/8.jpeg',
      '/projects/9.jpeg',
      '/projects/10.jpeg',
    ],
    github: null,
    demo: 'https://drive.google.com/file/d/13WgthJULAbyPICy1_YiDffDdTthzzUz9/view?usp=drivesdk',
    idea:
      'Pilgrims visiting the Godavari Pushkaralu festival needed a reliable digital companion to navigate crowded areas safely, find amenities, and report emergencies.',
    think:
      'Built a robust React Native app paired with a scalable Node.js + Express + Prisma backend. Implemented offline-first AsyncStorage caching for weak network zones.',
    design:
      'Mobile-first intuitive interface designed for festivalgoers, featuring quick access to maps, emergency SOS, and missing persons desks.',
    engineer:
      'React Native (Expo SDK 58) with TypeScript frontend. Node.js backend using Prisma ORM with PostgreSQL 17 on Render. Integrated Leaflet maps and OSRM routing.',
    ship:
      'Built and packaged Android APK via Expo EAS Build with comprehensive backend API and database architecture.',
  },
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
    id: 'shorinryu-bukenkan',
    title: 'Shorinryu Bukenkan',
    subtitle: 'Organization · Authentic Okinawan karate & kobudo platform',
    category: 'enterprise',
    description:
      'Comprehensive web platform for Shorinryu Bukenkan Karate-Do and Ryu-Kyu Kobudo of India (World headquarters Okinawa, Japan) featuring masters, achievements, dojos, weapons gallery, and events.',
    tech: ['React.js', 'Tailwind CSS', 'Vite', 'Node.js'],
    features: [
      'Master profiles & history',
      'Achievements & timeline',
      'Dojo location directory',
      'Traditional weapons gallery',
      'Events & seminar management',
    ],
    image: '/project-shorinryu.png',
    github: null,
    demo: 'https://shorinryubukenkan.com/',
    idea:
      'An authentic Okinawan karate organization required a professional digital headquarters to showcase their lineage, dojos, and events.',
    think:
      'Designed an immersive, respectful digital experience highlighting martial arts heritage with fast performance and sleek typography.',
    design:
      'Clean martial arts aesthetic with rich imagery, gold accents, dark mode styling, and easy navigation across historical sections.',
    engineer:
      'React.js and Tailwind CSS with Vite. Fully responsive layout with smooth transitions, interactive galleries, and contact integration.',
    ship:
      'Successfully delivered and deployed live for the Shorinryu Bukenkan organization in India.',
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
    id: 'ai-resume',
    title: 'AI Resume Builder',
    subtitle: 'SaaS · AI-powered career platform',
    category: 'saas',
    description:
      'AI-powered resume generation with ATS scoring, premium templates, real-time content enhancement, and AI interview practice.',
    tech: ['React.js', 'Node.js', 'MySQL', 'Stripe', 'OpenAI API'],
    features: [
      'AI-powered resume generation',
      'ATS scoring system',
      '15+ professional templates',
      'Secure authentication & Stripe payments',
      'AI interview practice module',
    ],
    image: '/airesume.png',
    github: null,
    demo: 'https://airesume.codespidey.com/',
    idea:
      'Job seekers spend hours formatting resumes across different templates. The goal was to build an AI-powered tool that automates formatting and optimizes for ATS.',
    think:
      'Chose hybrid approach — AI generates structure, user controls content. Best balance of automation and personal control.',
    design:
      'Clean, professional aesthetic with mobile-first responsive design. Minimal steps to completion with clear visual hierarchy.',
    engineer:
      'React frontend, Node.js backend, MySQL database. Integrated OpenAI API for AI-powered content generation and Stripe for payment processing.',
    ship:
      'Delivered working SaaS platform with AI resume generation, ATS scoring, templates, authentication, and payment integration. Currently live.',
  },
  {
    id: 'devwise-tech',
    title: 'DevWiseTech',
    subtitle: 'Agency · Technology & engineering services platform',
    category: 'saas',
    description:
      'Stunning high-performance website for DevWiseTech crafting digital success with modern web solutions, services showcase, client testimonials, and quote system.',
    tech: ['React.js', 'Tailwind CSS', 'Vite', 'Node.js'],
    features: [
      'Services showcase & portfolio',
      'Interactive project inquiry & quote system',
      'Client testimonials & case studies',
      'Dark/light mode support',
      'WhatsApp instant chat integration',
    ],
    image: '/project-devwise.png',
    github: null,
    demo: 'https://www.devwisetech.com/',
    idea:
      'A modern technology agency needed a high-impact digital presence to showcase their engineering prowess and convert prospective clients.',
    think:
      'Built with cutting-edge UI/UX aesthetics featuring immersive gradients, dynamic particle effects, and lightning-fast page transitions.',
    design:
      'Sleek futuristic tech aesthetic with deep space backgrounds, glowing accents, and impeccably structured service cards.',
    engineer:
      'React.js with Vite and Tailwind CSS. Optimized for Core Web Vitals with modular component architecture and responsive mobile layouts.',
    ship:
      'Delivered and deployed live at devwisetech.com, successfully driving client engagement and project inquiries.',
  },
  {
    id: 'ocean-student-projects',
    title: 'Ocean Student Projects',
    subtitle: 'E-Commerce · Electronics & academic project store',
    category: 'saas',
    description:
      'Comprehensive e-commerce store for educational kits, Arduino boards, sensors, and academic projects with shopping cart, bulk purchase inquiry, and WhatsApp integration.',
    tech: ['React.js', 'Node.js', 'MySQL', 'Tailwind CSS'],
    features: [
      'Educational kits & Arduino catalogue',
      'Shopping cart & instant checkout',
      'Bulk purchase inquiry system',
      'Category filtering & search',
      'Direct WhatsApp order support',
    ],
    image: '/project-ocean.png',
    github: null,
    demo: 'https://www.oceanstudentprojects.com/',
    idea:
      'Students and researchers needed an accessible online hub to purchase electronic components, Arduino kits, and ready-to-deploy academic projects.',
    think:
      'Created an intuitive e-commerce experience tailored for students with clear categorization, pricing, and seamless WhatsApp ordering.',
    design:
      'Vibrant green-themed marketplace layout with clean product cards, banner alerts, and rapid navigation.',
    engineer:
      'React frontend with Node.js backend and MySQL database. RESTful endpoints for product catalog, cart state, and order dispatch.',
    ship:
      'Delivered a fully operational e-commerce platform currently serving students and institutions live.',
  },
  {
    id: 'malairam-sign-led',
    title: 'Malarampandiyan',
    subtitle: 'Business · LED sign board sales & service platform',
    category: 'enterprise',
    description:
      'Professional portfolio and business website for Malairam Pandiyan Sign LED showcasing custom LED sign boards, illuminated letters, and commercial signage solutions.',
    tech: ['React.js', 'Tailwind CSS', 'Netlify'],
    features: [
      'LED sign board showcase gallery',
      'Services and maintenance booking',
      'Instant quote inquiry form',
      'Direct phone & WhatsApp contact',
    ],
    image: '/project-malairam.png',
    github: null,
    demo: 'https://malairampandiyan.netlify.app/',
    idea:
      'A premier sign board manufacturer needed a striking digital showcase to display their illuminated signs and commercial work to business clients.',
    think:
      'Focused on high-impact visual presentation with dark mode styling that accentuates glowing LED signage photography.',
    design:
      'Modern dark UI with vibrant neon glow highlights, clear call-to-action buttons, and responsive grid galleries.',
    engineer:
      'Built using React.js and Tailwind CSS deployed on Netlify for blazing-fast global delivery.',
    ship:
      'Delivered and deployed live on Netlify, enabling customers to easily explore sign solutions and request quotes.',
  },
  {
    id: 'atchaya-pathra-caterers',
    title: 'Atchaya Pathra Caterers',
    subtitle: 'Business · Premium catering & events brand website',
    category: 'enterprise',
    description:
      'Elegant brand and booking platform for Atchaya Pathra Caterers offering premium catering for life\'s most precious moments with gallery, services, and instant booking.',
    tech: ['React.js', 'Tailwind CSS', 'Netlify'],
    features: [
      'Catering menus & event services showcase',
      'Photo gallery of spreads and events',
      'Customer reviews and testimonials',
      'Instant booking and WhatsApp inquiry',
    ],
    image: '/project-atchaya.png',
    github: null,
    demo: 'https://atchayapathracaterers.netlify.app/',
    idea:
      'A top-tier catering service needed a warm, inviting digital presence to showcase their culinary offerings for weddings, parties, and corporate events.',
    think:
      'Adopted a warm, traditional-yet-modern aesthetic with golden tones and appetizing imagery to build instant trust with event hosts.',
    design:
      'Soft cream and gold color palette, elegant typography (DM Sans / Syne), and smooth scrolling navigation.',
    engineer:
      'Developed with React.js and Tailwind CSS, deployed on Netlify with lightning-fast load times.',
    ship:
      'Successfully delivered and deployed live for Atchaya Pathra Caterers.',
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
