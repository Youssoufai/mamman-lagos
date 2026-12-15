import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list'
import { CogIcon } from '@sanity/icons/Cog'
import { HomeIcon } from '@sanity/icons/Home'
import { MenuIcon } from '@sanity/icons/Menu'
import { EnvelopeIcon } from '@sanity/icons/Envelope'
import { UserIcon } from '@sanity/icons/User'
import { BookIcon } from '@sanity/icons/Book'
import { CaseIcon } from '@sanity/icons/Case'
import { TargetIcon } from '@sanity/icons/Target'
import { StarIcon } from '@sanity/icons/Star'
import { DocumentTextIcon } from '@sanity/icons/DocumentText'
import { TagIcon } from '@sanity/icons/Tag'
import { MicrophoneIcon } from '@sanity/icons/Microphone'
import { CalendarIcon } from '@sanity/icons/Calendar'
import { ImageIcon } from '@sanity/icons/Image'
import { InboxIcon } from '@sanity/icons/Inbox'
import { EarthGlobeIcon } from '@sanity/icons/EarthGlobe'
import { DocumentsIcon } from '@sanity/icons/Documents'

const singleton = (S, type, title, icon) =>
  S.listItem().title(title).id(type).icon(icon).child(S.document().schemaType(type).documentId(type).title(title))

/**
 * Studio navigation organised around how the communications team works,
 * rather than around technical document types.
 */
export const structure = (S, context) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Website')
        .icon(EarthGlobeIcon)
        .child(
          S.list()
            .title('Website')
            .items([
              singleton(S, 'homepage', 'Homepage', HomeIcon),
              singleton(S, 'siteSettings', 'Site settings & portrait', CogIcon),
              singleton(S, 'navigation', 'Navigation menus', MenuIcon),
              singleton(S, 'contactDetails', 'Contact details', EnvelopeIcon),
            ]),
        ),
      S.listItem()
        .title('About Mahmood')
        .icon(UserIcon)
        .child(
          S.list()
            .title('About Mahmood')
            .items([
              singleton(S, 'biography', 'Biography', UserIcon),
              orderableDocumentListDeskItem({ type: 'education', title: 'Education', icon: BookIcon, S, context }),
              orderableDocumentListDeskItem({ type: 'experience', title: 'Professional experience', icon: CaseIcon, S, context }),
            ]),
        ),
      orderableDocumentListDeskItem({ type: 'priority', title: 'Vision & priorities', icon: TargetIcon, S, context }),
      singleton(S, 'campaign', 'Campaign 2027', StarIcon),
      S.divider(),
      S.listItem()
        .title('Newsroom')
        .icon(DocumentsIcon)
        .child(
          S.list()
            .title('Newsroom')
            .items([
              S.documentTypeListItem('article').title('News articles').icon(DocumentTextIcon),
              S.documentTypeListItem('speech').title('Speeches & statements').icon(MicrophoneIcon),
              S.documentTypeListItem('category').title('News categories').icon(TagIcon),
            ]),
        ),
      S.documentTypeListItem('activity').title('Public activities').icon(CalendarIcon),
      S.documentTypeListItem('galleryImage').title('Photo & video gallery').icon(ImageIcon),
      S.divider(),
      S.listItem()
        .title('Contact inbox')
        .icon(InboxIcon)
        .child(
          S.list()
            .title('Contact inbox')
            .items([
              S.listItem()
                .title('New messages')
                .child(S.documentList().title('New messages').filter('_type == "contactSubmission" && status == "New"').defaultOrdering([{ field: 'submittedAt', direction: 'desc' }])),
              S.documentTypeListItem('contactSubmission').title('All messages'),
            ]),
        ),
    ])
