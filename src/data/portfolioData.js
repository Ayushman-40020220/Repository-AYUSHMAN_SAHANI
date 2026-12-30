import ticketiqImg from '../assets/project-ticketiq.jpg';
import learnscreenImg from '../assets/project-learnscreen.jpg';
import fillitImg from '../assets/project-fillit.jpg';
import objectDetectionImg from '../assets/project-object-detection.jpg';

export const PROFILE = {
  name: 'Ayushman Sahani',
  shortName: 'AS',
  role: 'Computer Science & Engineering Student',
  institution: 'IIIT Bhubaneswar',
  institutionFull: 'International Institute of Information Technology, Bhubaneswar',
  availability: 'Open to Internship Opportunities',
  location: 'Bhubaneswar, Odisha, India',
  email: 'ayushmansahani639@gmail.com',
  githubUsername: 'Ayushman-40020220',
  githubUrl: 'https://github.com/Ayushman-40020220',
  linkedinUrl: '', // Placeholder — add your LinkedIn URL here when ready
  resumeUrl: '/Ayushman_Sahani_Resume.pdf',
  hero: {
    headlineTop: 'Engineering Ideas',
    headlineAccent: 'into Digital Reality.',
    intro:
      "Hi, I'm Ayushman Sahani — a Computer Science Engineering student, developer and technology enthusiast passionate about building intelligent and impactful digital solutions.",
    supporting:
      'Exploring the intersection of software engineering, artificial intelligence, modern web technologies and creative problem-solving.',
  },
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'swe',
    title: 'Software Development',
    description:
      'Designing modular, maintainable applications with clean API contracts, role-based access, and thoughtful system architecture.',
    accent: 'violet',
  },
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    description:
      'Strengthening analytical thinking and algorithmic efficiency through C, C++, Java, and Python problem-solving.',
    accent: 'blue',
  },
  {
    id: 'aiml',
    title: 'AI & Machine Learning',
    description:
      'Building applied systems with OpenCV, YOLO, NLTK, FAISS vector retrieval, Sentence Transformers, and LLM APIs.',
    accent: 'cyan',
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Web Development',
    description:
      'Shipping responsive interfaces in React paired with Node.js, Express.js, and FastAPI backend microservices.',
    accent: 'violet',
  },
  {
    id: 'db',
    title: 'Database Management',
    description:
      'Modeling flexible and relational data with MongoDB, PostgreSQL, Firebase, and accelerating reads with Redis caching.',
    accent: 'blue',
  },
  {
    id: 'learning',
    title: 'Continuous Learning & Innovation',
    description:
      'Actively experimenting with emerging tools, distributed patterns, and practical ideas that turn concepts into working software.',
    accent: 'cyan',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core foundations for systems & problem-solving',
    accent: '#8B5CF6',
    skills: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Responsive, accessible & interactive interfaces',
    accent: '#38BDF8',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Scalable APIs & service-oriented architecture',
    accent: '#22D3EE',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'Microservices'],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Document, relational, cloud & in-memory stores',
    accent: '#8B5CF6',
    skills: ['MongoDB', 'PostgreSQL', 'Redis', 'Firebase'],
  },
  {
    id: 'aiml',
    title: 'AI & Machine Learning',
    subtitle: 'Computer vision, NLP & retrieval-augmented AI',
    accent: '#38BDF8',
    skills: ['OpenCV', 'YOLO', 'NLP', 'NLTK', 'LLM APIs', 'FAISS', 'Sentence Transformers'],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    subtitle: 'Version control, containers & API workflows',
    accent: '#22D3EE',
    skills: ['Git', 'GitHub', 'Docker', 'Postman', 'VS Code'],
  },
];

/**
 * All project details, tech stacks, features, and GitHub URLs are strictly
 * verified from the public repositories at https://github.com/Ayushman-40020220.
 */
export const FEATURED_PROJECTS = [
  {
    id: 'ticketiq',
    title: 'TicketIQ',
    subtitle: 'AI-Powered Support Ticket Management System',
    category: 'Full-Stack · AI Microservices',
    language: 'JavaScript / Python',
    image: ticketiqImg,
    problem:
      'Support teams often waste time manually triaging, categorizing, prioritizing, and drafting responses for incoming technical tickets.',
    overview:
      'An enterprise support ticket platform pairing a Node.js/Express REST API gateway with a dedicated Python FastAPI NLP microservice, React 18 SPA dashboard, MongoDB persistence, and Redis TTL caching.',
    technologies: ['React', 'Node.js', 'Express.js', 'FastAPI', 'MongoDB', 'Redis', 'NLTK', 'REST APIs'],
    features: [
      'Domain-tuned NER extracting systems, technologies, error codes, and account entities',
      'NLTK VADER sentiment scoring and multi-class ticket classification across 8 categories',
      'Automated priority engine, executive summary, and step-by-step resolution generator',
      'Optional external LLM integration (OpenAI / Groq / Ollama) with zero-dependency local NLP fallback',
      'JWT authentication with Role-Based Access Control (Admin, Agent, User) and internal agent notes',
      'Redis metrics and list caching with invalidation engine plus end-to-end test suite & Postman collection',
    ],
    githubUrl: 'https://github.com/Ayushman-40020220/TicketIQ',
    liveUrl: null,
    accent: 'violet',
    architecture: 'React 18 (Vite) -> Node.js/Express Gateway (JWT, RBAC, Rate Limit) -> MongoDB + Redis Cache + Python FastAPI AI Service',
  },
  {
    id: 'learnscreen',
    title: 'LearnScreen',
    subtitle: 'AI-Assisted Early Screening & RAG Report Platform',
    category: 'AI / ML · RAG',
    language: 'Python',
    image: learnscreenImg,
    problem:
      'Early awareness screening for ADHD and Dyslexia indicators needs transparent, non-diagnostic summaries grounded in reliable reference context rather than ungrounded AI text.',
    overview:
      'A Python and Streamlit application combining structured screening questionnaires, transparent rule-based scoring, and retrieval-augmented generation (RAG) over a curated knowledge base.',
    technologies: ['Python', 'Streamlit', 'FAISS', 'Sentence Transformers', 'Groq', 'LLM APIs'],
    features: [
      'Guided screening questionnaire tailored for parents, teachers, or students',
      'Transparent rule-based scoring engine outputting Low, Moderate, and High awareness labels',
      'RAG-powered report generation retrieving relevant context via FAISS and Sentence Transformers',
      'Groq-powered grounded summaries with clear non-diagnostic framing',
      'Offline fallback report flow when external API access is unavailable',
    ],
    githubUrl: 'https://github.com/Ayushman-40020220/LEARNSCREEN',
    liveUrl: null,
    accent: 'cyan',
    architecture: 'Streamlit UI -> Questionnaire -> Rule-Based Scorer -> FAISS Vector Retrieval -> Groq LLM Report (with offline fallback)',
  },
  {
    id: 'fill-it-web',
    title: 'Fill-It-Web',
    subtitle: 'Smart Multi-Role Logistics Platform',
    category: 'Web Platform · Firebase',
    language: 'HTML / CSS / JavaScript',
    image: fillitImg,
    problem:
      'Coordinating goods transportation between customers and drivers across regional languages requires clear role separation, real-time trip visibility, and accessible onboarding.',
    overview:
      'A responsive multi-role logistics web application connecting customers and drivers with separate dashboards, Firebase Authentication, trip management, and multi-language support.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Firebase', 'Google Maps API', 'REST APIs'],
    features: [
      'Dedicated Customer and Driver dashboards for trip booking, discovery, and earnings tracking',
      'Firebase Auth supporting email/password, Google Sign-In, and email verification flows',
      'Multi-language interface supporting 10+ Indian languages for broader accessibility',
      'Interactive map-based location selection and live trip status monitoring',
      'Mobile-first responsive design hosted on Firebase Hosting with Render backend integration',
    ],
    githubUrl: 'https://github.com/Ayushman-40020220/fill-it',
    liveUrl: null,
    accent: 'blue',
    architecture: 'Multi-Role Frontend (HTML5/CSS3/ES6+) -> Firebase Auth & Hosting -> REST Backend API + Google Maps API',
  },
  {
    id: 'ai-object-detection',
    title: 'AI Object Detection System',
    subtitle: 'Real-Time Webcam & Video Frame Detection',
    category: 'Computer Vision · Full-Stack',
    language: 'Python / JavaScript',
    image: objectDetectionImg,
    problem:
      'Running deep-learning object detection interactively across both live camera feeds and uploaded video files requires bridging browser media streams with a Python vision backend.',
    overview:
      'A full-stack computer vision application linking a React and Material UI frontend with a Python FastAPI backend running Ultralytics YOLO and OpenCV to annotate live webcam streams and uploaded videos.',
    technologies: ['React', 'Material UI', 'FastAPI', 'Python', 'OpenCV', 'YOLO', 'NumPy'],
    features: [
      'Live webcam detection capturing continuous browser frames for backend inference',
      'Uploaded video processing pipeline analyzing recordings frame by frame',
      'Ultralytics YOLO multi-object detection with labeled bounding boxes',
      'FastAPI backend with auto-generated interactive API docs (/docs)',
      'Clean dual-mode React interface displaying annotated frames and processed videos',
    ],
    githubUrl: 'https://github.com/Ayushman-40020220/OBJECT-DETECTION',
    liveUrl: null,
    accent: 'violet',
    architecture: 'React + Material UI Client (Webcam / Video Upload) -> FastAPI Backend -> OpenCV + NumPy + Ultralytics YOLO',
  },
];

export const EDUCATION_TIMELINE = [
  {
    id: 'iiit-bh',
    institution: 'International Institute of Information Technology, Bhubaneswar',
    degree: 'Bachelor of Technology (B.Tech)',
    branch: 'Computer Science and Engineering',
    duration: '2023 – 2027',
    status: 'Undergraduate',
    highlights: [
      'Core focus on Data Structures, Algorithms, DBMS, Operating Systems, and Software Engineering',
      'Applying classroom fundamentals to full-stack web applications and AI/ML engineering projects',
      'Actively building open-source repositories across distributed systems, NLP, and computer vision',
    ],
  },
];

export const EXPERIENCE_ITEMS = [
  {
    id: 'saited',
    type: 'Leadership & Experience',
    role: 'Joint Director – Medical Department',
    organization: 'SAITED, SAI International School',
    period: null,
    summary:
      'Served in a leadership capacity overseeing medical department coordination and operations as part of SAITED at SAI International School.',
    tags: ['Leadership', 'Coordination', 'Team Operations'],
    accent: 'violet',
  },
  {
    id: 'deloitte-forage',
    type: 'Certification / Virtual Experience',
    role: 'Deloitte Australia Technology Job Simulation',
    organization: 'Forage',
    period: null,
    summary:
      'Completed the Deloitte Australia Technology Job Simulation program on Forage, exploring practical technology consulting and engineering workflows.',
    tags: ['Technology Simulation', 'Forage', 'Problem Solving'],
    accent: 'cyan',
  },
];

/**
 * Verified snapshot of public repositories fetched from
 * https://api.github.com/users/Ayushman-40020220/repos?per_page=100&sort=updated
 * Used only as an offline/rate-limit fallback alongside the live GitHub API call.
 */
export const VERIFIED_GITHUB_FALLBACK = {
  profile: {
    login: 'Ayushman-40020220',
    html_url: 'https://github.com/Ayushman-40020220',
    public_repos: 18,
    created_at: '2025-02-27T13:21:30Z',
    avatar_url: 'https://avatars.githubusercontent.com/u/201107342?v=4',
  },
  repos: [
    {
      name: 'DistriCache',
      description:
        'High-Throughput API Gateway, Distributed Rate Limiter & Semantic LLM Cache Engine (Node.js, FastAPI, Redis, PostgreSQL, FAISS, React)',
      html_url: 'https://github.com/Ayushman-40020220/DistriCache',
      homepage: null,
      language: 'JavaScript',
      topics: ['api-gateway', 'distributed-systems', 'faiss', 'fastapi', 'redis'],
      updated_at: '2026-10-04T18:20:34Z',
    },
    {
      name: 'Nexora-rep',
      description: 'Nexora – A Complete AI-Ready Enterprise Resource Planning Platform',
      html_url: 'https://github.com/Ayushman-40020220/Nexora-rep',
      homepage: null,
      language: 'TypeScript',
      topics: [],
      updated_at: '2026-12-29T14:16:55Z',
    },
    {
      name: 'Researchmate',
      description: null,
      html_url: 'https://github.com/Ayushman-40020220/Researchmate',
      homepage: 'https://researchmate-six.vercel.app',
      language: 'Python',
      topics: [],
      updated_at: '2026-12-16T08:02:53Z',
    },
    {
      name: 'VisionTrace',
      description: 'VisionTrace: Smart Surveillance & Video Search Platform',
      html_url: 'https://github.com/Ayushman-40020220/VisionTrace',
      homepage: null,
      language: 'Python',
      topics: [],
      updated_at: '2026-10-04T14:47:17Z',
    },
    {
      name: 'TestCraft',
      description:
        'TestCraft-AI: Autonomous AI-Driven Codeless Web Automation & Self-Healing Testing Platform',
      html_url: 'https://github.com/Ayushman-40020220/TestCraft',
      homepage: null,
      language: 'JavaScript',
      topics: [],
      updated_at: '2026-10-04T14:53:02Z',
    },
    {
      name: '-omnisight-ai',
      description: null,
      html_url: 'https://github.com/Ayushman-40020220/-omnisight-ai',
      homepage: 'https://omnisight-ai-eight.vercel.app',
      language: 'JavaScript',
      topics: [],
      updated_at: '2026-08-24T18:18:37Z',
    },
    {
      name: 'nexus-ecommerce-analytics',
      description:
        'Enterprise E-Commerce Analytics, Private Scoped Orders, and ML-Powered Product Recommendations.',
      html_url: 'https://github.com/Ayushman-40020220/nexus-ecommerce-analytics',
      homepage: null,
      language: 'JavaScript',
      topics: [],
      updated_at: '2026-09-10T04:43:32Z',
    },
    {
      name: 'Sanskrit-Intelligence-Engine-AI-Based-Sanskrit-Understand-and-Multilingual-Knowledge-Retrieval-',
      description: null,
      html_url:
        'https://github.com/Ayushman-40020220/Sanskrit-Intelligence-Engine-AI-Based-Sanskrit-Understand-and-Multilingual-Knowledge-Retrieval-',
      homepage: null,
      language: 'Python',
      topics: [],
      updated_at: '2026-12-22T08:01:21Z',
    },
    {
      name: 'VechileDigital-Twin-Platform',
      description: null,
      html_url: 'https://github.com/Ayushman-40020220/VechileDigital-Twin-Platform',
      homepage: null,
      language: 'Python',
      topics: [],
      updated_at: '2026-12-08T17:25:02Z',
    },
  ],
};
