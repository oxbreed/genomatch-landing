'use client'

import Link from 'next/link'
import GenoCrest from '../components/GenoCrest'
import SiteHeader from '../components/SiteHeader'
import SickleCellMark from '../components/SickleCellMark'
import SickleCellRibbon from '../components/SickleCellRibbon'
import SourcesBlock from '../components/SourcesBlock'
import { SCD_STATS, SOURCE_SETS } from '@/lib/scd-facts'
import { LOGO_RED, LOGO_RED_DEEP, CREAM, LOGO_GOLD, METALLIC_STEEL, WHITE, TEXT_SOFT, BODY, HERO_SURFACE } from '../theme'

export default function Mission() {
  return (
    <div id="main-content" style={{ background: CREAM, minHeight: '100vh', fontFamily: 'Georgia, serif' }}>

      <SiteHeader />

      {/* Hero */}
      <section style={{ background: HERO_SURFACE, padding: 'clamp(40px, 6vw, 64px) 24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <GenoCrest size={220} idPrefix="mission-hero-l" className="hidden sm:block" style={{ position: 'absolute', left: '-70px', top: '50%', transform: 'translateY(-50%)', opacity: 0.1, pointerEvents: 'none' }} />
        <GenoCrest size={220} idPrefix="mission-hero-r" className="hidden sm:block" style={{ position: 'absolute', right: '-70px', top: '50%', transform: 'translateY(-50%)', opacity: 0.1, pointerEvents: 'none' }} />
        <SickleCellMark
          size={240}
          idPrefix="mission-hero-scd"
          variant="light"
          style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', opacity: 0.07, pointerEvents: 'none' }}
        />
        <p style={{ color: '#806019', fontSize: '11px', letterSpacing: '3px', fontFamily: BODY, marginBottom: '16px' }}>OUR MISSION</p>
        <h1 style={{ color: LOGO_RED, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700, maxWidth: '800px', margin: '0 auto 24px', lineHeight: 1.2 }}>
          Love, knowledge and choice.
        </h1>
        <p style={{ color: METALLIC_STEEL, fontSize: '18px', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7, fontFamily: BODY }}>
          We believe everyone deserves meaningful relationships and access to reliable information. GenoMatch is preparing a space for respectful conversations about genotype, with privacy and choice at its centre.
        </p>
      </section>

      {/* Why We Exist */}
      <section style={{ background: CREAM, padding: 'clamp(40px, 6vw, 64px) 24px', maxWidth: '800px', margin: '0 auto' }}>
        <p style={{ color: '#806019', fontSize: '11px', letterSpacing: '3px', fontFamily: BODY, marginBottom: '16px' }}>WHY WE EXIST</p>
        <h2 style={{ color: LOGO_RED, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 700, marginBottom: '32px', lineHeight: 1.3 }}>
          A challenge we can change, together
        </h2>
        <p style={{ color: TEXT_SOFT, fontSize: '18px', lineHeight: 1.8, marginBottom: '24px', fontFamily: BODY }}>
          Sub-Saharan Africa carries the world&apos;s heaviest burden of sickle cell disease, and Nigeria sits at its very centre, home to the largest affected population anywhere on earth. Behind those numbers are individuals, families and communities who deserve support, accurate education and access to care.
        </p>
        <p style={{ color: TEXT_SOFT, fontSize: '18px', lineHeight: 1.8, marginBottom: '24px', fontFamily: BODY }}>
          Genotype awareness, access to testing, and qualified genetic counselling can support informed reproductive decisions. People deserve to choose when and how to have these conversations. That is the future GenoMatch is working toward, one informed connection at a time.
        </p>
        <p style={{ color: TEXT_SOFT, fontSize: '18px', lineHeight: 1.8, fontFamily: BODY }}>
          We are starting where the need is greatest and building toward every community that shares this reality, across West Africa, the diaspora, and beyond. GenoMatch is for everyone who believes that knowing more should mean fearing less.
        </p>
      </section>

      {/* The Problem */}
      <section style={{ background: CREAM, padding: 'clamp(40px, 6vw, 64px) 24px', maxWidth: '800px', margin: '0 auto' }}>
        <p style={{ color: '#806019', fontSize: '11px', letterSpacing: '3px', fontFamily: BODY, marginBottom: '16px' }}>THE PROBLEM</p>
        <h2 style={{ color: LOGO_RED, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 700, marginBottom: '32px', lineHeight: 1.3 }}>
          A crisis we can reduce together
        </h2>
        <p style={{ color: TEXT_SOFT, fontSize: '18px', lineHeight: 1.8, marginBottom: '24px', fontFamily: BODY }}>
          Nigeria has the highest burden of sickle cell disease in the world. A historical WHO estimate placed annual births with sickle cell disease in Nigeria at around {SCD_STATS.nigeriaBirthsPerYear}.
        </p>
        <p style={{ color: TEXT_SOFT, fontSize: '18px', lineHeight: 1.8, marginBottom: '24px', fontFamily: BODY }}>
          When both parents carry HbAS, each pregnancy has a 1 in 4 chance of HbSS sickle cell disease. Other haemoglobin combinations, including HbS with HbC, can also result in sickle cell disease.
        </p>
        <p style={{ color: TEXT_SOFT, fontSize: '18px', lineHeight: 1.8, fontFamily: BODY }}>
          Sensitive conversations can be difficult. Our aim is to make them respectful and informed, without defining anyone by their genotype.
        </p>

        {/* Stats */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '48px', marginBottom: '8px' }}>
          <SickleCellRibbon size={36} style={{ opacity: 0.92 }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginTop: '24px' }}>
          {[
            { stat: `${SCD_STATS.nigeriaBirthsPerYear}+`, label: 'Historical estimate of annual births with sickle cell disease in Nigeria' },
            { stat: SCD_STATS.asCoupleSsRisk, label: 'Chance of an SS child when both parents carry the AS trait' },
            { stat: `~${SCD_STATS.traitCarriersNigeria}`, label: 'Nigerians estimated to carry the sickle cell trait (historical estimate)' },
          ].map((item, i) => (
            <div key={i} className="gm-card" style={{ background: WHITE, borderRadius: '16px', padding: '32px 24px', borderLeft: `4px solid ${LOGO_GOLD}` }}>
              <div style={{ color: '#806019', fontSize: '2.5rem', fontWeight: 700, marginBottom: '12px' }}>{item.stat}</div>
              <div style={{ color: LOGO_RED, fontSize: '14px', lineHeight: 1.6, fontFamily: BODY }}>{item.label}</div>
            </div>
          ))}
        </div>
        <SourcesBlock
          sourceIds={SOURCE_SETS.missionStats}
          note="Statistics drawn from WHO and Nigeria Federal Ministry of Health publications."
        />
      </section>

      {/* Our Solution */}
      <section style={{ background: WHITE, padding: 'clamp(40px, 6vw, 64px) 24px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <p style={{ color: '#806019', fontSize: '11px', letterSpacing: '3px', fontFamily: BODY, marginBottom: '16px' }}>OUR SOLUTION</p>
          <h2 style={{ color: LOGO_RED, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 700, marginBottom: '32px', lineHeight: 1.3 }}>
            Genetic awareness, with choice and privacy
          </h2>
          <p style={{ color: TEXT_SOFT, fontSize: '18px', lineHeight: 1.8, marginBottom: '24px', fontFamily: BODY }}>
            GenoMatch is preparing to launch a dating app for adults where genotype is private when people discover and match. Once two people match, they may choose to share their self-reported genotype with each other through a mutual consent request, and either can withdraw at any time.
          </p>
          <p style={{ color: TEXT_SOFT, fontSize: '18px', lineHeight: 1.8, marginBottom: '24px', fontFamily: BODY }}>
            This is not about restricting who people can love. It is about giving people the choice to have informed, private conversations when they are both ready. GenoMatch normalises genotype awareness as a natural, early part of any intentional relationship.
          </p>
          <p style={{ color: TEXT_SOFT, fontSize: '18px', lineHeight: 1.8, fontFamily: BODY }}>
            We believe that informed love is stronger love. And we believe that every family in West Africa deserves the chance to make that choice with their eyes open.
          </p>
        </div>
      </section>

      {/* Our Values */}
      <section style={{ background: CREAM, padding: 'clamp(40px, 6vw, 64px) 24px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <p style={{ color: '#806019', fontSize: '11px', letterSpacing: '3px', fontFamily: BODY, marginBottom: '16px', textAlign: 'center' }}>OUR VALUES</p>
          <h2 style={{ color: LOGO_RED, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 700, marginBottom: '60px', lineHeight: 1.3, textAlign: 'center' }}>
            What we stand for
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
            {[
              { title: 'Informed Love', body: 'We believe everyone deserves access to reliable information and the freedom to make their own choices. Awareness is not a barrier to love. It is an act of it.' },
              { title: 'Privacy First', body: 'Genotype is sensitive genetic information. It is not a public badge or ranking signal. Sharing requires the consent of both matched people, and either can withdraw.' },
              { title: 'Cultural Respect', body: 'We are built for West Africa and the African diaspora. We understand the cultural weight of relationships and marriage in our communities, and we honour it.' },
              { title: 'Scientific Integrity', body: 'Our private inheritance estimates distinguish disease and carrier outcomes using self-reported genotypes. We encourage laboratory testing and professional genetic counselling.' },
              { title: 'Intentionality', body: 'GenoMatch is not a casual dating app. It is a platform for people who are serious about building a future. Every feature we build serves that purpose.' },
              { title: 'Community Impact', body: 'We support sickle cell awareness and respectful conversations across Nigeria, West Africa and the diaspora. Every person deserves access to reliable information without stigma or pressure.' },
            ].map((item, i) => (
              <div key={i} className="gm-card" style={{ background: WHITE, borderRadius: '16px', padding: '32px 24px', borderTop: `3px solid ${LOGO_GOLD}` }}>
                <h3 style={{ color: LOGO_RED, fontSize: '18px', fontWeight: 700, marginBottom: '12px' }}>{item.title}</h3>
                <p style={{ color: TEXT_SOFT, fontSize: '15px', lineHeight: 1.7, fontFamily: BODY }}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: CREAM, padding: 'clamp(40px, 6vw, 64px) 24px', textAlign: 'center' }}>
        <h2 style={{ color: LOGO_RED, fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 700, marginBottom: '16px' }}>Join the movement</h2>
        <p style={{ color: TEXT_SOFT, fontSize: '17px', marginBottom: '40px', fontFamily: BODY }}>Be among the first to experience GenoMatch when we launch.</p>
        <Link href="/#waitlist" className="gm-btn" style={{ background: LOGO_GOLD, color: '#2A1718', padding: '16px 40px', borderRadius: '99px', fontWeight: 700, textDecoration: 'none', fontSize: '16px', fontFamily: BODY }}>Join the Waitlist</Link>
      </section>

      {/* Footer */}
      <footer style={{ background: WHITE, padding: '40px 24px', textAlign: 'center', borderTop: '1px solid rgba(200,16,46,0.1)' }}>
        <p style={{ color: '#806019', fontSize: '14px', fontFamily: 'Georgia, serif', fontStyle: 'italic', marginBottom: '8px' }}>Find love first. Share your genotype only when you both agree.</p>
        <p style={{ color: TEXT_SOFT, fontSize: '12px', fontFamily: BODY }}>© {new Date().getFullYear()} GenoMatch Ltd · RC No. 9236521 · Nigeria</p>
      </footer>

    </div>
  )
}
