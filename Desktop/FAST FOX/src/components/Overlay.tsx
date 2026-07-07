import './Overlay.css'

type Panel = 'home' | 'features' | 'stats'

interface OverlayProps {
  activePanel: Panel
  onPanelChange: (panel: Panel) => void
}

const navItems: { id: Panel; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'features', label: 'Features' },
  { id: 'stats', label: 'Stats' },
]

const panelContent: Record<Panel, { title: string; body: string; metrics?: { label: string; value: string }[] }> = {
  home: {
    title: 'Move at the speed of thought',
    body: 'FAST FOX is a spatial interface layer — drag the scene, switch panels, and explore data in three dimensions.',
  },
  features: {
    title: 'Built for depth',
    body: 'Real-time WebGL rendering, responsive glass panels, and smooth camera transitions powered by React Three Fiber.',
    metrics: [
      { label: 'FPS target', value: '60' },
      { label: 'Draw calls', value: '< 50' },
      { label: 'Load time', value: '< 2s' },
    ],
  },
  stats: {
    title: 'Live metrics',
    body: 'Track performance and engagement with floating stat cards that respond to your navigation.',
    metrics: [
      { label: 'Active users', value: '12.4k' },
      { label: 'Sessions', value: '89.2k' },
      { label: 'Retention', value: '94%' },
    ],
  },
}

export default function Overlay({ activePanel, onPanelChange }: OverlayProps) {
  const content = panelContent[activePanel]

  return (
    <div className="overlay">
      <header className="overlay__header">
        <div className="overlay__brand">
          <span className="overlay__logo" />
          <span>FAST FOX</span>
        </div>

        <nav className="overlay__nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`overlay__nav-btn ${activePanel === item.id ? 'is-active' : ''}`}
              onClick={() => onPanelChange(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button className="overlay__cta">Get Started</button>
      </header>

      <main className="overlay__main">
        <section className="overlay__hero glass">
          <p className="overlay__eyebrow">3D Interface</p>
          <h1>{content.title}</h1>
          <p className="overlay__body">{content.body}</p>

          {content.metrics && (
            <div className="overlay__metrics">
              {content.metrics.map((metric) => (
                <div key={metric.label} className="overlay__metric glass">
                  <span className="overlay__metric-value">{metric.value}</span>
                  <span className="overlay__metric-label">{metric.label}</span>
                </div>
              ))}
            </div>
          )}

          <div className="overlay__actions">
            <button className="overlay__btn overlay__btn--primary">Launch Demo</button>
            <button className="overlay__btn overlay__btn--ghost">View Docs</button>
          </div>
        </section>
      </main>

      <footer className="overlay__footer">
        <span>Drag to orbit · Scroll to zoom</span>
        <span className="overlay__dot" />
        <span>Panel: {activePanel}</span>
      </footer>
    </div>
  )
}
