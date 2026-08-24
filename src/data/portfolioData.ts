import { Project, SkillCategory, ExperienceItem, EducationItem, AchievementItem } from '../types';

export const PERSONAL_INFO = {
  name: 'Devarasetty Raghu Vardhan Reddy',
  shortName: 'Devarasetty Raghu Vardhan Reddy',
  title: 'Aspiring Software Developer',
  location: 'Hyderabad, India',
  email: 'raghuvardhan45229@gmail.com',
  phone: '+91 9392762311',
  phoneClean: '+919392762311',
  linkedin: 'https://linkedin.com/in/devarasettyraghuvardhanreddy',
  github: 'https://github.com/21x51a0522-cpu',
  intro: 'Computer Science graduate with hands-on experience in Java Full Stack Development, Spring Boot, REST APIs, MySQL, JavaScript and modern web technologies. Passionate about building practical software solutions and continuously improving my development skills.',
  aboutSummary: 'Computer Science Engineering graduate with specialized Java Full Stack training and practical experience building end-to-end web applications, external API integrations, and intelligent AI services.',
  aboutPoints: [
    'Computer Science Engineering graduate with a strong foundation in core software engineering principles and object-oriented programming.',
    'Hands-on Java Full Stack training covering enterprise backend development with Spring Boot, Spring MVC, Hibernate, JPA, and MySQL.',
    'Practical full-stack development experience building responsive, component-driven web interfaces using React, JavaScript, HTML5, CSS3, and Bootstrap.',
    'Proven experience integrating Salesforce REST APIs with OAuth 2.0 authentication for cloud-based CRUD workflows.',
    'Developed AI-powered application utilities and personal agent systems connecting intelligent language services to structured Java backends.'
  ]
};

export const EDUCATION_DATA: EducationItem = {
  degree: 'B.Tech – Computer Science Engineering',
  institution: 'Santhiram Engineering College',
  year: '2025',
  score: 'CGPA: 7.15 / 10',
  field: 'Computer Science and Engineering'
};

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    role: 'Java Full Stack Trainee',
    company: 'Codegnan IT Solutions',
    period: 'October 2025 – May 2026',
    location: 'Hyderabad, India',
    description: 'Gained hands-on experience in Java Full Stack Development using Spring Boot, MySQL, and JavaScript. Developed full-stack web applications to strengthen backend–frontend integration and worked in team-based development environments.',
    technologies: [
      'Java',
      'Spring Boot',
      'MySQL',
      'JavaScript',
      'REST APIs',
      'HTML',
      'CSS',
      'GitHub'
    ]
  }
];

export const TRAINING_INFO = {
  title: 'Java Full Stack Development Training',
  organization: 'Codegnan IT Solutions',
  period: 'October 2025 – May 2026',
  description: 'Comprehensive professional training curriculum focusing on enterprise Java software architecture, database management, modern frontend engineering, and RESTful API integration.',
  topics: [
    'Core Java',
    'Object-Oriented Programming',
    'SQL',
    'MySQL',
    'Spring Boot',
    'Spring MVC',
    'Hibernate',
    'JPA',
    'REST APIs',
    'JavaScript',
    'HTML5',
    'CSS3',
    'Bootstrap',
    'Git',
    'GitHub',
    'Postman'
  ]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'PROGRAMMING',
    iconName: 'Code',
    skills: ['Java', 'JavaScript', 'SQL']
  },
  {
    title: 'FRONTEND',
    iconName: 'Layout',
    skills: ['HTML5', 'CSS3', 'Bootstrap', 'React']
  },
  {
    title: 'BACKEND',
    iconName: 'Server',
    skills: ['Java', 'Spring Boot', 'REST APIs']
  },
  {
    title: 'DATABASE',
    iconName: 'Database',
    skills: ['MySQL']
  },
  {
    title: 'APIs & INTEGRATION',
    iconName: 'Share2',
    skills: ['Salesforce REST API', 'OAuth 2.0']
  },
  {
    title: 'TOOLS',
    iconName: 'Wrench',
    skills: ['GitHub', 'VS Code', 'Postman', 'Maven']
  },
  {
    title: 'CONCEPTS',
    iconName: 'Layers',
    skills: ['OOP', 'CRUD']
  }
];

export const ALL_PROJECTS: Project[] = [
  // 1. Salesforce Data Manager
  {
    id: 'salesforce',
    title: 'Salesforce Data Manager',
    subtitle: 'Salesforce CRUD Web Application',
    category: 'featured',
    categoryLabel: 'Full Stack | Salesforce Integration',
    badge: 'Enterprise Integration',
    description: 'Salesforce Data Manager is a full-stack web application that connects with Salesforce and provides a web interface for managing Salesforce records through CRUD operations. The application uses OAuth 2.0 authentication and integrates a React frontend with a Spring Boot backend and Salesforce REST APIs.',
    techStack: ['React', 'Spring Boot', 'REST APIs', 'Salesforce REST API', 'OAuth 2.0'],
    features: [
      'Salesforce OAuth 2.0 authentication',
      'Salesforce REST API integration',
      'CRUD operations',
      'Account management',
      'Opportunity management',
      'Lead management',
      'Contact management',
      'Case management',
      'React frontend',
      'Spring Boot backend'
    ],
    liveUrl: 'https://salesforce-phi.vercel.app/',
    githubFrontend: 'https://github.com/21x51a0522-cpu/salesforce.git',
    githubBackend: 'https://github.com/21x51a0522-cpu/cloudvandana-salesforce-backend.git'
  },
  // 2. Raghu AI
  {
    id: 'raghu-ai',
    title: 'Raghu AI',
    subtitle: 'Personal AI Agent',
    category: 'featured',
    categoryLabel: 'AI | Full Stack',
    badge: 'AI Powered Agent',
    description: 'Raghu AI is a personal AI agent built using Java and Spring Boot that brings multiple intelligent utilities into a single application. It integrates AI services with a full-stack web interface and provides AI-powered analysis and utility features.',
    techStack: ['Java', 'Spring Boot', 'REST APIs', 'AI API Integration', 'React'],
    features: [
      'AI-powered resume analysis',
      'Job description analysis',
      'Skill extraction',
      'Qualification analysis',
      'Role requirement analysis',
      'AI-powered user queries',
      'Context-aware responses',
      'Calculator utility',
      'Date/time assistance',
      'REST APIs',
      'AI API integration'
    ],
    githubFrontend: 'https://github.com/21x51a0522-cpu/raghu-ai.git',
    githubBackend: 'https://github.com/21x51a0522-cpu/Raghu-Ai-agent.git'
  },
  // 3. LinkedIn Clone
  {
    id: 'linkedin-clone',
    title: 'LinkedIn Clone',
    subtitle: 'Professional Social Network Frontend',
    category: 'frontend',
    categoryLabel: 'Frontend Project',
    description: 'A frontend project recreating the visual experience of a professional social networking platform.',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    features: [
      'Visual replica of LinkedIn feed, profile, and navigation layout',
      'Responsive grid structure optimized for mobile and desktop screens',
      'Interactive post creation and engagement UI components',
      'Modern, clean CSS styling mirroring professional social UI standards'
    ],
    liveUrl: 'https://linkdin-clone-rho.vercel.app/',
    github: 'https://github.com/21x51a0522-cpu'
  },
  // 4. Weather App
  {
    id: 'weather-app',
    title: 'Weather App',
    subtitle: 'Real-Time Meteorological Dashboard',
    category: 'frontend',
    categoryLabel: 'Frontend Project',
    description: 'A responsive weather application with a clean and user-friendly interface for displaying weather information.',
    techStack: ['JavaScript', 'HTML5', 'CSS3', 'Weather API'],
    features: [
      'Real-time atmospheric conditions and temperature reporting',
      'Location-based search functionality with instant query feedback',
      'Adaptive weather metric cards (humidity, wind speed, forecasts)',
      'Clean, user-friendly layout with light/dark visual responsiveness'
    ],
    liveUrl: 'https://weather-app-ten-lyart-75.vercel.app/',
    github: 'https://github.com/21x51a0522-cpu'
  },
  // 5. Vegetables Website
  {
    id: 'vegetables-website',
    title: 'Vegetables Website',
    subtitle: 'Organic Grocery & Produce Storefront',
    category: 'frontend',
    categoryLabel: 'Frontend Project',
    description: 'A responsive vegetable-focused website with a clean and user-friendly frontend interface.',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'UI Design'],
    features: [
      'E-commerce grocery showcase with clean product catalogs',
      'Category-based produce filtering and detailed nutritional cards',
      'Intuitive shopping cart and item quantity management interface',
      'Fast, mobile-friendly design with smooth responsive transitions'
    ],
    liveUrl: 'https://website-kappa-lake-21.vercel.app/',
    github: 'https://github.com/21x51a0522-cpu'
  },
  // 6. Book My Show
  {
    id: 'book-my-show',
    title: 'Book My Show',
    subtitle: 'Cinema & Event Ticketing Platform',
    category: 'ai-assisted',
    categoryLabel: 'AI-Assisted Project',
    badge: 'AI-Assisted',
    description: 'A movie/event booking web application developed with assistance from AI-powered development tools.',
    techStack: ['React', 'JavaScript', 'Tailwind CSS', 'Node.js'],
    features: [
      'Interactive theater seat matrix with seat selection state management',
      'Movie listing catalog with showtime filtering and cinema details',
      'Streamlined booking checkout workflow with pricing breakdowns',
      'Developed with assistance from modern AI-assisted engineering tools'
    ],
    liveUrl: 'https://showtime-4wqd.onrender.com',
    github: 'https://github.com/21x51a0522-cpu'
  },
  // 7. Link Bio
  {
    id: 'link-bio',
    title: 'Link Bio',
    subtitle: 'Personal Digital Identity Hub',
    category: 'ai-assisted',
    categoryLabel: 'AI-Assisted Project',
    badge: 'AI-Assisted',
    description: 'A link-in-bio style web application developed with assistance from AI-powered development tools.',
    techStack: ['React', 'CSS3', 'Responsive Layout', 'JavaScript'],
    features: [
      'Centralized social links aggregator with customizable link tiles',
      'Mobile-first responsive presentation optimized for bio traffic',
      'One-tap copy and quick redirection to developer socials',
      'Developed with assistance from AI-powered development tools'
    ],
    liveUrl: 'https://linkbio-rouge-zeta.vercel.app/',
    github: 'https://github.com/21x51a0522-cpu'
  },
  // 8. OneDeploy
  {
    id: 'one-deploy',
    title: 'OneDeploy',
    subtitle: 'All Deployments in One Place',
    category: 'building',
    categoryLabel: 'Ongoing Project',
    status: 'In Development',
    vision: 'Deploy ANY application. No exceptions.',
    description: 'OneDeploy is an ambitious deployment platform designed to bring different types of application deployments into one place. The goal is to provide a unified platform for deploying frontend applications, backend applications, full-stack applications and other application types through a single workflow.',
    techStack: ['Java', 'Spring Boot', 'React', 'Docker / Cloud Services', 'REST APIs'],
    features: [
      'Unified deployment pipeline for frontend, backend, and full-stack projects',
      'Architecture designed for single-click CI/CD execution',
      'Multi-runtime container orchestration and automated health telemetry',
      'Centralized environment variable and secret management dashboard'
    ],
    isBuilding: true,
    badge: '🚧 Currently in Development'
  }
];

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    title: 'International Conference Paper Presentation',
    conference: 'International Conference on Research and Development in Information, Communication and Computing Technologies (ICRDICCT 2025)',
    indexInfo: 'Scopus Indexed',
    paperTitle: 'Enhancing Image Quality with Multi Image Super Resolution Using Deep Learning.',
    year: '2025',
    abstract: 'This research proposes a robust Deep Learning framework for Multi-Image Super-Resolution (MISR) that reconstructs high-resolution (HR) visual outputs by intelligently aggregating and fusing sub-pixel information from multiple degraded low-resolution (LR) image frames. While Single-Image Super-Resolution (SISR) struggles with ill-posed artifacts, our approach leverages temporal and spatial correlations across frames to recover sharp high-frequency edges, structural details, and realistic textures.',
    venueDetails: 'Presented and accepted at ICRDICCT 2025, published in Scopus-indexed conference proceedings, demonstrating competitive quantitative performance in PSNR and SSIM benchmarks.',
    methodology: [
      'Multi-Frame Sub-Pixel Registration: Developed a motion compensation module to accurately align multiple low-resolution input frames at the sub-pixel coordinate level.',
      'Deep Feature Fusion Network: Designed deep Convolutional Neural Network (CNN) architectures and residual attention blocks to extract complementary spatial representations across frames.',
      'Perceptual Loss Optimization: Formulated a hybrid loss function combining Mean Squared Error (MSE), VGG perceptual loss, and edge-enhancement regularization to eliminate blur and hallucination artifacts.'
    ],
    contributions: [
      'Achieved higher Peak Signal-to-Noise Ratio (PSNR) and Structural Similarity Index (SSIM) compared to classical bicubic interpolation and standard single-frame super-resolution models.',
      'Demonstrated high computational efficiency and noise robustness suitable for real-time computational photography, satellite remote sensing, and medical imaging datasets.',
      'Presented findings live before international domain researchers and academic peers at ICRDICCT 2025.'
    ],
    keywords: ['Multi-Image Super Resolution (MISR)', 'Deep Learning', 'Convolutional Neural Networks (CNN)', 'Image Enhancement', 'Feature Fusion', 'Computer Vision']
  }
];
