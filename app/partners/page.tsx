'use client'

import { FormEvent, useState } from 'react'
import { submitPartnerEnquiry } from '../actions'
import GenoCrest from '../components/GenoCrest'
import SiteHeader from '../components/SiteHeader'
import SourcesBlock from '../components/SourcesBlock'
import { SCD_STATS, SOURCE_SETS } from '@/lib/scd-facts'
import { LOGO_RED, LOGO_RED_DEEP, CREAM, LOGO_GOLD, METALLIC_STEEL, WHITE, TEXT_SOFT, BODY, HERO_SURFACE } from '../theme'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Partners() {
  const [submitted, setSubmitted] = useState(false)
  const [email, setEmail] = useState('')
  const [org, setOrg] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmedOrg = org.trim()
    const trimmedEmail = email.trim()
    const trimmedMessage = message.trim()

    if (!trimmedOrg) {
      setError('Please enter your organisation name.')
      return
    }
    if (!trimmedEmail) {
      setError('Please enter your email address.')
      return
    }
    if (!EMAIL_RE.test(trimmedEmail)) {
      setError('Please enter a valid email address.')
      return
    }
    if (!trimmedMessage) {
      setError('Please tell us how you would like to partner.')
      return
    }

    setError('')
    setLoading(true)
    try {
      const result = await submitPartnerEnquiry(trimmedOrg, trimmedEmail, trimmedMessage)
      if (result.success) {
        setSubmitted(true)
      } else {
        setError(result.message)
      }
    } catch {
      setError('Something went wrong. Please try again or email us directly at hello@genomatch.app')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div id="main-content" style={{ background: CREAM, minHeight: '100vh', fontFamily: 'Georgia, serif' }}>

      <SiteHeader />

      {/* Hero */}
      <section style={{ background: HERO_SURFACE, padding: 'clamp(40px, 6vw, 64px) 24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <GenoCrest size={220} idPrefix="partners-hero-l" className="hidden sm:block" style={{ position: 'absolute', left: '-70px', top: '50%', transform: 'translateY(-50%)', opacity: 0.1, pointerEvents: 'none' }} />
        <GenoCrest size={220} idPrefix="partners-hero-r" className="hidden sm:block" style={{ position: 'absolute', right: '-70px', top: '50%', transform: 'translateY(-50%)', opacity: 0.1, pointerEvents: 'none' }} />
        <p style={{ color: '#806019', fontSize: '11px', letterSpacing: '3px', fontFamily: BODY, marginBottom: '16px' }}>FOR PARTNERS</p>
        <h1 style={{ color: LOGO_RED, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700, maxWidth: '800px', margin: '0 auto 24px', lineHeight: 1.2 }}>
          Partner with us for informed, respectful relationships
        </h1>
        <p style={{ color: METALLIC_STEEL, fontSize: '18px', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7, fontFamily: BODY }}>
          GenoMatch is looking for health organisations, NGOs, research institutions, and corporate partners who share our commitment to genetic awareness and family health across West Africa, the diaspora, and communities everywhere.
        </p>
      </section>

      {/* Why Partner */}
      <section style={{ background: CREAM, padding: 'clamp(40px, 6vw, 64px) 24px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <p style={{ color: '#806019', fontSize: '11px', letterSpacing: '3px', fontFamily: BODY, marginBottom: '16px', textAlign: 'center' }}>WHY PARTNER WITH GENOMATCH</p>
          <h2 style={{ color: LOGO_RED, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 700, marginBottom: '60px', lineHeight: 1.3, textAlign: 'center' }}>
            Build awareness together
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
            {[
              { title: 'Reach', body: `GenoMatch targets ${SCD_STATS.africaMobileInternetUsers}+ mobile internet users across Africa (GSMA, 2024), centred on Nigeria, the world's largest sickle cell burden, and extending to the African diaspora in the UK, US, and Canada. Our intended audience is adults seeking meaningful connections. This is market context, not GenoMatch’s user count.` },
              { title: 'Impact', body: 'Partnerships can help expand access to trustworthy sickle cell education and informed conversations, in line with SDG 3, Good Health and Well Being.' },
              { title: 'Distinctive Approach', body: 'GenoMatch is designed to combine dating with voluntary private genotype conversations after a match. Partnerships can support awareness and education.' },
              { title: 'Data & Research', body: 'We welcome research and education discussions. User genetic information is not available to partners through the dating platform.' },
              { title: 'Community Trust', body: 'We welcome partners who share our commitment to dignity, privacy and trustworthy education.' },
              { title: 'Media & Visibility', body: 'GenoMatch is a compelling story of science, love, and African health innovation. We are open to discussing joint education and outreach.' },
            ].map((item, i) => (
              <div key={i} className="gm-card" style={{ background: WHITE, borderRadius: '16px', padding: '32px 24px', borderTop: `3px solid ${LOGO_GOLD}` }}>
                <h3 style={{ color: LOGO_RED, fontSize: '18px', fontWeight: 700, marginBottom: '12px' }}>{item.title}</h3>
                <p style={{ color: TEXT_SOFT, fontSize: '15px', lineHeight: 1.7, fontFamily: BODY }}>{item.body}</p>
              </div>
            ))}
          </div>
          <SourcesBlock
            sourceIds={SOURCE_SETS.partnersReach}
            note="Mobile reach figure refers to mobile internet subscribers across Africa per GSMA (2024 baseline, 2025 report)."
          />
        </div>
      </section>

      {/* Partnership Types */}
      <section style={{ background: WHITE, padding: 'clamp(40px, 6vw, 64px) 24px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <p style={{ color: '#806019', fontSize: '11px', letterSpacing: '3px', fontFamily: BODY, marginBottom: '16px', textAlign: 'center' }}>PARTNERSHIP TYPES</p>
          <h2 style={{ color: LOGO_RED, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 700, marginBottom: '60px', lineHeight: 1.3, textAlign: 'center' }}>
            How we can work together
          </h2>
          {[
            { type: 'Health Organisation', desc: 'WHO, UNICEF, Sickle Cell Society, hospitals, and health ministries. Potential collaborations include joint awareness campaigns and educational resources.' },
            { type: 'NGO & Charity', desc: 'Sickle cell charities, family health organisations, and diaspora community groups. We offer platform integration, referral partnerships, and educational content created together.' },
            { type: 'Research Institution', desc: 'Universities, medical schools, and research bodies. Joint educational publications and research discussions, subject to appropriate ethical and privacy review.' },
            { type: 'Corporate & CSR', desc: 'Companies with CSR commitments to African health and family wellbeing. Sponsorship opportunities, employee benefit packages, and brand association with a purpose driven platform.' },
            { type: 'Government & Policy', desc: 'Health ministries and public health agencies in Nigeria and the diaspora. Policy discussions and national awareness campaigns.' },
          ].map((item, i) => (
            <div key={i} style={{ borderBottom: `1px solid rgba(200,16,46,0.1)`, padding: '32px 0' }}>
              <h3 style={{ color: LOGO_RED, fontSize: '20px', fontWeight: 700, marginBottom: '12px' }}>{item.type}</h3>
              <p style={{ color: TEXT_SOFT, fontSize: '16px', lineHeight: 1.7, fontFamily: BODY }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form */}
      <section style={{ background: CREAM, padding: 'clamp(40px, 6vw, 64px) 24px' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ color: '#806019', fontSize: '11px', letterSpacing: '3px', fontFamily: BODY, marginBottom: '16px' }}>GET IN TOUCH</p>
          <h2 style={{ color: LOGO_RED, fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 700, marginBottom: '16px' }}>Start a conversation</h2>
          <p style={{ color: TEXT_SOFT, fontSize: '17px', marginBottom: '48px', fontFamily: BODY, lineHeight: 1.7 }}>
            Tell us about your organisation and how you'd like to work together. We aim to respond to enquiries promptly.
          </p>
          {submitted ? (
            <div style={{ background: WHITE, borderRadius: '16px', padding: '48px', border: `1px solid rgba(212,175,55,0.3)` }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>✓</div>
              <h3 style={{ color: LOGO_RED, fontSize: '22px', fontWeight: 700, marginBottom: '12px' }}>Thank you for reaching out</h3>
              <p style={{ color: TEXT_SOFT, fontSize: '16px', fontFamily: BODY }}>We'll be in touch.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ background: WHITE, borderRadius: '16px', padding: '40px', border: `1px solid rgba(212,175,55,0.3)` }}>
              <div style={{ marginBottom: '20px', textAlign: 'left' }}>
                <label htmlFor="partner-org" style={{ color: LOGO_RED, fontSize: '14px', fontWeight: 700, fontFamily: BODY, display: 'block', marginBottom: '8px' }}>Organisation Name</label>
                <input
                  type="text"
                  id="partner-org" name="organisation" required aria-required="true"
                  value={org}
                  onChange={e => setOrg(e.target.value)}
                  placeholder="Your organisation"
                  className="gm-input"
                  style={{ width: '100%', padding: '14px', border: '1px solid #D4D8E0', borderRadius: '8px', fontSize: '16px', fontFamily: BODY, outline: 'none', boxSizing: 'border-box' }}
                />
              </div>
              <div style={{ marginBottom: '20px', textAlign: 'left' }}>
                <label style={{ color: LOGO_RED, fontSize: '14px', fontWeight: 700, fontFamily: BODY, display: 'block', marginBottom: '8px' }} htmlFor="partner-email">Email Address</label>
                <input
                  id="partner-email" name="email" required aria-required="true"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@organisation.org"
                  className="gm-input"
                  style={{ width: '100%', padding: '14px', border: '1px solid #D4D8E0', borderRadius: '8px', fontSize: '16px', fontFamily: BODY, outline: 'none', boxSizing: 'border-box' }}
                />
              </div>
              <div style={{ marginBottom: '28px', textAlign: 'left' }}>
                <label style={{ color: LOGO_RED, fontSize: '14px', fontWeight: 700, fontFamily: BODY, display: 'block', marginBottom: '8px' }} htmlFor="partner-message">How would you like to partner?</label>
                <textarea
                  id="partner-message" name="message" required aria-required="true"
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Tell us about your organisation and how you'd like to work together..."
                  rows={5}
                  className="gm-input"
                  style={{ width: '100%', padding: '14px', border: '1px solid #D4D8E0', borderRadius: '8px', fontSize: '16px', fontFamily: BODY, outline: 'none', resize: 'vertical', boxSizing: 'border-box' }}
                />
              </div>
              <p style={{ color: TEXT_SOFT, fontSize: 13, marginBottom: 16 }}>Please do not include genotype results, medical records or sensitive personal data. <a href="/privacy" style={{ color: "#806019", textDecoration: "underline" }}>Privacy Policy</a>.</p>
              {error ? (
                <p style={{ color: '#C0392B', fontSize: '14px', fontFamily: BODY, marginBottom: '16px', textAlign: 'left' }} role="alert">
                  {error}
                </p>
              ) : null}
              <button
                type="submit"
                disabled={loading}
                className="gm-btn"
                style={{ width: '100%', background: LOGO_GOLD, color: '#2A1718', padding: '16px', borderRadius: '8px', fontWeight: 700, fontSize: '16px', border: 'none', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1, fontFamily: BODY }}
              >
                {loading ? 'Sending...' : 'Send Enquiry'}
              </button>
            </form>
          )}
          <p style={{ color: TEXT_SOFT, fontSize: '14px', marginTop: '24px', fontFamily: BODY }}>
            Or email us directly at <a href="mailto:hello@genomatch.app" className="gm-link" style={{ color: '#806019' }}>hello@genomatch.app</a>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: WHITE, padding: '40px 24px', textAlign: 'center', borderTop: '1px solid rgba(200,16,46,0.1)' }}>
        <p style={{ color: '#806019', fontSize: '14px', fontFamily: 'Georgia, serif', fontStyle: 'italic', marginBottom: '8px' }}>Find love first. Share your genotype only when you both agree.</p>
        <p style={{ color: TEXT_SOFT, fontSize: '12px', fontFamily: BODY }}>© {new Date().getFullYear()} GenoMatch Ltd · RC No. 9236521 · Nigeria</p>
      </footer>

    </div>
  )
}
