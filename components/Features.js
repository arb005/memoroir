import { SectionLabel, SectionTitle } from './HowItWorks'

const features = [
  { icon: 'ti-qrcode',       title: 'Instant QR upload',   desc: 'Guests scan, pick photos from their camera roll, and upload in seconds. No app, no login, no friction — even for grandma.' },
  { icon: 'ti-presentation', title: 'Live slideshow',       desc: 'Cast a real-time slideshow to any TV or projector. New photos appear the moment guests upload them — part of the experience.' },
  { icon: 'ti-layout-masonry', title: 'Beautiful gallery', desc: 'A masonry-style gallery that makes every photo look its best. Organize into albums like Ceremony, Dinner, and First Dance.' },
  { icon: 'ti-download',     title: 'ZIP download',         desc: 'Download all your photos and videos as a single archive at any time. Your memories, always yours — no lock-in, ever.' },
  { icon: 'ti-lock',         title: 'Private & secure',     desc: 'Your album is completely private. Signed upload URLs, file validation, and rate limiting keep everything safe and spam-free.' },
  { icon: 'ti-sparkles',     title: 'AI highlights',        desc: 'Coming soon: automatic best-shot selection, duplicate detection, face grouping, and AI-generated highlight reels. (Luxury plan.)' },
]

export default function Features() {
  return (
    <section id="features" style={{ padding: '6rem 2.5rem', background: 'var(--cream)' }}>
      <SectionLabel>Features</SectionLabel>
      <SectionTitle>Everything you need for the <em style={{ fontStyle: 'italic', color: 'var(--rose)' }}>perfect day.</em></SectionTitle>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem', maxWidth: 900, margin: '0 auto' }}>
        {features.map(({ icon, title, desc }) => (
          <div key={title} style={{ background: 'var(--warm-white)', borderRadius: 16, padding: '1.75rem', border: '0.5px solid var(--border)' }}>
            <div style={{ width: 44, height: 44, background: 'var(--blush)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--rose)', fontSize: 20, marginBottom: '1rem' }}>
              <i className={`ti ${icon}`} />
            </div>
            <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 17, fontWeight: 400, color: 'var(--dark)', marginBottom: '0.5rem' }}>{title}</h3>
            <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.65 }}>{desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
