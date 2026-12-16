import pkg from '../../package.json'
import { education } from './education'
import { github } from './github'
import { journey } from './journey'
import { metrics, profile } from './profile'
import { projects } from './projects'
import { skillCategories } from './skills'
import type { Project } from './types'

/**
 * The Rust shown on each page is generated from the same data that powers the
 * designed UI, so the code panel can never drift away from what the site says.
 */
const s = (value: string) => `"${value.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`
const opt = (value: string | null) => (value ? `Some(${s(value)}.into())` : 'None')
const vecStr = (items: readonly string[], indent: string) =>
  `vec![\n${items.map((i) => `${indent}    ${s(i)}.into(),`).join('\n')}\n${indent}]`

export const mainRs = () => `// src/main.rs — entry point of aryan.dev
mod contact;
mod education;
mod github;
mod journey;
mod metrics;
mod profile;
mod projects;
mod skills;

use profile::Developer;

fn main() {
    let developer = Developer::new(${s(profile.name)});

    developer.introduce();

    println!("Welcome to my digital workspace.");
}
`

export const profileRs = () => `// src/profile.rs — who I am
pub struct Developer {
    pub name: String,
    pub college: String,
    pub branch: String,
    pub favorite_language: String,
    pub interests: Vec<String>,
}

impl Developer {
    pub fn new(name: &str) -> Self {
        Self {
            name: name.into(),
            college: ${s(profile.college)}.into(),
            branch: ${s(profile.branch)}.into(),
            favorite_language: ${s(profile.favoriteLanguage)}.into(),
            interests: ${vecStr(profile.interests, '            ')},
        }
    }

    pub fn introduce(&self) {
        println!("Hello, I'm {}.", self.name);
    }
}
`

export const educationRs = () => `// src/education.rs — where I study
pub struct Education {
    institution: String,
    degree: String,
    branch: String,
}

pub fn current() -> Education {
    Education {
        institution: ${s(education.institution)}.into(),
        degree: ${s(education.degree)}.into(),
        branch: ${s(education.branch)}.into(),
    }
}
`

export const skillsRs = () => {
  const variants = skillCategories.map((c) => `    ${c.variant},`).join('\n')
  const arms = skillCategories
    .map((c) => `            TechStack::${c.variant} => vec![\n${c.items.map((i) => `                ${s(i.name)},`).join('\n')}\n            ],`)
    .join('\n')
  return `// src/skills.rs — what I work with
pub enum TechStack {
${variants}
}

impl TechStack {
    pub fn technologies(&self) -> Vec<&'static str> {
        match self {
${arms}
        }
    }
}

// Rust is my favourite language, not (yet) my strongest.
pub const FAVORITE_LANGUAGE: &str = ${s(profile.favoriteLanguage)};
`
}

const projectLiteral = (p: Project, indent = '        ') => `${indent}Project {
${indent}    name: ${s(p.name)}.into(),
${indent}    description: ${s(p.tagline)}.into(),
${indent}    technologies: ${vecStr(p.stack, `${indent}    `)},
${indent}    github_url: ${opt(p.githubUrl)},
${indent}    live_url: ${opt(p.liveUrl)},
${indent}},`

export const projectsRs = () => `// src/projects.rs — generated from my GitHub repositories (audit: ${github.checkedAt})
pub struct Project {
    name: String,
    description: String,
    technologies: Vec<String>,
    github_url: Option<String>,
    live_url: Option<String>,
}

pub fn all() -> Vec<Project> {
    vec![
${projects.map((p) => projectLiteral(p)).join('\n')}
    ]
}
`

export const projectDetailRs = (p: Project) => `// src/projects.rs — ${p.name}
// status: ${p.status}
${projectLiteral(p, '')}
`.replace(/,\n$/, '\n')

export const githubRs = () => `// src/github.rs — my public footprint on GitHub
pub struct GitHub {
    username: &'static str,
    profile_url: &'static str,
    public_repos: u32, // checked ${github.checkedAt}
    repositories: Vec<&'static str>,
}

pub fn profile() -> GitHub {
    GitHub {
        username: ${s(github.username)},
        profile_url: ${s(github.profileUrl)},
        public_repos: ${github.publicRepos},
        repositories: vec![
${github.repos.map((r) => `            ${s(r.name)},`).join('\n')}
        ],
    }
}
`

export const metricsRs = () => `// src/metrics.rs — personal stats (self-reported, not certified)
pub struct DeveloperMetrics {
    typing_speed: u32,                // ${metrics.typingSpeedWpm} WPM
    personal_best: u32,               // ${metrics.personalBestWpm} WPM
    favorite_language: &'static str,  // ${metrics.favoriteLanguage}
    institution: &'static str,        // ${metrics.institution}
}

pub const METRICS: DeveloperMetrics = DeveloperMetrics {
    typing_speed: ${metrics.typingSpeedWpm},
    personal_best: ${metrics.personalBestWpm},
    favorite_language: ${s(metrics.favoriteLanguage)},
    institution: ${s(metrics.institution)},
};

pub const FOCUS: &str = ${s(metrics.focus)};
`

export const journeyRs = () => `// src/journey.rs — the path so far
pub fn journey() -> Vec<&'static str> {
    vec![
${journey.map((j) => `        ${s(j.title)}, // ${j.step}`).join('\n')}
    ]
}
`

export const contactRs = () => `// src/contact.rs — let's talk
pub struct Contact {
    github: Option<String>,
    linkedin: String,
    email: Option<String>,
}

pub fn contact() -> Contact {
    Contact {
        github: Some(${s(profile.links.github)}.into()),
        linkedin: ${s(profile.links.linkedin)}.into(),
        email: ${profile.email ? `Some(${s(profile.email)}.into())` : 'None, // TODO: placeholder — email not added yet'}
    }
}
`

export const cargoToml = () => `[package]
name = "aryan-dev"
version = "${pkg.version}"
edition = "2021"
authors = ["${profile.name}"]
description = "A developer portfolio presented as a Rust codebase."
repository = "${profile.links.github}"

# The real npm dependencies of this site, written as TOML.
[dependencies]
react = "${pkg.dependencies.react.replace('^', '')}"
framer-motion = "${pkg.dependencies['framer-motion'].replace('^', '')}"
lucide-react = "${pkg.dependencies['lucide-react'].replace('^', '')}"

[dev-dependencies]
vite = "${pkg.devDependencies.vite.replace('^', '')}"
typescript = "${pkg.devDependencies.typescript.replace('~', '')}"
tailwindcss = "${pkg.devDependencies.tailwindcss.replace('^', '')}"
`

export const readmeMd = () => `# aryan.dev

My identity, skills, projects and developer journey, represented as a Rust codebase.

## Explore

- Open files from the explorer (or press Ctrl/Cmd + P).
- Each \`.rs\` file is a section: profile, education, skills, projects and more.
- The Rust on screen is generated from the same data as the designed UI.

## Honesty notes

- The terminal is a simulated interface. It is not a real Rust build.
- Projects come from an audit of my public GitHub repositories.
- Typing speeds are self-reported, not certified.
- Live links appear only where a deployment URL exists in the repo.

## Built with

React, TypeScript, Vite, Tailwind CSS and Framer Motion.
`
