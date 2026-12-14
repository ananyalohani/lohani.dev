export const profile = {
  name: 'Ananya Lohani',
  email: 'ananyalhn@gmail.com',
  // Set to a file in /public (e.g. '/cv.pdf') to show the CV link.
  cv: null as string | null,
  links: [
    { label: 'LinkedIn', href: 'https://linkedin.com/in/ananyalohani' },
    { label: 'GitHub', href: 'https://github.com/ananyalohani' },
  ],
};

export type Role = {
  org: string;
  role: string;
  years: string;
  points: string[];
};

export const work: Role[] = [
  {
    org: 'Karya',
    role: 'AI Engineer',
    years: '2026',
    points: [
      'Fine-tuned 7 translation models (NLLB, IndicTrans2, Gemma-3; full, LoRA, QLoRA) for Dehwali Bhili, an unsupported tribal language. Beat the AI4Bharat baseline by +30.7% BLEU with a model 3× smaller than the 4B alternative.',
      'Evaluated a government voice-to-voice assistant for Bhili-speaking farmers, stage by stage: 37% fewer ASR errors, usable answers up from 1 in 20 to 14 in 20.',
      'Built a model evaluation platform over 18M audio clips in 15+ languages.',
    ],
  },
  {
    org: 'Microsoft',
    role: 'Software Engineer, OneLake & Azure Synapse',
    years: '2024–25',
    points: [
      'Moved 1000+ Synapse resources behind a network boundary; improved OneLake API reliability by 26%.',
    ],
  },
  {
    org: 'Karya',
    role: 'Software Engineer',
    years: '2023–24, 2025–26',
    points: [
      'LLM-based ticket triage and translation, and a support API for 80,000+ users in 15 Indian languages.',
    ],
  },
];

export const earlier: { org: string; role: string; years: string }[] = [
  { org: 'Pabio (YC S21)', role: 'Full-stack Intern', years: '2022' },
  { org: 'IIIT Delhi', role: 'Head TA, Foundations of Computer Security', years: '2022' },
  { org: 'Edgio', role: 'Software Engineer', years: '2022' },
  { org: 'Studyverse', role: 'Frontend Engineer, contract', years: '2022' },
  { org: 'Tweek Labs (Shark Tank India S1)', role: 'Frontend Engineer', years: '2021–22' },
  { org: 'Microsoft Engage', role: 'Mentee', years: '2021' },
];

export type NotePart = string | { text: string; href: string };

export const education: { school: string; degree: string; years: string; note: NotePart[] }[] = [
  {
    school: 'TU Delft',
    degree: 'MSc Data Science & AI Technology',
    years: '2026–',
    note: [
      'Specializing in ',
      { text: 'Advanced ML', href: 'https://www.tudelft.nl/en/education/programmes/masters/dsait/msc-data-science-and-artificial-intelligence-technology/programme/themes/advanced-machine-learning' },
      ' and ',
      { text: 'Language & Speech Technology', href: 'https://www.tudelft.nl/en/education/programmes/masters/dsait/msc-data-science-and-artificial-intelligence-technology/programme/themes/language-and-speech-technology' },
      '.',
    ],
  },
  {
    school: 'IIIT Delhi',
    degree: 'B.Tech Computer Science & Engineering',
    years: '2019–23',
    note: ['9.32/10, top 10%. Dean’s List Award for Academic Excellence, 2020–21 and 2021–22.'],
  },
];
export type Project = {
  title: string;
  description: string;
  image: string;
  href?: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    title: 'Teams',
    description: 'Video-calling platform with group chat, auth, network-quality indicators and background filters. Built during Microsoft Engage.',
    image: '/images/projects/teams.png',
    href: 'https://github.com/ananyalohani/teams',
    tags: ['Next.js', 'Express', 'MongoDB', 'Twilio'],
  },
  {
    title: 'Retcon',
    description: 'Landing page for Retcon, a decentralized ecosystem for creating and trading in-game assets using generative ML.',
    image: '/images/projects/retcon.png',
    href: 'https://retcon.vercel.app',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'Pixell',
    description: 'Pixel-art NFT marketplace on Ethereum supporting creation, minting and trading.',
    image: '/images/projects/pixell.png',
    href: 'https://github.com/ananyalohani/pixell',
    tags: ['Next.js', 'Solidity', 'Hardhat'],
  },
  {
    title: 'Ecstacy',
    description: 'Secure e-commerce platform for peer-to-peer buying and selling.',
    image: '/images/projects/ecstacy.jpeg',
    href: 'https://github.com/ecstacy-fcs/client',
    tags: ['Next.js', 'Express', 'Prisma'],
  },
  {
    title: 'Byld, IIIT Delhi',
    description: 'The official website of Byld, the software development club of IIIT Delhi.',
    image: '/images/projects/byld-iiitd.png',
    href: 'https://github.com/IIIT-Delhi/byld.iiitd.edu.in',
    tags: ['SvelteKit', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'Tiiime',
    description: 'Prototype of a crowdsourced time-management app for IIIT Delhi students.',
    image: '/images/projects/tiiime.png',
    href: 'https://www.behance.net/gallery/119369751/TIIIME-Crowdsourced-Planner-UIUX',
    tags: ['Figma', 'UI/UX', 'Prototyping'],
  },
  {
    title: 'Mausam',
    description: 'Single-page weather app showing a six-day forecast from the Metaweather API.',
    image: '/images/projects/mausam.png',
    href: 'https://github.com/ananyalohani/mausam',
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'Color Switch',
    description: 'Desktop clone of the mobile game Color Switch, built with object-oriented and event-driven programming.',
    image: '/images/projects/color-switch.png',
    href: 'https://github.com/ananyalohani/color-switch-java',
    tags: ['Java', 'JavaFX'],
  },
  {
    title: 'lohanish',
    description: 'A Unix shell in C with 10 commands and their options.',
    image: '/images/projects/lohanish.png',
    href: 'https://github.com/ananyalohani/lohanish',
    tags: ['C', 'Unix'],
  },
  {
    title: 'Perceptris',
    description: 'Multiplayer, gesture-controlled Tetris using ultrasonic, touch and piezo sensors.',
    image: '/images/projects/perceptris.png',
    href: 'https://github.com/ananyalohani/Perceptris',
    tags: ['Arduino', 'Processing', 'C++'],
  },
  {
    title: 'IIITD Playbook',
    description: 'Strategies, experiences and stories to guide IIIT Delhi students.',
    image: '/images/projects/playbook.png',
    href: 'https://github.com/iiitdplaybook/iiitdplaybook',
    tags: ['React', 'Firebase'],
  },
];

export type AcademicProject = {
  title: string;
  context: string;
  year: string;
  summary: string;
  tags: string[];
  links: { label: string; href: string }[];
};

export const academicProjects: AcademicProject[] = [
  {
    title: 'Mood prediction from lifestyle data',
    context: 'B.Tech project, advised by Dr. Pankaj Jalote',
    year: '2022',
    summary:
      'Identified behavioural and physiological measures of mood (sleep, activity, music, screen time), built a web prototype collecting them from Google Fit and Last.fm, and proposed logistic regression to forecast PHQ-8 scores. Poster at RIISE 2022.',
    tags: ['Longitudinal analysis', 'Third-party API integrations', 'Python', 'Logistic regression'],
    links: [
      { label: 'Poster', href: 'https://drive.google.com/file/d/1dpc6xvu9pWx2g6SkjJPHWXYdZRQo_RkJ/view' },
    ],
  },
  {
    title: 'PM2.5 air-pollution forecasting',
    context: 'Machine Learning course project, Dr. Saket Anand',
    year: '2022',
    summary:
      'Compared Ridge, Random Forest, SVR and LSTM models for hourly PM2.5 forecasting on multivariate pollution and weather series; ensemble stacking reached 39.7 RMSE, about 43% better than baseline.',
    tags: ['Time series', 'Feature engineering', 'LSTM', 'Ensemble stacking'],
    links: [
      { label: 'Report', href: 'https://drive.google.com/file/d/1ZByeB1y5Ab5REFXQ-7PCvaUmCrzMNnbm/view' },
    ],
  },
  {
    title: 'GMRES and Conjugate Gradient solvers',
    context: 'Scientific Computing course project, Dr. Kaushik Kalyanaraman',
    year: '2022',
    summary:
      'Implemented GMRES and Conjugate Gradient in NumPy using Krylov subspace and Arnoldi methods for large sparse systems, matching SciPy to a relative error of 1e-12 to 1e-10.',
    tags: ['Python', 'NumPy', 'Krylov subspace methods', 'Numerical linear algebra'],
    links: [
      { label: 'Report', href: '/reports/gmres-conjugate-gradient.pdf' },
      { label: 'Code', href: 'https://github.com/ananyalohani/gmres-and-conjugate-gradient' },
    ],
  },
];
