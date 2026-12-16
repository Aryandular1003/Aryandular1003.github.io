import type { FileEntry, TreeNode } from './types'

export const SRC_FILES: FileEntry[] = [
  { path: 'src/main.rs', name: 'main.rs', kind: 'rust', blurb: 'Welcome screen and entry point' },
  { path: 'src/profile.rs', name: 'profile.rs', kind: 'rust', blurb: 'About me' },
  { path: 'src/education.rs', name: 'education.rs', kind: 'rust', blurb: 'Education' },
  { path: 'src/skills.rs', name: 'skills.rs', kind: 'rust', blurb: 'Technical skills by category' },
  { path: 'src/projects.rs', name: 'projects.rs', kind: 'rust', blurb: 'Projects from my GitHub repositories' },
  { path: 'src/github.rs', name: 'github.rs', kind: 'rust', blurb: 'GitHub profile and repositories' },
  { path: 'src/metrics.rs', name: 'metrics.rs', kind: 'rust', blurb: 'Developer metrics' },
  { path: 'src/journey.rs', name: 'journey.rs', kind: 'rust', blurb: 'My developer journey' },
  { path: 'src/contact.rs', name: 'contact.rs', kind: 'rust', blurb: 'Get in touch' },
]

export const AVATAR_FILE: FileEntry = {
  path: 'assets/avatar.png',
  name: 'avatar.png',
  kind: 'image',
  blurb: 'Profile photo (not added yet)',
}
export const CARGO_FILE: FileEntry = { path: 'Cargo.toml', name: 'Cargo.toml', kind: 'toml', blurb: 'Package manifest' }
export const README_FILE: FileEntry = { path: 'README.md', name: 'README.md', kind: 'markdown', blurb: 'About this site' }

export const ALL_FILES: FileEntry[] = [...SRC_FILES, AVATAR_FILE, CARGO_FILE, README_FILE]

export const DEFAULT_PATH = 'src/main.rs'

export const fileByPath = (path: string) => ALL_FILES.find((f) => f.path === path)

export const tree: TreeNode[] = [
  {
    type: 'folder',
    name: 'src',
    path: 'src',
    children: SRC_FILES.map((file) => ({ type: 'file', file }) as TreeNode),
  },
  {
    type: 'folder',
    name: 'assets',
    path: 'assets',
    children: [
      { type: 'file', file: AVATAR_FILE },
      { type: 'folder', name: 'projects', path: 'assets/projects', children: [] },
    ],
  },
  { type: 'file', file: CARGO_FILE },
  { type: 'file', file: README_FILE },
]
