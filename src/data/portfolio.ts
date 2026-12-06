export type Lang = "en" | "ar";

export interface BilingualText {
  en: string;
  ar: string;
}

export interface CareerItem {
  id: string;
  period: BilingualText;
  badge: BilingualText;
  isCurrent?: boolean;
  isFeatured?: boolean;
  role: BilingualText;
  company: BilingualText;
  location: BilingualText;
  summary: BilingualText;
  highlights: BilingualText[];
  systems?: BilingualText[];
  strategicNote?: BilingualText;
  tags: string[];
}

export interface ProjectItem {
  slug: string;
  code: string;
  category: "social-ai" | "mobile" | "erp-crm" | "web";
  categoryLabel: BilingualText;
  title: BilingualText;
  tagline: BilingualText;
  metric: BilingualText;
  period: string;
  role: BilingualText;
  summary: BilingualText;
  challenge: BilingualText;
  solution: BilingualText;
  architecture: BilingualText[];
  stack: string[];
  specialtySlugs: string[];
}

export interface SpecialtyItem {
  slug: string;
  code: string;
  title: BilingualText;
  shortDesc: BilingualText;
  heroStatement: BilingualText;
  experienceYears: string;
  overview: BilingualText;
  pillars: {
    title: BilingualText;
    desc: BilingualText;
  }[];
  deliverables: BilingualText[];
  stack: string[];
}

export const PROFILE = {
  name: {
    en: "Abdul Razzaq Matary",
    ar: "عبد الرزاق مطرية",
  },
  monogram: "AM",
  eyebrow: {
    en: "SOFTWARE ENGINEER · FULL STACK ARCHITECT · PRODUCT MANAGER",
    ar: "مهندس برمجيات · مطور متكامل · مدير منتجات تقنية",
  },
  currentStatus: {
    en: "Senior Software Engineer @ PEA Automation",
    ar: "مهندس برمجيات أول (Senior Software Engineer) @ PEA Automation",
  },
  location: {
    en: "Amman, Jordan",
    ar: "عمّان، الأردن",
  },
  lead: {
    en: "Building high-scale mobile platforms, resilient backend architectures, and AI-driven product experiences for over 7 years — from 50K+ download consumer apps to multi-tenant ERPs and advanced video processing and media engineering.",
    ar: "خبرة تتجاوز 7 سنوات في هندسة وبناء تطبيقات الموبايل عالية الأداء، الأنظمة الخلفية القابلة للتوسع، وحلول الذكاء الاصطناعي — بدءاً من تطبيقات تعليمية تجاوزت 50 ألف تنزيل وصولاً إلى أنظمة ERP وخبرة متقدمة في مجال معالجة الفيديوهات.",
  },
  email: "abedmatariyah@gmail.com",
  phone: "+962 78 255 6917",
  stats: [
    {
      value: "7+",
      label: { en: "Years Experience", ar: "سنوات خبرة" },
    },
    {
      value: "50K+",
      label: { en: "App Downloads", ar: "تنزيل للتطبيقات" },
    },
    {
      value: "20+",
      label: { en: "Companies on ERP", ar: "شركة تستخدم الـ ERP" },
    },
    {
      value: "1M+",
      label: { en: "User-Scale Architecture", ar: "معمارية لملايين المستخدمين" },
    },
  ],
};

export const CAREER_TIMELINE: CareerItem[] = [
  {
    id: "pea-pm",
    period: { en: "2025 — Present", ar: "2025 — الحاضر" },
    badge: { en: "Current Role", ar: "العمل الحالي" },
    isCurrent: true,
    role: { en: "Senior Software Engineer", ar: "مهندس برمجيات أول (Senior Software Engineer)" },
    company: { en: "PEA Automation", ar: "PEA Automation" },
    location: { en: "Amman, Jordan", ar: "عمّان، الأردن" },
    summary: {
      en: "Leading product strategy and cross-functional delivery at PEA Automation — specializing in Accounting Systems, ERP, CRM, and Enterprise Solutions, while building AI Agents and intelligent automation solutions that help businesses streamline operations and scale.",
      ar: "قيادة استراتيجية المنتجات وإدارة تسليم الأنظمة البرمجية في شركة PEA Automation — المتخصصة في تصميم الأنظمة المحاسبية، أنظمة الـ ERP و الـ CRM، والحلول المؤسسية (Enterprise Solutions)، إلى جانب تطوير وكلاء الذكاء الاصطناعي (AI Agents) وحلول ذكية تساعد الشركات على النمو والأتمتة.",
    },
    highlights: [
      {
        en: "Spearhead product roadmaps for Accounting, ERP, CRM, and Enterprise Solutions tailored to growing businesses.",
        ar: "قيادة خارطة طريق المنتجات للأنظمة المحاسبية، أنظمة الـ ERP و الـ CRM، والحلول المؤسسية المصممة لنمو الشركات.",
      },
      {
        en: "Architect and ship AI Agents and intelligent automation workflows that reduce manual overhead and accelerate decision-making.",
        ar: "تصميم وإطلاق وكلاء الذكاء الاصطناعي (AI Agents) وحلول الأتمتة الذكية لتقليل الجهد اليدوي وتسريع اتخاذ القرار.",
      },
      {
        en: "Bridge engineering teams, UI/UX, and business stakeholders to deliver high-impact enterprise products predictably.",
        ar: "الربط بين فرق التطوير، تجربة المستخدم، وأصحاب المصلحة لضمان تسليم منتجات مؤسسية ذات أثر فعلي.",
      },
    ],
    tags: ["Product Strategy", "AI Agents", "Accounting & ERP", "CRM & Enterprise Solutions"],
  },
  {
    id: "freedoms",
    period: { en: "2023 — 2025", ar: "2023 — 2025" },
    badge: { en: "Social Platform", ar: "منصة تواصل اجتماعي" },
    isFeatured: true,
    role: { en: "Senior Software Engineer", ar: "مهندس برمجيات أول (Senior Software Engineer)" },
    company: { en: "Freedoms", ar: "Freedoms" },
    location: { en: "Social Media Platform", ar: "منصة تواصل اجتماعي" },
    summary: {
      en: "Responsible for end-to-end engineering across Mobile, Backend, and Database architecture. Built AI recommendation systems, advanced video processing pipelines, and in-memory preloading for hundreds of Reels videos — ensuring seamless UX even on low-end devices and slow connections.",
      ar: "المسؤول عن تطوير المنصة بالكامل على مستوى الموبايل، الباك إند، وقواعد البيانات. عملت على بناء أنظمة التوصية بالذكاء الاصطناعي (Recommendation System)، معالجة الفيديوهات المتقدمة، وإدارة مئات فيديوهات الريلز في الذاكرة مع تقنيات التحميل المسبق (Preloading).",
    },
    highlights: [
      {
        en: "Lead mobile application development using Flutter & GetX.",
        ar: "قيادة تطوير تطبيق الموبايل باستخدام Flutter و GetX.",
      },
      {
        en: "Develop and maintain backend services using PHP & MySQL.",
        ar: "تطوير وصيانة خدمات الباك إند باستخدام PHP و MySQL.",
      },
      {
        en: "Design and manage scalable database architecture capable of handling thousands of requests per second and supporting a large number of active users.",
        ar: "تصميم وإدارة معمارية قواعد بيانات قابلة للتوسع قادرة على معالجة آلاف الطلبات في الثانية ودعم عدد كبير من المستخدمين النشطين.",
      },
      {
        en: "Implement AI algorithms for video recommendations and content suggestions.",
        ar: "تطبيق خوارزميات الذكاء الاصطناعي لتوصيات الفيديو واقتراح المحتوى.",
      },
      {
        en: "Optimize UI/UX and resolve complex technical issues.",
        ar: "تحسين واجهة وتجربة المستخدم (UI/UX) وحل المشكلات التقنية المعقدة.",
      },
      {
        en: "Ensure application performance on low-end devices and slow internet connections.",
        ar: "ضمان سلاسة وأداء التطبيق على الأجهزة الضعيفة واتصالات الإنترنت البطيئة.",
      },
      {
        en: "Develop advanced search system for content discovery.",
        ar: "تطوير نظام بحث متقدم لاكتشاف المحتوى بسهولة وسرعة.",
      },
      {
        en: "Build complete story system with integrated photo editor.",
        ar: "بناء نظام قصص (Stories) متكامل مع محرر صور مدمج.",
      },
    ],
    systems: [
      { en: "Large-Scale Caching System", ar: "نظام تخزين مؤقت واسع النطاق (Caching)" },
      { en: "Video Processing & Reels Memory Engine", ar: "معالجة الفيديو وإدارة آلاف الريلز في الذاكرة" },
      { en: "Intelligent Preloading", ar: "التحميل المسبق الذكي (Preloading)" },
      { en: "Offline Functionality", ar: "العمل دون اتصال (Offline Mode)" },
      { en: "Microservices Architecture", ar: "معمارية الخدمات المصغرة (Microservices)" },
      { en: "End-to-End Security", ar: "أمان شامل من الطرف إلى الطرف" },
      { en: "Real-Time Notification System", ar: "نظام إشعارات فوري" },
      { en: "Database Optimization", ar: "تحسين أداء قواعد البيانات" },
      { en: "WebView Pages & Hybrid Flows", ar: "صفحات WebView وتكاملات الويب" },
      { en: "Robust Media Handling & AI", ar: "معالجة وسائط متقدمة وذكاء اصطناعي" },
    ],
    strategicNote: {
      en: "High-Impact Project Pending Strategic Discussion",
      ar: "مشروع عالي التأثير قيد المناقشة الاستراتيجية (High-Impact Project Pending Strategic Discussion)",
    },
    tags: ["Flutter & GetX", "PHP & MySQL", "AI Recommendations", "Video Processing", "Preloading"],
  },
  {
    id: "pea-erp",
    period: { en: "2022 — 2023", ar: "2022 — 2023" },
    badge: { en: "Enterprise ERP", ar: "أنظمة ERP" },
    role: { en: "Mobile Software Engineer (ERP Systems)", ar: "مهندس برمجيات موبايل (أنظمة ERP)" },
    company: { en: "PEA Automation", ar: "PEA Automation" },
    location: { en: "Amman, Jordan", ar: "عمّان، الأردن" },
    summary: {
      en: "Owned the mobile engineering track for more than 3 enterprise ERP systems serving over 20 companies, delivering reliable field operations, inventory tracking, and real-time synchronization.",
      ar: "توليت مسؤولية تطوير جزء الموبايل لأكثر من 3 أنظمة ERP متكاملة تخدم أكثر من 20 شركة، مع ضمان استقرار العمليات الميدانية والمزامنة الفورية للبيانات.",
    },
    highlights: [
      {
        en: "Architected and shipped mobile clients for 3+ distinct ERP platforms used daily by 20+ businesses.",
        ar: "تصميم وإطلاق تطبيقات الموبايل لأكثر من 3 أنظمة ERP تخدم يومياً أكثر من 20 شركة.",
      },
      {
        en: "Built offline-resilient workflows, barcode/inventory modules, and secure RESTful API integrations.",
        ar: "تطوير تدفقات عمل تدعم الانقطاع المؤقت للإنترنت مع تكاملات RESTful API آمنة.",
      },
    ],
    tags: ["Flutter", "3+ ERP Systems", "20+ Companies", "RESTful APIs", "Offline Sync"],
  },
  {
    id: "freelance",
    period: { en: "2018 — 2022", ar: "2018 — 2022" },
    badge: { en: "Freelancer", ar: "عمل حر" },
    role: { en: "Independent Software & Web Developer", ar: "مطور برمجيات ومواقع مستقل (Freelancer)" },
    company: { en: "Independent Projects", ar: "مشاريع مستقلة" },
    location: { en: "Remote", ar: "عن بُعد" },
    summary: {
      en: "Started my career building end-to-end web and mobile products for clients and independent launches — shipping PHP/WordPress platforms, Gym Management Systems, and high-traction educational mobile apps.",
      ar: "بداية المسيرة المهنية في العمل الحر ببناء مواقع وتطبيقات متكاملة — شملت مواقع شخصية وأنظمة إدارة أندية رياضية (Gyms) باستخدام PHP و WordPress، بالإضافة إلى تطبيقات موبايل حققت عشرات الآلاف من التنزيلات.",
    },
    highlights: [
      {
        en: "English Learning App — 30,000+ downloads, powered by Python backend services, Firebase, and Flutter.",
        ar: "تطبيق تعلم اللغة الإنجليزية — أكثر من 30,000 تنزيل، مطور باستخدام بايثون و Firebase و Flutter.",
      },
      {
        en: "Driving Theory Learning App — 20,000+ downloads with interactive lessons and exam simulations.",
        ar: "تطبيق تعليم قيادة السيارات — أكثر من 20,000 تنزيل مع دروس تفاعلية واختبارات.",
      },
      {
        en: "Gym Management Systems, Marketing Agency CRMs, personal websites, and custom blogs using PHP & WordPress.",
        ar: "بناء أنظمة إدارة الصالات الرياضية (Gyms)، أنظمة CRM لشركات التسويق، ومواقع شخصية باستخدام PHP و WordPress.",
      },
    ],
    tags: ["PHP & WordPress", "Python", "Flutter", "Firebase", "Gym Systems", "CRM"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "freedoms-social-platform",
    code: "PRJ-01",
    category: "social-ai",
    categoryLabel: { en: "Social Media & AI Video", ar: "تواصل اجتماعي وذكاء اصطناعي" },
    title: {
      en: "Freedoms — Social Media & Reels Engine",
      ar: "Freedoms — منصة التواصل الاجتماعي ومحرك الريلز",
    },
    tagline: {
      en: "Million-user scale architecture with AI recommendations & in-memory video preloading.",
      ar: "معمارية تدعم ملايين المستخدمين مع توصيات الذكاء الاصطناعي والتحميل المسبق للفيديو.",
    },
    metric: { en: "Millions-Scale · K-RPS", ar: "نطاق ملايين المستخدمين" },
    period: "2023 — 2025",
    role: { en: "Senior Software Engineer (Mobile, Backend & DB)", ar: "مهندس برمجيات أول (موبايل، باك إند وقواعد بيانات)" },
    summary: {
      en: "End-to-end engineering of a high-throughput social platform featuring short-form Reels video feeds, AI content recommendations, a full Story system with an integrated photo editor, and resilient offline caching.",
      ar: "هندسة وتطوير شامل لمنصة تواصل اجتماعي متكاملة تضم فيديوهات قصيرة (Reels)، خوارزميات توصية بالذكاء الاصطناعي، نظام قصص متكامل مع محرر صور، وأداء عالٍ على الأجهزة الضعيفة.",
    },
    challenge: {
      en: "Rendering thousands of short-form videos smoothly without memory crashes or buffering delays, while serving thousands of database requests per second on slow connections and low-end mobile hardware.",
      ar: "تشغيل آلاف الفيديوهات القصيرة بسلاسة في الذاكرة دون استهلاك مفرط أو تقطيع، مع معالجة آلاف الطلبات في الثانية على قواعد البيانات وضمان العمل بكفاءة على الأجهزة الضعيفة والشبكات البطيئة.",
    },
    solution: {
      en: "Engineered a custom in-memory video preloading and eviction pipeline in Flutter/GetX paired with PHP/MySQL microservices, multi-tier caching, and AI recommendation ranking.",
      ar: "تصميم نظام ذكي للتحميل المسبق وإدارة الذاكرة (Preloading & Memory Management) في Flutter/GetX، مع خدمات PHP و MySQL محسّنة، تخزين مؤقت متعدد الطبقات، وخوارزميات توصية بالذكاء الاصطناعي.",
    },
    architecture: [
      { en: "Flutter & GetX mobile client with custom video pool & memory lifecycle", ar: "تطبيق Flutter و GetX مع إدارة متقدمة لذاكرة الفيديو" },
      { en: "PHP & MySQL microservices engineered for thousands of RPS", ar: "خدمات PHP و MySQL مصممة لتحمل آلاف الطلبات بالثانية" },
      { en: "AI recommendation & advanced content discovery search engine", ar: "محرك توصيات ذكاء اصطناعي ونظام بحث متقدم لاكتشاف المحتوى" },
      { en: "Integrated Story system with built-in photo editor & end-to-end security", ar: "نظام قصص مع محرر صور مدمج وأمان شامل للبيانات" },
    ],
    stack: ["Flutter", "GetX", "PHP", "MySQL", "AI Recommendations", "Video Processing", "Microservices", "Caching"],
    specialtySlugs: ["software-engineering", "mobile-development", "backend-engineering", "ai-engineering", "computer-vision"],
  },
  {
    slug: "pea-multi-tenant-erp-platform",
    code: "PRJ-02",
    category: "erp-crm",
    categoryLabel: { en: "Enterprise ERP & AI", ar: "أنظمة ERP وذكاء اصطناعي" },
    title: {
      en: "PEA Automation — Multi-Tenant ERP & Accounting Platform",
      ar: "PEA Automation — نظام ERP مؤسسي متعدد الشركات (Multi-Tenant)",
    },
    tagline: {
      en: "15 decoupled modules, complex workflow integrations, embedded AI Agent assistant & decision-support analytics.",
      ar: "15 موديول أعمال معزول، ربط وتنفيذ معقد يناسب سير عمل الشركات، وكيل ذكاء اصطناعي مساعد وتحليل بيانات لدعم اتخاذ القرار.",
    },
    metric: { en: "15 Modules · AI & Analytics", ar: "15 موديول · AI وتحليل بيانات" },
    period: "2025 — Present",
    role: {
      en: "Senior Software Engineer @ PEA Automation",
      ar: "مهندس برمجيات أول (Senior Software Engineer) @ PEA Automation",
    },
    summary: {
      en: "Led the development of a comprehensive, multi-company ERP platform designed for Startups and Medium-sized businesses. The system brings together web and mobile apps (iOS & Android), advanced dashboards for admins and employees, dedicated apps for drivers, fine-grained role-based permissions, fleet management & live tracking, HR management, accounting, an AI assistant to help teams complete daily tasks effortlessly, and smart analytics to support better business decisions.",
      ar: "قيادة تطوير نظام ERP شامل ومتعدد الشركات مصمم خصيصاً ليناسب الشركات الصغيرة (Startups) والمتوسطة. يجمع النظام بين تطبيقات الويب والموبايل (iOS و Android)، لوحات تحكم (Dashboards) متقدمة للمدراء والموظفين، تطبيقات مخصصة للسائقين، نظام صلاحيات متكامل، إدارة أسطول المركبات والتتبع، إدارة الموارد البشرية، المحاسبة، مساعد ذكاء اصطناعي يسهل على الفرق تنفيذ مهامها اليومية، وتحليلات ذكية لدعم اتخاذ القرارات.",
    },
    challenge: {
      en: "Building a scalable multi-tenant ERP & double-entry accounting system that adapts to Startups and Medium-sized businesses with complex cross-module integrations, tailored workflows, automated task execution, and actionable analytics.",
      ar: "بناء نظام ERP ومحاسبة متعدد الشركات قابل للتوسع يناسب الشركات الصغيرة (Startups) والمتوسطة، مع استيعاب الربط والتنفيذ المعقد لسير عمل كل شركة، وتمكين الفرق من تنفيذ المهام بسهولة وتحليل البيانات لاتخاذ قرارات دقيقة.",
    },
    solution: {
      en: "Designed a Microservices-based architecture in Node.js, TypeScript, Express 5, and PostgreSQL with Strategy, Hook, Enricher, Decorator, and Resolver patterns — unifying Web Frontend, iOS & Android mobile apps, an embedded AI Agent assistant, decision-support analytics, Redis caching, and Socket.io real-time events.",
      ar: "تصميم معمارية Microservices باستخدام Node.js و TypeScript و Express 5 و PostgreSQL، مع أنماط Hooks و Enrichers و Strategies و Decorators و Resolvers، وربط واجهة الويب وتطبيقات الموبايل (iOS و Android) والباك إند مع وكيل ذكاء اصطناعي مساعد ولوحات تحليل بيانات، مع Redis و Socket.io.",
    },
    architecture: [
      {
        en: "Microservices architecture across 15 decoupled modules — built to scale from Startups to Medium-sized enterprises",
        ar: "معمارية Microservices عبر 15 موديول مستقل — مصممة لتناسب الشركات الصغيرة (Startups) والمتوسطة وقابلة للتوسع",
      },
      {
        en: "Full ecosystem: Web Frontend, iOS & Android Mobile Apps (Flutter), and Backend APIs",
        ar: "منظومة متكاملة تشمل واجهة ويب، تطبيق موبايل iOS و Android (Flutter)، وخدمات باك إند",
      },
      {
        en: "Embedded AI Agent assistant inside the ERP & real-time data analytics for executive decision-making",
        ar: "وكيل ذكاء اصطناعي مساعد داخل الـ ERP وتحليل بيانات لحظي للمساعدة في اتخاذ القرارات",
      },
      {
        en: "Complex workflow integrations & Double-Entry Accounting Engine tailored to each company",
        ar: "ربط وتنفيذ معقد يناسب سير عمل الشركات مع محرك محاسبي (Double-Entry) متكامل",
      },
    ],
    stack: ["Node.js", "TypeScript", "Express 5", "PostgreSQL", "Redis", "Flutter", "Socket.io", "AWS S3", "AI Agent", "Jest"],
    specialtySlugs: ["software-engineering", "erp-crm-systems", "backend-engineering", "mobile-development", "ai-engineering"],
  },
  {
    slug: "english-learning-app",
    code: "PRJ-02",
    category: "mobile",
    categoryLabel: { en: "Consumer EdTech", ar: "تطبيقات تعليمية" },
    title: {
      en: "English Learning Platform",
      ar: "تطبيق تعلم اللغة الإنجليزية",
    },
    tagline: {
      en: "Interactive language learning app with 30,000+ organic downloads.",
      ar: "تطبيق تفاعلي لتعلم الإنجليزية حقق أكثر من 30 ألف تنزيل.",
    },
    metric: { en: "30,000+ Downloads", ar: "+30,000 تنزيل" },
    period: "2020 — 2022",
    role: { en: "Creator & Full Stack Mobile Developer", ar: "مؤسس ومطور متكامل" },
    summary: {
      en: "A comprehensive English learning application featuring structured lessons, pronunciation practice, progress analytics, and offline-first local storage powered by Python backend services and Flutter.",
      ar: "تطبيق احترافي لتعلم اللغة الإنجليزية يضم دروساً تفاعلية، أدوات نطق، تتبع التقدم، وتخزين محلي للعمل بدون إنترنت، مبني باستخدام Python و Flutter.",
    },
    challenge: {
      en: "Keeping learners engaged with fast audio/lesson playback even when offline, while automating content indexing and curriculum updates.",
      ar: "الحفاظ على تفاعل المتعلمين وسرعة تشغيل الدروس الصوتية حتى دون اتصال بالإنترنت مع أتمتة تحديث المحتوى التعليمي.",
    },
    solution: {
      en: "Built a Python-based content processing & API layer paired with a responsive Flutter/GetX app using SQLite for instant offline lesson access.",
      ar: "بناء خدمات معالجة المحتوى والـ APIs بلغة بايثون، مع واجهة Flutter سريعة وتخزين SQLite محلي للوصول الفوري.",
    },
    architecture: [
      { en: "Python backend for content processing & API delivery", ar: "خادم Python لمعالجة المحتوى وتقديم واجهات البرمجة" },
      { en: "Flutter & GetX state management with clean responsive UI", ar: "تطبيق Flutter مع GetX لإدارة الحالة وواجهة سريعة الاستجابة" },
      { en: "SQLite local database for full offline study", ar: "قاعدة بيانات SQLite محلية للدراسة بدون إنترنت" },
    ],
    stack: ["Python", "Flutter", "GetX", "SQLite", "REST APIs"],
    specialtySlugs: ["mobile-development", "backend-engineering", "software-engineering"],
  },
  {
    slug: "driving-theory-app",
    code: "PRJ-03",
    category: "mobile",
    categoryLabel: { en: "Consumer EdTech", ar: "تطبيقات تعليمية" },
    title: {
      en: "Driving Theory Learning App",
      ar: "تطبيق تعليم قيادة السيارات النظري",
    },
    tagline: {
      en: "Traffic rules & exam preparation app with 20,000+ downloads.",
      ar: "تطبيق شامل لتعليم قواعد السير والاختبارات النظرية بأكثر من 20 ألف تنزيل.",
    },
    metric: { en: "20,000+ Downloads", ar: "+20,000 تنزيل" },
    period: "2020 — 2022",
    role: { en: "Lead Mobile Developer", ar: "مطور التطبيق الرئيسي" },
    summary: {
      en: "Designed and launched a mobile learning companion for driving theory exams, offering categorized traffic signs, mock tests, mistake tracking, and instant feedback.",
      ar: "تصميم وإطلاق تطبيق متخصص للتحضير لاختبار القيادة النظري، يشمل شواخص المرور، اختبارات تجريبية، وتتبع الأخطاء.",
    },
    challenge: {
      en: "Making dense traffic regulations intuitive and fast to study on entry-level smartphones.",
      ar: "تبسيط القوانين المرورية الكثيرة وتقديمها بتجربة سريعة وخفيفة على جميع الهواتف.",
    },
    solution: {
      en: "Crafted a lightweight, offline-capable Flutter architecture with visual sign categorization and timed exam simulations.",
      ar: "بناء تطبيق خفيف يعمل دون إنترنت مع تصنيفات بصرية للشواخص ومحاكاة واقعية للامتحان.",
    },
    architecture: [
      { en: "Interactive mock exam engine with instant scoring", ar: "محرك اختبارات تجريبية تفاعلي مع تصحيح فوري" },
      { en: "Offline asset caching for traffic signs & diagrams", ar: "تخزين محلي للصور والشواخص المرورية" },
    ],
    stack: ["Flutter", "SQLite", "REST APIs", "UI/UX"],
    specialtySlugs: ["mobile-development", "software-engineering"],
  },
  {
    slug: "pea-erp-mobile-suite",
    code: "PRJ-04",
    category: "erp-crm",
    categoryLabel: { en: "Enterprise ERP", ar: "أنظمة ERP للمؤسسات" },
    title: {
      en: "Enterprise ERP Mobile Suite",
      ar: "حزمة تطبيقات الموبايل لأنظمة الـ ERP",
    },
    tagline: {
      en: "Mobile engineering across 3+ ERP systems serving 20+ companies.",
      ar: "تطوير جزء الموبايل لأكثر من 3 أنظمة ERP تخدم أكثر من 20 شركة.",
    },
    metric: { en: "3+ ERPs · 20+ Companies", ar: "+3 أنظمة · +20 شركة" },
    period: "2022 — 2023",
    role: { en: "Mobile Software Engineer @ PEA Automation", ar: "مهندس برمجيات موبايل @ PEA Automation" },
    summary: {
      en: "Led mobile application development for multiple enterprise ERP platforms at PEA Automation, enabling field teams, warehouses, and executives across 20+ companies to operate seamlessly.",
      ar: "قيادة تطوير تطبيقات الموبايل لعدة أنظمة ERP في شركة PEA Automation، لتمكين فرق الميدان والمستودعات والإدارة في أكثر من 20 شركة من العمل بكفاءة.",
    },
    challenge: {
      en: "Supporting diverse multi-company business rules, complex ERP permissions, and unreliable field connectivity without data loss.",
      ar: "دعم قواعد عمل متعددة الشركات، صلاحيات معقدة، واتصالات إنترنت غير مستقرة في الميدان دون فقدان أي بيانات.",
    },
    solution: {
      en: "Built modular Flutter ERP clients with role-based access, queued offline mutations, and standardized RESTful API sync.",
      ar: "تطوير تطبيقات Flutter معيارية تدعم الصلاحيات المتعددة، طوابير المزامنة دون اتصال، وتكاملات API موثوقة.",
    },
    architecture: [
      { en: "Multi-tenant mobile architecture serving 20+ client organizations", ar: "معمارية متعددة المستأجرين تخدم أكثر من 20 شركة" },
      { en: "Inventory, sales, approvals & executive dashboard modules", ar: "وحدات المخزون، المبيعات، الموافقات، وتقارير الإدارة" },
    ],
    stack: ["Flutter", "ERP Architecture", "RESTful APIs", "Offline Sync", "Clean Code"],
    specialtySlugs: ["erp-crm-systems", "mobile-development", "software-engineering"],
  },
  {
    slug: "gym-management-system",
    code: "PRJ-05",
    category: "web",
    categoryLabel: { en: "Web & Business Systems", ar: "أنظمة ويب وإدارة" },
    title: {
      en: "Gym Management & Membership System",
      ar: "نظام إدارة الصالات الرياضية (Gyms)",
    },
    tagline: {
      en: "End-to-end member subscriptions, attendance, and billing built with PHP.",
      ar: "نظام متكامل لإدارة الاشتراكات، الحضور، والفواتير باستخدام PHP.",
    },
    metric: { en: "Full Business Suite", ar: "نظام إدارة متكامل" },
    period: "2018 — 2022",
    role: { en: "Full Stack PHP Developer", ar: "مطور ويب متكامل (PHP)" },
    summary: {
      en: "Custom web platform for fitness clubs to manage memberships, renewals, trainer schedules, financial reports, and member check-ins.",
      ar: "منصة ويب مخصصة لإدارة الأندية الرياضية تشمل اشتراكات الأعضاء، التجديدات، جداول المدربين، والتقارير المالية.",
    },
    challenge: {
      en: "Replacing error-prone spreadsheets with a fast, easy-to-use reception dashboard.",
      ar: "استبدال الجداول اليدوية بنظام استقبال سريع وسهل الاستخدام لتقليل الأخطاء المالية والإدارية.",
    },
    solution: {
      en: "Delivered a PHP & MySQL web application with automated expiry alerts and clear daily revenue reporting.",
      ar: "تطوير نظام ويب بلغة PHP و MySQL مع تنبيهات انتهاء الاشتراك وتقارير مالية يومية دقيقة.",
    },
    architecture: [
      { en: "PHP & MySQL relational schema for memberships & billing", ar: "قاعدة بيانات MySQL وهيكلة PHP لإدارة الاشتراكات والفواتير" },
      { en: "Responsive admin & reception web interface", ar: "لوحة تحكم واستقبال متجاوبة وسريعة" },
    ],
    stack: ["PHP", "MySQL", "HTML/CSS/JS", "WordPress"],
    specialtySlugs: ["erp-crm-systems", "backend-engineering", "frontend-engineering"],
  },
  {
    slug: "marketing-crm-web",
    code: "PRJ-06",
    category: "erp-crm",
    categoryLabel: { en: "CRM & Web Platforms", ar: "أنظمة CRM ومنصات ويب" },
    title: {
      en: "Marketing Agency CRM & WordPress Platforms",
      ar: "نظام CRM لشركات التسويق ومواقع WordPress",
    },
    tagline: {
      en: "Custom CRM workflows, personal brand sites, and high-speed WordPress builds.",
      ar: "أنظمة إدارة عملاء مخصصة ومواقع شخصية وتجارية باستخدام PHP و WordPress.",
    },
    metric: { en: "Multiple Client Launches", ar: "إطلاقات متعددة للعملاء" },
    period: "2018 — 2022",
    role: { en: "Freelance Full Stack Developer", ar: "مطور مستقل" },
    summary: {
      en: "Engineered custom CRM tools for marketing companies to track leads, campaigns, and client retainers, alongside bespoke PHP & WordPress websites.",
      ar: "تطوير أنظمة CRM مخصصة لشركات التسويق لمتابعة العملاء المحتملين والحملات، إلى جانب مواقع شخصية وتجارية مبنية بـ PHP و WordPress.",
    },
    challenge: {
      en: "Off-the-shelf CRMs were either too bloated or lacked localized agency workflows.",
      ar: "الأنظمة الجاهزة كانت معقدة أو لا تناسب طبيعة عمل شركات التسويق المحلية.",
    },
    solution: {
      en: "Built tailored web pipelines in PHP/WordPress with custom post types, client portals, and clean UI.",
      ar: "تطوير أنظمة مرنة بـ PHP و WordPress مع بوابات عملاء وواجهات نظيفة وسريعة.",
    },
    architecture: [
      { en: "Custom PHP & WordPress plugin/theme engineering", ar: "برمجة إضافات وقوالب مخصصة لـ PHP و WordPress" },
      { en: "Lead pipeline, task tracking & client reporting", ar: "تتبع العملاء المحتملين والمهام وتقارير الأداء" },
    ],
    stack: ["PHP", "WordPress", "MySQL", "JavaScript", "REST APIs"],
    specialtySlugs: ["erp-crm-systems", "frontend-engineering", "backend-engineering"],
  },
];

export const SPECIALTIES: SpecialtyItem[] = [
  {
    slug: "software-engineering",
    code: "SPEC-01",
    title: { en: "Software Engineering", ar: "هندسة البرمجيات (Software Engineering)" },
    shortDesc: {
      en: "End-to-end system design, clean architecture, microservices, and product-minded engineering.",
      ar: "تصميم الأنظمة المتكاملة، الكود النظيف، الخدمات المصغرة، والهندسة الموجهة للمنتج.",
    },
    heroStatement: {
      en: "Senior Software Engineer with 7+ years of experience building scalable, high-performance systems, resilient APIs, and cross-platform mobile & web ecosystems — engineered for reliability, security, and real-world growth.",
      ar: "مهندس برمجيات سينيور بخبرة تتجاوز 7 سنوات في تصميم وبناء أنظمة قابلة للتوسع، واجهات برمجة عالية الأداء، ومنظومات ويب وموبايل متكاملة — مصممة لتحقيق الموثوقية والأمان والنمو المستدام في بيئة الإنتاج.",
    },
    experienceYears: "7+ Years",
    overview: {
      en: "I build end-to-end software systems across Mobile, Web, and Backend — with hands-on experience operating and scaling live production environments. Beyond application code, I handle data management and database optimization, enforce end-to-end security best practices, and manage DevOps workflows including CI/CD, server administration, and reliable deployments.",
      ar: "أعمل على بناء أنظمة برمجية متكاملة تشمل الموبايل، الويب، والباك إند — مع خبرة عملية مباشرة في تشغيل وإدارة أنظمة الإنتاج الفعلية (Production) وضمان استقرارها وأدائها العالي. كما أشرف على إدارة البيانات وقواعد البيانات وتحسينها، وتطبيق معايير الحماية والأمان (Security)، بالإضافة إلى مهام الـ DevOps وإدارة الخوادم والنشر المستمر (CI/CD) من مرحلة التطوير حتى الإطلاق",
    },
    pillars: [
      {
        title: { en: "Microservices", ar: "Microservices" },
        desc: {
          en: "Built production platforms using decoupled Microservices architectures — enabling independent scaling, clean service boundaries, and reliable handling of thousands of requests per second.",
          ar: "خبرة عملية في بناء مشاريع ببنية Microservices معزولة الحدود، مما يتيح توسع كل خدمة بشكل مستقل واستيعاب آلاف الطلبات في الثانية بكفاءة واستقرار.",
        },
      },
      {
        title: { en: "Security", ar: "Security" },
        desc: {
          en: "Applying and auditing international security standards such as ISO 27001 and OWASP guidelines — enforcing strict access control, data encryption, and continuous security reviews across production systems.",
          ar: "تطبيق ومراجعة معايير الأمان العالمية مثل ISO 27001 و OWASP، مع فرض ضوابط الوصول الصارمة، تشفير البيانات، وإجراء المراجعات الأمنية المستمرة لحماية أنظمة الإنتاج وبيانات الشركات.",
        },
      },
      {
        title: { en: "Production & Monitoring", ar: "Production & Monitoring" },
        desc: {
          en: "Managed live production servers, CI/CD pipelines, real-time error tracking, and performance monitoring — ensuring high availability, fast incident response, and zero-downtime releases.",
          ar: "خبرة عملية في إدارة بيئات الإنتاج (Production) و (CI/CD)، مع مراقبة الأداء وتتبع الأخطاء لحظياً لضمان استمرارية العمل وسرعة معالجة الأعطال دون توقف للخدمة.",
        },
      },
    ],
    deliverables: [
      {
        en: "Built and scaled enterprise ERP & accounting platforms serving more than 20 organizations and companies.",
        ar: "العمل على بناء وتطوير أنظمة ERP ومحاسبة مؤسسية تخدم أكثر من 20 مؤسسة وشركة.",
      },
      {
        en: "Engineered high-performance social media & video systems handling heavy traffic, real-time events, and complex workflows.",
        ar: "تطوير أنظمة عالية الأداء ومنصات تواصل اجتماعي ومعالجة فيديو تتعامل مع ضغط عالٍ وسير عمل معقد.",
      },
      {
        en: "Shipped consumer mobile & web applications reaching 50,000+ downloads, backed by production DevOps, data management, and end-to-end security.",
        ar: "إطلاق تطبيقات موبايل وويب حققت أكثر من 50,000 تنزيل، مع إدارة بيئات الإنتاج (Production) والبيانات والحماية والأمان.",
      },
    ],
    stack: ["System Design", "Microservices", "Clean Code", "Git & GitHub", "End-to-End Security", "Product Management"],
  },
  {
    slug: "mobile-development",
    code: "SPEC-02",
    title: { en: "Mobile Development", ar: "تطوير تطبيقات الموبايل (Mobile Development)" },
    shortDesc: {
      en: "Flutter (GetX, Bloc), 60fps UI, in-memory video reels, offline-first sync & low-end device optimization.",
      ar: "تطبيقات Flutter (GetX, Bloc)، أداء 60 إطار/ثانية، إدارة الفيديو بالذاكرة، والعمل دون إنترنت.",
    },
    heroStatement: {
      en: "Flutter Specialist engineering scalable mobile apps with Clean Architecture, strict memory management, and advanced video processing — leveraging GetX, Bloc, and Provider for predictable, high-performance experiences.",
      ar: "متخصص في تطوير تطبيقات Flutter وفق معمارية Clean Architecture، مع خبرة عميقة في إدارة الذاكرة ومعالجة الفيديوهات المتقدمة — باستخدام أدوات إدارة الحالة مثل GetX و Bloc و Provider لبناء تطبيقات مستقرة وعالية الأداء.",
    },
    experienceYears: "6+ Years",
    overview: {
      en: "With 6+ years of hands-on mobile engineering, I build production Flutter apps that solve complex challenges — including streaming media (HLS & adaptive video), intelligent preloading, multimedia pipelines, smooth infinite scrolling with lazy loading, multi-layer caching, and reliable performance even on slow 3G connections. I also leverage Dart Isolates for parallel processing efficiency, Machine Learning & AI integration, user behavior analytics, offline-first SQLite sync, deep linking, mobile security, and end-to-end publishing on Google Play and iOS App Store.",
      ar: "بخبرة عملية تتجاوز 6 سنوات في تطوير تطبيقات الموبايل، أبني تطبيقات Flutter متقدمة تتعامل مع أعقد التحديات التقنية — مثل البث المباشر والوسائط المتدفقة (Streaming Media / HLS)، التحميل المسبق (Preloading)، معالجة الوسائط المتعددة، عرض القوائم الضخمة بسلاسة (Infinite Scroll & Lazy Loading)، أنظمة التخزين المؤقت (Caching)، وضمان كفاءة التطبيق حتى على شبكات 3G الضعيفة. استخدام المعالجة المتوازية (Isolates) لتحسين كفاءة المعالجة، دمج الذكاء الاصطناعي والتعلم الآلي (AI & ML)، تحليل سلوك المستخدمين، العمل دون اتصال، الأمان، والنشر الكامل على Google Play و iOS App Store.",
    },
    pillars: [
      {
        title: { en: "State Management & Architecture", ar: "State Management & Architecture" },
        desc: {
          en: "Architecting scalable Flutter codebases using Clean Architecture and the Repository Pattern, paired with Bloc and GetX for predictable state management and clean separation of concerns.",
          ar: "تصميم تطبيقات Flutter قابلة للتوسع باستخدام Clean Architecture و Repository Pattern، مع الاعتماد على Bloc و GetX لإدارة الحالة بشكل منظم وفصل منطق الأعمال عن الواجهات.",
        },
      },
      {
        title: { en: "Multimedia & Video Systems", ar: "خبير في تطبيقات الـ Multimedia" },
        desc: {
          en: "Deep expertise in multimedia applications — building intelligent video preloading pipelines, adaptive quality control, and strict Video Controllers lifecycle management for smooth playback.",
          ar: "خبرة متقدمة في تطبيقات الوسائط المتعددة والفيديو — تشمل بناء أنظمة التحميل المسبق (Preloading)، التحكم في جودة العرض، والإدارة الدقيقة لـ Video Controllers لضمان تشغيل سلس دون استهلاك مفرط للذاكرة.",
        },
      },
      {
        title: { en: "Performance & Low-Bandwidth Networks", ar: "الأداء والشبكات ذات السرعة المنخفضة" },
        desc: {
          en: "Optimizing rendering performance, memory usage, and multi-layer caching so applications stay fast, responsive, and reliable even on slow 3G internet connections and low-end devices.",
          ar: "تحسين أداء الواجهات واستهلاك الذاكرة مع أنظمة تخزين مؤقت (Caching) ذكية لضمان بقاء التطبيق سريعاً ومستقراً حتى على سرعات الإنترنت المنخفضة مثل 3G والأجهزة الضعيفة.",
        },
      },
    ],
    deliverables: [
      {
        en: "Built complex enterprise & ERP mobile apps featuring intricate multi-step workflows, polished UI/UX, and full offline-first capabilities with automatic sync.",
        ar: "تطوير تطبيقات مؤسسية وتطبيقات ERP معقدة من ناحية تدفقات العمل (Workflows) وتجربة المستخدم (UI/UX)، مع دعم كامل للعمل في حالة الـ Offline والمزامنة التلقائية.",
      },
      {
        en: "Engineered large-scale multimedia & social video platforms handling heavy concurrent usage, preloading, and smooth media playback.",
        ar: "بناء منصات وسائط متعددة (Multimedia) وتطبيقات بـ Scale ضخم تتعامل مع ضغط استخدام عالٍ وتشغيل سلس للفيديو.",
      },
      {
        en: "Shipped consumer mobile applications serving tens of thousands of active users (50,000+ downloads across Google Play and App Store).",
        ar: "إطلاق تطبيقات موبايل تخدم عشرات الآلاف من المستخدمين (أكثر من 50,000 تنزيل على Google Play و App Store).",
      },
    ],
    stack: ["Flutter", "Dart", "GetX", "Bloc", "Provider", "video_player", "Streaming Media (HLS)", "Isolates", "SQLite", "Preloading", "Offline-First"],
  },
  {
    slug: "backend-engineering",
    code: "SPEC-03",
    title: { en: "Backend Engineering", ar: "هندسة الأنظمة الخلفية (Backend Engineering)" },
    shortDesc: {
      en: "High-RPS PHP, Node.js & Python services, MySQL optimization, large-scale caching & microservices.",
      ar: "خدمات PHP و Node.js و Python عالية الأداء، تحسين MySQL، التخزين المؤقت، والخدمات المصغرة.",
    },
    heroStatement: {
      en: "Senior Backend Engineer with 4+ years of experience building high-concurrency APIs, multi-tenant architectures, and database systems in Node.js, TypeScript, PHP, and Python — engineered to handle thousands of requests per second with strict security and zero-bottleneck reliability.",
      ar: "Backend Senior بخبرة تتجاوز 4 سنوات في بناء APIs عالية التحمل، أنظمة Multi-Tenant، وقواعد بيانات (Databases) متقدمة باستخدام Node.js و TypeScript و PHP و Python — مصممة لمعالجة آلاف الـ Requests في الثانية مع Security صارم واستقرار تام في بيئة الـ Production.",
    },
    experienceYears: "4+ Years",
    overview: {
      en: "With 4+ years of production backend experience, I design and operate distributed architectures capable of sustaining heavy traffic and complex business workflows. My expertise covers PostgreSQL and MySQL query optimization, multi-layer Redis caching, Microservices and decoupled module boundaries, real-time Socket.io pipelines, background job scheduling, AWS S3 media handling, and hardened security with JWT, RBAC, rate limiting, and audit trails.",
      ar: "بخبرة عملية تتجاوز 4 سنوات في أنظمة الـ Production، أقوم بتصميم وتشغيل معماريات Backend عالية التحمل تستوعب ضغط الاستخدام الكبير والـ Workflows المعقدة. تشمل خبرتي تحسين أداء قواعد بيانات PostgreSQL و MySQL، بناء طبقات الـ Caching باستخدام Redis، هندسة الـ Microservices، الـ Real-Time Events عبر Socket.io، المهام المجدولة (Cron Jobs)، التخزين السحابي AWS S3، وتأمين الأنظمة عبر JWT و RBAC و Rate Limiting و Audit Trails.",
    },
    pillars: [
      {
        title: { en: "High-Throughput Databases & Caching", ar: "Databases عالية الأداء و Redis Caching" },
        desc: {
          en: "Designing PostgreSQL and MySQL schemas with strategic indexing, query tuning, multi-tenant isolation, and multi-layer Redis caching to sustain thousands of requests per second without database bottlenecks.",
          ar: "تصميم قواعد بيانات PostgreSQL و MySQL مع Indexing ذكي، Query Tuning، عزل بيانات الشركات (Multi-Tenancy)، و Multi-layer Caching عبر Redis لتحمل آلاف الـ Requests بالثانية دون بطء.",
        },
      },
      {
        title: { en: "Microservices Architecture", ar: "Microservices Architecture" },
        desc: {
          en: "Designing and operating decoupled Microservices in Node.js, Express 5, TypeScript, and PHP — with clear service boundaries, API Gateway routing, fault isolation, and independent scaling per service so high-traffic workloads never bring down the whole system.",
          ar: "تصميم وتشغيل Microservices معزولة الحدود باستخدام Node.js و Express 5 و TypeScript و PHP — مع عزل الأعطال (Fault Isolation)، توجيه الطلبات عبر API Gateway، وتوسيع كل خدمة بشكل مستقل (Independent Scaling) لضمان استقرار النظام تحت الضغط العالي.",
        },
      },
      {
        title: { en: "Security, Governance & Real-Time Pipelines", ar: "Security, RBAC & Real-Time Pipelines" },
        desc: {
          en: "Enforcing JWT authentication, fine-grained RBAC permissions, distributed rate limiting, and full audit trails alongside Socket.io real-time events, background workers, and automated Jest integration testing.",
          ar: "تطبيق JWT Authentication، نظام صلاحيات دقيق (RBAC)، الحماية عبر Rate Limiting، و Audit Trails، إلى جانب الـ Real-Time Events بـ Socket.io، الـ Background Workers، واختبارات Jest.",
        },
      },
    ],
    deliverables: [
      {
        en: "Engineered a multi-tenant ERP & double-entry accounting backend with 15 decoupled business modules, complex workflow execution, an AI Agent service, and real-time analytics.",
        ar: "هندسة وبناء Backend لنظام ERP ومحاسبة Multi-Tenant يضم 15 Business Module معزول مع ربط وتنفيذ معقد للـ Workflows، خدمة AI Agent، و Real-Time Analytics.",
      },
      {
        en: "Contributed to building the Freedoms social & video backend in PHP & MySQL handling thousands of requests per second, AI recommendation feeds, advanced search, and real-time notifications.",
        ar: "المساهمة في تطوير الـ Backend لمنصة Freedoms الاجتماعية باستخدام PHP و MySQL لمعالجة آلاف الـ Requests في الثانية، تشغيل AI Recommendations، البحث المتقدم، والـ Real-Time Notifications.",
      },
      {
        en: "Delivered Python, Node.js, and PHP APIs powering consumer apps with 50,000+ downloads, enterprise integrations across 20+ companies, and cloud-backed media pipelines.",
        ar: "بناء APIs بلغات Python و Node.js و PHP لتطبيقات حققت أكثر من 50,000 تنزيل، و Integrations مؤسسية تخدم أكثر من 20 شركة.",
      },
    ],
    stack: ["Node.js", "TypeScript", "Express 5", "PHP", "Python", "PostgreSQL", "MySQL", "Redis", "Microservices", "Socket.io", "AWS S3", "JWT & RBAC", "Jest"],
  },
  {
    slug: "frontend-engineering",
    code: "SPEC-04",
    title: { en: "Frontend Engineering", ar: "هندسة الواجهات الأمامية (Frontend Engineering)" },
    shortDesc: {
      en: "Next.js, React, TypeScript, responsive bilingual RTL/LTR interfaces, and WordPress platforms.",
      ar: "تطوير واجهات Next.js و React و TypeScript، تصاميم ثنائية اللغة RTL/LTR، ومنصات WordPress.",
    },
    heroStatement: {
      en: "Fast, accessible web interfaces with crisp typography and seamless RTL/LTR craft.",
      ar: "واجهات ويب سريعة ومتقنة تدعم العربية والإنجليزية بسلاسة تامة.",
    },
    experienceYears: "7+ Years",
    overview: {
      en: "From modern React and Next.js web applications to custom WordPress themes and hybrid WebView portals inside mobile apps, I build frontends that feel sharp, intentional, and fast across every screen size.",
      ar: "من تطبيقات الويب الحديثة بـ React و Next.js إلى منصات WordPress المخصصة وصفحات WebView المدمجة في تطبيقات الموبايل، أبني واجهات سريعة، واضحة، ومتجاوبة مع كل الشاشات.",
    },
    pillars: [
      {
        title: { en: "Modern React & Next.js", ar: "تطوير حديث بـ React و Next.js" },
        desc: {
          en: "App Router architectures, TypeScript safety, SEO optimization, and modular component systems.",
          ar: "بناء تطبيقات Next.js App Router مع TypeScript، تحسين محركات البحث، ومكونات قابلة لإعادة الاستخدام.",
        },
      },
      {
        title: { en: "Bilingual RTL/LTR & UI/UX", ar: "دعم ثنائي اللغة RTL/LTR وتجربة المستخدم" },
        desc: {
          en: "First-class Arabic and English layouts using CSS logical properties and thoughtful typography.",
          ar: "تصميم واجهات عربية وإنجليزية متكاملة تراعي الاتجاهين والخطوط والتباين البصري.",
        },
      },
      {
        title: { en: "WordPress & Hybrid WebViews", ar: "منصات WordPress وتكاملات WebView" },
        desc: {
          en: "Custom PHP/WordPress sites, personal portfolios, and embedded WebView experiences for mobile apps.",
          ar: "تطوير مواقع WordPress مخصصة وصفحات WebView سريعة مدمجة داخل تطبيقات الموبايل.",
        },
      },
    ],
    deliverables: [
      { en: "Next.js & React Web Applications", ar: "تطبيقات ويب حديثة باستخدام Next.js و React" },
      { en: "Bilingual Arabic/English Design Systems", ar: "أنظمة تصميم ثنائية اللغة (عربي / إنجليزي)" },
      { en: "Custom WordPress & PHP Web Portals", ar: "بوابات ومواقع ويب مخصصة بـ WordPress و PHP" },
    ],
    stack: ["Next.js", "React", "TypeScript", "HTML5/CSS3", "WordPress", "PHP", "WebView", "UI/UX"],
  },
  {
    slug: "ai-engineering",
    code: "SPEC-05",
    title: { en: "AI Engineering", ar: "هندسة الذكاء الاصطناعي (AI Engineering)" },
    shortDesc: {
      en: "AI Agents, Agentic Workflows & MCP, LLMs, RAG & Vector Databases, Machine Learning, Deep Learning, MLOps & LLMOps.",
      ar: "بناء AI Agents و Agentic Workflows و MCP، التعامل مع LLMs، أنظمة RAG و Vector Databases، Machine Learning، Deep Learning، و MLOps / LLMOps.",
    },
    heroStatement: {
      en: "I combine my academic foundation in AI, Deep Learning, and Machine Learning (Bachelor's degree in AI & Data Science) with hands-on experience working with LLMs, building AI Agents, and orchestrating complex Agentic Workflows — alongside 7+ years of Software Engineering expertise in designing scalable systems, to deliver reliable, intelligent software products ready for production.",
      ar: "أجمع بين دراستي الأكاديمية في مرحلة البكالوريوس (تخصص ذكاء اصطناعي وعلم بيانات) في الذكاء الاصطناعي، Deep Learning، و Machine Learning وخبرتي العملية في التعامل مع الـ LLMs وبناء AI Agents وتصميم Workflows معقدة — إلى جانب خبرتي كـ Software Engineer في بناء أنظمة قابلة للتوسع، للخروج بأنظمة ذكية متكاملة وموثوقة في بيئة الـ Production.",
    },
    experienceYears: "3+ Years",
    overview: {
      en: "Technically, I build end-to-end AI architectures using Python, FastAPI, LangChain/LangGraph, and MCP for Agentic Workflows; PyTorch, Scikit-learn, and Hugging Face for ML/Deep Learning; and Vector Databases (pgvector, Qdrant, Pinecone) with Embeddings for RAG. A core focus of my engineering is designing intelligent systems at the lowest possible cost — leveraging smart Model Routing, Semantic Caching with Redis, prompt/context compression, and latency/token optimization.",
      ar: "من الناحية التقنية، أستخدم أدوات مثل Python و FastAPI و LangChain / LangGraph و MCP لبناء الـ AI Agents و الـ Agentic Workflows، و PyTorch و Scikit-learn و Hugging Face لنماذج الـ ML و الـ Deep Learning، بالإضافة إلى Vector Databases (مثل pgvector و Qdrant و Pinecone) مع Embeddings لأنظمة الـ RAG. أركّز بشكل خاص على تصميم أنظمة ذكية بأقل تكلفة تشغيلية ممكنة عبر Model Routing الذكي، Semantic Caching باستخدام Redis، وتقليل استهلاك الـ Tokens.",
    },
    pillars: [
      {
        title: { en: "AI Agents, MCP, RAG & Fine-Tuning", ar: "AI Agents, MCP, RAG & Fine-Tuning" },
        desc: {
          en: "Designing autonomous AI Agents, Agentic Workflows, and MCP tool integrations alongside RAG pipelines (Embeddings & Vector Databases), Fine-tuning, Model Evaluation, and Guardrails so LLMs execute complex tasks accurately with minimal hallucination.",
          ar: "تصميم AI Agents و Agentic Workflows وتكاملات MCP، إلى جانب أنظمة RAG (Embeddings & Vector Databases) و Fine-tuning و Model Evaluation و Guardrails لتمكين الـ LLMs من تنفيذ المهام المعقدة بدقة وأقل هلوسة.",
        },
      },
      {
        title: { en: "Machine Learning, Algorithms & Applications", ar: "Machine Learning, Algorithms & Applications" },
        desc: {
          en: "Applying core Machine Learning algorithms — including Supervised & Unsupervised Learning, Classification, Regression, Clustering, and Collaborative/Content-Based Filtering — to build real-world Recommendation Systems, smart ranking, and predictive analytics.",
          ar: "تطبيق خوارزميات Machine Learning الأساسية — مثل Supervised & Unsupervised Learning، التصنيف (Classification)، التنبؤ (Regression)، التجميع (Clustering)، و Filtering — لبناء أنظمة التوصية (Recommendation Systems)، الترتيب الذكي، والتحليلات التنبؤية.",
        },
      },
      {
        title: { en: "Deep Learning, Transformers & Production AI", ar: "Deep Learning, Transformers & Production AI" },
        desc: {
          en: "Building Deep Learning and Transformer-based solutions in Python (PyTorch, Hugging Face, FastAPI) — integrated cleanly into scalable backend APIs with cost-efficient Model Routing and Semantic Caching.",
          ar: "بناء حلول تعتمد على Deep Learning و Transformers بلغة Python (PyTorch, Hugging Face, FastAPI) — مع دمجها في أنظمة Backend قابلة للتوسع وتقليل التكلفة عبر Model Routing و Semantic Caching.",
        },
      },
    ],
    deliverables: [
      {
        en: "Built an embedded AI Agent inside PEA Automation's multi-tenant ERP that interacts with live business modules, executes tasks for teams, and delivers decision-support analytics.",
        ar: "بناء AI Agent مدمج داخل نظام الـ ERP في PEA Automation يتفاعل مع البيانات الحية، ينفذ المهام للفرق والموظفين، ويوفر تحليلات لدعم اتخاذ القرار.",
      },
      {
        en: "Engineered ML-driven Video Recommendation & Content Discovery pipelines for the Freedoms social platform, processing user behavior signals in real time.",
        ar: "تطوير أنظمة Recommendation و Content Discovery تعتمد على نماذج ML وتحليل سلوك المستخدمين لحظياً في منصة Freedoms.",
      },
      {
        en: "Integrated LLM workflows, intelligent automation, and ML features into production mobile and backend ecosystems using Python, Node.js, and REST APIs.",
        ar: "دمج أنظمة الـ LLMs والأتمتة الذكية ونماذج الـ ML داخل تطبيقات الموبايل والـ Backend باستخدام Python و Node.js.",
      },
    ],
    stack: ["AI Agents & MCP", "LLMs & Transformers", "RAG & Vector DBs", "Embeddings", "Fine-tuning & Eval", "Machine Learning", "Deep Learning", "Python", "MLOps & LLMOps", "Docker"],
  },
  {
    slug: "computer-vision",
    code: "SPEC-06",
    title: { en: "Computer Vision & Media Systems", ar: "الرؤية الحاسوبية ومعالجة الوسائط (Computer Vision)" },
    shortDesc: {
      en: "Video processing pipelines, integrated photo editors, frame/media handling & visual optimization.",
      ar: "معالجة الفيديو المتقدمة، محررات الصور المدمجة، إدارة الوسائط، والتحسين البصري.",
    },
    heroStatement: {
      en: "High-efficiency visual processing, media pipelines, and interactive photo editing.",
      ar: "معالجة بصرية عالية الكفاءة، خطوط إنتاج الفيديو، ومحررات الصور التفاعلية.",
    },
    experienceYears: "3+ Years",
    overview: {
      en: "Media-heavy apps demand deep control over pixels, frames, compression, and memory. At Freedoms and in standalone photo editing apps, I engineered robust media handling, video processing workflows, and integrated Story photo editors.",
      ar: "التطبيقات المعتمدة على الوسائط تتطلب تحكماً دقيقاً في الصور والإطارات والضغط والذاكرة. عملت في Freedoms ومشاريع تحرير الصور على بناء أنظمة معالجة فيديو متقدمة ومحررات صور مدمجة.",
    },
    pillars: [
      {
        title: { en: "Video Processing & Compression", ar: "معالجة وضغط الفيديو" },
        desc: {
          en: "Optimizing video transcoding, thumbnails, and adaptive delivery for fast playback on slow networks.",
          ar: "تحسين تحويل الفيديوهات، استخراج الصور المصغرة، وضمان التشغيل السريع على الشبكات البطيئة.",
        },
      },
      {
        title: { en: "Integrated Photo & Story Editors", ar: "محررات الصور والقصص المدمجة" },
        desc: {
          en: "Built complete Story creation tools with filters, overlays, and smooth canvas manipulation.",
          ar: "بناء أدوات متكاملة لإنشاء القصص مع فلاتر وتعديلات فورية على الصور.",
        },
      },
      {
        title: { en: "Visual Media Pipelines", ar: "إدارة الوسائط البصرية" },
        desc: {
          en: "Memory-safe image/video caching and frame preloading across thousands of media assets.",
          ar: "تخزين مؤقت آمن للذاكرة وتحميل مسبق للإطارات والصور عبر آلاف الملفات.",
        },
      },
    ],
    deliverables: [
      { en: "Custom Mobile Photo & Story Editors", ar: "محررات صور وقصص مخصصة لتطبيقات الموبايل" },
      { en: "Video Processing & Adaptive Streaming Workflows", ar: "أنظمة معالجة الفيديو والبث التكيفي" },
      { en: "Visual Asset Optimization & Caching", ar: "تحسين وضغط الوسائط البصرية" },
    ],
    stack: ["Video Processing", "Photo Editing", "Media Pipelines", "Flutter Canvas", "Python", "Caching"],
  },
  {
    slug: "erp-crm-systems",
    code: "SPEC-07",
    title: { en: "ERP & CRM Systems", ar: "أنظمة ERP و CRM للمؤسسات" },
    shortDesc: {
      en: "Multi-tenant ERP mobile suites (3+ ERPs, 20+ companies), Gym Management & Marketing Agency CRMs.",
      ar: "تطبيقات ERP لـ +20 شركة، أنظمة إدارة الأندية الرياضية، وأنظمة CRM لشركات التسويق.",
    },
    heroStatement: {
      en: "Turning complex business operations into clear, reliable enterprise software.",
      ar: "تحويل العمليات الإدارية المعقدة إلى أنظمة مؤسسية واضحة وموثوقة.",
    },
    experienceYears: "5+ Years",
    overview: {
      en: "From leading mobile engineering for 3+ ERP systems serving 20+ companies at PEA Automation (where I now serve as Product Manager) to building Gym Management Systems and Marketing CRMs, I understand both the technical and operational sides of business software.",
      ar: "من تطوير الموبايل لأكثر من 3 أنظمة ERP تخدم أكثر من 20 شركة في PEA Automation (حيث أعمل الآن كمدير منتجات) إلى بناء أنظمة إدارة الصالات الرياضية و CRM لشركات التسويق، أجمع بين الفهم التقني والعملي لاحتياجات الشركات.",
    },
    pillars: [
      {
        title: { en: "Enterprise ERP Mobile & Sync", ar: "تطبيقات ERP ومزامنة البيانات" },
        desc: {
          en: "Inventory, sales, approvals, and field workflows engineered for multi-company deployments.",
          ar: "إدارة المخزون، المبيعات، الموافقات، والعمليات الميدانية لعدة شركات ببيئة موحدة.",
        },
      },
      {
        title: { en: "Custom CRM & Gym Platforms", ar: "أنظمة CRM وإدارة الأندية" },
        desc: {
          en: "Tailored lead pipelines, subscription billing, attendance tracking, and financial dashboards.",
          ar: "تتبع العملاء المحتملين، فواتير الاشتراكات، الحضور، ولوحات التقارير المالية.",
        },
      },
      {
        title: { en: "Product Management & Process Automation", ar: "إدارة المنتجات وأتمتة العمليات" },
        desc: {
          en: "Aligning software architecture with real business KPIs, user adoption, and operational ROI.",
          ar: "مواءمة البنية البرمجية مع مؤشرات الأداء الفعلية للشركات وعائد الاستثمار.",
        },
      },
    ],
    deliverables: [
      { en: "Enterprise ERP Mobile Clients & API Integrations", ar: "تطبيقات موبايل لأنظمة ERP وتكاملاتها" },
      { en: "Bespoke CRM & Subscription Management Platforms", ar: "أنظمة CRM وإدارة اشتراكات مخصصة" },
      { en: "Product Roadmaps & Business Workflow Automation", ar: "خطط المنتجات وأتمتة سير العمل المؤسسي" },
    ],
    stack: ["ERP Systems", "CRM", "Flutter", "PHP & MySQL", "Product Management", "REST APIs"],
  },
];

export const EDUCATION = [
  {
    period: "2022 — CURRENT",
    degree: { en: "Bachelor of AI & Data Science", ar: "بكالوريوس الذكاء الاصطناعي وعلم البيانات" },
    school: { en: "Tafila Technical University", ar: "جامعة الطفيلة التقنية" },
  },
  {
    period: "2023 — 2024",
    degree: { en: "Udacity Nanodegree Program", ar: "برنامج Udacity Nanodegree" },
    school: { en: "Full Stack Development", ar: "تطوير الويب المتكامل (Full Stack)" },
  },
];

export const UI_COPY = {
  nav: {
    home: { en: "Overview", ar: "الرئيسية" },
    projects: { en: "Projects", ar: "المشاريع" },
    specialties: { en: "Specialties", ar: "التخصصات" },
    experience: { en: "Experience", ar: "الخبرة" },
    contact: { en: "Contact", ar: "تواصل" },
  },
  hero: {
    ctaPrimary: { en: "Explore Specialties", ar: "استكشف التخصصات" },
    ctaProjects: { en: "View All Projects", ar: "تصفح المشاريع" },
    ctaContact: { en: "Get in Touch", ar: "تواصل معي" },
    dossierTag: { en: "PROFILE // 2018–PRESENT", ar: "الملف المهني // 2018–الحاضر" },
    focusLabel: { en: "Current Focus", ar: "التركيز الحالي" },
    focusValue: { en: "Product Strategy & Engineering Systems", ar: "إدارة المنتجات والأنظمة الهندسية" },
    stackLabel: { en: "Core Stack", ar: "التقنيات الأساسية" },
  },
  sections: {
    expEyebrow: { en: "CAREER TRAJECTORY", ar: "المسار المهني" },
    expTitle: { en: "Experience & Leadership", ar: "الخبرة العملية والقيادة" },
    tabResp: { en: "Core Responsibilities", ar: "المسؤوليات الرئيسية" },
    tabSys: { en: "Systems & Features", ar: "الأنظمة والميزات" },
    specEyebrow: { en: "ENGINEERING DISCIPLINES", ar: "التخصصات الهندسية" },
    specTitle: { en: "Specialized Tracks & Deep Dives", ar: "الفروع والتخصصات التقنية" },
    specSubtitle: {
      en: "Each discipline has a dedicated page detailing architecture patterns, deliverables, and related projects.",
      ar: "كل تخصص يمتلك صفحة مستقلة تحتوي على التفاصيل الهندسية، المخرجات، والمشاريع المرتبطة به.",
    },
    viewAllSpec: { en: "All 7 Specialties", ar: "عرض كل التخصصات (7)" },
    projEyebrow: { en: "SELECTED WORK", ar: "أبرز الأعمال" },
    projTitle: { en: "High-Impact Projects", ar: "مشاريع ذات أثر فعلي" },
    viewAllProj: { en: "All Projects", ar: "كل المشاريع" },
    readCaseStudy: { en: "View Details", ar: "عرض التفاصيل" },
    exploreSpec: { en: "Explore Track", ar: "عرض التخصص" },
    eduEyebrow: { en: "ACADEMIC & CREDENTIALS", ar: "التعليم والاعتمادات" },
    eduTitle: { en: "Education & Languages", ar: "التعليم واللغات" },
    langTag: { en: "LANGUAGES", ar: "اللغات" },
    langTitle: { en: "Bilingual Communication", ar: "اللغات" },
    langList: { en: "Arabic (Native) · English (Professional)", ar: "العربية (اللغة الأم) · الإنجليزية (احترافي)" },
    contactEyebrow: { en: "LET'S CONNECT", ar: "لنتواصل" },
    contactTitle: {
      en: "Open to Strategic Engineering & Product Discussions",
      ar: "متاح لمناقشات الهندسة البرمجية وإدارة المنتجات",
    },
    contactDesc: {
      en: "Based in Amman, Jordan. Available for product leadership, scalable system architecture consulting, and high-impact collaborations.",
      ar: "مقيم في عمّان، الأردن. متاح للاستشارات المعمارية، قيادة المنتجات، وبناء الأنظمة عالية التأثير.",
    },
    emailLabel: { en: "Email", ar: "البريد الإلكتروني" },
    phoneLabel: { en: "Phone / WhatsApp", ar: "الهاتف / واتساب" },
    locLabel: { en: "Location", ar: "الموقع" },
    copy: { en: "Copy", ar: "نسخ" },
    copied: { en: "Copied!", ar: "تم النسخ!" },
  },
  projectsPage: {
    eyebrow: { en: "PORTFOLIO ARCHIVE", ar: "أرشيف المشاريع" },
    title: { en: "Projects & Case Studies", ar: "المشاريع ودراسات الحالة" },
    desc: {
      en: "A curated archive of mobile platforms, AI-driven social systems, enterprise ERPs, and web applications built since 2018.",
      ar: "أرشيف متكامل لتطبيقات الموبايل، منصات الذكاء الاصطناعي، أنظمة الـ ERP، ومواقع الويب منذ عام 2018.",
    },
    filters: {
      all: { en: "All", ar: "الكل" },
      "social-ai": { en: "Social & AI", ar: "اجتماعي وذكاء اصطناعي" },
      mobile: { en: "Mobile Apps", ar: "تطبيقات موبايل" },
      "erp-crm": { en: "ERP & CRM", ar: "ERP و CRM" },
      web: { en: "Web Systems", ar: "أنظمة ويب" },
    },
    backToProjects: { en: "Back to All Projects", ar: "العودة لكل المشاريع" },
    challengeTitle: { en: "The Engineering Challenge", ar: "التحدي الهندسي" },
    solutionTitle: { en: "Architecture & Solution", ar: "الحل والمعمارية" },
    archTitle: { en: "Key Architectural Components", ar: "المكونات المعمارية الرئيسية" },
    relatedSpecs: { en: "Related Specialties", ar: "التخصصات المرتبطة" },
  },
  specialtiesPage: {
    eyebrow: { en: "TECHNICAL DOMAINS", ar: "المجالات التقنية" },
    title: { en: "Engineering & Product Specialties", ar: "التخصصات الهندسية وإدارة المنتجات" },
    desc: {
      en: "Explore each technical branch I work across — from Software Engineering and Mobile to AI, Computer Vision, Backend, Frontend, and ERP/CRM systems.",
      ar: "استكشف كل فرع تقني أعمل به — من هندسة البرمجيات والموبايل إلى الذكاء الاصطناعي، الرؤية الحاسوبية، الباك إند، الفرونت إند، وأنظمة ERP و CRM.",
    },
    backToSpecs: { en: "Back to Home", ar: "العودة إلى الصفحة الرئيسية" },
    pillarsTitle: { en: "Core Engineering Pillars", ar: "الركائز الهندسية الأساسية" },
    deliverablesTitle: { en: "Practical Applications", ar: "التطبيقات العملية" },
    relatedProjects: { en: "Projects in This Track", ar: "مشاريع في هذا التخصص" },
  },
  footer: {
    copy: {
      en: "© 2026 Abdul Razzaq Matary. Built with Next.js.",
      ar: "© 2026 عبد الرزاق مطرية. مبني باستخدام Next.js.",
    },
  },
};
