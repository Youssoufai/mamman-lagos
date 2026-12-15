/**
 * Sanity CLI configuration (used by `npx sanity …` commands such as
 * dataset import, schema validate, cors add and deploy).
 */
import { defineCliConfig } from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  },
  studioHost: process.env.SANITY_STUDIO_HOSTNAME || undefined,
})
