import { SectionLabel, SectionTitle } from './HowItWorks'

const plans = [
  {
    name: 'Basic',
    price: '19',
    sub: 'one-time payment',
    features: ['1 wedding event', 'Up to 500 photos', 'QR code & guest uploads', 'Gallery & slideshow', 'ZIP download'],
    featured: false,
  },
  {
    name: 'Premium',
    price: '39',
    sub: 'one-time payment',
    badge: 'Most popular',
    features: ['Unlimited photos & videos', 'HD downloads', 'Live real-time slideshow', 'Custom albums & themes', '3-year storage included'],
    featured: true,
  },
  {
    name: 'Luxury',
    price: '79',
    sub: 'one-time payment',
    features: ['Everything in Premium', 'AI photo highlights', 'Custom branding', 'Permanent storage', 'Priority support'],
    featured: false,
  },
]

export default function Pricing({ onCheckout }) {
  return (
    <section id="pricing" style={{ padding: '6rem 2.5rem' }}>
      <SectionLabel>Pricing</SectionLabel>
      <SectionTitle>One unforgettable day deserves <em style={{ fontStyle: 'italic', color: 'var(--rose)' }}>the right plan.</em></SectionTitle>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem', maxWidth: 860, margin: '0 auto' }}>
        {plans.map(({ name, price, sub, badge, features, featured }) => (
          <div key={name} style={{
            background: featured ? 'var(--dark)' : 'var(--warm-white)',
            borderRadius: 20, padding: '2rem',
            border: `0.5px solid ${featured ? 'var(--dark)' : 'var(--border)'}`,
            transition: 'transform 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            {badge && (
              <div style={{ display: 'inline-block', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', padding: '4px 12px', borderRadius: 100, background: 'var(--rose)', color: 'white', marginBottom: '1.25rem' }}>
                {badge}
              </div>
            )}
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 22, fontWeight: 400, color: featured ? 'white' : 'var(--dark)', marginBottom: '0.5rem' }}>{name}</div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 44, fontWeight: 400, color: featured ? 'white' : 'var(--dark)', lineHeight: 1, marginBottom: '0.25rem' }}>
              <span style={{ fontSize: 20, fontFamily: 'DM Sans, sans-serif' }}>€</span>{price}
            </div>
            <div style={{ fontSize: 12, color: featured ? 'rgba(255,255,255,0.45)' : 'var(--muted)', marginBottom: '1.75rem' }}>{sub}</div>
            <div style={{ height: '0.5px', background: featured ? 'rgba(255,255,255,0.15)' : 'var(--border)', marginBottom: '1.5rem' }} />
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: '1.75rem' }}>
              {features.map(f => (
                <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: featured ? 'rgba(255,255,255,0.82)' : 'var(--dark)' }}>
                  <i className="ti ti-check" style={{ color: featured ? 'var(--gold)' : 'var(--rose)', fontSize: 16 }} />
                  {f}
                </li>
              ))}
            </ul>
            <button
              onClick={() => onCheckout(name, `€${price}`)}
              style={{
                display: 'block', width: '100%', padding: 13, borderRadius: 100,
                fontFamily: 'DM Sans, sans-serif', fontSize: 14, fontWeight: 500,
                cursor: 'pointer', transition: 'all 0.2s',
                background: featured ? 'var(--rose)' : 'transparent',
                border: featured ? '1px solid var(--rose)' : '1px solid var(--dark)',
                color: featured ? 'white' : 'var(--dark)',
              }}
            >
              Get started
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
