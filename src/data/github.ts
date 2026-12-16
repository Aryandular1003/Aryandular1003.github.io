import { AUDIT_DATE, projects } from './projects'
import { profile } from './profile'

/**
 * Languages seen in each repository's files during the audit.
 * These come from file types, not from GitHub's own language statistics.
 */
const repoLanguages: Record<string, string[]> = {
  boardready: ['JavaScript', 'SQL', 'TypeScript', 'CSS'],
  'leetcode-dashboard': ['JavaScript', 'CSS', 'HTML'],
  'notes-saver': ['JavaScript', 'CSS'],
  'guard-logic-game': ['C++'],
}

/**
 * Static, verified snapshot. The site never calls the GitHub API at runtime.
 * Refresh this file whenever repositories are added.
 */
export const github = {
  username: profile.links.githubUsername,
  profileUrl: profile.links.github,
  repositoriesUrl: `${profile.links.github}?tab=repositories`,
  publicRepos: 4,
  source: 'GitHub profile page and connected repository list',
  checkedAt: AUDIT_DATE,
  languages: ['JavaScript', 'C++', 'SQL', 'TypeScript', 'CSS', 'HTML'],
  languageSource: 'File types found in the repositories during the audit',
  repos: projects.map((p) => ({
    id: p.id,
    name: p.repoName,
    url: p.githubUrl,
    languages: repoLanguages[p.id] ?? [],
    lastPush: p.lastPush,
    visibility: p.visibility,
  })),
}
