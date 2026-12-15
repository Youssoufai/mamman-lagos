import SiteLayout from './(site)/layout'
import NotFound from './(site)/not-found'

export const metadata = { title: 'Page not found', robots: { index: false } }

/** Root 404 for URLs that match no route, rendered inside the site chrome. */
export default function RootNotFound() {
  return (
    <SiteLayout>
      <NotFound />
    </SiteLayout>
  )
}
