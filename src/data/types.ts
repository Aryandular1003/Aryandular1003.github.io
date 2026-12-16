export type FileKind = 'rust' | 'toml' | 'markdown' | 'image'

export interface FileEntry {
  /** Route path, e.g. `src/projects.rs` */
  path: string
  name: string
  kind: FileKind
  /** One-line description used by quick-open and the terminal `ls` */
  blurb: string
}

export type TreeNode =
  | { type: 'folder'; name: string; path: string; children: TreeNode[] }
  | { type: 'file'; file: FileEntry }

export type ProjectCategory =
  | 'Featured'
  | 'Full-Stack'
  | 'Frontend'
  | 'CS Experiment'
  | 'Learning'
  | 'Archived'

export type ProjectStatus = 'Active development' | 'Working' | 'Complete (small scope)'

export interface Project {
  id: string
  name: string
  repoName: string
  tagline: string
  description: string
  problem: string
  categories: ProjectCategory[]
  status: ProjectStatus
  /** Evidence the status is based on (shown on the detail page). */
  statusNote: string
  features: string[]
  stack: string[]
  implementation: string[]
  /** Things the repository does NOT do or that I could not verify. */
  caveats: string[]
  githubUrl: string | null
  liveUrl: string | null
  liveNote: string
  visibility: 'public' | 'private'
  lastPush: string
  /** Real screenshots only. Empty until real images exist in the repos. */
  screenshots: string[]
}

export interface SkillItem {
  name: string
  note?: string
}

export interface SkillCategory {
  id: string
  variant: string
  title: string
  blurb: string
  items: SkillItem[]
}

export interface JourneyStage {
  step: number
  title: string
  detail: string
}
