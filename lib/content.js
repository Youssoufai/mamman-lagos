import 'server-only'
import { cacheLife, cacheTag } from 'next/cache'
import { client } from '@/sanity/lib/client'
import { isSanityConfigured } from '@/sanity/env'
import * as q from './queries'
import * as fb from './fallback'

/**
 * Content access layer.
 *
 * - With Sanity configured, every query is cached with `use cache`, tagged
 *   "sanity", and refreshed by the publish webhook (/api/revalidate) or
 *   hourly at the latest.
 * - Without Sanity, verified fallback content is returned so the site
 *   still renders, with pending sections clearly marked.
 */

export const SANITY_TAG = 'sanity'

const showSamples = !isSanityConfigured && process.env.NEXT_PUBLIC_SHOW_SAMPLE_CONTENT === 'true'

async function fetchSanity(query, params = {}) {
  'use cache'
  cacheLife('hours')
  cacheTag(SANITY_TAG)
  return client.fetch(query, params)
}

async function load(query, fallback, params) {
  if (!isSanityConfigured) return fallback
  const data = await fetchSanity(query, params)
  return data ?? null
}

/** Merge a singleton with its fallback so verified defaults are never lost. */
function withDefaults(data, defaults) {
  if (!data) return defaults
  const out = { ...defaults }
  for (const [key, value] of Object.entries(data)) {
    if (value !== null && value !== undefined && value !== '') out[key] = value
  }
  return out
}

export async function getSiteSettings() {
  return withDefaults(await load(q.siteSettingsQuery, null), fb.fallbackSiteSettings)
}

export async function getNavigation() {
  return (await load(q.navigationQuery, null)) || fb.fallbackNavigation
}

export async function getContactDetails() {
  return withDefaults(await load(q.contactDetailsQuery, null), fb.fallbackContactDetails)
}

export async function getHomepage() {
  return withDefaults(await load(q.homepageQuery, null), fb.fallbackHomepage)
}

export async function getBiography() {
  return withDefaults(await load(q.biographyQuery, null), fb.fallbackBiography)
}

export async function getEducation() {
  const data = await load(q.educationQuery, fb.fallbackEducation)
  return data?.length ? data : fb.fallbackEducation
}

export async function getExperience() {
  return (await load(q.experienceQuery, fb.fallbackExperience)) || []
}

export async function getPriorities() {
  const data = await load(q.prioritiesQuery, fb.fallbackPriorities)
  return data?.length ? data : fb.fallbackPriorities
}

export async function getCampaign() {
  return withDefaults(await load(q.campaignQuery, null), fb.fallbackCampaign)
}

export async function getArticles() {
  return (await load(q.articlesQuery, showSamples ? fb.sampleArticles : [])) || []
}

export async function getArticle(slug) {
  if (!isSanityConfigured) return showSamples ? fb.sampleArticles.find((a) => a.slug === slug) || null : null
  return fetchSanity(q.articleQuery, { slug })
}

export async function getCategories() {
  return (await load(q.categoriesQuery, [])) || []
}

export async function getActivities() {
  return (await load(q.activitiesQuery, showSamples ? fb.sampleActivities : [])) || []
}

export async function getActivity(slug) {
  if (!isSanityConfigured) return showSamples ? fb.sampleActivities.find((a) => a.slug === slug) || null : null
  return fetchSanity(q.activityQuery, { slug })
}

export async function getGallery() {
  const data = await load(q.galleryQuery, fb.fallbackGallery)
  return data?.length ? data : fb.fallbackGallery
}

export async function getSpeeches() {
  return (await load(q.speechesQuery, showSamples ? fb.sampleSpeeches : [])) || []
}

export async function getSpeech(slug) {
  if (!isSanityConfigured) return showSamples ? fb.sampleSpeeches.find((s) => s.slug === slug) || null : null
  return fetchSanity(q.speechQuery, { slug })
}

/** Slugs for generateStaticParams. Cache Components needs at least one entry. */
export async function getSlugs(type) {
  let slugs = []
  if (isSanityConfigured) slugs = (await fetchSanity(q.slugsQuery, { type })) || []
  else if (showSamples) {
    const source = { article: fb.sampleArticles, activity: fb.sampleActivities, speech: fb.sampleSpeeches }[type] || []
    slugs = source.map((d) => d.slug)
  }
  return slugs.length ? slugs : ['__placeholder__']
}

export async function getSitemapEntries() {
  if (!isSanityConfigured) return { articles: [], activities: [], speeches: [] }
  return fetchSanity(q.sitemapQuery)
}
