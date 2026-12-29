/** Canonical site identity — always use the www host (apex 301s here). */

export const SITE_URL = 'https://www.genomatch.app' as const
export const SITE_NAME = 'GenoMatch' as const
export const SITE_LEGAL_NAME = 'GenoMatch Ltd' as const
export const SITE_TAGLINE = 'Find love first. Share your genotype only when you both agree.' as const
export const SITE_DEFAULT_TITLE =
  "GenoMatch | Privacy-First, Genotype-Aware Dating" as const
export const SITE_DEFAULT_DESCRIPTION =
  'Find love first. Share your genotype only when you both agree. Coming soon: privacy-first, genotype-aware dating for adults in West Africa and the African diaspora.' as const

export const SITE_EMAIL = 'hello@genomatch.app' as const
export const SITE_TWITTER = '@genomatch' as const
export const SITE_LOCALE = 'en_NG' as const
export const SITE_ALTERNATE_LOCALES = ['en_GB', 'en_US'] as const

export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/genomatch-og-v2.png`,
  width: 1200,
  height: 630,
  alt: 'GenoMatch: Find love first. Share your genotype only when you both agree.',
} as const

/** High-signal keywords only — Google largely ignores meta keywords; keep this focused. */
export const SITE_KEYWORDS = [
  'GenoMatch',
  'genotype dating app',
  'genotype aware dating',
  'sickle cell dating app',
  'genotype compatibility Nigeria',
  'AA AS compatibility',
  'can AS marry AS',
  'dating app Nigeria',
  'African diaspora dating',
  'sickle cell prevention',
  'haemoglobin genotype matching',
  'intentional dating West Africa',
] as const
