// All site content lives here.

export const PROFILE = {
  name: 'Rohan Sangal',
  role: 'Software Engineer',
  locations: ['Scotch Plains, NJ', 'College Park, MD'],
  statusNote: 'Open to SWE / ML internships',
  email: 'rohan.ss.sangal@gmail.com',
  resume: '/resume.pdf',
}

export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/rohansangal1' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rohan-sangal-3a86b1242' },
]

// Order here drives the navigation.
export const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research', href: '/research' }, // separate page, not a home-page section
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const ABOUT = {
  paragraphs: [
    "Hi, I'm Rohan, a Computer Science student at the University of Maryland. Honestly, almost every idea I've had started the same way: it's 3 a.m., I'm trying to fall asleep, and some random “wait, how does that actually work?” pops into my head. Next thing I know I'm wide awake, reading everything I can find, and by the end of the week it's turned into a project.",
    "That curiosity is what keeps pulling me toward AI. I love the moment something I built surprises me, and then the chase to figure out why. I'd rather ask the obvious question than pretend I already know the answer, and I'm always up for digging one level deeper than I need to.",
  ],
  away: [
    "I also love to travel. I've hiked a volcano in Iceland, where the whole landscape feels like another planet, and gone whale watching off the coast of Alaska, which is still one of the coolest things I've ever seen. Next up is Hawaii, and I can't wait to get in the water and swim with the sea turtles.",
    "The rest of my time goes to pickup basketball, the gym, and FIFA or NBA 2K with my friends, usually in that order.",
  ],
  focus: ['Applied AI & agentic tooling', 'Full-stack product engineering', 'ML from data to deployment', 'Fast-moving startup teams'],
}

export const EXPERIENCES = [
  {
    company: 'ThinkEx',
    href: 'https://thinkex.app',
    preview: '/previews/thinkex.jpg',
    role: 'Software Engineer',
    period: 'Nov 2026 – Present',
    location: 'College Park, MD',
    summary: 'AI study and research workspace grounded in your sources.',
    tech: ['TypeScript', 'React', 'PostgreSQL', 'Cloudflare Workers', 'LLMs'],
    points: [
      'Develop full-stack features for an AI study platform with 200+ daily active users, spanning workspace collaboration, AI chat interfaces, and LLM response rendering using TypeScript, React, PostgreSQL, and Cloudflare Workers.',
      'Engineer workspace sharing and invitation workflows that leverage historical collaboration data to recommend previous collaborators, streamline workspace onboarding, and preserve user privacy during account discovery.',
    ],
  },
  {
    company: 'Zeplyn AI',
    href: 'https://www.zeplyn.ai',
    preview: '/previews/zeplyn.jpg',
    role: 'Software Engineer Intern',
    period: 'Jun 2026 – Aug 2026',
    location: 'New York City, NY',
    summary: 'AI Meeting Assistant used by wealth management firms.',
    tech: ['Python', 'Django', 'React', 'TypeScript', 'Playwright', 'GitHub Actions', 'LLMs'],
    points: [
      'Built agentic tool-calling for the LLM-powered chatbot, adding 4+ tools including on-demand Excel generation that exports user-requested data as .xlsx files and page-aware suggestions tailored to client and meeting views.',
      'Engineered a GitHub Actions workflow feeding Playwright test screenshots into an LLM pipeline to keep the internal knowledge base synced with product changes, cutting marketing’s newsletter drafting time 25–50%.',
      'Shipped client-requested features for an AI meeting assistant used by 10+ wealth management firms, including meeting reprocessing to support changing meeting types, using Python, Django, React, and TypeScript.',
    ],
  },
  {
    company: 'ALLEYKAT',
    href: 'https://www.alleykat.app',
    preview: '/previews/alleykat.jpg',
    role: 'Software Engineer Intern',
    period: 'Jun 2025 – Sep 2025',
    location: 'New York City, NY',
    summary: 'GPS-timed racing app for run clubs and communities.',
    tech: ['React', 'Tailwind CSS', 'Node.js'],
    points: [
      'Collaborated with startup founders to build the landing page and product feature pages for the August 2025 launch of its GPS-timed racing app for run clubs and communities, driving 150+ user sign-ups in the first month.',
      'Implemented responsive interface elements and usability improvements across desktop and mobile views using React, Tailwind CSS, and Node.js, optimizing landing-page images to preserve load speed across screen sizes.',
    ],
  },
  {
    company: 'Sciframe IO',
    href: 'https://www.gardian.ai',
    preview: '/previews/gardian.jpg',
    role: 'Software Engineer Intern',
    period: 'Jul 2024 – Sep 2024',
    location: 'Austin, TX',
    summary: 'Crime-risk forecasting for Gardian AI’s safety app.',
    tech: ['Python', 'GeoPandas', 'Shapely', 'Pandas', 'Scikit-learn'],
    points: [
      'Processed 10+ years of Philadelphia Police and U.S. Census ACS data across 1,300+ census block groups using GeoPandas and Shapely, performing correlation analysis to identify geographic predictors of crime.',
      'Developed an ML pipeline combining gravity-based spatial modeling and regression algorithms to forecast neighborhood-level crime risk, supporting location-based safety assessments for Gardian AI’s mobile application.',
    ],
  },
  {
    company: 'Voxomos Systems',
    href: 'https://voxomos.ai',
    preview: '/previews/voxomos.jpg',
    role: 'Software Engineer Intern',
    period: 'Jun 2023 – Sep 2023',
    location: 'Uttar Pradesh, India',
    summary: 'Batch OCR for noisy scanned reports and forms.',
    tech: ['Python', 'OpenCV', 'Google Cloud Vision', 'pytesseract', 'Transformers'],
    points: [
      'Designed and implemented a computer vision OCR pipeline in Python and OpenCV to extract text and tables from 1,000+ scanned reports and forms, applying denoising, deskewing, and table-cell detection to handle noisy scans.',
      'Integrated Google Cloud Vision API and transformer-based OCR models into the pipeline, using Cloud Vision and pytesseract for printed text and transformers fine-tuned on the IAM handwriting dataset for handwritten forms.',
      'Developed automated table-to-CSV conversion algorithms that mapped OCR text into rows and columns using grids built from detected table lines, reducing manual data entry by 3–5 hours per dataset for the internal team.',
    ],
  },
  {
    company: 'Inspirit AI',
    href: 'https://www.inspiritai.com',
    preview: '/previews/inspirit.jpg',
    role: 'Student Researcher',
    period: 'Jun 2022 – May 2023',
    location: 'Palo Alto, CA',
    summary: 'Medical-imaging research with transfer learning.',
    tech: ['TensorFlow', 'Keras', 'VGG16', 'MobileNet', 'Transfer Learning'],
    points: [
      'Co-developed a VGG16 transfer learning classifier to identify types of skin lesions from dermoscopic images.',
      'Trained a MobileNet transfer learning classifier to identify glioma, meningioma, and pituitary tumors across 7,000+ MRI scans with 98.2% accuracy; authored a research paper documenting the experimental design and results.',
    ],
  },
]

// Featured project, shown as a full-width card above the others.
export const FEATURED_PROJECT = {
  title: 'Tieout',
  kicker: 'Greptile for finance.',
  status: 'In progress',
  period: 'Nov 2026 – Present',
  description:
    "A living graph of a firm's models, data, positions, documents and decisions, with an AI agent that reviews every change and tells every affected role what it means.",
  nameNote:
    'In finance, to “tie out” a number is to confirm it matches its source. Tieout does that automatically, across the whole firm.',
  problem: [
    "Finance work breaks at the handoffs. An analyst's model feeds the PM's decision, the trade, the risk report and the investor letter, and each step re-types or pastes the number from the one before.",
    'Spreadsheets have no diffs, no tests and no pull requests. In a public corpus of 15,000+ Enron spreadsheets, 24% of those with formulas contained an Excel error.',
  ],
  modes: [
    { name: 'Reviewer', text: 'checks each change before it goes out.' },
    { name: 'Watcher', text: 'pushes changes to whoever is affected downstream.' },
    { name: 'Librarian', text: 'answers questions and explains connections, with sources.' },
    { name: 'Assistant', text: 'drafts follow-up work for a person to approve.' },
  ],
  example: {
    lead: "An analyst cuts Nike's China revenue forecast. With Tieout, the change reaches everyone it affects:",
    rows: [
      { role: 'Analyst', text: 'Target price falls from $120 to $108. Cell D14 still uses last quarter’s FX rate.', mode: 'Reviewer' },
      { role: 'Portfolio manager', text: 'Upside is now 14%, below your usual 20% bar.', mode: 'Watcher' },
      { role: 'Risk', text: 'Adding to Nike would put consumer exposure at 23% against a 25% limit.', mode: 'Watcher' },
      { role: 'Investor relations', text: 'The draft quarterly letter still quotes the old $120 target.', mode: 'Reviewer' },
      { role: 'Anyone, later', text: '“Why do we own Nike, and what has changed since we bought it?”', mode: 'Librarian' },
    ],
    note: 'Figures are illustrative.',
  },
  points: [
    'Excel-to-graph parser (openpyxl, formulas) that writes a two-level graph to Neo4j: cell-level edges for exact tracing and diffs, concept-level nodes like “Revenue forecast” and “WACC” for people and the agent.',
    'Git-style versioning: every upload is stored with a content hash, and the diff between two versions becomes the “pull request” an agent reviews through tools like get_upstream, diff_versions and evaluate_change.',
    'Fake Capital, a synthetic 10-person fund built on real SEC EDGAR financials and 13F holdings, seeded with planted bugs and an answer key so parser accuracy, bug recall and alert precision are scored automatically.',
  ],
  tech: ['Python', 'FastAPI', 'Neo4j', 'Postgres', 'Next.js', 'TypeScript', 'React Flow', 'Redis', 'Docker', 'LLM tool use', 'MCP'],
  links: [],
}

export const PROJECTS = [
  {
    title: 'Apartment Recommendation App',
    status: 'In progress',
    period: 'Jun 2026 – Present',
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
    description: 'Which payment-system designs stop AI agents from losing money?',
    points: [
      'Investigating how AI agents that operate payment systems lose money when tools fail or are manipulated, such as paying twice, sending funds to the wrong person, or reporting a payment that never went through.',
      'Building isolated Docker simulations of a payment system that trigger failures like timeouts and duplicate requests, comparing how different API designs and safeguards reduce money lost across multiple LLMs.',
    ],
    tech: ['Python', 'Docker', 'LLMs', 'Payment APIs'],
    links: [{ label: 'Code', href: 'https://github.com/rohansangal1/safepay-labs' }],
  },
]

// Shown on the separate /research page only.
export const RESEARCH = {
  papers: [
    {
      year: '2022',
      venue: 'Inspirit AI',
      title:
        'Brain Tumor Classification of MRIs with Machine Learning: A Study of Early Detection and Classification in Medical Imaging',
      summary: [
        'Brain tumors need to be classified early: left untreated, survival can range from as little as three months to five years. Diagnosis usually means an MRI followed by a biopsy to find the tumor type. This paper asks whether machine learning can classify the tumor from the MRI alone, as a complement to (or a replacement for) that biopsy.',
        'Using a public Kaggle dataset of 7,022 brain MRIs, I classified each scan as glioma, meningioma, pituitary tumor, or no tumor. Six scikit-learn baselines (logistic regression, random forest, ridge, decision tree, k-nearest neighbors, and SVC) topped out around 91%. Deep learning models (a CNN, AlexNet, and MobileNet) reached 94–98%, because they learn features directly from the images.',
        'The best model, a MobileNet transfer-learning classifier, reached 98.2% validation accuracy, and was deployed in a Streamlit web app where users upload an MRI and get a predicted tumor class back. The most common mistake was confusing meningioma with no tumor, and the paper notes the main limitation: four classes cover only a small slice of the 150+ known tumor types.',
      ],
      stats: [
        { value: '98.2%', label: 'Validation accuracy' },
        { value: '99.7%', label: 'ROC / AUC' },
        { value: '0.95', label: "Cohen's kappa" },
        { value: '7,022', label: 'MRI scans' },
      ],
      tech: ['Python', 'TensorFlow', 'Keras', 'MobileNet', 'scikit-learn', 'Streamlit'],
      file: '/research/Sangal_Brain_Tumor_MRI_Classification.pdf',
      fileName: 'Sangal_Brain_Tumor_MRI_Classification.pdf',
    },
  ],
  inProgress: [
    {
      title: 'SafePay Labs',
      period: 'Sep 2026 – Present',
      question: 'Which payment-system designs stop AI agents from losing money?',
      summary:
        'AI agents are starting to operate payment systems, and they can lose real money when tools fail or are manipulated: paying twice, sending funds to the wrong person, or reporting a payment that never went through. I’m building isolated Docker simulations of a payment system that trigger failures like timeouts and duplicate requests, then comparing how different API designs and safeguards reduce money lost across multiple LLMs.',
      links: [{ label: 'Code', href: 'https://github.com/rohansangal1/safepay-labs' }],
    },
  ],
}

export const SKILLS = [
  { category: 'Languages', items: ['Python', 'Java', 'TypeScript', 'JavaScript', 'SQL', 'C', 'Swift'] },
  {
    category: 'ML / AI',
    items: ['TensorFlow', 'scikit-learn', 'OpenCV', 'LLM Integration', 'PyTorch', 'Computer Vision', 'Deep Learning'],
  },
  {
    category: 'Frameworks & Data',
    items: ['Django', 'FastAPI', 'React', 'Node.js', 'Celery', 'PostgreSQL', 'Redis', 'pytest', 'Playwright', 'Vitest'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['Docker', 'GCP', 'Firebase', 'GitHub Actions (CI/CD)', 'Git', 'AWS (S3 / SES)'],
  },
]

// Short labels used on the rotating skills globe.
export const SKILL_CLOUD = [
  'Python', 'Java', 'TypeScript', 'JavaScript', 'SQL', 'C', 'Swift', 'TensorFlow', 'scikit-learn', 'OpenCV',
  'PyTorch', 'LLMs', 'Computer Vision', 'Deep Learning', 'Django', 'FastAPI', 'React', 'Node.js', 'Celery',
  'PostgreSQL', 'Redis', 'pytest', 'Playwright', 'Vitest', 'Docker', 'GCP', 'AWS', 'Firebase', 'GitHub Actions',
  'Git', 'Neo4j',
]

export const EDUCATION = [
  {
    school: 'University of Maryland, College Park',
    degree: 'B.S. Computer Science · Minor in Economics',
    honor: 'Presidential Scholar',
    period: 'Expected May 2028',
    label: 'Relevant coursework',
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
    label: 'Honors',
    tags: ['AP Scholar with Distinction', 'National Honor Society', 'High Honor Roll'],
  },
]
