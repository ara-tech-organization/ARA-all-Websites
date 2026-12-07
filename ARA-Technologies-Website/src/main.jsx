import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import AppLoader from './components/AppLoader.jsx'

const LOADER_SESSION_KEY = 'ara-loader-shown'

function hasSeenLoader() {
  try {
    return sessionStorage.getItem(LOADER_SESSION_KEY) === 'true'
  } catch {
    return false
  }
}

function markLoaderSeen() {
  try {
    sessionStorage.setItem(LOADER_SESSION_KEY, 'true')
  } catch {
    // sessionStorage unavailable (private mode, etc.) — loader just shows every time, harmless
  }
}

// Show the loader once per browser session — the first time the site is
// opened, not on every in-session refresh. When skipping it, unblock
// useScrollReveal (src/hooks/useScrollReveal.js) immediately instead of
// waiting for an 'apploaderdone' event that would otherwise never fire.
const skipLoader = hasSeenLoader()
if (skipLoader) {
  window.__appLoaderDone = true
}

function Root() {
  const [loading, setLoading] = useState(!skipLoader)

  const handleLoaderFinish = () => {
    setLoading(false)
    markLoaderSeen()
    window.__appLoaderDone = true
    window.dispatchEvent(new Event('apploaderdone'))
  }

  return (
    <>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <App />
      </BrowserRouter>
      {loading && <AppLoader onFinish={handleLoaderFinish} />}
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
