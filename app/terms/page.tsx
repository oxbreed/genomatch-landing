import Link from 'next/link';
import { buildMetadata } from '@/lib/seo/metadata';

const BODY = 'var(--font-geist-sans), system-ui, sans-serif';

export const metadata = buildMetadata({
  title: 'Terms of Service',
  description:
    'Terms governing use of the GenoMatch genotype-aware dating app and website, operated by GenoMatch Ltd (RC No. 9236521).',
  path: '/terms',
});

export default function TermsOfService() {
  return (
    <div style={{ background: '#FAF8F5', minHeight: '100vh' }}>
      <header style={{ background: '#FFFFFF', padding: '20px 40px', borderBottom: '1px solid rgba(200,16,46,0.1)' }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <span className="gm-wordmark-text" style={{ fontFamily: 'Georgia, serif', fontSize: '22px', fontWeight: 700 }}>GenoMatch</span>
        </Link>
      </header>
      <main id="main-content" style={{ maxWidth: 800, margin: '0 auto', padding: '56px 24px', fontFamily: BODY, lineHeight: 1.7, color: '#0B0C0E' }}>
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8, color: '#C8102E', fontFamily: 'Georgia, serif' }}>Terms of Service</h1>
      <p style={{ color: '#6E737C', marginBottom: 40 }}>Last updated: December 2026</p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>1. Introduction</h2>
      <p>
        Welcome to GenoMatch. These Terms of Service ("Terms") govern your access to and use of the GenoMatch mobile
        application and website (collectively, the "Service") operated by GenoMatch Ltd (RC No. 9236521) ("GenoMatch",
        "we", "our", or "us"). GenoMatch is preparing a privacy-first, genotype-aware dating app for adults 18 and over. The public app is coming soon; the app-specific terms below describe planned functionality, subject to release verification. The website waitlist does not create an app account. In the planned app, matched members may choose whether to share self-reported genotype information privately. GenoMatch does not provide medical advice; talk
        to a qualified health professional if you have questions about your genotype. Please read these Terms carefully
        before using the Service.
      </p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>2. Acceptance of Terms</h2>
      <p>
        By creating an account, accessing, or using GenoMatch, you agree to be bound by these Terms, our Privacy
        Policy, and our Community Guidelines, including a zero-tolerance policy for objectionable content. If you do
        not agree, you must not use the Service. In the app, new members must confirm this agreement before they can
        finish registration. We may update these Terms from time to time; your continued use after changes are posted
        constitutes acceptance of the revised Terms.
      </p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>3. Eligibility</h2>
      <p>
        You must be at least 18 years old to use GenoMatch. By using the Service, you represent and warrant that you
        are 18 or older, have the legal capacity to enter into these Terms, and are not prohibited from using the
        Service under applicable law. We do not knowingly permit minors to create accounts or use the Service.
      </p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>4. Account Registration</h2>
      <p>
        To use certain features, you must register for an account and provide accurate, current, and complete
        information. You are responsible for maintaining the confidentiality of your login credentials and for all
        activity that occurs under your account. Notify us immediately at hello@genomatch.app if you suspect
        unauthorised access. We reserve the right to suspend or terminate accounts that violate these Terms or that
        we reasonably believe pose a risk to other users or the Service.
      </p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>5. Genotype Information</h2>
      <p>
        In the planned app, you can declare your genotype (AA, AS, AC, SS, SC or CC) privately. Genotype information will not be shown on public profiles or used for discovery rankings or pre-match scores. After matching, both people must explicitly agree before either can view the private educational inheritance report. Either person may withdraw access at any time. Genotype information is self-reported, not a laboratory-verified result. GenoMatch does not provide medical advice, diagnosis,
        or laboratory testing. Talk to a qualified health professional if you have questions about your genotype. You
        are responsible for the accuracy of the genotype information you submit.
      </p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>6. Zero tolerance</h2>
      <p>
        There is no tolerance for objectionable content or abusive behaviour on GenoMatch. Do not post nudity,
        harassment, hate speech, scams, sexual solicitations, threats, or anything involving minors. Use report and
        block on profiles and in chat if you see a violation. Every report is reviewed, blocking takes effect
        immediately, and we may remove content or permanently ban accounts that break these rules. Serious cases may
        be reported to the authorities. Messages and profile text are screened automatically, and new photos are
        queued for review.
      </p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>7. User Conduct</h2>
      <p>You agree not to:</p>
      <p>
        harass, threaten, abuse, or harm other users; create fake profiles or impersonate any person; provide
        misleading, false, or deceptive information; upload content that is illegal, obscene, hateful, or infringes
        others' rights; solicit money, spam, or promote unrelated commercial activity; scrape, reverse engineer, or
        interfere with the Service; or use GenoMatch for any unlawful purpose. We may investigate reports, remove
        content, block users, and cooperate with law enforcement where appropriate.
      </p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>8. Matching and Communication</h2>
      <p>
        The planned app may suggest potential matches based on profile information and preferences, without genotype-based discovery rankings or pre-match compatibility scores.
        We do not guarantee that you will find a match or that any match will result in a relationship. Messaging
        and other communication features are available between mutual matches subject to our community standards.
        You are solely responsible for your interactions with other users, both on and off the platform.
      </p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>9. Privacy</h2>
      <p>
        Our <Link href="/privacy" className="underline">Privacy Policy</Link> explains how we handle personal data, and the <Link href="/waitlist-privacy" className="underline">waitlist privacy notice</Link> explains the current website signup. Accepting these terms does not grant consent to share genotype information. In the planned app, that requires a separate, explicit agreement from both matched members.
      </p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>10. Intellectual Property</h2>
      <p>
        The GenoMatch name, logo, app design, software, and all related content and materials are owned by GenoMatch
        Ltd or its licensors and are protected by intellectual property laws. You may not copy, modify, distribute,
        sell, or create derivative works from any part of the Service without our prior written consent. You retain
        ownership of content you submit, but you grant us a nonexclusive, worldwide, royalty free licence to use,
        display, and store that content solely to operate and improve the Service.
      </p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>11. Disclaimers</h2>
      <p>
        The Service is provided on an "as is" and "as available" basis. To the fullest extent permitted by law,
        GenoMatch disclaims all warranties, express or implied, including fitness for a particular purpose and
        noninfringement. We do not warrant that the Service will be uninterrupted, free of errors, or secure, or that
        matches or compatibility information will meet your expectations. Any reliance on genotype or compatibility
        information is at your own risk.
      </p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>12. Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by applicable law, GenoMatch Ltd and its officers, directors, employees, and
        agents shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any
        loss of profits, data, or goodwill, arising from your use of the Service or interactions with other users. Our
        total liability for any claim arising from these Terms or the Service shall not exceed the amount you paid us
        in the twelve months preceding the claim, or one hundred US dollars (USD $100), whichever is greater, where
        such limitation is permitted by law.
      </p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>13. Termination</h2>
      <p>
        You may stop using GenoMatch at any time. To leave the website waitlist, email privacy@genomatch.app. Existing app users may request account deletion by emailing hello@genomatch.app; the planned app deletion process will be confirmed before public release. We may suspend or terminate your access immediately if you breach these Terms, if we
        are required to do so by law, or if we discontinue the Service. Upon termination, your right to use the
        Service ends, but provisions that by their nature should survive (including disclaimers, limitation of
        liability, and intellectual property) will remain in effect.
      </p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>14. Changes to Terms</h2>
      <p>
        We may revise these Terms from time to time. When we make material changes, we will notify you through the
        app, by email, or by posting an updated version on genomatch.app/terms. The "Last updated" date at the top of
        this page indicates when the Terms were last revised. Your continued use after the effective date of changes
        constitutes acceptance.
      </p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>15. Contact</h2>
      <p>
        If you have questions about these Terms, please contact us:
      </p>
      <p>
        GenoMatch Ltd<br />
        Email: hello@genomatch.app<br />
        Website: genomatch.app<br />
        RC No. 9236521
      </p>

      <p style={{ marginTop: 48, color: '#6E737C', fontSize: 14 }}>© {new Date().getFullYear()} GenoMatch Ltd. All rights reserved.</p>
      </main>
    </div>
  );
}
