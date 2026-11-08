// CUSTOMIZE: all site content lives here.

export const PROFILE = {
  name: 'Rohan Sangal',
  handle: 'rohan-sangal',
  role: 'Software Engineer',
  roleTag: 'SoftwareEngineer',
  tagline: 'Applied AI & Machine Learning',
  location: 'College Park, MD',
  status: 'OPEN',
  statusNote: 'Open to SWE / ML internships',
  email: 'rohan.ss.sangal@gmail.com',
  resume: '/resume.pdf',
  // Drop a square photo at /public/avatar.jpg and set this to '/avatar.jpg' to show it.
  avatar: '',
  intro: 'Software engineer drawn to applied AI and machine learning.',
}

export const SOCIALS = {
  github: { label: 'GitHub', handle: '@rohansangal1', href: 'https://github.com/rohansangal1' },
  linkedin: {
    label: 'LinkedIn',
    handle: '@rohan-sangal',
    href: 'https://www.linkedin.com/in/rohan-sangal-3a86b1242',
  },
}

// Roles I'm seeking and problem spaces I'm drawn to (shown in the hero terminal).
export const LOOKING_FOR = ['SWE', 'MLE', 'AI Engineer', 'Full-Stack']
export const INTERESTS = ['Agentic AI & tooling', 'Payment systems', 'LLM-powered products', 'Applied ML']

export const LOADED_MODULES = ['PYTHON', 'TYPESCRIPT', 'REACT', 'DJANGO', 'PYTORCH', 'AGENTIC AI']

// Order here drives the side navigation.
export const SECTIONS = [
  { id: 'hero', label: 'Home', icon: 'home' },
  { id: 'about', label: 'About', icon: 'user' },
  { id: 'experience', label: 'Work Experience', icon: 'commit' },
  { id: 'projects', label: 'Projects', icon: 'folder' },
  { id: 'skills', label: 'Skills', icon: 'cpu' },
  { id: 'education', label: 'Education', icon: 'grad' },
]

export const ABOUT = {
  paragraphs: [
    "I'm a sophomore at the University of Maryland, College Park, studying Computer Science. I've shipped agentic, LLM-powered features at an AI startup, built a launch site that brought in 150+ sign-ups, and trained models on everything from crime data to MRI scans.",
    "Most recently at Zeplyn AI, I built production features and CI tooling for an AI Meeting Assistant used by wealth management firms. I like picking up new tools, taking on harder problems, and turning ideas into things people actually use.",
  ],
  offHours:
    "When I'm not coding, I'm usually on the court for pickup basketball, in the gym, or playing FIFA and NBA 2K with friends.",
  focus: ['Applied AI & agentic tooling', 'Full-stack product engineering', 'ML from data to deployment', 'Fast-moving startup teams'],
}

// `summary` gives context for the role; `highlights` are headline numbers pulled from the bullets.
export const EXPERIENCES = [
  {
    company: 'Zeplyn AI',
    role: 'Software Engineer Intern',
    period: 'Jun 2026 – Aug 2026',
    location: 'New York City, NY',
    summary: 'AI Meeting Assistant used by wealth management firms.',
    highlights: ['25–50% faster newsletter drafting', 'Agentic tool-calling', 'Production features'],
    tech: ['Python', 'Django', 'React', 'TypeScript', 'Playwright', 'GitHub Actions', 'LLMs'],
    points: [
      'Built internal tooling on GitHub Actions (CI/CD) that feeds Playwright test screenshots into an LLM pipeline to keep the internal knowledge base synced with product changes, cutting weekly newsletter drafting time 25–50%.',
      'Shipped client-requested production features, including meeting reprocessing to support changing meeting types, for an AI Meeting Assistant used by wealth management firms, using Python, Django, React, and TypeScript.',
      'Built agentic tool-calling capabilities for the AI chatbot, including on-demand Excel generation that exports user-requested data as .xlsx files, and page-aware suggestions tailored to client and meeting views.',
    ],
  },
  {
    company: 'Runnon',
    role: 'Software Engineer Intern',
    period: 'Jun 2025 – Sep 2025',
    location: 'New York City, NY',
    summary: 'GPS-timed racing app for run clubs and communities.',
    highlights: ['150+ sign-ups in month one', 'August 2025 launch'],
    tech: ['React', 'Tailwind CSS', 'Node.js'],
    points: [
      'Collaborated with startup founders to build the landing page and product feature pages for Runnon’s August 2025 launch of its GPS-timed racing app for run clubs and communities, driving 150+ user sign-ups in the first month.',
      'Implemented responsive interface elements and usability improvements across desktop and mobile views using React, Tailwind CSS, and Node.js, optimizing landing-page images to preserve load speed across screen sizes.',
    ],
  },
  {
    company: 'Gardian AI',
    role: 'Software Engineer Intern',
    period: 'Jul 2024 – Sep 2024',
    location: 'Austin, TX',
    summary: 'Crime-risk forecasting for the city of Philadelphia.',
    highlights: ['10+ years of data', '1,300+ block groups'],
    tech: ['Python', 'GeoPandas', 'Shapely', 'Matplotlib', 'Seaborn', 'Scikit-learn'],
    points: [
      'Processed 10+ years of Philadelphia Police and U.S. Census ACS data across 1,300+ block groups using GeoPandas and Shapely, running correlation analysis with Matplotlib and Seaborn to select features for crime-risk forecasting.',
      'Built an ML pipeline using regression models on thousands of records to predict crime across Philadelphia GEOIDs.',
    ],
  },
  {
    company: 'Voxomos Systems',
    role: 'Software Engineer Intern',
    period: 'Jun 2023 – Sep 2023',
    location: 'Uttar Pradesh, India',
    summary: 'Batch OCR for noisy scanned reports and forms.',
    highlights: ['1,000+ documents', '3–5 hrs saved per dataset'],
    tech: ['Python', 'OpenCV', 'Google Cloud Vision', 'pytesseract', 'Transformers'],
    points: [
      'Designed and implemented a batch computer vision OCR pipeline in Python and OpenCV that extracts text and tables from 1,000+ noisy scanned reports and forms via denoising, deskewing, and table-cell detection.',
      'Integrated Google Cloud Vision API and transformer-based OCR models into the pipeline, using Cloud Vision and pytesseract for printed text and transformers fine-tuned on the IAM handwriting dataset for handwritten forms.',
      'Developed automated table-to-CSV conversion algorithms that mapped OCR text into rows and columns using grids built from detected table lines, reducing manual data entry by 3–5 hours per dataset for the internal team.',
    ],
  },
  {
    company: 'Inspirit AI',
    role: 'Student Researcher',
    period: 'Jun 2022 – May 2023',
    location: 'Palo Alto, CA',
    summary: 'Medical-imaging research with transfer learning.',
    highlights: ['98.2% accuracy', '7,000+ MRI scans', 'Published research paper'],
    tech: ['TensorFlow', 'Keras', 'VGG16', 'MobileNet', 'Transfer Learning'],
    points: [
      'Co-developed a VGG16 transfer learning classifier to identify types of skin lesions from dermoscopic images.',
      'Trained a MobileNet transfer learning classifier to identify glioma, meningioma, and pituitary tumors across 7,000+ MRI scans with 98.2% accuracy; authored a research paper documenting the experimental design and results.',
    ],
  },
]

// `language` drives the coloured dot on each repo card.
export const PROJECTS = [
  {
    title: 'Apartment Recommendation App',
    status: 'In progress',
    period: 'Jun 2026 – Present',
    language: 'TypeScript',
    description:
      'A full-stack apartment-search app in React, TypeScript, and Firebase (Auth/Firestore) that aggregates listings from RentCast, StreetEasy, and LeaseBreak and ranks them by a personalized 0–100 match score.',
    points: [
      'Unit-tested scoring engine that blends price, commute (Google Routes API), rating (Google Places API), and space into user-weighted scores, paired with Gemma 4–generated pros/cons summaries of each listing.',
      'Scheduled data-ingestion pipeline on serverless Firebase Cloud Functions that polls 3 rental sources for new listings and syncs them into Firestore, keeping searches fresh without scraping at request time.',
    ],
    tech: ['React', 'TypeScript', 'Firebase', 'Cloud Functions', 'Google Maps APIs', 'Gemma 4'],
    links: [{ label: 'Code', href: 'https://github.com/rohansangal1' }],
  },
  {
    title: 'SafePay Labs',
    status: 'In progress',
    period: 'Sep 2026 – Present',
    language: 'TypeScript',
    description:
      'Research into payment-integration architectures that prevent money-level harm. Emulates Stripe and Square checkout variants with forged, replayed, and mismatched payment events inside isolated Docker environments.',
    points: [
      'Evidence-aware assurance metric plus a research portal that visualizes simulated attacks and collects evidence automatically.',
      'Open-source end-to-end testing tool in TypeScript and Python that lets developers simulate payments and attacks against their own apps, with no real card data.',
    ],
    tech: ['TypeScript', 'Python', 'Docker', 'Stripe', 'Square'],
    links: [],
  },
]

export const LANGUAGE_COLORS = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572A5',
}

export const SKILLS = [
  { category: 'Programming Languages', items: ['Java', 'Python', 'C', 'SQL', 'TypeScript', 'JavaScript', 'x86-64 Assembly'] },
  { category: 'ML / AI', items: ['TensorFlow', 'Keras', 'Scikit-learn', 'OpenCV', 'Agentic AI', 'PyTorch'] },
  {
    category: 'Frameworks & Data',
    items: ['Django', 'FastAPI', 'React', 'Node.js', 'Celery', 'PostgreSQL', 'Redis', 'pytest', 'Playwright', 'Vitest'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['Docker', 'GCP', 'AWS (S3 / SES)', 'Firebase', 'GitHub Actions (CI/CD)', 'Git', 'Claude Code', 'Cursor'],
  },
]

// Short labels used on the rotating skill globe.
export const SKILL_CLOUD = [
  'Python', 'Java', 'C', 'SQL', 'TypeScript', 'JavaScript', 'x86-64', 'TensorFlow', 'Keras', 'Scikit-learn',
  'OpenCV', 'PyTorch', 'Agentic AI', 'Django', 'FastAPI', 'React', 'Node.js', 'Celery', 'PostgreSQL', 'Redis',
  'pytest', 'Playwright', 'Vitest', 'Docker', 'GCP', 'AWS', 'Firebase', 'GitHub Actions', 'Git', 'Claude Code',
  'Cursor',
]

export const EDUCATION = [
  {
    school: 'University of Maryland, College Park',
    degree: 'B.S. Computer Science',
    period: 'Expected May 2028',
    logo: '/terps.jpg',
    description: 'Relevant coursework:',
    tags: [
      'Data Structures & Algorithms',
      'Computer Systems',
      'Object-Oriented Programming I',
      'Linear Algebra',
      'Discrete Structures',
      'Applied Probability & Statistics I',
    ],
  },
  {
    school: 'Scotch Plains-Fanwood High School',
    degree: 'High School Diploma',
    period: 'June 2025',
    logo: '/ScotchPlainsFanwoodHS.png',
    description: 'Honors:',
    tags: ['AP Scholar with Distinction', 'National Honor Society', 'High Honor Roll'],
  },
]
