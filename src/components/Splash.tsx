import { useEffect, useState } from 'react'

export function Splash() {
  const [visible, setVisible] = useState(
    () => !sessionStorage.getItem('homevia.splash.seen'),
  )
  useEffect(() => {
    if (!visible) return
    sessionStorage.setItem('homevia.splash.seen', 'true')
    const timer = window.setTimeout(() => setVisible(false), 850)
    return () => clearTimeout(timer)
  }, [visible])
  if (!visible) return null
  return (
    <div className="splash" aria-label="Loading HomeVia">
      <img
        src="./brand/homevia-logo-white.png"
        alt="HomeVia Transitional Healthcare"
      />
      <span>Preparing your fictional workspace…</span>
    </div>
  )
}
