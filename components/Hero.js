'use client'

export default function Hero({ onStartFree, onWatchDemo }) {
  return (
    <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: 'calc(100vh - 65px)', overflow: 'hidden' }}>

      {/* LEFT */}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '5rem 3.5rem 5rem 2.5rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 11, fontWeight: 500, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--rose)', marginBottom: '1.5rem' }}>
          <span style={{ display: 'block', width: 24, height: 1, background: 'var(--rose)' }} />
          Wedding photo sharing
        </div>

        <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 54, fontWeight: 400, lineHeight: 1.15, letterSpacing: '-1px', color: 'var(--dark)', marginBottom: '1.5rem' }}>
          Every moment,<br />
          <em style={{ fontStyle: 'italic', color: 'var(--rose)' }}>beautifully</em><br />
          remembered.
        </h1>

        <p style={{ fontSize: 16, fontWeight: 300, color: 'var(--muted)', lineHeight: 1.7, maxWidth: 400, marginBottom: '2.5rem' }}>
          Give guests a QR code. They scan, they share. You keep every candid moment — forever — in one private, gorgeous album.
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <button onClick={onStartFree} style={{
            background: 'var(--rose)', color: 'white', padding: '14px 28px',
            borderRadius: 100, fontFamily: 'DM Sans, sans-serif', fontSize: 14,
            fontWeight: 500, border: 'none', cursor: 'pointer',
          }}>
            Create your album &nbsp;→
          </button>
          <button onClick={onWatchDemo} style={{
            color: 'var(--dark)', fontSize: 14, cursor: 'pointer',
            background: 'none', border: 'none', display: 'flex', alignItems: 'center',
            gap: 6, fontFamily: 'DM Sans, sans-serif', padding: '14px 4px',
          }}>
            <i className="ti ti-player-play" style={{ fontSize: 16 }} />
            See it in action
          </button>
        </div>

        <div style={{ display: 'flex', gap: '2rem', marginTop: '3rem', paddingTop: '2rem', borderTop: '0.5px solid var(--border)' }}>
          {[
            { num: '12k+', label: 'Weddings captured' },
            { num: '2M+',  label: 'Photos shared' },
            { num: '∞',    label: 'Memories preserved' },
          ].map(({ num, label }) => (
            <div key={label}>
              <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 26, color: 'var(--dark)' }}>{num}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT — collage */}
      <div style={{ background: 'var(--cream)', position: 'relative', overflow: 'hidden', minHeight: 520 }}>
        {[
          { cls: 'animate-float1', style: { width: 195, height: 240, top: '8%',  left: '8%'  }, icon: 'ti-heart',    bg: '#EDD5C5', color: '#9B6A55' },
          { cls: 'animate-float2', style: { width: 175, height: 210, top: '6%',  right: '10%' }, icon: 'ti-camera',   bg: '#D5C5ED', color: '#7055A0' },
          { cls: 'animate-float3', style: { width: 210, height: 155, bottom: '24%', left: '6%' }, icon: 'ti-confetti', bg: '#C5EDD5', color: '#4A9B6A' },
          { cls: 'animate-float4', style: { width: 165, height: 195, bottom: '11%', right: '8%' }, icon: 'ti-music',   bg: '#EDC5C5', color: '#9B5555' },
          { cls: 'animate-float5', style: { width: 148, height: 148, top: '42%', left: '50%'  }, icon: 'ti-star',     bg: '#EDEDC5', color: '#8A8A45' },
        ].map(({ cls, style, icon, bg, color }, i) => (
          <div key={i} className={cls} style={{
            position: 'absolute', background: 'white', borderRadius: 12,
            overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', ...style,
          }}>
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: bg, fontSize: 32, color }}>
              <i className={`ti ${icon}`} />
            </div>
          </div>
        ))}

        {/* QR badge */}
        <div style={{
          position: 'absolute', bottom: '5%', left: '50%', transform: 'translateX(-50%)',
          background: 'white', borderRadius: 16, padding: '14px 20px',
          display: 'flex', alignItems: 'center', gap: 14,
          boxShadow: '0 4px 32px rgba(0,0,0,0.12)', whiteSpace: 'nowrap', zIndex: 10,
        }}>
          <div style={{ width: 48, height: 48, background: 'var(--dark)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 24, flexShrink: 0 }}>
            <i className="ti ti-qrcode" />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--dark)' }}>Guests uploading live</div>
            <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>scan the table card to share photos</div>
          </div>
          <div className="animate-pulse-dot" style={{ width: 8, height: 8, borderRadius: '50%', background: '#4CAF50', flexShrink: 0 }} />
        </div>
      </div>

    </section>
  )
}
