import Link from 'next/link';
import { buildMetadata } from '@/lib/seo/metadata';

const BODY = 'var(--font-geist-sans), system-ui, sans-serif';

export const metadata = buildMetadata({
  title: 'Privacy Policy',
  description:
    'How GenoMatch Ltd collects, uses, stores, and protects your personal data — including sensitive genotype health information — under Nigeria\u2019s NDPA 2023.',
  path: '/privacy',
});

export default function PrivacyPolicy() {
  return (
    <div style={{ background: '#FAF8F5', minHeight: '100vh' }}>
      <header style={{ background: '#FFFFFF', padding: '20px 40px', borderBottom: '1px solid rgba(200,16,46,0.1)' }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <span className="gm-wordmark-text" style={{ fontFamily: 'Georgia, serif', fontSize: '22px', fontWeight: 700 }}>GenoMatch</span>
        </Link>
      </header>
      <main id="main-content" style={{ maxWidth: 800, margin: '0 auto', padding: '56px 24px', fontFamily: BODY, lineHeight: 1.7, color: '#0B0C0E' }}>
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8, color: '#C8102E', fontFamily: 'Georgia, serif' }}>Privacy Policy</h1>
      <p style={{ color: '#6E737C', marginBottom: 40 }}>Last updated: December 2026</p>
      <aside className="mb-8 rounded-lg border border-[#C8102E]/15 bg-white p-4 text-sm leading-6">
        The public app is coming soon. If you join our website waitlist, read the separate <Link href="/waitlist-privacy" className="underline">waitlist privacy notice</Link>. The app-related sections describe our planned public release and remain subject to release verification; joining the waitlist does not create an app account or share genotype information.
      </aside>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>1. Introduction</h2>
      <p>GenoMatch ("we", "our", or "us") is operated by GenoMatch Ltd (RC No. 9236521). We are committed to protecting your privacy and handling your personal data with transparency, care, and respect. This Privacy Policy explains what data we collect, why we collect it, how we use it, and your rights. For questions about data processing, contact us at hello@genomatch.app. Consent to share genetic data in the planned app is separate from using the website or agreeing to these notices.</p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>2. Who We Are</h2>
      <p>GenoMatch Ltd is a company registered in Nigeria (RC No. 9236521). GenoMatch is a genotype-aware dating app for adults 18 and over. In the planned public release, members can choose together whether to share self-reported genotype information privately after matching. GenoMatch does not provide medical advice, diagnosis, or laboratory testing; talk to a qualified health professional if you have questions about your genotype. GenoMatch is open to adults globally who care about genotype compatibility.</p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>3. What Data We Collect</h2>
      <p><strong>Website:</strong> The waitlist collects your email address, a record identifier and signup date. Contact and partner enquiries collect the name or organisation, email address and message you submit to respond to your enquiry. Please do not submit genotype results or medical records through these forms. Request IP information is used for abuse prevention. See the <Link href="/waitlist-privacy" className="underline">waitlist privacy notice</Link> for signup data.</p>
      <p><strong>Planned app information:</strong> name, email address, date of birth, gender, interests, relationship goals, messages with matches, city and country, and the genotype you enter (AA, AS, AC, SS, SC or CC). We also collect profile photos and an identity-review selfie (used to check that you are a real person, and not shown as your public profile photo).</p>
      <p><strong>Approximate location:</strong> the city you choose, and if you allow it, a coarse device location used to set that city and nearby matching. We store rounded coordinates, not a precise live trail. The camera is used only when you take a live selfie for photo or identity review.</p>
      <p><strong>Information we collect automatically:</strong> app usage data, device type and operating system, a push-notification token if you grant notification permission, and error and crash reports.</p>
      <p><strong>Sensitive data:</strong> genotype is sensitive genetic and health information. Our planned release keeps it private during discovery. Genotype will not appear on public profiles or be used to rank or score potential matches. After a mutual match, both people must explicitly agree before either can open a private educational inheritance report. Either can withdraw access at any time. Genotype is self-reported, not a laboratory-verified result. We do not sell genetic data. GenoMatch does not provide medical advice, diagnosis, or laboratory testing.</p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>4. Why We Collect Your Data</h2>
      <p>We use website enquiry information to respond to you and waitlist information to provide launch updates. In the planned app, profile information supports discovery and communication; only after a mutual match and separate consent from both individuals may genotype information be used for a private educational inheritance report. Either person can withdraw access. Other planned purposes include reviewing identity selfies and photos, sending optional notifications if you allow them, and keeping the service working. We do not use this data to track you across other companies&apos; apps or websites, and we do not use it for third-party advertising. GenoMatch does not provide medical advice; talk to a qualified health professional.</p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>5. Legal Basis for Processing</h2>
      <p>Depending on the purpose, we process data on the basis of contract, consent, legitimate interests and legal obligation. Waitlist communications are based on consent. The planned app requires separate explicit consent for sharing sensitive genotype information after matching; accepting general terms or joining the waitlist is not such consent.</p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>6. How We Store Your Data</h2>
      <p>Website submissions are stored through Supabase; the waitlist database has row-level security enabled. Vercel hosts the website. App storage and photo processing arrangements are subject to verification before public release. The existing app notice identifies Supabase for data storage and authentication, Cloudinary for photo hosting and encrypted device storage.</p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>7. Who We Share Your Data With</h2>
      <p>We do not sell your personal data. In the planned app, display name, photos, bio, interests, city and relationship goal may be visible to other members. Genotype is excluded from public profiles; it is available in a private report only after both matched members explicitly agree. Your email address and identity-review selfie are not intended to be visible on your public profile. Website service providers include Supabase and Vercel. Existing app disclosures also identify Cloudinary for photo hosting and Expo, Apple or Google for optional push delivery. App providers and data flows will be confirmed before public launch. We may disclose information to legal authorities when required by law.</p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>8. Your Rights</h2>
      <p>You have the right to access, correct, delete, and port your data, withdraw consent, and object to certain processing. Email hello@genomatch.app to exercise any right. We respond within 30 days.</p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>9. Account Deletion</h2>
      <p>Joining the website waitlist does not create an app account. You can request removal from the waitlist by emailing privacy@genomatch.app. The planned app includes an account deletion feature; the detailed deletion process will be confirmed before release. If you have an existing app account, you can request deletion by emailing hello@genomatch.app or privacy@genomatch.app. Limited records may be retained where required for legal or security purposes, such as abuse reports needed to keep a banned member from returning.</p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>10. Data Retention</h2>
      <p>For the waitlist, the retention criterion is the period needed to provide launch communications. We retain contact and partner enquiries as needed to respond and follow up, subject to any lawful retention requirements. The planned app retention and deletion schedule will be confirmed before public release. Anonymised aggregated data that cannot identify you may be retained.</p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>11. Children's Privacy</h2>
      <p>GenoMatch is not intended for anyone under 18. We do not knowingly collect data from minors. Contact hello@genomatch.app if you believe a minor has an account.</p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>12. Push Notifications</h2>
      <p>If you grant notification permission, we store a push-notification token so we can send you optional alerts for new matches and messages. You can turn these off in your device settings at any time. Denying permission does not stop you from using the app.</p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>13. Cookies</h2>
      <p>The GenoMatch mobile app does not use cookies. Our website may use essential cookies for functionality only. We do not use tracking or advertising cookies.</p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>14. International Data Transfers</h2>
      <p>Your data may be processed in countries outside your country of residence where service providers operate, including the waitlist database in Ireland. International transfers must use applicable safeguards; contact privacy@genomatch.app for information about those safeguards.</p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>15. Changes to This Policy</h2>
      <p>We may update this policy from time to time. We will notify you of significant changes through the app or by email.</p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>16. Contact Us</h2>
      <p>GenoMatch Ltd<br />Email: hello@genomatch.app<br />Website: genomatch.app<br />RC No. 9236521</p>
      <p>Regardless of where you are in the world, you have the right to lodge a complaint with your local data protection authority if you believe we have not handled your data correctly. For UK and EU users this includes the ICO and relevant EU supervisory authorities.</p>

      <h2 style={{ color: '#C8102E', marginTop: 32, marginBottom: 12, fontSize: 22, fontWeight: 700, fontFamily: 'Georgia, serif' }}>Data Protection Contact</h2>
      <p>GenoMatch Ltd is the data controller responsible for your personal data. For questions, requests, or concerns about how your data is handled, or to exercise your data protection rights, contact our privacy team at <a href="mailto:privacy@genomatch.app">privacy@genomatch.app</a>.</p>

      <p style={{ marginTop: 48, color: '#6E737C', fontSize: 14 }}>© {new Date().getFullYear()} GenoMatch Ltd. All rights reserved.</p>
      </main>
    </div>
  );
}
