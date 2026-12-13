import { Project, SkillCategory } from '../types';

import portraitImg from '../assets/images/prakash-yari-portrait.png';
import nvcImg from '../assets/images/project_nvc_nepal_1787766443892.jpg';
import kaamImg from '../assets/images/project_kaam_marketplace_1787766427185.jpg';
import fixitImg from '../assets/images/project_fixit_1787745528225.jpg';

export const portfolioImages = {
  hero: portraitImg,
  intro: portraitImg,
  about: portraitImg,
  nvc: nvcImg,
  kaam: kaamImg,
  fixit: fixitImg,
};

export const personalInfo = {
  name: 'PRAKASH YARI',
  firstName: 'Prakash',
  lastName: 'Yari',
  headlineRole: 'UI/UX DESIGNER · FRONTEND DEVELOPER · VISUAL DESIGNER',
  subBadge: 'BIT Student · Nepal',
  headline: 'DESIGNING\nDIGITAL\nEXPERIENCES.',
  heroDescription:
    "I'm Prakash — a UI/UX Designer and Frontend Developer who enjoys turning ideas into clean, interactive and responsive digital experiences.",
  location: 'Nepal',
  currentYear: '2026',
  email: 'prakashyari918@gmail.com',
  github: 'https://github.com/PRAKASHYARI07',
  linkedin: 'https://linkedin.com',
  socials: {
    github: 'https://github.com/PRAKASHYARI07',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    dribbble: 'https://dribbble.com',
  },
  status: 'Available for internships & freelance',
  about: {
    label: '01 / ABOUT',
    heading: "HELLO,\nI'M PRAKASH.",
    introParagraph1: "I'm a BIT student, UI/UX Designer and Frontend Developer from Nepal.",
    introParagraph2:
      'I enjoy designing interfaces in Figma and turning those designs into real responsive experiences.',
    introParagraph3:
      'I\'m interested in the space between design and technology — where visual ideas become useful digital products.',
    infoGrid: [
      { label: 'BASED IN', value: 'Nepal' },
      { label: 'EDUCATION', value: 'Bachelor of Information Technology' },
      { label: 'FOCUS', value: 'UI/UX · Frontend · Visual Design' },
      { label: 'CURRENTLY LEARNING', value: 'Cloud Computing' },
    ],
  },
  designToCode: {
    heading: 'FROM FIGMA\nTO THE\nBROWSER.',
    description:
      'I enjoy working across both sides of the process — designing the experience and bringing it to life through frontend development.',
    steps: [
      { step: '01', title: 'FIGMA DESIGN', desc: 'Atomic design tokens, typography scales, wireframes, and high-fidelity mockups.' },
      { step: '02', title: 'COMPONENTS', desc: 'Modular, reusable UI architecture designed for scalability and state consistency.' },
      { step: '03', title: 'REACT', desc: 'Clean JavaScript/TypeScript, responsive layout logic, and gesture animations.' },
      { step: '04', title: 'LIVE WEBSITE', desc: 'Accessible, lightning-fast web experience deployed to real users.' },
    ],
  },
  learning: {
    heading: 'ALWAYS LEARNING.',
    text: "I'm still learning, experimenting and building. Every project is an opportunity to understand something better.",
    items: [
      { title: 'Cloud Computing', note: 'AWS EC2, S3 fundamentals & backend deployment workflows' },
      { title: 'Motion Design', note: 'Timing curves, physics springs & purposeful micro-interactions' },
      { title: 'Advanced React', note: 'Component composition, optimization & scalable architecture' },
      { title: 'Interactive Web Experiences', note: 'Canvas graphics, creative web interactions & shaders' },
    ],
  },
};

export const projectsData: Project[] = [
  {
    id: 'nvc',
    title: 'NVC NEPAL',
    subtitle: 'NGO & COMMUNITY IMPACT PLATFORM',
    category: 'NGO & COMMUNITY IMPACT PLATFORM',
    description:
      'A modern, accessible website designed and developed for Nepal Volunteer Council (NVC Nepal) to mobilize youth volunteers, coordinate community outreach, and showcase social impact.',
    tags: ['UI/UX DESIGN', 'FIGMA', 'REACT', 'TAILWIND CSS', 'NON-PROFIT'],
    tools: ['Figma', 'React', 'Tailwind CSS', 'JavaScript'],
    technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Figma', 'Motion'],
    image: nvcImg,
    year: '2025 - 2026',
    role: 'UI/UX Design · Frontend Development',
    client: 'Nepal Volunteer Council (NVC Nepal)',
    liveUrl: 'https://nvcnepal.org',
    githubUrl: 'https://github.com/prakashyari/nvc-nepal-website',
    figmaUrl: 'https://figma.com/@prakashyari/nvc-nepal',
    highlights: [
      'Youth volunteer recruitment portal with multi-step registration and cause selection',
      'Interactive community impact metrics counter and live disaster relief appeals',
      'High-contrast, mobile-first bilingual layout optimized for varying network speeds in Nepal',
    ],
    features: [
      'Interactive landing page highlighting humanitarian missions & volunteer call to action',
      'Causes & Campaigns directory for education, healthcare, and environmental drives',
      'Streamlined volunteer application workflow with automated confirmation feedback',
      'Photo and narrative impact stories documenting grassroots progress across districts',
      'Direct WhatsApp and local bank/QR contribution integration for community initiatives',
    ],
    metrics: [
      { label: 'Volunteer Growth', value: '+65%' },
      { label: 'Mobile Performance', value: '98/100' },
      { label: 'Community Drives', value: '25+' },
    ],
    overview:
      'NVC Nepal is the official digital portal for Nepal Volunteer Council. Designed with empathy and civic responsibility, it empowers young changemakers in Nepal to discover volunteer opportunities, register for community campaigns, and support humanitarian relief efforts.',
    mockupScreens: [
      { name: 'Home & Mission', description: 'Hero banner spotlighting core mission, emergency relief alerts, and active volunteer counts.', tag: 'Home' },
      { name: 'Programs & Causes', description: 'Interactive cards for education support, blood drives, and tree planting programs.', tag: 'Programs' },
      { name: 'Volunteer Application', description: 'Accessible 3-step form capturing skills, location, and available hours.', tag: 'Volunteer' },
      { name: 'Impact Counter & Stories', description: 'Data-driven impact counters and verified beneficiary stories with high-res photography.', tag: 'Impact' },
      { name: 'Contact & Donation', description: 'Transparent NGO credentials, QR donation channels, and local branch contacts.', tag: 'Contact' },
    ],
    caseStudy: {
      overview:
        'NVC Nepal is a comprehensive NGO web portal created for Nepal Volunteer Council to replace fragmented social media announcements with a unified, transparent platform for youth volunteerism and community outreach.',
      problem:
        'Local non-profit initiatives struggled with disorganized sign-ups across social channels, lack of verifiable impact metrics, and high bounce rates on slow mobile connections.',
      goal:
        'Design and develop a trustworthy, fast-loading, and inspiring non-profit website that clarifies NVC’s mission, simplifies volunteer onboarding, and drives community participation across Nepal.',
      userFlow:
        'Discover Mission → Explore Active Causes → Select Program → Submit Volunteer Application → Receive Confirmation & WhatsApp Group Link.',
      wireframes:
        'Created responsive wireframes in Figma focusing on visual storytelling, high legibility in bright outdoor settings, and lightweight assets for fast 3G loading.',
      designSystem:
        'Developed a vibrant, community-oriented design system featuring deep emerald green (#0F5132) and warm terracotta orange (#FF5A36) accents paired with crisp modern typography.',
      finalUI:
        'Clean, accessible cards with clear calls-to-action, transparent impact statistics, and photo-rich storytelling modules.',
      prototype:
        'Built interactive Figma prototypes to test the volunteer registration funnel with real university student volunteers.',
      development:
        'Developed in React with Tailwind CSS and Motion for subtle entry transitions, ensuring 100% responsive layouts across smartphones, tablets, and desktops.',
      challenges:
        'Balancing inspiring emotional storytelling with structured, fast-loading volunteer registration forms on low-bandwidth connections.',
      whatILearned:
        'Gained deep experience in non-profit UX design, accessible form design, and designing digital products that motivate real-world civic action.',
    },
  },
  {
    id: 'kaam',
    title: 'KAAM',
    subtitle: 'LOCAL JOB MARKETPLACE',
    category: 'LOCAL JOB MARKETPLACE',
    description:
      'A mobile-first job marketplace designed to make local job discovery and applications simpler and more accessible.',
    tags: ['UI/UX DESIGN', 'FIGMA', 'REACT', 'JAVASCRIPT', 'MOBILE FIRST'],
    tools: ['Figma', 'React', 'JavaScript'],
    technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Figma'],
    image: kaamImg,
    year: '2025 - 2026',
    role: 'UI/UX Design · Frontend Development',
    client: 'Civic Employment Initiative · Live Project',
    liveUrl: 'https://kaam-job-marketplace.vercel.app/',
    githubUrl: 'https://github.com/prakashyari/kaam-marketplace',
    figmaUrl: 'https://figma.com/@prakashyari/kaam',
    highlights: [
      'Icon-driven discovery for semi-skilled and skilled trades in Nepal',
      'Location-based radius search filtering opportunities in walking distance',
      'One-tap direct WhatsApp/Phone call connection to employers',
    ],
    features: [
      'Home screen with categorical skill cards and daily wage markers',
      'Job discovery feed with radius-based location filters',
      'Job details modal with transparent working hours & compensation',
      'One-tap application with quick photo & voice note introduction',
      'Worker profile showcasing past completed work and verified badges',
    ],
    metrics: [
      { label: 'Category Access', value: '1-Tap' },
      { label: 'Profile Setup', value: '< 2 Mins' },
      { label: 'Target Audience', value: 'Local Nepal' },
    ],
    overview:
      'KAAM bridges the gap between daily-wage, skilled artisans, and local businesses across Nepal with a localized, visual-first job discovery interface requiring minimal text input.',
    mockupScreens: [
      { name: 'Home Screen', description: 'Visual skill categories (electrician, carpenter, driver, cook) and quick search.', tag: 'Home' },
      { name: 'Job Discovery', description: 'Map and list view showing verified local openings with daily wage tags.', tag: 'Job Discovery' },
      { name: 'Job Details', description: 'Clear work expectations, location distance, and direct hiring contact.', tag: 'Job Details' },
      { name: 'Quick Application', description: 'Fast apply with phone number and optional work photos.', tag: 'Application' },
      { name: 'Worker Profile', description: 'Verified credentials, contact details, and skill endorsements.', tag: 'Profile' },
    ],
    caseStudy: {
      overview:
        'KAAM is a live mobile-first employment platform designed specifically for local workers in Nepal, focusing on intuitive navigation, clear wages, and rapid communication.',
      problem:
        'Existing job platforms are built for corporate desktop users, requiring detailed resumes in English—excluding thousands of skilled carpenters, plumbers, and technicians.',
      goal:
        'Build an inclusive mobile interface with visual category icons, local Nepali terminology, transparent wage markers, and instant phone call connect.',
      userFlow:
        'Select Skill Trade → Browse Local Openings → View Job & Pay Details → One-Tap Direct Contact → Connection Established.',
      wireframes:
        'Drafted mobile-first wireframes prioritizing large touch targets (min 48px), visual pictograms, and minimal required text fields.',
      designSystem:
        'Warm editorial layout with earth green and orange accents, clear status tags, and generous whitespace for legibility in bright outdoor sunlight.',
      finalUI:
        'Card-based listings with prominent daily rate badges, walking distance indicators, and verified employer checkmarks.',
      prototype:
        'Interactive Figma prototype tested with local community members to validate icon recognition and application flow speed.',
      development:
        'Developed interactive React frontend prototype utilizing Tailwind CSS for fluid responsive breakpoints and fast load times on 3G networks.',
      challenges:
        'Designing a system that conveys job terms and safety requirements simply without overwhelming users with legal jargon.',
      whatILearned:
        'Learned the critical value of inclusive UX design, user empathy, and designing for diverse real-world digital literacy levels.',
    },
  },
  {
    id: 'fixit',
    title: 'FIXIT',
    subtitle: 'COMMUNITY PROBLEM REPORTING PLATFORM',
    category: 'COMMUNITY PROBLEM REPORTING PLATFORM',
    description:
      'A platform that helps citizens report community problems while allowing administrators to manage and classify reports using AI.',
    tags: ['FULL-STACK UI', 'REACT', 'JAVASCRIPT', 'PYTHON', 'FASTAPI', 'POSTGRESQL', 'AI/ML'],
    tools: ['React', 'JavaScript', 'Python', 'FastAPI', 'PostgreSQL', 'AI/ML'],
    technologies: ['React', 'JavaScript', 'Python', 'FastAPI', 'PostgreSQL', 'AI/ML', 'Tailwind CSS'],
    image: fixitImg,
    year: '2026',
    role: 'UI/UX Design · Frontend Development',
    client: 'Municipal Civic Tech · Concept Project',
    liveUrl: 'https://fixit-civic.demo',
    githubUrl: 'https://github.com/prakashyari/fixit-platform',
    figmaUrl: 'https://figma.com/@prakashyari/fixit',
    highlights: [
      '10-second photo reporting flow with automatic GPS and AI hazard classification',
      'Admin municipal command dashboard with urgency filters and resolution Kanban',
      'Public community feed allowing neighbors to upvote and track local fixes',
    ],
    features: [
      'Citizen mobile interface for snapping photos of potholes, leaks, or broken lights',
      'Intelligent report screen with AI auto-tagging and category suggestions',
      'Admin command dashboard with geographic heatmap and department assignment',
      'Real-time analytics tracking resolution speed and municipal department response',
    ],
    metrics: [
      { label: 'Reporting Time', value: '< 15s' },
      { label: 'AI Tag Accuracy', value: '92%' },
      { label: 'Workflow Stages', value: '4 Steps' },
    ],
    overview:
      'FIXIT empowers citizens to report civic infrastructure issues instantly while providing municipal teams an AI-assisted operational dashboard to prioritize and resolve reports efficiently.',
    mockupScreens: [
      { name: 'Citizen Interface', description: 'Mobile portal for quick photo capture and issue description.', tag: 'Citizen Portal' },
      { name: 'Report Screen', description: 'AI category prediction and automated location detection.', tag: 'Report Flow' },
      { name: 'Admin Dashboard', description: 'Multi-column Kanban showing In-Review, Dispatched, and Resolved tickets.', tag: 'Admin Dashboard' },
      { name: 'Analytics & Heatmap', description: 'Geospatial breakdown of neighborhood issue hotspots.', tag: 'Analytics' },
    ],
    caseStudy: {
      overview:
        'FIXIT is a dual-interface civic tech platform comprising a frictionless citizen report tool and a data-driven administrative resolution hub.',
      problem:
        'Public issue reporting is usually buried in bureaucratic government offices, leading to unaddressed hazards and citizen frustration.',
      goal:
        'Give citizens an instant way to report civic hazards in under 15 seconds, and empower city staff with an automated, AI-categorized dispatch dashboard.',
      userFlow:
        'Snap Photo → AI Hazard Detection → Confirm Location → Submit → Public Community Upvote → Municipal Dispatch → Issue Resolved.',
      wireframes:
        'Designed high-efficiency mobile wizard for citizens and dense multi-pane analytical dashboards for city operators in Figma.',
      designSystem:
        'Engineered a civic color hierarchy (Critical Orange, Resolved Green, In-Progress Blue) paired with high-contrast data tables and readable maps.',
      finalUI:
        'Responsive web interface with camera upload integration, interactive map views, and live resolution progression timelines.',
      prototype:
        'Figma prototype showcasing AI tag generation animations and interactive administrative status changes.',
      development:
        'Implemented responsive React UI with Tailwind CSS, connected to FastAPI endpoints with PostgreSQL and computer vision classification.',
      challenges:
        'Creating an interface that handles varying photo qualities and gives clear visual reassurance that the report was successfully logged.',
      whatILearned:
        'Mastered dashboard UX patterns, high-density data visualization, and coordinating requirements between everyday citizens and municipal managers.',
    },
  },
];

export const skillsData = {
  design: [
    'Figma',
    'Canva',
    'UI/UX Design',
    'Wireframing',
    'Prototyping',
    'Design Systems',
    'Visual Design',
    'Responsive Design',
    'Interaction Design',
  ],
  frontend: [
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'Tailwind CSS',
  ],
  tools: [
    'Git',
    'GitHub',
    'VS Code',
  ],
  learning: [
    'Cloud Computing',
    'Motion Design',
    'Advanced React',
    'Interactive Web Experiences',
  ],
  canvaNote: {
    title: 'Visual Design with Canva',
    description:
      'Used for social media graphics, presentation visuals, posters, marketing graphics, thumbnails, and simple branding. Figma remains my primary UI/UX design tool.',
  },
};

export const designSystemShowcase = {
  colors: [
    { name: 'Background', hex: '#F5F3EE', role: 'Warm Editorial Base', bg: 'bg-[#F5F3EE]', border: 'border-[#E2DFD7]' },
    { name: 'Primary Text', hex: '#111111', role: 'High-Contrast Headlines', bg: 'bg-[#111111]', text: 'text-white' },
    { name: 'Secondary Text', hex: '#6F6F6F', role: 'Subtitles & Microcopy', bg: 'bg-[#6F6F6F]', text: 'text-white' },
    { name: 'Primary Accent', hex: '#FF5A36', role: 'Signature Orange', bg: 'bg-[#FF5A36]', text: 'text-white' },
    { name: 'Secondary Accent', hex: '#263BFF', role: 'Interactive Blue Accent', bg: 'bg-[#263BFF]', text: 'text-white' },
    { name: 'Card White', hex: '#FFFFFF', role: 'Surfaces & Modals', bg: 'bg-[#FFFFFF]', border: 'border-[#E2DFD7]' },
  ],
  typography: [
    { level: 'HERO DISPLAY', size: '80–120px', sample: 'DESIGNING DIGITAL EXPERIENCES.', font: 'Space Grotesk' },
    { level: 'SECTION HEADING', size: '48–72px', sample: 'THINGS I\'VE BUILT.', font: 'Space Grotesk' },
    { level: 'SUBHEADING', size: '24–32px', sample: 'FOOD DELIVERY EXPERIENCE', font: 'Space Grotesk' },
    { level: 'BODY TEXT', size: '16–18px', sample: 'Turning ideas into clean, responsive digital experiences.', font: 'Manrope' },
    { level: 'TRACKED LABEL', size: '12–14px', sample: '02 / SELECTED WORK · NEPAL', font: 'Space Grotesk' },
  ],
  components: [
    { type: 'Primary Button', label: 'VIEW WORK →', variant: 'primary' },
    { type: 'Secondary Button', label: 'DOWNLOAD CV →', variant: 'secondary' },
    { type: 'Outline Button', label: 'FIGMA PROTOTYPE ↗', variant: 'outline' },
    { type: 'Status Chip', label: 'AVAILABLE FOR WORK', variant: 'chip' },
  ],
};
