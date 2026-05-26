'use client'

import { useState } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import HowItWorks from '../components/HowItWorks'
import Features from '../components/Features'
import Pricing from '../components/Pricing'
import Testimonials from '../components/Testimonials'
import Footer from '../components/Footer'
import { SignupModal, CheckoutModal, VideoModal } from '../components/Modals'

export default function Home() {
  const [signupOpen, setSignupOpen]   = useState(false)
  const [videoOpen, setVideoOpen]     = useState(false)
  const [checkout, setCheckout]       = useState({ open: false, plan: '', price: '' })

  const openCheckout = (plan, price) => setCheckout({ open: true, plan, price })
  const closeCheckout = () => setCheckout({ open: false, plan: '', price: '' })

  return (
    <>
      <Navbar onStartFree={() => setSignupOpen(true)} />

      <main>
        <Hero
          onStartFree={() => setSignupOpen(true)}
          onWatchDemo={() => setVideoOpen(true)}
        />

        <div style={{
          textAlign: 'center', padding: '1.5rem',
          background: 'var(--blush)', fontSize: 13,
          color: 'var(--muted)', letterSpacing: '0.5px',
        }}>
          No app download &nbsp;·&nbsp; No account required &nbsp;·&nbsp; Just scan &amp; share
        </div>

        <HowItWorks />
        <Features />
        <Pricing onCheckout={openCheckout} />
        <Testimonials />
      </main>

      <Footer />

      {/* Modals */}
      <SignupModal
        active={signupOpen}
        onClose={() => setSignupOpen(false)}
      />
      <CheckoutModal
        active={checkout.open}
        onClose={closeCheckout}
        plan={checkout.plan}
        price={checkout.price}
      />
      <VideoModal
        active={videoOpen}
        onClose={() => setVideoOpen(false)}
        onStartFree={() => setSignupOpen(true)}
      />
    </>
  )
}
