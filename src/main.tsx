import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { App } from './App'
import './styles.css'

const root = document.getElementById('root')!
const base = import.meta.env.BASE_URL
const page = <BrowserRouter basename={base.replace(/\/$/, '') || '/'}><App base={base} /></BrowserRouter>
const normalizedPath = (path: string) => path.replace(/\/+$/, '') || '/'
if (root.dataset.route && normalizedPath(root.dataset.route) === normalizedPath(location.pathname) && !location.search) {
  hydrateRoot(root, page)
} else {
  createRoot(root).render(page)
}
