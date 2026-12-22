import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ErrorBoundary } from './components/ui/ErrorBoundary'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>
)

// A static host can serve the homepage fallback for a different path.
const path = window.location.pathname.replace(/\/$/, '') || '/'
if (root.dataset.route === path) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
