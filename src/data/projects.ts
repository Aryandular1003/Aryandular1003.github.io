import type { Project } from './types'

/**
 * Generated from a manual audit of the public GitHub repositories of
 * github.com/Aryandular1003 on 2026-12-12 (READMEs, folder structure,
 * package.json, workflows and source files were read).
 *
 * Rules followed:
 *  - no feature is listed unless it is visible in the code or README
 *  - `liveUrl` is only set when a deployment URL exists in the repository's own
 *    configuration or its GitHub About section, and the URL answered when checked
 *  - `caveats` records what could not be verified
 */
export const AUDIT_DATE = '2026-12-12'

export const projects: Project[] = [
  {
    id: 'boardready',
    name: 'BoardReady',
    repoName: 'class10-learning-app',
    tagline: 'Structured RBSE Class 10 exam preparation',
    description:
      'A React + Supabase study app that organises RBSE Class 10 preparation into subjects, chapters, revision notes, previous-year questions, practice, quizzes and mock tests, with progress tracking.',
    problem:
      'Board-exam material is scattered across PDFs and notes. BoardReady puts it in one structured, searchable place with a clear path from reading a chapter to testing yourself on it.',
    categories: ['Featured', 'Full-Stack'],
    status: 'Active development',
    statusNote: 'Most recently updated in the repository on 2026-10-20 (“Improve study formatting and chapter quizzes”).',
    features: [
      'Content catalogue for Science, Mathematics, English and Social Science, split into parts and chapters (71 chapter entries in the data catalogue)',
      'Screens for notes, previous-year questions, practice, a question bank, predicted questions, revision, chapter quizzes and mock tests',
      'A library of previous-year and model papers as PDFs (2024–2026 files in the repo)',
      'Study progress and streak tracking, with progress stored locally when no backend is configured',
      'Email OTP sign-in and onboarding through Supabase Auth, with a profile setup flow',
      'Free versus premium content with a locked-content overlay and a Razorpay checkout modal',
      'Light and dark themes',
    ],
    stack: ['React 19', 'Vite', 'Tailwind CSS', 'React Router', 'Supabase', 'PostgreSQL', 'Razorpay', 'Vitest', 'Vercel config'],
    implementation: [
      'Data-driven content layer: subjects, chapters and question pools live in plain data modules so a future API can replace them without touching screens.',
      'Nine ordered SQL migrations define the schema (profiles, subjects, chapters, questions, PYQs, quizzes, mock tests, payments) with Row Level Security and column-level grants so users cannot set their own premium flag.',
      'Three Supabase Edge Functions are written for payments: create an order, verify the Razorpay HMAC signature, and handle webhooks. Vercel serverless handlers mirror order creation and verification.',
      'Screens are code-split with React.lazy and routed behind a protected-route wrapper; the app falls back to local storage when Supabase is not configured.',
      'Vitest covers the study-state, content-schema validation, streak and profile-sanitising logic.',
      'Node scripts under backend/scripts parse, clean and seed chapter content into Supabase.',
    ],
    caveats: [
      'The repository covers Class 10 only (the app README and catalogue are Class 10).',
      'The payment flow is implemented in code, but live payments could not be verified from the repository, so it is not presented as operational.',
      'The live site is a single-page app: its page loads and identifies itself as BoardReady, but its screens and sign-in flow were not exercised.',
    ],
    githubUrl: 'https://github.com/Aryandular1003/class10-learning-app',
    liveUrl: 'https://class10-learning-app-frontend.vercel.app',
    liveNote: 'Website URL from the repository’s GitHub About section (hosted on Vercel).',
    visibility: 'public',
    lastPush: '2026-10-20',
    screenshots: [],
  },
  {
    id: 'leetcode-dashboard',
    name: 'LeetCode Performance Dashboard',
    repoName: 'leetcode-dashboard',
    tagline: 'Search a LeetCode username, see progress at a glance',
    description:
      'A responsive web app that looks up any LeetCode username and shows solved counts for Easy, Medium and Hard problems with progress rings, plus ranking and acceptance rate.',
    problem: 'Raw LeetCode numbers are hard to read at a glance. This dashboard turns them into a compact visual summary.',
    categories: ['Frontend', 'Learning'],
    status: 'Complete (small scope)',
    statusNote: 'A small, self-contained app. The README credits a web-development course as the learning source.',
    features: [
      'Search by username with input validation (empty and invalid formats are rejected)',
      'Easy / Medium / Hard progress rings driven by a CSS custom property',
      'Total solved, ranking, acceptance rate, contribution points and reputation',
      'Loading state on the search button, error messages, and search on Enter',
      'Responsive layout for mobile, tablet and desktop',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Fetch API', 'Public LeetCode stats API'],
    implementation: [
      'Plain JavaScript with no framework: DOM updates after an async fetch, with try/catch/finally around the request.',
      'Reads statistics from a community-run LeetCode stats API and checks the response status before rendering.',
      'Progress is calculated as solved ÷ total per difficulty and passed to CSS as a variable that draws each ring.',
    ],
    caveats: [
      'Depends on a third-party API that is not part of the project.',
      'No deployment URL is documented in the repository, so no live link is shown.',
    ],
    githubUrl: 'https://github.com/Aryandular1003/leetcode-dashboard',
    liveUrl: null,
    liveNote: 'No deployment URL found in the repository.',
    visibility: 'public',
    lastPush: '2026-08-03',
    screenshots: [],
  },
  {
    id: 'notes-saver',
    name: 'NotesSaverApp',
    repoName: 'NotesSaverApp',
    tagline: 'A fast, private place to save and organise notes',
    description:
      'A React single-page app for creating, editing, searching, viewing, sharing and deleting text notes (called “pastes” in the code). Notes are stored in the browser.',
    problem: 'Quick notes and snippets need a lightweight home that opens instantly and needs no account.',
    categories: ['Frontend'],
    status: 'Complete (small scope)',
    statusNote: 'Deployed through a GitHub Actions workflow; last updated 2026-07-20 (“Fix Vercel asset paths”).',
    features: [
      'Create, edit, view and delete notes',
      'Search notes by title and share a note link (Web Share API with a clipboard fallback)',
      'Validation for empty titles/content and duplicate titles, with toast notifications',
      'Notes persist in the browser through localStorage',
      'Dark, responsive interface built with Tailwind CSS',
    ],
    stack: ['React 19', 'Redux Toolkit', 'React Router', 'Tailwind CSS 4', 'Vite', 'react-hot-toast', 'Lucide', 'GitHub Actions'],
    implementation: [
      'Application state lives in a Redux Toolkit slice with add, update, remove and reset reducers.',
      'The slice writes to localStorage after each change and rehydrates on load.',
      'Hash-based routing keeps deep links working on static hosting.',
      'A GitHub Actions workflow builds the app and publishes it to GitHub Pages.',
    ],
    caveats: [
      'This is a client-side app: there is no backend, database or user authentication in the repository.',
      'The live URL comes from the repository’s own configuration; the page returned the app shell, but the interactive UI was not exercised in a browser.',
    ],
    githubUrl: 'https://github.com/Aryandular1003/NotesSaverApp',
    liveUrl: 'https://aryandular1003.github.io/NotesSaverApp',
    liveNote: 'GitHub Pages URL from the repository configuration.',
    visibility: 'public',
    lastPush: '2026-07-20',
    screenshots: [],
  },
  {
    id: 'guard-logic-game',
    name: 'Guard Logic Game',
    repoName: 'guard-logic-game',
    tagline: 'A randomised decision game in object-oriented C++',
    description:
      'A command-line game where the player picks one of three doors (Safe Exit, Trap or Back to Start). Outcomes are reshuffled every round and a random guard can override the player’s choice.',
    problem: 'An exercise in replacing fixed conditions with dynamic, randomised decision-making and clean state management.',
    categories: ['CS Experiment'],
    status: 'Complete (small scope)',
    statusNote: 'A single-file mini project with a full README describing the approach.',
    features: [
      'Doors are shuffled each round with std::shuffle',
      'A guard condition can force the player back to the start',
      'Limited attempts (default three) with restart and exit options',
      'Input validation for the player’s choice',
    ],
    stack: ['C++', 'STL (vector, algorithm, random)', 'OOP'],
    implementation: [
      'All logic is encapsulated in a Game class with methods for shuffling, guard checks, input handling, restart flow and the main loop.',
      'Door outcomes are modelled with an enum class.',
      'Randomness comes from a Mersenne Twister engine seeded from random_device.',
    ],
    caveats: [
      'It is a terminal program with no hosted demo.',
      'The source file is named “Game” with no extension in the repository.',
    ],
    githubUrl: 'https://github.com/Aryandular1003/guard-logic-game',
    liveUrl: null,
    liveNote: 'Command-line program, so there is no live demo.',
    visibility: 'public',
    lastPush: '2026-04-19',
    screenshots: [],
  },
]

export const projectFilters = ['All', 'Featured', 'Full-Stack', 'Frontend', 'CS Experiment', 'Learning'] as const
export type ProjectFilter = (typeof projectFilters)[number]

export const getProject = (id: string) => projects.find((p) => p.id === id)
