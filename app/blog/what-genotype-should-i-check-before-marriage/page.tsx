import Link from 'next/link'
import JsonLd from '../../components/JsonLd'
import SiteHeader from '../../components/SiteHeader'
import SourcesBlock from '../../components/SourcesBlock'
import { SCD_STATS, SOURCE_SETS } from '@/lib/scd-facts'
import { getBlogPost } from '@/lib/seo/blog-posts'
import { blogPostingJsonLd, breadcrumbJsonLd } from '@/lib/seo/json-ld'
import { buildMetadata } from '@/lib/seo/metadata'
import { LOGO_RED, LOGO_RED_DEEP, CREAM, LOGO_GOLD, METALLIC_STEEL, WHITE, TEXT_SOFT, BODY, HERO_SURFACE } from '../../theme'

const post = getBlogPost('what-genotype-should-i-check-before-marriage')!

export const metadata = buildMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${post.slug}`,
  type: 'article',
  publishedTime: post.datePublished,
  modifiedTime: post.dateModified,
  keywords: post.keywords,
})

export default function Article1() {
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

      <article style={{ maxWidth: '720px', margin: '0 auto', padding: '80px 24px' }}>
        <nav aria-label="Breadcrumb" style={{ marginBottom: '40px' }}>
          <ol style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', listStyle: 'none', padding: 0, margin: 0, fontFamily: BODY, fontSize: '14px' }}>
            <li><Link href="/" className="gm-link" style={{ color: LOGO_GOLD, textDecoration: 'none' }}>Home</Link></li>
            <li aria-hidden style={{ color: TEXT_SOFT }}>/</li>
            <li><Link href="/blog" className="gm-link" style={{ color: LOGO_GOLD, textDecoration: 'none' }}>Blog</Link></li>
            <li aria-hidden style={{ color: TEXT_SOFT }}>/</li>
            <li style={{ color: TEXT_SOFT }} aria-current="page">Genotype before marriage</li>
          </ol>
        </nav>
        <span style={{ background: CREAM, color: LOGO_RED, fontSize: '11px', letterSpacing: '1px', padding: '4px 12px', borderRadius: '99px', fontFamily: BODY, fontWeight: 700, border: `1px solid rgba(200,16,46,0.15)` }}>{post.category}</span>
        <h1 style={{ color: LOGO_RED, fontSize: 'clamp(1.8rem, 5vw, 2.8rem)', fontWeight: 700, margin: '24px 0 16px', lineHeight: 1.2 }}>
          {post.title}
        </h1>
        <p style={{ color: TEXT_SOFT, fontSize: '14px', fontFamily: BODY, marginBottom: '48px' }}>
          <time dateTime={post.datePublished}>{post.displayDate}</time> · {post.readTime} · GenoMatch
        </p>

        <div style={{ color: '#C8102E', fontSize: '18px', lineHeight: 1.9, fontFamily: BODY }}>
          <p style={{ marginBottom: '24px' }}>There is a conversation that millions of Nigerian couples are having too late. It happens after the introduction, after the proposal, sometimes after the wedding. And when it goes wrong, it changes everything.</p>
          <p style={{ marginBottom: '24px' }}>The conversation is about genotype.</p>
          <p style={{ marginBottom: '24px' }}>In Nigeria, genotype awareness is not just a medical topic. It is a family matter, a cultural responsibility, and increasingly, a dealbreaker. Yet most people still do not know exactly what to check, why it matters, or when to have the conversation.</p>
          <p style={{ marginBottom: '24px' }}>Here is everything you need to know.</p>

          <h2 style={{ color: LOGO_RED, fontSize: '1.6rem', fontWeight: 700, margin: '48px 0 16px', fontFamily: 'Georgia, serif' }}>What is a genotype?</h2>
          <p style={{ marginBottom: '24px' }}>Your genotype is the genetic code that determines whether you carry the sickle cell trait. It is inherited from your parents, one letter from your mother, one from your father.</p>
          <p style={{ marginBottom: '24px' }}>The four main genotypes in Nigeria are:</p>
          <ul style={{ marginBottom: '24px', paddingLeft: '24px' }}>
            <li style={{ marginBottom: '12px' }}><strong style={{ color: LOGO_RED }}>AA</strong>, double healthy. You do not carry the sickle cell trait.</li>
            <li style={{ marginBottom: '12px' }}><strong style={{ color: LOGO_RED }}>AS</strong>, carrier. You carry one sickle cell gene but are generally healthy yourself.</li>
            <li style={{ marginBottom: '12px' }}><strong style={{ color: LOGO_RED }}>SS</strong>, sickle cell disease. You have two sickle cell genes and will experience the condition.</li>
            <li style={{ marginBottom: '12px' }}><strong style={{ color: LOGO_RED }}>AC</strong>, AC carrier. You carry one haemoglobin C gene, a related but different variant.</li>
          </ul>

          <h2 style={{ color: LOGO_RED, fontSize: '1.6rem', fontWeight: 700, margin: '48px 0 16px', fontFamily: 'Georgia, serif' }}>Why does it matter before marriage?</h2>
          <p style={{ marginBottom: '24px' }}>When two AS carriers have children together, each pregnancy carries a 25% chance of producing a child with SS, sickle cell disease. That is {SCD_STATS.asCoupleSsRisk}. In a family of four children, statistically one will be affected on average.</p>
          <p style={{ marginBottom: '24px' }}>Sickle cell disease is a lifelong, painful condition that limits life expectancy. Children with SS face recurrent pain crises, organ damage, frequent hospitalisations, and significantly reduced life expectancy without intensive medical care. In Nigeria, that often means under 20 years, compared with {SCD_STATS.lifeExpectancyHighIncomeYears} years in high income countries with comprehensive specialist care.</p>
          <p style={{ marginBottom: '24px' }}>This is not about blame. AS carriers are healthy, successful, wonderful people. But when two AS carriers build a family together without knowing their compatibility, they are making a life-altering decision without all the information.</p>

          <h2 style={{ color: LOGO_RED, fontSize: '1.6rem', fontWeight: 700, margin: '48px 0 16px', fontFamily: 'Georgia, serif' }}>Which genotype combinations are compatible?</h2>
          <div style={{ background: WHITE, borderRadius: '16px', padding: '32px', marginBottom: '32px', border: `1px solid rgba(212,175,55,0.2)` }}>
            {[
              { pairing: 'AA and AA', result: 'All children AA', risk: 'No risk', safe: true },
              { pairing: 'AA and AS', result: 'Children AA or AS', risk: 'No sickle cell risk', safe: true },
              { pairing: 'AA and SS', result: 'All children AS', risk: 'Low risk', safe: true },
              { pairing: 'AS and AS', result: 'AA, AS, or SS', risk: '25% chance of SS child', safe: false },
              { pairing: 'AS and SS', result: 'AS or SS', risk: '50% chance of SS child', safe: false },
              { pairing: 'SS and SS', result: 'All children SS', risk: 'All children affected', safe: false },
            ].map((row, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: i < 5 ? '1px solid rgba(200,16,46,0.08)' : 'none', flexWrap: 'wrap', gap: '8px' }}>
                <strong style={{ color: LOGO_RED, fontFamily: 'Georgia, serif', minWidth: '100px' }}>{row.pairing}</strong>
                <span style={{ color: TEXT_SOFT, fontSize: '14px', flex: 1, textAlign: 'center' }}>{row.result}</span>
                <span style={{ color: row.safe ? '#2A6A35' : '#C0392B', fontSize: '13px', fontWeight: 700, background: row.safe ? '#F5EDED' : '#FDECEA', padding: '4px 12px', borderRadius: '99px' }}>{row.risk}</span>
              </div>
            ))}
          </div>

          <h2 style={{ color: LOGO_RED, fontSize: '1.6rem', fontWeight: 700, margin: '48px 0 16px', fontFamily: 'Georgia, serif' }}>When should you check?</h2>
          <p style={{ marginBottom: '24px' }}>The honest answer: before you fall in love. Not after the introduction. Not after the proposal. Before emotions make the conversation harder than it needs to be.</p>
          <p style={{ marginBottom: '24px' }}>This is exactly why GenoMatch exists. We built a dating platform where two people can choose to discuss genotype privately after matching. Both must agree to share, and either can withdraw access.</p>
          <p style={{ marginBottom: '24px' }}>If you are already in a relationship and have not checked, do it now. A simple blood test at any hospital or laboratory in Nigeria will give you your result within days.</p>

          <h2 style={{ color: LOGO_RED, fontSize: '1.6rem', fontWeight: 700, margin: '48px 0 16px', fontFamily: 'Georgia, serif' }}>The bottom line</h2>
          <p style={{ marginBottom: '24px' }}>Checking your genotype before marriage is not unromantic. It is one of the most loving things you can do for your future children. It is the conversation that changes everything, when you have it at the right time.</p>
          <p style={{ marginBottom: '48px' }}>GenoMatch was built to make that conversation normal, natural, and early. Join our waitlist and be among the first to experience a new way to find love, one that protects your family from day one.</p>

          <SourcesBlock sourceIds={SOURCE_SETS.genotypeArticle} />

          <div style={{ background: HERO_SURFACE, borderRadius: '16px', padding: '40px', textAlign: 'center', marginTop: '48px' }}>
            <h3 style={{ color: LOGO_RED, fontSize: '1.4rem', fontWeight: 700, marginBottom: '12px' }}>Ready to date with your future in mind?</h3>
            <p style={{ color: METALLIC_STEEL, marginBottom: '24px', fontFamily: BODY }}>Join intentional singles on the GenoMatch waitlist.</p>
            <Link href="/#waitlist" className="gm-btn" style={{ background: LOGO_GOLD, color: LOGO_RED_DEEP, padding: '14px 32px', borderRadius: '99px', fontWeight: 700, textDecoration: 'none', fontSize: '16px', fontFamily: BODY }}>Join the Waitlist</Link>
          </div>
        </div>
      </article>

      <footer style={{ background: WHITE, padding: '40px 24px', textAlign: 'center', borderTop: '1px solid rgba(200,16,46,0.1)' }}>
        <p style={{ color: LOGO_GOLD, fontSize: '14px', fontFamily: 'Georgia, serif', fontStyle: 'italic', marginBottom: '8px' }}>Find love first. Share your genotype only when you both agree.</p>
        <p style={{ color: TEXT_SOFT, fontSize: '12px', fontFamily: BODY }}>© {new Date().getFullYear()} GenoMatch Ltd · RC No. 9236521 · Nigeria</p>
      </footer>
    </div>
  )
}
