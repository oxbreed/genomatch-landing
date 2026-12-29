/** Shared FAQ content — single source for visible UI and FAQPage JSON-LD. */

export type FaqItem = {
  question: string
  answer: string
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is GenoMatch?',
    answer:
      'GenoMatch is a genotype-aware dating app for adults, built with West Africa and the African diaspora in mind. Meet, match and chat, then choose together whether to share self-reported genotype information privately.',
  },
  {
    question: 'How does private genotype sharing work?',
    answer:
      'Enter your self-reported genotype during registration. After a mutual match, either person can request sharing. Both must agree before either can view the educational inheritance report, and either can withdraw access at any time. Genotype is never displayed on public profiles or used for pre-match scores.',
  },
  {
    question: 'Is GenoMatch available in Nigeria?',
    answer:
      'Yes. GenoMatch is built primarily for Nigeria and is expanding across West Africa and the African diaspora in the UK, US, and Canada. The app is launching soon on iOS and Android. Join the waitlist for early access.',
  },
  {
    question: 'What genotypes does GenoMatch support?',
    answer:
      'GenoMatch supports self-reported AA, AS, AC, SS, SC and CC haemoglobin genotypes. Private reports explain possible inheritance outcomes for disease and carrier traits. They are educational estimates, not a diagnosis or medical advice.',
  },
  {
    question: 'Is my genotype data safe?',
    answer:
      'Your genotype is sensitive genetic information. It is not visible in Discover and is shared only with a specific mutual match after both people agree. Either can withdraw. See our Privacy Policy for details.',
  },
  {
    question: 'What makes GenoMatch different from other dating apps?',
    answer:
      'GenoMatch gives adults a private way to discuss genotype after matching, without ranking people by genetic information. It helps people make informed choices while keeping consent, respect and personal agency central.',
  },
]

export function getFaqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}
