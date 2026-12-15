import accessibleImage from './objects/accessibleImage'
import seo from './objects/seo'
import navLink from './objects/link'
import socialLink from './objects/socialLink'
import richText from './objects/richText'

import siteSettings from './singletons/siteSettings'
import homepage from './singletons/homepage'
import biography from './singletons/biography'
import campaign from './singletons/campaign'
import contactDetails from './singletons/contactDetails'
import navigation from './singletons/navigation'

import education from './documents/education'
import experience from './documents/experience'
import priority from './documents/priority'
import category from './documents/category'
import article from './documents/article'
import activity from './documents/activity'
import galleryImage from './documents/galleryImage'
import speech from './documents/speech'
import contactSubmission from './documents/contactSubmission'

export const SINGLETONS = ['siteSettings', 'homepage', 'biography', 'campaign', 'contactDetails', 'navigation']

export const schemaTypes = [
  accessibleImage, seo, navLink, socialLink, richText,
  siteSettings, homepage, biography, campaign, contactDetails, navigation,
  education, experience, priority, category, article, activity, galleryImage, speech, contactSubmission,
]
