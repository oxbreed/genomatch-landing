import Link from 'next/link'
import { formatNewsDate, getScdNewsFeed, type ScdNewsItem } from '@/lib/scd-news-feed'

const SOURCE_NAMES = [
  'world health organization', 'centers for disease control and prevention',
  'national institutes of health', 'national heart, lung, and blood institute',
  'the university of maryland, baltimore', 'university of maryland medical center',
  'medical xpress', 'wypr', 'the scientist', 'wtnh.com',
  'nature', 'science', 'the lancet', 'jama network',
] as const

export function selectHomeNews(items: ScdNewsItem[], now = Date.now()) {
  return items.filter(item => {
    const timestamp = Date.parse(item.publishedAt)
    const trustedSource = SOURCE_NAMES.some(name => item.source.trim().toLowerCase() === name)
    const relevant = /sickle[\s-]+cell|\bHbSS\b/i.test(item.title)
    let safeUrl = false
    try { const url = new URL(item.url); safeUrl = url.protocol === 'https:' && url.hostname === 'news.google.com' } catch {}
    return trustedSource && relevant && safeUrl && Number.isFinite(timestamp) && timestamp <= now && timestamp >= now - 30 * 86400000
  }).sort((a,b)=> Date.parse(b.publishedAt)-Date.parse(a.publishedAt)).slice(0,2)
}

export default async function HomeNewsStrip() {
  let items: ScdNewsItem[] = []
  try { items = selectHomeNews((await getScdNewsFeed(40)).items) } catch {}
  return (
    <section id="latest-health-updates" aria-labelledby="latest-health-updates-title" className="border-y border-[#e2d9c7] bg-white/80 px-5 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl items-start gap-4 md:grid-cols-[minmax(130px,auto)_1fr] lg:gap-8">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#806019]">Stay informed</p>
          <h2 id="latest-health-updates-title" className="mt-1 text-lg font-bold text-[#C8102E]">Sickle cell updates</h2>
          <Link href="/blog/news" className="mt-1 inline-block text-sm font-semibold text-[#A30C24] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#806019]">View all news</Link>
        </div>
        {items.length > 0 ? (
          <ul className="grid min-w-0 gap-4 sm:grid-cols-2">
            {items.map(item => {
              const title = item.title.endsWith(' - ' + item.source) ? item.title.slice(0,-item.source.length-3) : item.title
              return (
                <li key={item.id} className="min-w-0 border-l-2 border-[#D4AF37] pl-3">
                  <p className="text-xs font-medium text-[#555962]">{item.source} · <time dateTime={new Date(item.publishedAt).toISOString()}>{formatNewsDate(item.publishedAt)}</time></p>
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="mt-1 block break-words text-sm font-semibold leading-snug text-[#2A2E35] hover:text-[#A30C24] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#806019]">{title}<span aria-hidden="true"> ↗</span><span className="sr-only"> (opens external news in a new tab)</span></a>
                </li>
              )
            })}
          </ul>
        ) : (
          <div className="min-w-0 border-l-2 border-[#D4AF37] pl-3">
            <p className="text-sm font-medium text-[#555962]">Explore sickle cell education and research from trusted institutions.</p>
            <a className="mt-1 inline-block text-sm font-semibold text-[#A30C24] underline underline-offset-4" href="https://www.who.int/news-room/fact-sheets/detail/sickle-cell-disease" target="_blank" rel="noopener noreferrer">WHO sickle cell information ↗</a>
          </div>
        )}
      </div>
    </section>
  )
}
