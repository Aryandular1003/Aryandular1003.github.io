/**
 * Single source of truth for personal information.
 * Everything here was provided by Aryan or verified through the GitHub audit.
 */
export const profile = {
  name: 'Aryan Kumar',
  handle: 'aryan.dev',
  headline: 'Computer Science Student | Full-Stack Developer | Problem Solver',
  college: 'Indian Institute of Information Technology, Bhopal',
  collegeShort: 'IIIT Bhopal',
  branch: 'Computer Science and Engineering',
  country: 'India',
  favoriteLanguage: 'Rust',
  identities: [
    'Software Development Enthusiast',
    'Full-Stack Developer',
    'Computer Science Student',
    'Problem Solver',
    'AI/ML Enthusiast',
    'Rust Enthusiast',
  ],
  interests: ['DSA', 'Full-Stack Development', 'Backend Engineering', 'AI/ML'],
  intro: [
    "Hey, I'm Aryan Kumar, a Computer Science and Engineering student at IIIT Bhopal. I enjoy solving programming problems, exploring computer science fundamentals, and building things that solve real-world problems.",
    "I'm particularly interested in Data Structures and Algorithms, full-stack development, backend engineering, and Artificial Intelligence.",
    'I like experimenting with new technologies, turning ideas into practical projects, and steadily improving my engineering skills.',
    'My goal is to become a strong software engineer who builds scalable, useful, and impactful products.',
  ],
  links: {
    github: 'https://github.com/Aryandular1003',
    githubUsername: 'Aryandular1003',
    linkedin: 'https://www.linkedin.com/in/aryan-kumar-ba3b16333/',
  },
  /**
   * Email has not been provided yet. While this is `null` the site shows a
   * clearly marked placeholder and the "Send Email" action stays disabled.
   * Set it to a real address, e.g. 'name@example.com', to enable mailto.
   */
  email: null as string | null,
} as const

export const metrics = {
  typingSpeedWpm: 65,
  personalBestWpm: 90,
  favoriteLanguage: 'Rust',
  institution: 'IIIT Bhopal',
  interests: ['DSA', 'Full-Stack Development', 'AI/ML'],
  focus: 'Building practical software projects',
} as const
