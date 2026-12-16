import { motion } from 'framer-motion'
import type { Route } from '../../hooks/useRoute'
import Contact from '../../sections/Contact/Contact'
import Education from '../../sections/Education/Education'
import GitHub from '../../sections/GitHub/GitHub'
import Journey from '../../sections/Journey/Journey'
import { AvatarView, CargoView, ReadmeView } from '../../sections/Meta/MetaViews'
import { NotFound } from '../../sections/Meta/NotFound'
import Metrics from '../../sections/Metrics/Metrics'
import Profile from '../../sections/Profile/Profile'
import Projects from '../../sections/Projects/Projects'
import Skills from '../../sections/Skills/Skills'
import Welcome from '../../sections/Welcome/Welcome'

function pick(route: Route) {
  if (!route.valid) return <NotFound path={route.path} />
  // Only the projects file has a detail segment; anything else with one is a bad link.
  if (route.sub && route.path !== 'src/projects.rs') return <NotFound path={`${route.path}/${route.sub}`} />
  switch (route.path) {
    case 'src/main.rs':
      return <Welcome />
    case 'src/profile.rs':
      return <Profile />
    case 'src/education.rs':
      return <Education />
    case 'src/skills.rs':
      return <Skills />
    case 'src/projects.rs':
      return <Projects />
    case 'src/github.rs':
      return <GitHub />
    case 'src/metrics.rs':
      return <Metrics />
    case 'src/journey.rs':
      return <Journey />
    case 'src/contact.rs':
      return <Contact />
    case 'assets/avatar.png':
      return <AvatarView />
    case 'Cargo.toml':
      return <CargoView />
    case 'README.md':
      return <ReadmeView />
    default:
      return <NotFound path={route.path} />
  }
}

/** Remounts (and fades in) whenever the open file changes. */
export function EditorContent({ route }: { route: Route }) {
  return (
    <motion.div
      key={route.path}
      className="h-full min-h-0"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
    >
      {pick(route)}
    </motion.div>
  )
}
