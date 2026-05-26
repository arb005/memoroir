import { SectionLabel, SectionTitle } from './HowItWorks'

const testimonials = [
  { quote: 'We had 180 guests and collected over 1,400 photos we\'d never seen. The live slideshow made everyone at the reception gasp.', author: 'Sophie & Liam, Amsterdam' },
  { quote: 'My 78-year-old grandmother uploaded 12 photos without any help. That alone is worth the price. Absolute magic.', author: 'Elena & Marco, Milan' },
  { quote: 'We found photos of moments we didn\'t even know were captured. Our first dance from four different angles. Priceless.', author: 'Clara & Tom, Paris' },
]

export default function Testimonials() {
  return (
    <section style={{ padding: '6rem 2.5rem', background: 'var(--cream)' }}>
      <SectionLabel>Love stories</SectionLabel>
      <SectionTitle>Couples who used <em style={{ fontStyle: 'italic', color: 'var(--rose)' }}>Memoir.</em></SectionTitle>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem', maxWidth: 900, margin: '0 auto' }}>
        {testimonials.map(({ quote, author }) => (
          <div key={author} style={{ background: 'var(--warm-white)', borderRadius: 16, padding: '1.75rem', border: '0.5px solid var(--border)' }}>
            <div style={{ color: 'var(--gold)', fontSize: 14, letterSpacing: 2, marginBottom: '0.75rem' }}>★★★★★</div>
            <p style={{ fontSize: 14, color: 'var(--dark)', lineHeight: 1.65, fontStyle: 'italic', marginBottom: '1rem' }}>"{quote}"</p>
            <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 500 }}>— {author}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
