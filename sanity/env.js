export const apiVersion = '2025-10-01'

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || ''
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

/** True once a Sanity project has been connected through environment variables. */
export const isSanityConfigured = /^[a-z0-9-]+$/.test(projectId)

export const studioBasePath = '/studio'
