import { MotionConfig } from 'framer-motion'
import { EditorLayout } from './components/EditorLayout/EditorLayout'
import { useRoute } from './hooks/useRoute'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { route, navigate } = useRoute()
  const { theme, setTheme, toggle } = useTheme()

  return (
    // "user" makes Framer Motion drop movement animations for visitors who prefer reduced motion.
    <MotionConfig reducedMotion="user">
      <EditorLayout route={route} navigate={navigate} theme={theme} setTheme={setTheme} toggleTheme={toggle} />
    </MotionConfig>
  )
}
