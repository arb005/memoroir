'use client'
import { useState, useEffect } from 'react'

function Overlay({ id, active, onClose, children }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  if (!active) return null
  return (
    <div onClick={(e) => { if (e.target === e.currentTarget) onClose() }} style={{
      position: 'fixed', inset: 0, background: 'rgba(42,31,26,0.55)',
      zIndex: 500, display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      {children}
    </div>
  )
}

function ModalBox({ children }) {
  return (
    <div className="animate-modal-in" style={{
      background: 'var(--warm-white)', borderRadius: 24, padding: '2.5rem',
      maxWidth: 380, width: '90%', position: 'relative', textAlign: 'center',
    }}>
      {children}
    </div>
  )
}

function CloseBtn({ onClose }) {
  return (
    <button onClick={onClose} style={{ position: 'absolute', top: 16, right: 18, background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: 'var(--muted)' }}>
      <i className="ti ti-x" />
    </button>
  )
}

function ModalInput({ id, placeholder, value, onChange }) {
  return (
    <input
      id={id} type="email" placeholder={placeholder} value={value} onChange={onChange}
      style={{
        width: '100%', padding: '12px 16px', border: '0.5px solid var(--border)',
        borderRadius: 100, fontFamily: 'DM Sans, sans-serif', fontSize: 14,
        background: 'var(--cream)', color: 'var(--dark)', marginBottom: '0.75rem',
        outline: 'none',
      }}
    />
  )
}

function ModalBtn({ onClick, children }) {
  return (
    <button onClick={onClick} style={{
      width: '100%', padding: 13, background: 'var(--rose)', color: 'white',
      border: 'none', borderRadius: 100, fontFamily: 'DM Sans, sans-serif',
      fontSize: 14, fontWeight: 500, cursor: 'pointer',
    }}>
      {children}
    </button>
  )
}

// ── Signup Modal ──
export function SignupModal({ active, onClose }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState(false)

  const handleSubmit = () => {
    if (!email.includes('@')) { setError(true); return }
    // TODO: connect to Supabase auth — supabase.auth.signUp({ email })
    alert(`Welcome to Memoir! Check your inbox at ${email}`)
    setEmail(''); setError(false); onClose()
  }

  return (
    <Overlay active={active} onClose={onClose}>
      <ModalBox>
        <CloseBtn onClose={onClose} />
        <i className="ti ti-heart" style={{ fontSize: 36, color: 'var(--rose)', display: 'block', marginBottom: '1rem' }} />
        <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 24, fontWeight: 400, color: 'var(--dark)', marginBottom: '0.5rem' }}>Create your album</h3>
        <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.65, marginBottom: '1.5rem' }}>Enter your email to get started free. No credit card needed.</p>
        <ModalInput placeholder="your@email.com" value={email} onChange={e => { setEmail(e.target.value); setError(false) }} />
        {error && <p style={{ fontSize: 12, color: 'var(--rose)', marginBottom: '0.5rem' }}>Please enter a valid email.</p>}
        <ModalBtn onClick={handleSubmit}>Create free album →</ModalBtn>
        <p style={{ fontSize: 11, color: 'var(--muted)', marginTop: '0.75rem' }}>Free plan includes 1 event & up to 100 photos.</p>
      </ModalBox>
    </Overlay>
  )
}

// ── Checkout Modal ──
export function CheckoutModal({ active, onClose, plan, price }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState(false)

  const handleSubmit = () => {
    if (!email.includes('@')) { setError(true); return }
    // TODO: call your API route to create a Stripe Checkout session
    // fetch('/api/checkout', { method: 'POST', body: JSON.stringify({ email, plan, price }) })
    alert(`Redirecting to Stripe for ${plan} — ${price}`)
    setEmail(''); setError(false); onClose()
  }

  return (
    <Overlay active={active} onClose={onClose}>
      <ModalBox>
        <CloseBtn onClose={onClose} />
        <i className="ti ti-credit-card" style={{ fontSize: 36, color: 'var(--rose)', display: 'block', marginBottom: '1rem' }} />
        <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 24, fontWeight: 400, color: 'var(--dark)', marginBottom: '0.5rem' }}>{plan} — {price}</h3>
        <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.65, marginBottom: '1.5rem' }}>Enter your email to continue. You'll be redirected to Stripe checkout.</p>
        <ModalInput placeholder="your@email.com" value={email} onChange={e => { setEmail(e.target.value); setError(false) }} />
        {error && <p style={{ fontSize: 12, color: 'var(--rose)', marginBottom: '0.5rem' }}>Please enter a valid email.</p>}
        <ModalBtn onClick={handleSubmit}>Continue to checkout →</ModalBtn>
        <p style={{ fontSize: 11, color: 'var(--muted)', marginTop: '0.75rem' }}>Secure payment via Stripe. One-time charge, no subscription.</p>
      </ModalBox>
    </Overlay>
  )
}

// ── Video Modal ──
export function VideoModal({ active, onClose, onStartFree }) {
  return (
    <Overlay active={active} onClose={onClose}>
      <div className="animate-modal-in" style={{
        background: 'var(--dark)', borderRadius: 24, padding: '2.5rem',
        maxWidth: 420, width: '90%', textAlign: 'center', position: 'relative',
      }}>
        <button onClick={onClose} style={{ position: 'absolute', top: 16, right: 18, background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', fontSize: 20, cursor: 'pointer' }}>
          <i className="ti ti-x" />
        </button>
        <div style={{ width: 80, height: 80, borderRadius: '50%', border: '1.5px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', fontSize: 30, color: 'white' }}>
          <i className="ti ti-player-play" />
        </div>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, lineHeight: 1.7, margin: '1rem 0 1.5rem' }}>
          Imagine a table card with a QR code. A guest scans it, picks photos from their camera roll, and within seconds they appear live on the big screen — no app, no account, no friction whatsoever.
        </p>
        <button onClick={() => { onClose(); onStartFree() }} style={{
          padding: '13px 28px', background: 'var(--rose)', color: 'white',
          border: 'none', borderRadius: 100, fontFamily: 'DM Sans, sans-serif',
          fontSize: 14, fontWeight: 500, cursor: 'pointer',
        }}>
          Start for free →
        </button>
      </div>
    </Overlay>
  )
}
