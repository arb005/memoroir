export default function HowItWorks() {
  const steps = [
    {
      num: '01',
      icon: 'ti-calendar-event',
      title: 'Create your album',
      desc: 'Set up your event in minutes. Add your names, wedding date, and a cover photo. Choose a theme that matches your day.',
    },
    {
      num: '02',
      icon: 'ti-qrcode',
      title: 'Print the QR code',
      desc: 'Download your unique code and place it on table cards, signs, and menus. Guests scan and upload instantly — no app needed.',
    },
    {
      num: '03',
      icon: 'ti-photo-heart',
      title: 'Relive every moment',
      desc: 'Watch photos appear live on your slideshow. Browse your gallery, create albums, and download everything in one ZIP archive.',
    },
  ]

  return (
    <section id="how" style={{ padding: '6rem 2.5rem' }}>
      <SectionLabel>How it works</SectionLabel>
      <SectionTitle>Simple enough for <em style={{ fontStyle: 'italic', color: 'var(--rose)' }}>everyone</em> at the table.</SectionTitle>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '2rem', maxWidth: 900, margin: '0 auto' }}>
        {steps.map(({ num, icon, title, desc }) => (
          <div key={num} style={{ textAlign: 'center', padding: '2.5rem 1.5rem', borderRadius: 20, background: 'var(--cream)' }}>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 60, fontWeight: 400, color: 'var(--blush)', lineHeight: 1, marginBottom: '1rem' }}>{num}</div>
            <div style={{ width: 48, height: 48, background: 'var(--rose)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem', color: 'white', fontSize: 22 }}>
              <i className={`ti ${icon}`} />
            </div>
            <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 20, fontWeight: 400, marginBottom: '0.75rem', color: 'var(--dark)' }}>{title}</h3>
            <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.65 }}>{desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// ── shared helpers ──
export function SectionLabel({ children }) {
  return (
    <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--rose)', display: 'flex', alignItems: 'center', gap: 8, marginBottom: '1rem', justifyContent: 'center' }}>
      <span style={{ display: 'block', width: 24, height: 1, background: 'var(--rose)' }} />
      {children}
      <span style={{ display: 'block', width: 24, height: 1, background: 'var(--rose)' }} />
    </div>
  )
}

export function SectionTitle({ children }) {
  return (
    <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 40, fontWeight: 400, textAlign: 'center', color: 'var(--dark)', letterSpacing: '-0.5px', marginBottom: '4rem', lineHeight: 1.2 }}>
      {children}
    </h2>
  )
}
