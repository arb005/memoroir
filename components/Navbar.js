'use client'

export default function Navbar({ onStartFree }) {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '1.25rem 2.5rem', borderBottom: '0.5px solid var(--border)',
      background: 'var(--warm-white)', position: 'sticky', top: 0, zIndex: 100,
    }}>
      <a href="/" style={{
        fontFamily: 'Playfair Display, serif', fontSize: 20,
        color: 'var(--dark)', textDecoration: 'none',
      }}>
        memoir<span style={{ color: 'var(--rose)', fontStyle: 'italic' }}>.</span>
      </a>

      <ul style={{ display: 'flex', gap: '1.5rem', listStyle: 'none', alignItems: 'center' }}>
        {[
          { label: 'How it works', target: 'how' },
          { label: 'Features',     target: 'features' },
          { label: 'Pricing',      target: 'pricing' },
        ].map(({ label, target }) => (
          <li key={target}>
            <button onClick={() => scrollTo(target)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: 13, color: 'var(--muted)', fontFamily: 'DM Sans, sans-serif',
              letterSpacing: '0.3px', transition: 'color 0.2s',
            }}
              onMouseEnter={e => e.target.style.color = 'var(--dark)'}
              onMouseLeave={e => e.target.style.color = 'var(--muted)'}
            >
              {label}
            </button>
          </li>
        ))}
        <li>
          <button onClick={onStartFree} style={{
            background: 'var(--dark)', color: 'var(--warm-white)',
            padding: '8px 20px', borderRadius: 100, fontSize: 13,
            fontWeight: 500, cursor: 'pointer', border: 'none',
            fontFamily: 'DM Sans, sans-serif', transition: 'opacity 0.2s',
          }}
            onMouseEnter={e => e.target.style.opacity = '0.82'}
            onMouseLeave={e => e.target.style.opacity = '1'}
          >
            Start free
          </button>
        </li>
      </ul>
    </nav>
  )
}
