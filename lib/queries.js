import { defineQuery } from 'next-sanity'

// Image projection: keep the asset URL beside metadata so next-sanity/image
// can build URLs and use the low-quality placeholder.
const IMG = `{..., asset->{_id, url, metadata{lqip, dimensions{width, height, aspectRatio}}}}`
const SEO = `seo{metaTitle, metaDescription, noIndex, ogImage${IMG}}`

const PUBLISHED = `defined(slug.current) && !(_id in path("drafts.**"))`

export const siteSettingsQuery = defineQuery(`*[_id == "siteSettings"][0]{
  name, shortDescription, portrait${IMG}, secondaryPortrait${IMG}, ${SEO}
}`)

export const navigationQuery = defineQuery(`*[_id == "navigation"][0]{ mainLinks[]{label, href}, footerLinks[]{label, href} }`)

export const contactDetailsQuery = defineQuery(`*[_id == "contactDetails"][0]{
  email, phone, officeAddress, officeHours, socialLinks[]{platform, url, handle}, enquiryCategories
}`)

export const homepageQuery = defineQuery(`*[_id == "homepage"][0]{
  heroIntroduction, heroImage${IMG}, introduction, ${SEO},
  "featuredArticles": featuredArticles[]->[publishedAt <= now()]{_id, title, "slug": slug.current, kind, publishedAt, excerpt, coverImage${IMG}},
  "featuredActivities": featuredActivities[]->{_id, title, "slug": slug.current, date, location, summary, coverImage${IMG}}
}`)

export const biographyQuery = defineQuery(`*[_id == "biography"][0]{
  summary, personalBackground, professionalJourney, publicInvolvement,
  "achievements": achievements[verified == true]{title, year, description},
  photographs[]${IMG}, ${SEO}
}`)

export const educationQuery = defineQuery(`*[_type == "education" && verified == true] | order(orderRank){
  _id, qualification, institution, startYear, endYear, notes
}`)

export const experienceQuery = defineQuery(`*[_type == "experience" && verified == true] | order(orderRank){
  _id, role, organisation, kind, startYear, endYear, description
}`)

export const prioritiesQuery = defineQuery(`*[_type == "priority" && approved == true && ${PUBLISHED}] | order(orderRank){
  _id, title, "slug": slug.current, area, summary, explanation, proposals, beneficiaries, image${IMG}
}`)

export const campaignQuery = defineQuery(`*[_id == "campaign"][0]{
  party, office, constituency, state, election, electionDate, introduction, statements, portrait${IMG}, ${SEO}
}`)

const ARTICLE_CARD = `_id, title, "slug": slug.current, kind, publishedAt, excerpt, featured, coverImage${IMG}, "categories": categories[]->{title, "slug": slug.current}`

export const articlesQuery = defineQuery(`*[_type == "article" && ${PUBLISHED} && publishedAt <= now()] | order(publishedAt desc){ ${ARTICLE_CARD} }`)

export const articleQuery = defineQuery(`*[_type == "article" && slug.current == $slug && publishedAt <= now()][0]{
  ${ARTICLE_CARD}, body, author, ${SEO}
}`)

export const categoriesQuery = defineQuery(`*[_type == "category" && count(*[_type == "article" && references(^._id)]) > 0] | order(title asc){ title, "slug": slug.current }`)

const ACTIVITY_CARD = `_id, title, "slug": slug.current, date, location, summary, featured, coverImage${IMG}`

export const activitiesQuery = defineQuery(`*[_type == "activity" && ${PUBLISHED}] | order(date desc){ ${ACTIVITY_CARD} }`)

export const activityQuery = defineQuery(`*[_type == "activity" && slug.current == $slug][0]{
  ${ACTIVITY_CARD}, body, gallery[]${IMG}, videoUrl, ${SEO}
}`)

export const galleryQuery = defineQuery(`*[_type == "galleryImage" && defined(image.asset) && publishedAt <= now()] | order(coalesce(date, publishedAt) desc){
  _id, category, date, location, videoUrl, featured, image${IMG}
}`)

const SPEECH_CARD = `_id, title, "slug": slug.current, kind, date, event, location, summary`

export const speechesQuery = defineQuery(`*[_type == "speech" && ${PUBLISHED}] | order(date desc){ ${SPEECH_CARD} }`)

export const speechQuery = defineQuery(`*[_type == "speech" && slug.current == $slug][0]{
  ${SPEECH_CARD}, transcript, videoUrl, audioUrl, ${SEO}
}`)

export const slugsQuery = defineQuery(`*[_type == $type && defined(slug.current)].slug.current`)

export const sitemapQuery = defineQuery(`{
  "articles": *[_type == "article" && ${PUBLISHED} && publishedAt <= now() && seo.noIndex != true]{ "slug": slug.current, "updated": _updatedAt },
  "activities": *[_type == "activity" && ${PUBLISHED} && seo.noIndex != true]{ "slug": slug.current, "updated": _updatedAt },
  "speeches": *[_type == "speech" && ${PUBLISHED} && seo.noIndex != true]{ "slug": slug.current, "updated": _updatedAt }
}`)
