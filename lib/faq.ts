/** Shared FAQ content — single source for visible UI and FAQPage JSON-LD. */

export type FaqItem = {
  question: string
  answer: string
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is GenoMatch?',
    answer:
      'GenoMatch is an upcoming privacy-first, genotype-aware dating app for adults, built with West Africa and the African diaspora in mind. Meet, match and chat, then choose together whether to share self-reported genotype information privately.',
  },
  {
    question: 'How does private genotype sharing work?',
    answer:
      'In the planned public release, enter your self-reported genotype during registration. After a mutual match, either person can request sharing. Both must agree before either can view the educational inheritance report, and either can withdraw access at any time. Genotype is never displayed on public profiles or used for pre-match scores.',
  },
  {
    question: 'Is GenoMatch available in Nigeria?',
    answer:
      'Not publicly available yet. GenoMatch is built for Nigeria, West Africa and the African diaspora. We are preparing the iOS and Android launch. Join the waitlist for updates.',
  },
  {
    question: 'What genotypes does GenoMatch support?',
    answer:
      'The planned public release supports self-reported AA, AS, AC, SS, SC and CC haemoglobin genotypes. Private reports explain possible inheritance outcomes for disease and carrier traits. They are educational estimates, not a diagnosis or medical advice.',
  },
  {
    question: 'Is my genotype data safe?',
    answer:
      'Your genotype is sensitive genetic information. The planned public release is designed to keep it out of Discover and share it only with a specific mutual match after both people agree. Either can withdraw. Updated privacy terms will be provided at launch.',
  },
  {
    question: 'Who can use GenoMatch?',
    answer: 'GenoMatch is intended for people aged 18 and over. The public app is coming soon; join the waitlist for launch updates.',
  },
  {
    question: 'Can I decline or withdraw genotype sharing?',
    answer: 'Yes. In the planned release either matched person can decline a request or withdraw permission. Withdrawal stops future access in the app, but cannot erase information someone independently saved or recorded.',
  },
  {
    question: 'Does GenoMatch verify my genotype or offer medical advice?',
    answer: 'Genotype information is self-reported unless explicitly verified. Any inheritance estimates are educational, not a medical diagnosis. Consider laboratory testing and professional genetic counselling for individual advice.',
  },
  {
    question: 'What makes GenoMatch different from other dating apps?',
    answer:
      'GenoMatch is designed to give adults a private way to discuss genotype after matching, without ranking people by genetic information. It helps people make informed choices while keeping consent, respect and personal agency central.',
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
