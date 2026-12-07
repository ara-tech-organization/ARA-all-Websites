import { useEffect, useState } from 'react'
import './AppLoader.css'

function AppLoader({ onFinish }) {
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const leaveTimer = setTimeout(() => setLeaving(true), 900)
    const removeTimer = setTimeout(() => onFinish(), 1300)
    return () => {
      clearTimeout(leaveTimer)
      clearTimeout(removeTimer)
    }
  }, [onFinish])

  return (
    <div className={`app-loader${leaving ? ' is-leaving' : ''}`} role="status" aria-live="polite">
      <div className="app-loader__center">
        <div className="app-loader__stage">
          <span className="app-loader__glow" aria-hidden="true" />
          <span className="app-loader__halo" aria-hidden="true" />
          <span className="app-loader__arc" aria-hidden="true" />
          <div className="app-loader__particles" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="app-loader__tile">
            <img
              className="app-loader__mark"
              src={`${import.meta.env.BASE_URL}favion.webp`}
              alt=""
              aria-hidden="true"
            />
          </div>
        </div>
        <p className="app-loader__brand">
          ARA <span>Technologies</span>
        </p>
        <p className="app-loader__tagline">AI-Powered Technology Partner</p>
        <div className="app-loader__bars" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="app-loader__progress-track" aria-hidden="true">
        <div className="app-loader__progress-fill" />
      </div>
    </div>
  )
}

export default AppLoader
