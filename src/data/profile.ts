export const profile = {
  name: 'Ananya Lohani',
  tagline:
    'MSc student in Data Science & AI Technology at TU Delft, working on machine translation and speech for low-resource languages.',
  email: 'work@lohani.dev',
  // Set to a file in /public (e.g. '/cv.pdf') to show the CV link.
  cv: null as string | null,
  links: [
    { label: 'GitHub', href: 'https://github.com/ananyalohani' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/ananyalohani' },
  ],
  interests: [
    'Low-resource machine translation',
    'Speech recognition & evaluation',
    'Parameter-efficient fine-tuning',
    'Evaluation methodology for language technology',
  ],
};

export type Experience = {
  org: string;
  role: string;
  period: string;
  location: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    org: 'Karya',
    role: 'AI Engineer',
    period: 'Feb 2026 – Aug 2026',
    location: 'Bangalore',
    points: [
      'Fine-tuned 7 translation models (NLLB, IndicTrans2, Gemma-3, Sarvam; full fine-tuning, LoRA, QLoRA) for Marathi → Dehwali Bhili, an unsupported tribal language. Beat the AI4Bharat baseline by +10.7% chrF and +30.7% BLEU with a model 3× smaller than the 4B alternative.',
      'Evaluated MahaVISTAAR, a government Bhili voice-to-voice agricultural assistant, stage by stage: 37% fewer ASR word errors, usable translated answers up from 1/20 to 14/20, and 84% of answers rated acceptable by experts.',
      'Built an automated model evaluation platform over 18M clips in 15+ languages, with a versioned catalog, stratified sampling, batch inference and WER/CER scoring.',
    ],
  },
  {
    org: 'Microsoft',
    role: 'Software Engineer, OneLake Core & Azure Synapse Analytics',
    period: 'May 2024 – Sep 2025',
    location: 'Bangalore',
    points: [
      'Secured 1000+ Synapse resources within a logical network boundary so all traffic stays on the Microsoft backbone.',
      'Improved OneLake Core API reliability by 26% with request-validation middleware; resolved 30+ customer incidents on call.',
    ],
  },
  {
    org: 'Karya',
    role: 'Software Engineer I & II',
    period: 'Aug 2023 – May 2024 · Sep 2025 – Feb 2026',
    location: 'Bangalore',
    points: [
      'Built LLM-powered ticket classification and message translation, and led the support API serving 80,000+ users in 15 regional languages.',
      'Automated reporting and payments: 200+ hours of manual work saved weekly and 200k+ transactions processed.',
    ],
  },
  {
    org: 'IIIT Delhi',
    role: 'Head Teaching Assistant, Foundations of Computer Security',
    period: 'Aug 2022 – Dec 2022',
    location: 'New Delhi',
    points: ['Supported 200+ students and coordinated a team of 9 TAs.'],
  },
];

export const internships: Experience[] = [
  {
    org: 'Pabio (YC21)',
    role: 'Software Engineer Intern',
    period: 'Sep 2022 – Oct 2022',
    location: 'Switzerland (Remote)',
    points: [
      'Built the user-facing website and created new API endpoints to facilitate billing.',
      'Built Pabio Lounge V3, an internal web app used to manage sales pipelines, which became the basis for the company’s pivot to FirstQuadrant, backed by Y Combinator.',
    ],
  },
  {
    org: 'Freelance',
    role: 'Frontend Engineer (Part-time)',
    period: 'Jun 2022 – Apr 2023',
    location: 'Delhi',
    points: [
      'Designed and developed the landing page for Retcon, matching its brand identity with strong responsiveness and performance.',
      'Integrated the Twilio Conversations SDK to build the chat feature in Studyverse’s virtual study rooms.',
    ],
  },
  {
    org: 'Edgio',
    role: 'Software Engineer (Part-time)',
    period: 'Feb 2022 – Aug 2022',
    location: 'Arizona, USA (Remote)',
    points: [
      'Optimized performance for 50+ client websites, bringing Largest Contentful Paint under 2.5 seconds and improving Core Web Vitals compliance.',
      'Validated and improved 10+ framework integration guides for Layer0.',
      'Developed internal tooling and refined process documentation to speed up team onboarding.',
    ],
  },
  {
    org: 'Tweek Labs',
    role: 'Frontend Engineer Intern',
    period: 'Oct 2021 – Feb 2022',
    location: 'New Delhi',
    points: [
      'Built the mobile app in React Native and the website in Next.js, with a backend on AWS Amplify and PostgreSQL.',
      'Created high-fidelity Figma prototypes for the app and website.',
      'Implemented a new bowling analytics screen that was featured on Shark Tank India.',
    ],
  },
];

export type Research = {
  title: string;
  context: string;
  year: string;
  summary: string;
};

export const research: Research[] = [
  {
    title: 'Low-resource MT for Dehwali Bhili',
    context: 'Karya',
    year: '2026',
    summary:
      'Fine-tuning and comparing seven multilingual translation models, from full fine-tuning to QLoRA, for a tribal language with no existing MT support.',
  },
  {
    title: 'Evaluating a voice-to-voice agricultural assistant',
    context: 'Karya',
    year: '2026',
    summary:
      'Stage-by-stage evaluation of a government voice-to-voice assistant for Bhili-speaking farmers, combining automatic metrics against baselines with expert review to guide model and pipeline improvements.',
  },
  {
    title: 'Mood prediction from lifestyle data',
    context: 'B.Tech project, advised by Dr. Pankaj Jalote',
    year: '2022',
    summary:
      'Identified behavioural and physiological correlates of mood, built a prototype collecting them from Google Fit and Last.fm, and proposed logistic regression to forecast PHQ-8 scores. Poster at RIISE 2022.',
  },
];

export const education = [
  {
    school: 'Delft University of Technology',
    degree: 'MSc Data Science and Artificial Intelligence Technology',
    period: '2026 – present',
    note: '',
  },
  {
    school: 'IIIT Delhi',
    degree: 'B.Tech Computer Science and Engineering',
    period: '2019 – 2023',
    note: 'CGPA 9.32/10, top 10% of batch · Dean’s List 2020–21, 2021–22',
  },
];

export type Project = {
  title: string;
  description: string;
  image: string;
  href: string;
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
