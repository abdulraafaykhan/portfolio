import { Mail, FileText } from 'lucide-react';
import { GitHubIcon } from '@/components/icons/github';
import { LinkedInIcon } from '@/components/icons/linkedin';
import type {
  Certification,
  Company,
  Institution,
  LinkItem,
  Project,
  TagSpec,
} from '@/types';

export const AVATAR = {
  name: 'Abdul Raafay Khan',
  initials: 'ARK',
};

export const LINKS: LinkItem[] = [
  {
    title: 'GitHub',
    url: 'https://github.com/abdulraafaykhan',
    icon: GitHubIcon,
  },
  {
    title: 'LinkedIn',
    url: 'https://www.linkedin.com/in/abdul-raafay-khan/',
    icon: LinkedInIcon,
  },
  {
    title: 'Email',
    url: 'mailto:khanraafay50@gmail.com',
    icon: Mail,
  },
  {
    title: 'CV',
    url: 'https://github.com/abdulraafaykhan/resume',
    icon: FileText,
  },
];

export const TAGS: Record<string, TagSpec> = {
  Python: { short: 'Py', color: '#3776AB' },
  LangGraph: { short: 'LG', color: '#1C3C3C' },
  'Azure OpenAI': { short: 'AO', color: '#0078D4' },
  'Azure AI Search': { short: 'AS', color: '#0078D4' },
  'Azure Video Indexer': { short: 'VI', color: '#0078D4' },
  FastAPI: { short: 'FA', color: '#009688' },
  uv: { short: 'uv', color: '#7C3AED' },
  YOLOv8: { short: 'Y8', color: '#612FEB' },
  EasyOCR: { short: 'EO', color: '#00A67D' },
  OpenCV: { short: 'CV', color: '#5C3EE8' },
  PyTorch: { short: 'Pt', color: '#EE4C2C' },
  NumPy: { short: 'Np', color: '#4DABCF' },
  'Hugging Face': { short: 'HF', color: '#FFD21E', textDark: true },
  NLTK: { short: 'NL', color: '#3C7DBF' },
  Pandas: { short: 'Pd', color: '#150458' },
  'Scikit-learn': { short: 'SK', color: '#F89939', textDark: true },
  RAG: { short: 'RAG', color: '#2563EB' },
  Jupyter: { short: 'JU', color: '#F37726', textDark: true },
  AI: { short: 'AI', color: '#10B981' },
};

export const PROJECTS: Project[] = [
  {
    title: 'Brand Guardian, Automated Compliance AI Agent',
    description:
      'Multi-modal AI agent that audits video advertisements against brand guidelines. It indexes video content, retrieves the relevant rules through vector search, and produces a violation report with GPT-4o.',
    tags: [
      'Python',
      'LangGraph',
      'Azure OpenAI',
      'Azure AI Search',
      'Azure Video Indexer',
      'FastAPI',
      'uv',
    ],
    github: 'https://github.com/abdulraafaykhan/Compliance_QA_Pipeline',
    image: '/projects/brand-guardian.svg',
  },
  {
    title: 'Real-Time License Plate Recognition',
    description:
      'Real-time automatic license plate recognition over live video feeds. YOLOv8 detects plates frame by frame and EasyOCR reads the characters, with OpenCV handling the video pipeline.',
    tags: ['Python', 'YOLOv8', 'EasyOCR', 'OpenCV', 'PyTorch', 'NumPy'],
    github: 'https://github.com/abdulraafaykhan/Smart-License-Plate-Detector',
    image: '/projects/license-plate.svg',
  },
  {
    title: 'RoBERTa vs VADER, Comparative Sentiment Modeling',
    description:
      'Benchmarks a fine-tuned RoBERTa transformer against the VADER lexicon model on Amazon product reviews, measuring where rule-based sentiment breaks down and where transformers earn their cost.',
    tags: ['Python', 'Hugging Face', 'NLTK', 'Pandas', 'Scikit-learn'],
    github: 'https://github.com/abdulraafaykhan/RoBERTa-VADER-Sentiment',
    image: '/projects/sentiment-models.svg',
  },
  {
    title: 'HR Assistant RAG',
    description:
      'Retrieval-augmented assistant that answers questions from a corpus of HR documents, keeping every response grounded in the source policy text.',
    tags: ['Python', 'RAG', 'Jupyter'],
    github: 'https://github.com/abdulraafaykhan/hr-assistant-rag',
    image: '/projects/hr-assistant.svg',
  },
  {
    title: 'PGAGI AI Screening System',
    description:
      'Candidate screening system built as a monorepo with separate backend and frontend applications, automating the first pass of applicant evaluation.',
    tags: ['Python', 'AI'],
    github: 'https://github.com/abdulraafaykhan/candidate-screener',
    image: '/projects/screening-system.svg',
  },
  {
    title: 'Diabetic Patient Readmission Prediction',
    description:
      'End-to-end classification study that predicts hospital readmission risk for diabetic patients, from data cleaning through model comparison and evaluation.',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'Jupyter'],
    github:
      'https://github.com/abdulraafaykhan/Diabetic-Patients-Readmission-Prediction',
    image: '/projects/readmission.svg',
  },
  {
    title: 'Salary Trend Prediction',
    description:
      'Regression model that forecasts salary trends from market data, with the pipeline owned end to end: collection, cleaning, feature engineering and prediction.',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'Jupyter'],
    github: 'https://github.com/abdulraafaykhan/Salary-Prediction',
    image: '/projects/salary-trend.svg',
  },
];

export const CAREER: Company[] = [
  {
    company: 'Spinnaker Analytics',
    link: 'https://spinnakeranalytics.com/',
    badges: ['Remote'],
    jobs: [
      {
        title: 'Data Science Intern',
        start: 'Jul, 2023',
        end: 'Oct, 2023',
        description: [
          'Built a machine learning model from scratch to forecast salary trends, owning the pipeline end to end from raw data collection to final predictions.',
          'Improved model performance by 20% through systematic feature engineering and hyperparameter tuning in Python.',
          'Authored a white paper on banking sector trends, combining market research with data-driven analysis of customer acquisition strategies.',
          'Cleaned and analyzed complex datasets with Pandas and scikit-learn, surfacing actionable patterns during exploratory data analysis.',
        ],
      },
    ],
  },
];

export const EDUCATION: Institution[] = [
  {
    institution: 'University of Mumbai',
    link: 'https://www.mu.ac.in/',
    badges: ['Masters'],
    programs: [
      {
        title: 'M.Sc. Data Science',
        start: 'Sep, 2023',
        end: 'May, 2025',
        description: [
          'Specialized in machine learning, statistical modeling and natural language processing, with applied work spanning computer vision and transformer-based models.',
          'Developed production-minded habits around reproducible Python workflows, honest evaluation and rigorous model comparison.',
        ],
      },
    ],
  },
  {
    institution: 'Rizvi College of Science, Arts & Commerce',
    badges: ['Bachelors'],
    programs: [
      {
        title: 'B.Sc. Information Technology',
        start: 'Aug, 2020',
        end: 'May, 2023',
        description: [
          'Undergraduate foundation across programming, databases, networking and systems design.',
          'Pivoted toward data science in the final year and began a parallel analytics diploma to build applied machine learning skills.',
        ],
      },
    ],
  },
  {
    institution: 'Boston Institute of Analytics',
    badges: ['Diploma'],
    programs: [
      {
        title: 'Diploma in Data Science & Business Analytics',
        start: 'Mar, 2023',
        end: 'Nov, 2025',
        description: [
          'Practitioner program covering supervised learning, exploratory data analysis and business-focused analytics.',
          'Applied statistical modeling and dashboarding with Tableau and Power BI to real business case studies.',
        ],
      },
    ],
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    name: 'OCI AI Foundations Associate 2025',
    issuer: 'Oracle',
  },
  {
    name: 'Data Analysis & Visualization',
    issuer: 'Udemy',
  },
];
