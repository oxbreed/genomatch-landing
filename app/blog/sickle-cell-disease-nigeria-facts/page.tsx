import Link from 'next/link'
import JsonLd from '../../components/JsonLd'
import SiteHeader from '../../components/SiteHeader'
import SickleCellRibbon from '../../components/SickleCellRibbon'
import SourcesBlock from '../../components/SourcesBlock'
import { SCD_STATS, SOURCE_SETS } from '@/lib/scd-facts'
import { getBlogPost } from '@/lib/seo/blog-posts'
import { blogPostingJsonLd, breadcrumbJsonLd } from '@/lib/seo/json-ld'
import { buildMetadata } from '@/lib/seo/metadata'
import { LOGO_RED, LOGO_RED_DEEP, CREAM, LOGO_GOLD, METALLIC_STEEL, WHITE, TEXT_SOFT, BODY, HERO_SURFACE } from '../../theme'

const post = getBlogPost('sickle-cell-disease-nigeria-facts')!

export const metadata = buildMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${post.slug}`,
  type: 'article',
  publishedTime: post.datePublished,
  modifiedTime: post.dateModified,
  keywords: post.keywords,
})

export default function Article3() {




  return (
    <div id="main-content" style={{ background: CREAM, minHeight: '100vh', fontFamily: 'Georgia, serif' }}>
      <JsonLd data={blogPostingJsonLd(post)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <SiteHeader />

      <article style={{ maxWidth: '720px', margin: '0 auto', padding: 'clamp(36px, 5vw, 56px) 24px' }}>
        <nav aria-label="Breadcrumb" style={{ marginBottom: '40px' }}>
          <ol style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', listStyle: 'none', padding: 0, margin: 0, fontFamily: BODY, fontSize: '14px' }}>
            <li><Link href="/" className="gm-link" style={{ color: '#806019', textDecoration: 'none' }}>Home</Link></li>
            <li aria-hidden style={{ color: TEXT_SOFT }}>/</li>
            <li><Link href="/blog" className="gm-link" style={{ color: '#806019', textDecoration: 'none' }}>Blog</Link></li>
            <li aria-hidden style={{ color: TEXT_SOFT }}>/</li>
            <li style={{ color: TEXT_SOFT }} aria-current="page">SCD in Nigeria</li>
          </ol>
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <SickleCellRibbon size={32} />
          <span style={{ background: CREAM, color: LOGO_RED, fontSize: '11px', letterSpacing: '1px', padding: '4px 12px', borderRadius: '99px', fontFamily: BODY, fontWeight: 700, border: `1px solid rgba(200,16,46,0.15)` }}>{post.category}</span>
        </div>
        <h1 style={{ color: LOGO_RED, fontSize: 'clamp(1.8rem, 5vw, 2.8rem)', fontWeight: 700, margin: '24px 0 16px', lineHeight: 1.2 }}>
          {post.title}
        </h1>
        <p style={{ color: TEXT_SOFT, fontSize: '14px', fontFamily: BODY, marginBottom: '48px' }}>
          <time dateTime={post.datePublished}>{post.displayDate}</time> · {post.readTime} · GenoMatch
        </p>

        <div style={{ color: '#C8102E', fontSize: '18px', lineHeight: 1.9, fontFamily: BODY }}>
          <p style={{ marginBottom: '24px' }}>Nigeria is one of the most vibrant, resilient, and culturally rich nations on earth. It is also home to the world&apos;s highest burden of sickle cell disease. These two facts coexist, and the second one does not get nearly enough attention.</p>
          <p style={{ marginBottom: '24px' }}>Here are the numbers, each verified against WHO, the Nigerian health ministry, and peer reviewed research. All of them matter.</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', margin: '48px 0' }}>
            {[
              { stat: `${SCD_STATS.nigeriaBirthsPerYear}+`, label: 'Historical annual estimate of births with SCD in Nigeria' },
              { stat: `~${SCD_STATS.traitCarriersNigeria}`, label: 'Nigerians estimated to carry the sickle cell trait (historical estimate)' },
              { stat: SCD_STATS.asCoupleSsRisk, label: 'Risk of an SS child when two AS carriers have children' },
              { stat: SCD_STATS.africaShareOfGlobalCases, label: 'Of global sickle cell cases are in sub Saharan Africa' },
            ].map((item, i) => (
              <div key={i} style={{ background: WHITE, borderRadius: '16px', padding: '24px', borderLeft: `4px solid ${LOGO_GOLD}` }}>
                <div style={{ color: '#806019', fontSize: '2rem', fontWeight: 700, marginBottom: '8px' }}>{item.stat}</div>
                <div style={{ color: LOGO_RED, fontSize: '13px', lineHeight: 1.5 }}>{item.label}</div>
              </div>
            ))}
          </div>

          <h2 style={{ color: LOGO_RED, fontSize: '1.6rem', fontWeight: 700, margin: '48px 0 16px', fontFamily: 'Georgia, serif' }}>What these numbers mean</h2>
          <p style={{ marginBottom: '24px' }}>The historical WHO estimate of annual births highlights why equitable access to screening, specialist services and timely care matters. People living with sickle cell disease have different experiences and treatment needs.</p>
          <p style={{ marginBottom: '24px' }}>Families deserve accurate information, support and access to care, without blame.</p>
          <p style={{ marginBottom: '24px' }}>Outcomes vary by genotype, care, treatment and other factors. Improving access to screening and treatment can help people manage sickle cell disease.</p>

          <h2 style={{ color: LOGO_RED, fontSize: '1.6rem', fontWeight: 700, margin: '48px 0 16px', fontFamily: 'Georgia, serif' }}>The cost of not knowing</h2>
          <p style={{ marginBottom: '24px' }}>Health-care costs and barriers to services can create substantial burdens for families. Reliable information, accessible services and support remain important.</p>
          <p style={{ marginBottom: '24px' }}>It is important to support individuals and families living with sickle cell disease without assigning blame or diminishing their lives.</p>

          <h2 style={{ color: LOGO_RED, fontSize: '1.6rem', fontWeight: 700, margin: '48px 0 16px', fontFamily: 'Georgia, serif' }}>What can be done</h2>
          <p style={{ marginBottom: '24px' }}>Testing and qualified genetic counselling may inform reproductive decisions. Timely diagnosis, treatment and stigma-free care also matter.</p>
          <p style={{ marginBottom: '24px' }}>This is what GenoMatch is changing. By offering a private genotype exchange after a mutual match, GenoMatch supports informed conversations at a pace that both people choose.</p>
          <p style={{ marginBottom: '48px' }}>The numbers above do not have to define the next generation. But only if we start the conversation sooner.</p>

          <SourcesBlock
            sourceIds={SOURCE_SETS.nigeriaFactsArticle}
            note="Figures reflect the most recent published estimates available as of June 2026. USD equivalents use the official mid market rate of approximately ₦1,361 per US dollar."
          />

          <div style={{ background: HERO_SURFACE, borderRadius: '16px', padding: '40px', textAlign: 'center', marginTop: '48px' }}>
            <h3 style={{ color: LOGO_RED, fontSize: '1.4rem', fontWeight: 700, marginBottom: '12px' }}>Be part of the change</h3>
            <p style={{ color: METALLIC_STEEL, marginBottom: '24px', fontFamily: BODY }}>Join GenoMatch and help normalise genotype awareness in Nigeria and across the diaspora.</p>
            <Link href="/#waitlist" className="gm-btn" style={{ background: LOGO_GOLD, color: '#2A1718', padding: '14px 32px', borderRadius: '99px', fontWeight: 700, textDecoration: 'none', fontSize: '16px', fontFamily: BODY }}>Join the Waitlist</Link>
          </div>
        </div>
      </article>

      <footer style={{ background: WHITE, padding: '40px 24px', textAlign: 'center', borderTop: '1px solid rgba(200,16,46,0.1)' }}>
        <p style={{ color: '#806019', fontSize: '14px', fontFamily: 'Georgia, serif', fontStyle: 'italic', marginBottom: '8px' }}>Find love first. Share your genotype only when you both agree.</p>
        <p style={{ color: TEXT_SOFT, fontSize: '12px', fontFamily: BODY }}>© {new Date().getFullYear()} GenoMatch Ltd · RC No. 9236521 · Nigeria</p>
      </footer>
    </div>
  )
}
