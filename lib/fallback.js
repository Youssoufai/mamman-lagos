/**
 * Content used when Sanity is not yet connected.
 *
 * INTEGRITY RULE: this file contains only the facts supplied in the project
 * brief (name, party, constituency, state, election, and the qualification
 * listed in INEC records). Everything else is `null` or marked `pending`, and
 * the UI renders a clear "awaiting verification" state in its place.
 * Nothing here is invented. Photographs are the authentic images supplied by
 * the campaign (lib/photos.js), captioned only with what is visible.
 */

import { biographyPhotos, campaignPortrait, featurePhoto, formalPortrait, heroPortrait, localGallery } from './photos'

export const fallbackSiteSettings = {
  name: 'Mahmood Mamman Lagos',
  shortDescription:
    'All Progressives Congress (APC) candidate for the Doka/Gabasawa State Constituency, Kaduna State, in the 2027 State House of Assembly elections.',
  portrait: formalPortrait,
  secondaryPortrait: featurePhoto,
  seo: null,
}

export const fallbackNavigation = { mainLinks: null, footerLinks: null }

export const fallbackContactDetails = {
  email: null,
  phone: null,
  officeAddress: null,
  officeHours: null,
  socialLinks: [],
  enquiryCategories: ['General enquiry', 'Media and press', 'Invitation or event', 'Constituency matter', 'Volunteering', 'Other'],
}

export const fallbackHomepage = {
  heroIntroduction:
    'Official website of Mahmood Mamman Lagos, candidate of the All Progressives Congress for the Doka/Gabasawa State Constituency in the Kaduna State House of Assembly, 2027.',
  heroImage: heroPortrait,
  introduction: null,
  featuredArticles: null,
  featuredActivities: null,
  seo: null,
}

export const fallbackBiography = {
  summary: null,
  personalBackground: null,
  professionalJourney: null,
  publicInvolvement: null,
  achievements: [],
  photographs: biographyPhotos,
  seo: null,
}

export const fallbackEducation = [
  {
    _id: 'edu-inec',
    qualification: 'B.Sc. Business Administration',
    institution: null,
    startYear: null,
    endYear: null,
    notes: 'Qualification as listed in INEC candidate records. Institution and year to be confirmed.',
  },
]

export const fallbackExperience = []

/** Authentic supplied photographs, shown until the gallery is managed in Sanity. */
export const fallbackGallery = localGallery

/**
 * The development areas named in the campaign brief. These are areas of
 * focus only — no proposals are attached until the campaign approves them.
 */
export const fallbackPriorities = [
  ['education', 'Education'],
  ['healthcare', 'Healthcare'],
  ['infrastructure', 'Infrastructure'],
  ['youth', 'Youth development'],
  ['employment', 'Employment'],
  ['entrepreneurship', 'Entrepreneurship'],
  ['agriculture', 'Agriculture'],
  ['community', 'Women & community development'],
].map(([area, title]) => ({
  _id: `priority-${area}`,
  title,
  slug: area,
  area,
  summary: null,
  explanation: null,
  proposals: [],
  beneficiaries: null,
  image: null,
  pending: true,
}))

export const fallbackCampaign = {
  party: 'All Progressives Congress (APC)',
  office: 'Member, Kaduna State House of Assembly',
  constituency: 'Doka/Gabasawa State Constituency',
  state: 'Kaduna State',
  election: '2027 State House of Assembly elections',
  electionDate: null,
  portrait: campaignPortrait,
  introduction: null,
  statements: null,
  seo: null,
}

/* ------------------------------------------------------------------ */
/* Development-only SAMPLE entries                                    */
/* Enabled only with NEXT_PUBLIC_SHOW_SAMPLE_CONTENT=true and only    */
/* when Sanity is not configured. Every entry is labelled as a sample */
/* and uses placeholder wording, so it cannot be mistaken for fact.   */
/* ------------------------------------------------------------------ */

const sampleBody = (what) => [
  {
    _type: 'block',
    _key: 'a',
    style: 'normal',
    markDefs: [],
    children: [{ _type: 'span', _key: 'a1', marks: [], text: `This is placeholder text that shows how a ${what} will look once it is published from the Studio. It is not a real record and must not be published.` }],
  },
  {
    _type: 'block',
    _key: 'b',
    style: 'h2',
    markDefs: [],
    children: [{ _type: 'span', _key: 'b1', marks: [], text: 'Example subheading' }],
  },
  {
    _type: 'block',
    _key: 'c',
    style: 'normal',
    markDefs: [],
    children: [{ _type: 'span', _key: 'c1', marks: [], text: 'Paragraphs, subheadings, quotations, lists and photographs can all be added by the communications team without editing any code.' }],
  },
  {
    _type: 'block',
    _key: 'd',
    style: 'blockquote',
    markDefs: [],
    children: [{ _type: 'span', _key: 'd1', marks: [], text: 'A pull quotation appears like this. [Placeholder — not a real quotation.]' }],
  },
]

export const sampleArticles = [1, 2, 3, 4].map((n) => ({
  _id: `sample-article-${n}`,
  title: `[Sample] News article ${n}`,
  slug: `sample-article-${n}`,
  kind: ['Announcement', 'Press release', 'News', 'Feature'][n - 1],
  publishedAt: `2026-0${n}-15T09:00:00Z`,
  excerpt: 'Placeholder summary used to review the layout. Replace with a published article in the Studio.',
  featured: n === 1,
  coverImage: null,
  categories: [{ title: 'Sample category', slug: 'sample' }],
  body: sampleBody('news article'),
  author: 'Media Office',
  seo: null,
  sample: true,
}))

export const sampleActivities = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((n) => ({
  _id: `sample-activity-${n}`,
  title: `[Sample] Public activity ${n}`,
  slug: `sample-activity-${n}`,
  date: `2026-${String(12 - Math.ceil(n / 2)).padStart(2, '0')}-0${(n % 9) + 1}`,
  location: '[Location to be entered]',
  summary: 'Placeholder description used to review the layout of the activities archive.',
  featured: false,
  coverImage: null,
  body: sampleBody('activity report'),
  gallery: [],
  videoUrl: null,
  seo: null,
  sample: true,
}))

export const sampleSpeeches = [1, 2, 3].map((n) => ({
  _id: `sample-speech-${n}`,
  title: `[Sample] Speech or statement ${n}`,
  slug: `sample-speech-${n}`,
  kind: n === 2 ? 'Statement' : 'Speech',
  date: `2026-0${n + 2}-10`,
  event: '[Event to be entered]',
  location: '[Location to be entered]',
  summary: 'Placeholder summary used to review the speeches archive.',
  transcript: sampleBody('speech transcript'),
  videoUrl: null,
  audioUrl: null,
  seo: null,
  sample: true,
}))
