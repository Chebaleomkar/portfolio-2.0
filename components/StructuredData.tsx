import { Bio } from '@/utils/data'

const BASE_URL = 'https://omkarchebale.vercel.app'
const PERSON_ID = `${BASE_URL}/#person`
const WEBSITE_ID = `${BASE_URL}/#website`

/**
 * Site-wide schema.org JSON-LD for SEO + Knowledge Graph eligibility.
 * Renders a Person entity, a WebSite entity (with a sitelinks SearchAction),
 * and an Organization for the current employer. Server component, no props.
 */
const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Omkar Chebale',
  alternateName: '@chebalerushi',
  url: BASE_URL,
  image: `${BASE_URL}/profile.jpg`,
  jobTitle: 'AI/ML Engineer & Full-Stack Developer',
  description:
    'AI/ML Engineer building production-grade LLM systems, RAG pipelines, agentic workflows, and scalable web applications with LangChain, Python, and Next.js.',
  email: 'mailto:omkarchebale0@gmail.com',
  worksFor: {
    '@type': 'Organization',
    name: 'AI Planet',
    url: 'https://aiplanet.com',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Rajarshi Shahu Mahavidyalaya, Latur (Autonomous)',
    description: 'Bachelor of Computer Applications (BCA), Computer Science and Engineering',
  },
  knowsAbout: [
    'Large Language Models',
    'Retrieval-Augmented Generation',
    'Agentic Workflows',
    'LangChain',
    'Next.js',
    'Python',
    'TypeScript',
    'MongoDB',
  ],
  sameAs: [
    Bio.github,
    Bio.linkedin,
    Bio.twitter,
    Bio.stack_overflow,
    Bio.insta,
  ],
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'Omkar Chebale — AI/ML Engineer',
  url: BASE_URL,
  description:
    'Portfolio and blog of Omkar Chebale, AI/ML Engineer building LLM systems, RAG pipelines, and scalable web applications.',
  inLanguage: 'en',
  publisher: { '@id': PERSON_ID },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${BASE_URL}/blogs?search={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
}

export function StructuredData() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  )
}

/**
 * Landing-page-specific ProfilePage schema that references the site-wide
 * Person entity by @id. Use only on the homepage.
 */
const profilePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${BASE_URL}/#profilepage`,
  url: BASE_URL,
  name: 'Omkar Chebale — AI/ML Engineer & Full-Stack Developer',
  isPartOf: { '@id': WEBSITE_ID },
  mainEntity: { '@id': PERSON_ID },
}

export function ProfilePageStructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
    />
  )
}

export default StructuredData
