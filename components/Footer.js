export default function Footer() {
  return (
    <footer style={{
      padding: '3rem 2.5rem',
      borderTop: '0.5px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '1rem',
    }}>
      <a href="/" style={{
        fontFamily: 'Playfair Display, serif',
        fontSize: 16,
        color: 'var(--dark)',
        textDecoration: 'none',
      }}>
        memoir<span style={{ color: 'var(--rose)', fontStyle: 'italic' }}>.</span>
      </a>

      <p style={{ fontSize: 12, color: 'var(--muted)' }}>
        © 2025 Memoir. All wedding memories, beautifully kept.
      </p>

      <div style={{ display: 'flex', gap: '1.5rem' }}>
        {['Privacy', 'Terms', 'Support'].map((label) => (
          <a key={label} href={`/${label.toLowerCase()}`} style={{
            fontSize: 12,
            color: 'var(--muted)',
            textDecoration: 'none',
            transition: 'color 0.2s',
          }}
            onMouseEnter={e => e.target.style.color = 'var(--dark)'}
            onMouseLeave={e => e.target.style.color = 'var(--muted)'}
          >
            {label}
          </a>
        ))}
      </div>
    </footer>
  )
}
