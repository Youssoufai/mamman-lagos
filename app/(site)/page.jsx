import {
  getActivities,
  getArticles,
  getBiography,
  getCampaign,
  getContactDetails,
  getEducation,
  getExperience,
  getGallery,
  getHomepage,
  getPriorities,
  getSiteSettings,
  getSpeeches,
} from '@/lib/content'
import { buildMetadata, personJsonLd } from '@/lib/seo'
import { PERSON_NAME, SITE_URL } from '@/lib/site'
import JsonLd from '@/components/shared/JsonLd'
import Hero from '@/components/homepage/Hero'
import FactStrip from '@/components/homepage/FactStrip'
import IntroSection from '@/components/homepage/IntroSection'
import AboutSection from '@/components/homepage/AboutSection'
import VisionSection from '@/components/homepage/VisionSection'
import ActivitiesSection from '@/components/homepage/ActivitiesSection'
import NewsSection from '@/components/homepage/NewsSection'
import GallerySection from '@/components/homepage/GallerySection'
import ContactSection from '@/components/homepage/ContactSection'

export async function generateMetadata() {
  const [homepage, settings] = await Promise.all([getHomepage(), getSiteSettings()])
  const meta = buildMetadata({
    description: settings.shortDescription,
    path: '/',
    seo: homepage.seo || settings.seo,
    image: settings.portrait,
  })
  return { ...meta, title: { absolute: homepage.seo?.metaTitle || `${PERSON_NAME} — Official Website` } }
}

export default async function HomePage() {
  const [settings, homepage, biography, education, experience, priorities, activities, articles, speeches, gallery, campaign, contact] =
    await Promise.all([
      getSiteSettings(),
      getHomepage(),
      getBiography(),
      getEducation(),
      getExperience(),
      getPriorities(),
      getActivities(),
      getArticles(),
      getSpeeches(),
      getGallery(),
      getCampaign(),
      getContactDetails(),
    ])

  const featuredArticles = homepage.featuredArticles?.length ? homepage.featuredArticles : articles.slice(0, 4)
  const featuredActivities = homepage.featuredActivities?.length ? homepage.featuredActivities : activities.slice(0, 3)

  return (
    <>
      <JsonLd
        data={[
          personJsonLd(settings, campaign),
          { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: PERSON_NAME, about: { '@id': `${SITE_URL}/#person` }, inLanguage: 'en-NG' },
        ]}
      />
      <Hero settings={settings} homepage={homepage} campaign={campaign} />
      <FactStrip campaign={campaign} />
      <IntroSection homepage={homepage} biography={biography} />
      <AboutSection biography={biography} education={education} experience={experience} />
      <VisionSection priorities={priorities} />
      <ActivitiesSection activities={featuredActivities} />
      <NewsSection articles={featuredArticles} speeches={speeches} />
      <GallerySection items={gallery} />
      <ContactSection contact={contact} />
    </>
  )
}
