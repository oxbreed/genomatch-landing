import Link from 'next/link'
import { buildMetadata } from '@/lib/seo/metadata'

export const metadata = buildMetadata({
  title: 'Waitlist Privacy Notice',
  description: 'How GenoMatch handles the email address you provide for launch updates.',
  path: '/waitlist-privacy',
})

export default function WaitlistPrivacy() {
  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      <header className="border-b border-[#C8102E]/10 bg-white px-6 py-5 sm:px-10">
        <Link href="/" className="gm-wordmark-text font-serif text-[22px] font-bold">GenoMatch</Link>
      </header>
      <main id="main-content" className="mx-auto max-w-[800px] space-y-5 px-6 py-14 leading-7 text-[#0B0C0E]">
        <h1 className="font-serif text-3xl font-bold text-[#C8102E]">Waitlist privacy notice</h1>
        <p>This notice applies to the GenoMatch website waitlist before the public app launches. It does not describe the app or its future genotype-sharing features.</p>
        <h2 className="font-serif text-xl font-bold">Who is responsible?</h2>
        <p>GenoMatch Ltd, registered in Nigeria (RC No. 9236521), is responsible for your waitlist information. Contact <a className="underline" href="mailto:privacy@genomatch.app">privacy@genomatch.app</a>.</p>
        <h2 className="font-serif text-xl font-bold">What we collect and why</h2>
        <p>When you choose to join the waitlist, we collect your email address to send launch and early-access updates. The waitlist database also stores a record identifier and the date you joined. Joining is optional. The waitlist does not ask for your genotype, photos, medical records or dating profile. Submitting the form does not create an app account.</p>
        <p>To limit abusive requests, the site uses request information, including your IP address, to restrict repeated submissions. Its hosting provider may process technical logs to deliver and protect the website.</p>
        <h2 className="font-serif text-xl font-bold">How your information is handled</h2>
        <p>GenoMatch uses Supabase to store waitlist submissions in Ireland and Vercel to host the website. Authorised personnel use your email for launch updates. Service providers may process data outside your country of residence. Contact us for information about the applicable safeguards.</p>
        <p>We rely on your consent when you choose to join for launch communications, and on our legitimate interest in protecting the website for necessary security processing.</p>
        <h2 className="font-serif text-xl font-bold">Retention and withdrawal</h2>
        <p>Our retention criterion is the period needed to provide launch communications. If you withdraw, we will stop those communications and handle your deletion request, subject to any retention required by law. You can leave the list at any time by emailing <a className="underline" href="mailto:privacy@genomatch.app">privacy@genomatch.app</a>. You can also request access, correction, deletion, portability or restriction of your information, or object to processing, where applicable.</p>
        <p>You may complain to the Nigeria Data Protection Commission or the relevant data protection authority in your jurisdiction. For example, UK residents may complain to the Information Commissioner’s Office.</p>
        <Link href="/#waitlist" className="inline-block underline">Return to the waitlist</Link>
      </main>
    </div>
  )
}
