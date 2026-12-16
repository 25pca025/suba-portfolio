// Edit everything about your portfolio here. Content comes from your resume.
export const P = {
  name: ['Suba', 'Kaleeswaran'],
  short: 'Suba K',
  role: 'Aspiring software developer',
  email: 'subakaleeswaran123@gmail.com',
  location: 'Coimbatore, Tamil Nadu',
  lede: 'MCA student who turns data into clear, useful things. I work in Python and MySQL, and I am looking for an entry-level software developer role.',
  // Paste your profile links here. Empty ones stay hidden.
  links: { github: '', linkedin: '' },
}

// Resume button. In the live preview it scrolls to contact instead.
export const RESUME = import.meta.env.VITE_PREVIEW ? '#contact' : '/Resume.pdf'

export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'path', label: 'Path' },
  { id: 'contact', label: 'Contact' },
]

export const WORDS = ['Python', 'MySQL', 'data visualization', 'BERT models']

export const ABOUT =
  "I'm an MCA student who likes turning messy data into something people can read at a glance. I work in Python and MySQL, I have built charts that explain sports performance, and now I'm teaching a model to read resumes."

export const FACTS = [
  ['Studying now', 'MCA, 2025 to 2027, Avinashilingam Institute, Coimbatore'],
  ['Studied before', 'B.Sc Computer Science, 2022 to 2025, PSGR Krishnammal College for Women'],
  ['Looking for', 'An entry-level software developer role in a collaborative team'],
]

// l = bar length in percent (visual only, change freely)
export const SKILLS = [
  { n: 'Python', d: 'Data analysis, cleaning, and charts.', l: 85 },
  { n: 'MySQL', d: 'Database design, SQL queries, and data management.', l: 80 },
  { n: 'Data visualization', d: 'Charts that make trends easy to see.', l: 78 },
  { n: 'Statistical analysis', d: 'Drawing conclusions from performance data.', l: 70 },
  { n: 'NLP with BERT', d: 'Token classification for resume entities.', l: 60 },
  { n: 'UI/UX basics', d: 'App screens and prototypes in design tools.', l: 60 },
]

export const SOFT = ['Quick learner', 'Team player', 'Strong communication', 'Problem solving']

export const PROJECTS = [
  {
    title: 'Resume entity extraction',
    tag: 'NER with BERT',
    blurb: 'A BERT token-classification model that finds entities such as names, skills, and education inside resume text.',
    points: [
      'Fine-tunes a BERT model for named entity recognition on resumes',
      'Built and trained in Google Colab',
      'Turns unstructured resumes into structured data',
    ],
    stack: ['Python', 'BERT', 'Token classification', 'Colab'],
  },
  {
    title: 'Sports performance analysis and visualization',
    tag: 'Academic project',
    blurb: 'Python analysis of sports datasets to find player and team performance trends.',
    points: [
      'Analyzed sports performance datasets to identify player and team trends',
      'Built data visualizations that present metrics and insights clearly',
      'Applied data cleaning and statistical analysis to support conclusions',
      'Presented findings through well-structured charts for data-driven decisions',
    ],
    stack: ['Python', 'Data cleaning', 'Statistics', 'Charts'],
  },
]

export const INTERNSHIPS = [
  {
    title: 'Point of Sale software',
    points: ['Gained exposure to POS software and its basic workflow', 'Observed billing and transaction processes in a real-world environment'],
  },
  {
    title: 'UI/UX design',
    points: ['Learned basic UI/UX design principles', 'Created basic app screens and prototypes using design tools'],
  },
]

export const EDU = [
  { t: '2025 to 2027', h: 'Master of Computer Applications', s: 'Avinashilingam Institute for Home Science and Higher Education for Women, Coimbatore' },
  { t: '2022 to 2025', h: 'B.Sc Computer Science', s: 'PSGR Krishnammal College for Women, Coimbatore' },
  { t: 'Certification', h: 'Artificial Intelligence', s: 'NPTEL (National Programme on Technology Enhanced Learning)' },
]
