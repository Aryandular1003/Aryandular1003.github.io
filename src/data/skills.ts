import type { SkillCategory } from './types'

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    variant: 'Programming',
    title: 'Programming Languages',
    blurb: 'The languages I think in. Rust is my favourite and the one I am actively exploring, not one I claim to have mastered.',
    items: [
      { name: 'C' },
      { name: 'C++', note: 'Used in my guard-logic-game project (OOP + STL).' },
      { name: 'JavaScript', note: 'Used across my web projects.' },
      { name: 'Rust', note: 'Favourite language — currently exploring.' },
    ],
  },
  {
    id: 'frontend',
    variant: 'Frontend',
    title: 'Frontend Development',
    blurb: 'Building responsive interfaces with the web platform and React.',
    items: [
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'JavaScript' },
      { name: 'React.js', note: 'BoardReady and NotesSaverApp.' },
      { name: 'Tailwind CSS', note: 'BoardReady and NotesSaverApp.' },
    ],
  },
  {
    id: 'backend',
    variant: 'Backend',
    title: 'Backend Development',
    blurb: 'Server-side fundamentals and the APIs that connect the pieces.',
    items: [
      { name: 'Node.js' },
      { name: 'Express.js' },
      { name: 'REST APIs' },
      { name: 'Backend development' },
      { name: 'Authentication fundamentals' },
    ],
  },
  {
    id: 'database',
    variant: 'Database',
    title: 'Databases',
    blurb: 'Modelling and querying data, relational and document-based.',
    items: [
      { name: 'MongoDB' },
      { name: 'MySQL' },
      { name: 'SQL' },
      { name: 'Mongoose' },
    ],
  },
  {
    id: 'tools',
    variant: 'Tools',
    title: 'Development Tools',
    blurb: 'The tooling I use to build, version and ship projects.',
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'VS Code' },
      { name: 'Vercel' },
      { name: 'Render' },
      { name: 'MongoDB Atlas' },
      { name: 'MySQL Workbench' },
    ],
  },
  {
    id: 'cs',
    variant: 'ComputerScience',
    title: 'Computer Science Fundamentals',
    blurb: 'The core ideas underneath every framework.',
    items: [
      { name: 'Data Structures and Algorithms' },
      { name: 'Object-Oriented Programming' },
      { name: 'Database Management Systems' },
      { name: 'Sorting' },
      { name: 'Binary Search' },
      { name: 'Recursion' },
      { name: 'Graph algorithms and traversal' },
    ],
  },
]

export const exploring = [
  'Advanced Data Structures and Algorithms',
  'Backend Engineering',
  'System Design fundamentals',
  'Artificial Intelligence',
  'Machine Learning',
  'Rust programming',
]

/**
 * Technologies that appear in my public repositories but are not part of the
 * list above. Shown separately so the evidence is clear.
 */
export const seenInRepos = [
  { name: 'Supabase (Postgres, RLS, Edge Functions)', repo: 'BoardReady' },
  { name: 'Razorpay integration', repo: 'BoardReady' },
  { name: 'Redux Toolkit', repo: 'NotesSaverApp' },
  { name: 'React Router', repo: 'BoardReady, NotesSaverApp' },
  { name: 'Vite', repo: 'BoardReady, NotesSaverApp' },
  { name: 'Vitest', repo: 'BoardReady' },
  { name: 'GitHub Actions (Pages deploy)', repo: 'NotesSaverApp' },
]
