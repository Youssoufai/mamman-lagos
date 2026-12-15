'use client'

/**
 * Sanity Studio configuration, mounted at /studio.
 * Editors sign in with their Sanity account; access is managed at
 * https://www.sanity.io/manage → project → Members.
 */
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { apiVersion, dataset, projectId, studioBasePath } from './sanity/env'
import { schemaTypes, SINGLETONS } from './sanity/schemas'
import { structure } from './sanity/structure'

const singletonActions = new Set(['publish', 'discardChanges', 'restore'])

export default defineConfig({
  name: 'mahmood-mamman-lagos',
  title: 'Mahmood Mamman Lagos — Content',
  basePath: studioBasePath,
  projectId: projectId || 'unconfigured',
  dataset,
  schema: {
    types: schemaTypes,
    // Singletons cannot be created from the "New document" menu.
    templates: (templates) => templates.filter(({ schemaType }) => !SINGLETONS.includes(schemaType) && schemaType !== 'contactSubmission'),
  },
  document: {
    // Singletons can only be published or reverted, never duplicated or deleted.
    actions: (input, { schemaType }) =>
      SINGLETONS.includes(schemaType) ? input.filter(({ action }) => action && singletonActions.has(action)) : input,
  },
  plugins: [
    structureTool({ structure }),
    // GROQ query playground — only visible to administrators.
    visionTool({ defaultApiVersion: apiVersion }),
  ],
  tools: (prev, { currentUser }) => {
    const isAdmin = currentUser?.roles?.some((role) => role.name === 'administrator')
    return isAdmin ? prev : prev.filter((tool) => tool.name !== 'vision')
  },
})
