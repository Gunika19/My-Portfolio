export const site = {
  name: 'Gunika Sohal',
  role: 'Applied ML and Deep Learning | Computer Vision | Battery Safety Prediction',
  intro:
    'I build machine learning systems that move from research paper to working product, from predicting EV battery failures to detecting spoiled vegetables.',
  education: 'B.E. Electrical and Computer Engineering, TIET Patiala (2023–2027)',
  email: 'gsohal_be23@thapar.edu',
  linkedin: 'linkedin.com/in/gunika-sohal-bb5935289',
  linkedinUrl: 'https://linkedin.com/in/gunika-sohal-bb5935289',
  github: 'github.com/Gunika19',
  githubUrl: 'https://github.com/Gunika19',
  resumeUrl: '/resume.pdf',
  about: [
    'I\'m a final-year B.E. Electrical and Computer Engineering student at Thapar Institute of Engineering and Technology (Aug 2023 – May 2027). My work sits where machine learning meets real systems: battery health prediction, computer vision, secure backends, and hardware-aware computing.',
    'I\'ve interned as a Software Engineer at Prophecy, where I built an engineering analytics platform. I\'ve also presented research at TICSR 2026 and NIT Hamirpur Shiksha Mahakumbh 2026. I like projects where the data is messy and the result has to hold up, so I spend a lot of time on data quality, leakage checks, and honest validation.',
  ],
} as const

export const personal = {
  aboutHeadingLines: ['Curious by nature.', 'Careful by practice.'],
  heroLine: 'Engineer by education. Curious mind by nature. Always building, learning and exploring.',
  heroDescription: "I'm Gunika Sohal, an Electrical and Computer Engineering student at Thapar Institute of Engineering and Technology. I'm interested in Artificial Intelligence, software engineering, cloud technologies and cybersecurity. I enjoy turning ideas into working projects, learning from research and collaborating with people who bring different perspectives.",
  about: [
    "I'm an Electrical and Computer Engineering student at Thapar Institute of Engineering and Technology, interested in the ways technology can solve meaningful problems. My interests span Artificial Intelligence, software engineering, cloud technologies and cybersecurity. I enjoy exploring unfamiliar concepts, experimenting with tools and turning ideas into practical projects.",
    "I also find a lot of energy in working with people. I'm an extrovert who enjoys meeting new people, exchanging ideas, taking initiative and being part of teams that bring plans to life. My experiences in student communities and event coordination have taught me that good collaboration takes curiosity, communication, patience and a willingness to take ownership.",
    "Away from engineering, you'll often find me reading a psychological thriller, listening to pop music, planning a trip or looking for a very dark coffee. I enjoy discovering new places and perspectives, and I believe that some of the most valuable learning happens outside a classroom.",
    "I'm ambitious, curious and still figuring out what I want to build next — which is exactly what makes the journey exciting.",
  ],
  motto: 'Stay curious, keep creating, and never become too serious to have fun.',
  education: {
    institution: 'Thapar Institute of Engineering and Technology',
    degree: 'Bachelor of Engineering — Electrical and Computer Engineering',
    dates: '2023–2027',
    cgpa: '8.98',
    classXii: '90.2%',
    classXiiDates: '2020–2023',
  },
  nextInternship: {
    organization: 'A21.ai',
    role: 'AI Engineer Intern',
    joining: '4 January 2027',
    description: 'Six-month internship secured through on-campus placement at Thapar Institute of Engineering and Technology.',
  },
  interests: {
    books: ['The Boyfriend', 'Love, Mom', 'Too Late', 'Norwegian Wood', 'Think Twice', 'The Fury'],
    artists: ['Justin Bieber', 'Selena Gomez', 'Taylor Swift', 'Charlie Puth', 'Shawn Mendes'],
    list: ['Reading and discovering new authors', 'Travelling and experiencing different places', 'Coffee — preferably very dark', 'Meeting people and having interesting conversations', 'Exploring new ideas and learning beyond my usual interests', 'Purple — my favourite colour'],
  },
  funFacts: [
    'Vice Games Captain in Class IX',
    "Captain of my school's basketball team",
    'Vice Head Girl in Class XII',
    "I'm an extrovert and enjoy meeting new people",
    'Purple is my favourite colour',
    'I take my coffee very seriously — the darker, the better',
    'I love psychological thrillers and trying to predict the plot twist',
    'I enjoy travelling, discovering new places and collecting experiences',
  ],
  travel: {
    title: 'A memorable trip to the United States',
    description: 'The trip gave me exposure to different environments, lifestyles and perspectives. It was an opportunity to see new things, experience a different setting and appreciate how much there is to learn by stepping outside familiar surroundings.',
  },
  aspirations: [
    'Pursuing a master’s degree specialising in AI Security at a globally recognised research university; Ivy League institutions are among my aspirations.',
    'Growing as an AI, cloud and software engineer.',
    'Building technology that solves meaningful problems.',
    'Exploring more countries and cultures.',
    'Meeting people who challenge and inspire me.',
    'Continuing to read, learn and explore beyond my comfort zone.',
  ],
  researchPhotos: [
    { src: '/images/03-research/nit-hamirpur-certificate.webp', alt: 'Gunika receiving a certificate at a research event', caption: 'NIT Hamirpur' },
    { src: '/images/03-research/ticsr-book-of-abstracts.webp', alt: 'TICSR 2026 Book of Abstracts and conference material', caption: 'TICSR 2026' },
    { src: '/images/03-research/ticsr-with-colleague.webp', alt: 'Gunika with a fellow attendee at TICSR 2026', caption: 'Research collaboration' },
  ],
} as const

export const navItems = [
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Research', href: '/research' },
  { label: 'Experience', href: '/experience' },
  { label: 'Achievements', href: '/achievements' },
  { label: 'Contact', href: '/contact' },
] as const

export const featuredProjects = [
  {
    id: 'voltquant',
    title: 'VoltQuant',
    subtitle: 'Physics-Guided Hybrid Quantum-Classical Battery Prognostics',
    dates: 'Jan 2026 – Nov 2026',
    context: 'Team of 5 | Capstone',
    stack: ['Python', 'PyTorch', 'PennyLane', 'Kedro', 'scikit-learn', 'CTGAN', 'LSTM', 'Random Forest', 'XGBoost'],
    description:
      'A hybrid variational quantum circuit (VQC) framework for lithium-ion battery health monitoring and early thermal runaway prediction.',
    highlights: [
      'Physics-guided degradation analysis across NASA, CALCE and MIT/Stanford datasets, validated with Leave-One-Cell-Out (LOCO)',
      'Reached 78.14% LOCO warning recall and 86.63% balanced accuracy on the CALCE benchmark',
      'About 19% accuracy improvement over results in previous research papers',
      'Merged five battery datasets into a unified 24-column schema, and audited and fixed label inversion, target leakage and invalid SOH rows',
      'Handled class imbalance with CTGAN plus class_weight',
      'Secured battery telemetry with AES-128-CMAC authentication',
    ],
    repo: 'GitHub (voltquant.capstone)',
    artwork: 'battery',
    category: 'ML/AI',
  },
  {
    id: 'vegetable-freshness',
    title: 'Vegetable Freshness Detection',
    subtitle: 'Vegetable Freshness Detection',
    dates: 'Apr 2026 – Present',
    context: 'Research project',
    stack: ['PyTorch', 'YOLO11', 'MobileNetV2', 'ResNet50', 'Vision Transformer'],
    description: 'Classifies cucumber, potato and tomato as fresh, semi-fresh or rotten.',
    highlights: [
      'Labelled the image dataset myself and generated synthetic semi-fresh samples using pixel blending and patch-based browning',
      'Compared YOLO11n-cls (about 97%), MobileNetV2 (about 98%) and a vanilla ViT (31%, kept as a documented failed baseline)',
      'Built a novel hybrid with a YOLO/ResNet50 backbone and a dual-branch CNN/Transformer encoder, reaching 98.4% accuracy',
    ],
    repo: 'GitHub (Fruits_freshness_detection)',
    artwork: 'vegetables',
    category: 'ML/AI',
  },
  {
    id: 'smartstock',
    title: 'SmartStock AI',
    subtitle: 'Personalized Investment Decision Support',
    dates: 'Jun – Sep 2025',
    context: '',
    stack: ['Python', 'FastAPI', 'LSTM', 'GRU', 'Transformer', 'FinBERT', 'Grafana'],
    description:
      'A stock advisory platform that combines historical prices, financial news sentiment and investor risk profiles.',
    highlights: [
      'Multimodal fusion of LSTM, GRU, Transformer and FinBERT to predict trends and give Buy/Hold/Sell recommendations',
      'Explainable AI with confidence scoring',
      'FastAPI backend with Grafana dashboards showing all outputs in one place',
    ],
    repo: 'GitHub (smart-stock-ai-)',
    artwork: 'chart',
    category: 'ML/AI',
  },
] as const

export const projects = [
  {
    id: 'sfss',
    title: 'Secure File Sharing System (SFSS)',
    dates: 'Oct – Dec 2025',
    context: '',
    stack: ['Node.js', 'Express', 'MongoDB', 'AWS S3', 'Docker'],
    description: 'A deployed, working platform for secure file upload and sharing.',
    highlights: [
      'Modular backend with dependency injection, authentication and authorization',
      'AWS S3 presigned URLs and time-restricted access',
      'TEE-based encrypted workflows, with a microservices architecture',
      'Tested across the team, with a demo video available',
    ],
    repo: 'GitHub (SFSS)',
    extraLink: 'Demo video',
    category: ['Backend', 'Systems'],
  },
  {
    id: 'timetable',
    title: 'Departmental Load & Timetable Management System',
    dates: 'Mar – May 2025',
    context: '',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
    description:
      'A system that automates faculty load distribution and timetable generation, with real-time conflict detection.',
    highlights: [
      'Spring Boot services with JWT-secured RESTAPIs and caching',
      'Dockerized deployment using fat-JAR and distroless images',
      'Built for real use at TIET, with a teacher already using it and college-wide rollout in progress',
    ],
    repo: 'GitHub (DBMS-Based-Automated-Time-Table-Management-System)',
    category: ['Backend', 'Systems'],
  },
  {
    id: 'vaultfs',
    title: 'VaultFS',
    subtitle: 'Encrypted Block-Based File System',
    dates: 'Feb – Apr 2025',
    context: 'with Devansh Gupta | OS course project (ULC404)',
    stack: ['C++', 'Linux'],
    description: 'A file system simulated on a single-binary virtual disk.',
    highlights: [
      'Inode table, SuperBlock, free block map and fixed 512-byte blocks, with persistence across sessions',
      'Create, read, write and delete operations, tag-based search, and a menu-driven CLI',
      'Upgraded from the original XOR cipher to stronger encryption',
    ],
    repo: 'GitHub (VaultFS)',
    category: ['Systems'],
  },
  {
    id: 'nl-code',
    title: 'NL-to-Code Generation',
    subtitle: 'VS Code Extension',
    dates: 'Mar – May 2026',
    context: '',
    stack: ['CodeT5', 'FastAPI', 'TypeScript/VS Code Extension', 'RAG'],
    description: 'A VS Code extension that turns natural language into code, triggered with @gen.',
    highlights: [
      'Encoder-decoder CodeT5 model with beam search and SSE streaming',
      'FastAPI backend with retrieval-augmented generation (RAG)',
    ],
    repo: 'GitHub (NL-to-code-generation-)',
    category: ['ML/AI', 'Backend'],
  },
  {
    id: 'smart-fan',
    title: 'IoT Smart Fan System',
    dates: 'Sep 2024 – Mar 2025',
    context: 'Patent application 202511060892',
    stack: ['ESP32', 'DHT11', 'Wi-Fi', 'mobile app'],
    description: '',
    highlights: [
      'Four fan speed levels with occupancy-aware scaling',
      'Configurable over Wi-Fi from a mobile app',
      'Patent application filed',
    ],
    repo: '',
    category: ['Hardware'],
  },
  {
    id: 'heterogeneous-computing',
    title: 'Heterogeneous Computing Performance Lab',
    dates: 'ongoing',
    context: '',
    stack: ['C++', 'OpenMP', 'CUDA', 'Python'],
    description:
      'A benchmarking framework comparing CPU, parallel CPU (OpenMP) and GPU (CUDA) on matrix multiplication and vector operations, with kernel time measured separately from transfer time and a Python dashboard.',
    highlights: [],
    repo: 'GitHub (Heterogeneous-Computing-Performance-Lab)',
    category: ['Systems', 'Hardware'],
  },
  {
    id: 'agentic-automl',
    title: 'Agentic AI forAutomated ML Model Selection',
    dates: 'research in progress',
    context: '',
    stack: [],
    description:
      'An autonomous ML research lab where multiple agents turn natural-language objectives into reproducible experiments.',
    highlights: [],
    repo: '',
    category: ['ML/AI'],
  },
] as const

export const research = [
  {
    title: 'Multimodal CKD Risk Stratification (2025)',
    role: 'main author. Presented at TICSR 2026.',
    description:
      'Uses BioBERT, clinical biomarkers and XGBoost on real hospital data from a professor collaborator, including drug combinations, long-term effects and recovery time.',
  },
  {
    title: 'Real-Time Cyberattack Detection and Automated Response',
    role: 'co-author.',
    description:
      'XGBoost for detection and a DQN reinforcement learning agent for mitigation. I made the full presentation deck and presented it at NIT Hamirpur Shiksha Mahakumbh 2026.',
  },
  {
    title: 'VoltQuant paper',
    role: 'corresponding author (in preparation).',
    description: '',
  },
] as const

export const experience = {
  role: 'Software Engineering Intern, Prophecy',
  dates: 'Jun – Jul 2026',
  highlights: [
    'Built the Engineering Analytics Platform for the engineering team, with Asana/DuckDB data pipelines and automated reporting',
    "Created Grafana dashboards, including the platform's initial structure",
    'Led back-testing for the project and ran repeated follow-up meetings, presenting the feature I designed and collecting feedback from stakeholders',
    'Did statistical and analytical data work, and prepared presentations and documentation',
  ],
} as const

export const leadership = [
  {
    role: 'Joint Overall Event Coordinator, CTD (CorpEureka, Prismora)',
    details:
      'CorpEureka drew 80 to 100 participants and Prismora ran three days for about 200 to 250 people. I designed the sponsorship structure (title vs sub-sponsors), wrote the proposal, and pitched about 15 vendors for stalls, securing 7.',
  },
  {
    role: 'Class Representative, ECE (about 3 years)',
    details:
      'Represented a branch of roughly 120 students, raised issues with HODs, and handled branch-change queries between students and teachers.',
  },
  {
    role: 'Core Member, Thapar Institute Counseling Cell (TICC)',
    details:
      "Spoke at weekly Let's Talk sessions on mental health, and gave full input to two editions of Luminescence (2024, 2025).",
  },
  {
    role: 'Member, EDC (tech)',
    details: "Helped design the society's website in Figma.",
  },
] as const

export const achievements = [
  { value: '9.23', label: 'Scholarship for a 9.23 CGPA in 3rd semester', kind: 'number' },
  { value: 'Top 50 ×2', label: 'Top 50 teams at campus level in Smart India Hackathon 2024, in two separate challenges', kind: 'text' },
  { value: 'Winner', label: 'Hackathon winner', kind: 'text' },
  { value: '152', label: '152 problems solved on LeetCode', kind: 'number' },
  { value: 'Filed', label: 'Patent application filed (202511060892)', kind: 'text' },
] as const

export const skills = [
  { category: 'ML/AI', items: ['PyTorch', 'scikit-learn', 'XGBoost', 'CNNs', 'Transformers', 'LSTM/GRU', 'GANs (CTGAN)', 'RAG', 'PennyLane (quantum ML)'] },
  { category: 'Languages', items: ['Python', 'C/C++', 'Java', 'SQL', 'Scala', 'HTML/CSS'] },
  { category: 'Backend & Data', items: ['FastAPI', 'Spring Boot', 'Node.js/Express', 'PostgreSQL', 'MySQL', 'MongoDB', 'DuckDB', 'Kedro', 'MLflow'] },
  { category: 'DevOps & Cloud', items: ['Docker', 'GitHub Actions', 'GitLab CI', 'AWS S3', 'Grafana', 'Linux'] },
  { category: 'Hardware & Systems', items: ['CUDA', 'OpenMP', 'ESP32', 'Verilog/FPGA concepts'] },
] as const
