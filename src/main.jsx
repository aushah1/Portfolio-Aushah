import { StrictMode, startTransition } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/space-grotesk'
import './index.css'
import App from './App.jsx'

// As a "transition", React draws the page in small slices instead of one long pause.
const root = createRoot(document.getElementById('root'))
startTransition(() => {
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
