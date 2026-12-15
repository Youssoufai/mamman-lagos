import { defineField } from 'sanity'

/**
 * Shared fields that record whether a fact has been checked. Unverified
 * entries are never shown on the public site.
 */
export const verificationFields = [
  defineField({
    name: 'verified',
    title: 'Verified and approved for publication',
    type: 'boolean',
    initialValue: false,
    description: 'Only tick once the fact has been checked against a reliable record and approved by the principal.',
  }),
  defineField({
    name: 'source',
    title: 'Verification source (internal)',
    type: 'string',
    description: 'Where this was confirmed, e.g. "INEC Form EC9", "Certificate on file". Not shown publicly.',
  }),
]
