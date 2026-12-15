# Mahmood Mamman Lagos — Official Website

Official personal and campaign website for **Mahmood Mamman Lagos**, All Progressives Congress (APC) candidate for the Doka/Gabasawa State Constituency, Kaduna State, in the 2027 State House of Assembly elections.

The site is built to outlast the election: the campaign is one section (`/campaign`), not the whole identity.

- **Public site:** Next.js 16 (App Router, JavaScript/JSX only), Tailwind CSS 4
- **Content management:** Sanity Studio, embedded at `/studio`
- **Hosting:** Vercel

---

## 1. Pages

| Route | Purpose |
| --- | --- |
| `/` | Homepage: hero, introduction, about, vision, activities, news, gallery, contact |
| `/about` | Full biography, education, professional experience, public involvement, verified achievements |
| `/vision` | Development priorities (editable and re-orderable in Sanity) |
| `/activities`, `/activities/[slug]` | Activity archive with pagination; detail pages with photo gallery and optional video |
| `/news`, `/news/[slug]` | Newsroom with featured article, categories, related articles and share links |
| `/speeches`, `/speeches/[slug]` | Speech and statement archive with transcripts, video/audio links |
| `/gallery` | Editorial photo grid with categories, captions and an accessible lightbox (keyboard + swipe) |
| `/campaign` | Candidate information, party, constituency, published statements, approved priorities |
| `/contact` | Official contact details, social links and contact form |
| `/privacy` | Privacy policy (legal details marked for confirmation) |
| `/studio` | Sanity Studio (sign-in required) |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image` | Generated SEO files |

## 2. Project structure

```
app/
  (site)/            public pages (shared header/footer layout)
  studio/            Sanity Studio mount
  api/revalidate/    Sanity publish webhook → cache refresh
  sitemap.js robots.js opengraph-image.jsx icon.svg
components/
  layout/ navigation/ homepage/ content/ gallery/ forms/ shared/
lib/
  content.js         all data access (cached, with verified fallbacks)
  queries.js         GROQ queries
  fallback.js        the ONLY hard-coded biographical facts (see §7)
  seo.js site.js contact-schema.js rate-limit.js paginate.js
sanity/
  schemas/           singletons, documents and shared objects
  structure.js       Studio sidebar layout
  lib/               read client, server-only write client, image URLs
public/images/       local image slots (see §6)
sanity.config.js     Studio configuration
sanity.cli.js        Sanity CLI configuration
```

## 3. Local development

Requires Node.js 20.9 or later.

```bash
npm install
cp .env.example .env.local   # then fill in the values (see §4)
npm run dev                  # http://localhost:3000 — Studio at /studio
npm run build && npm start   # production build locally
npm run lint
```

The site runs without Sanity. In that case it shows only the verified facts in `lib/fallback.js` and marks every other section "awaiting verification". To preview the templates with clearly labelled **SAMPLE** entries, set `NEXT_PUBLIC_SHOW_SAMPLE_CONTENT=true` (development only; ignored once Sanity is connected).

## 4. Environment variables

| Variable | Required | Exposed to browser | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes (production) | Yes | Canonical domain, e.g. `https://www.example.ng`. Used for canonical URLs, Open Graph, sitemap, structured data |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Yes | Yes (public identifier) | Sanity project |
| `NEXT_PUBLIC_SANITY_DATASET` | Yes | Yes | Usually `production` |
| `SANITY_API_TOKEN` | Yes, for the contact form | **No** | Editor token used server-side only to save contact messages |
| `SANITY_REVALIDATE_SECRET` | Recommended | **No** | Verifies the publish webhook |
| `SANITY_STUDIO_URL` | Optional | No | Only if the Studio is hosted elsewhere |
| `NEXT_PUBLIC_SHOW_SAMPLE_CONTENT` | No | Yes | Development template preview only |

`SANITY_API_TOKEN` is imported only in `sanity/lib/write-client.js`, which is marked `server-only`. A build fails if client code tries to import it.

## 5. Deployment

### 5.1 Sanity project (one time)

1. Create a project at <https://www.sanity.io/manage> and note the **Project ID**. Create the `production` dataset (public read is fine: only published documents are public, and contact messages are never queried by the site).
2. **API → CORS origins:** add `http://localhost:3000` and the production domain (e.g. `https://www.example.ng`), both **with credentials allowed**. Add the `*.vercel.app` preview URL if you use previews.
3. **API → Tokens:** create a token with the **Editor** role, named e.g. `website-contact-form`. Use it as `SANITY_API_TOKEN`.
4. **Members:** invite staff. Suggested roles:
   - Communications officer: **Editor** (create, edit, publish)
   - Contributors: **Contributor** (drafts only, on paid plans)
   - Technical lead: **Administrator** (also sees the GROQ "Vision" tool)
5. **API → Webhooks:** create a webhook:
   - URL: `https://<domain>/api/revalidate`
   - Trigger on: Create, Update, Delete; Filter: leave empty
   - Projection: `{_type}`
   - Secret: the same value as `SANITY_REVALIDATE_SECRET` (`openssl rand -hex 32`)
   - Without the webhook, published changes still appear within about one hour.

### 5.2 Vercel

1. Push this folder to a Git repository and import it in Vercel (framework: Next.js; no build overrides needed).
2. Add the environment variables from §4 for Production (and Preview if used).
3. Deploy, then attach the custom domain and update `NEXT_PUBLIC_SITE_URL` and the Sanity CORS list to match.
4. Open `https://<domain>/studio`, sign in, and fill in **Website → Site settings** first.

### 5.3 After the first deploy

- Submit `https://<domain>/sitemap.xml` in Google Search Console.
- Send a test message through `/contact` and confirm it appears in **Studio → Contact inbox**.
- Publish a test article and confirm it appears on `/news` within seconds (webhook) or an hour (fallback).

## 6. Images

**Personal and documented-activity images must be authentic photographs.** The site never shows a generated or stock image as Mahmood or as an event he attended.

- **Portraits, activity, gallery and news photos** are uploaded in Sanity, with required alt text and an optional hotspot that controls responsive cropping. Sanity's CDN serves AVIF/WebP at the right size.
- **Hero portrait:** *Homepage → Hero image*, otherwise *Site settings → Portrait*. Use a high-resolution vertical (4:5) photograph.
- **Priority images** (`/vision`) are set per priority in Sanity. These may be illustrative, non-personal photographs (e.g. a classroom, clinic or farm). Add a caption such as "Illustrative image" when the photo does not show a real project.
- **Until an image is supplied** the site renders a typographic panel (`components/shared/ArtPanel.jsx`) labelled "to be supplied". It never imitates a person or place.
- **Supplied photographs (December 2026):** 17 authentic photos are bundled so the site is complete before Sanity is filled. The originals are kept unchanged and unserved in `assets/source-photos/`. Optimised copies (EXIF/location data stripped, max 1600 px, pre-cropped where needed) live in `public/images/{portraits,gallery,og}`, described in `lib/photos.js`. They are used as the hero (4:5 crop), About portrait, Campaign portrait, About feature band and biography strip, in 15 gallery entries and the social sharing card. Two near-duplicates were left out.
- Their captions describe only what is visible (e.g. "With supporters at a rally"). **No dates, places or event names were supplied, so none are shown.** Add them when re-uploading the photos to Sanity.
- **Sanity always wins:** once an editor uploads a portrait, hero image, biography photos or any gallery image, the bundled photo for that slot stops being used. To retire them entirely, delete `lib/photos.js` imports from `lib/fallback.js`.

## 7. Content integrity and readiness checklist

`lib/fallback.js` contains **only** facts supplied in the project brief. Everything else is left empty and shown as pending until an editor adds verified content in Sanity. Fact-bearing entries carry a *Verified and approved for publication* checkbox and an internal *Verification source* field. Unverified entries are never shown on the public site.

Verify each fact against an authoritative source (e.g. INEC candidate list, party nomination letter) before publication.

**Facts already in the site, still to be confirmed**
- [ ] Public name: Mahmood Mamman Lagos
- [ ] Party: All Progressives Congress (APC)
- [ ] Constituency: Doka/Gabasawa State Constituency, Kaduna State
- [ ] Office sought: Member, Kaduna State House of Assembly, 2027 elections
- [ ] Qualification per INEC records: B.Sc. Business Administration

**Content to supply (Sanity)**
- [ ] Confirm written permission to publish the 17 supplied photographs, and the photographer credit
- [ ] Dates, places and event names for the supplied photographs (needed before they can become documented *Activities*)
- [ ] Ideally, a higher-resolution formal portrait (the supplied ones are WhatsApp-compressed, 615–1600 px)
- [ ] Short biography (homepage) and full biography: personal background, professional journey, public involvement
- [ ] Education: institution, years (only what can be verified)
- [ ] Professional experience entries
- [ ] Verified achievements (with sources)
- [ ] Approved development priorities: explanation, specific published proposals, intended beneficiaries
- [ ] Campaign introduction, published statements, election date (once INEC confirms)
- [ ] Activities: date, location, description, photographs
- [ ] News articles, press releases, speeches (with transcripts)
- [ ] Gallery photographs with captions, categories and alt text
- [ ] Official email, phone, office address, office hours, social media links
- [ ] Privacy policy legal details: data controller name and address, contact for data requests, retention period. Have it reviewed against the Nigeria Data Protection Act 2023
- [ ] Domain name

Do not publish slogans, quotations, endorsements, statistics or testimonials unless they are approved and sourced.

## 8. Contact form

- Server action (`app/(site)/contact/actions.js`), Zod validation on the server, accessible inline errors, and a no-JavaScript fallback.
- Spam defences: hidden honeypot field, minimum fill time, per-IP rate limit (5 messages per 10 minutes, in-memory per instance).
- Messages are saved to **Studio → Contact inbox** (New / In progress / Replied / Closed). Visitors are never subscribed to anything. Updates are an explicit, unticked opt-in that is stored with the message.
- Optional hardening for a high-profile launch: add Vercel BotID or Cloudflare Turnstile, and/or an email notification (e.g. Resend) when a message arrives.

## 9. Quality assurance status

Verified on 14 December 2026 without Sanity credentials (fallback content):

- `npm run lint`: no errors
- `npm run build`: succeeds (24 routes; pages prerendered, with partial prerendering for archives)
- `npx sanity schema validate`: 0 errors, 0 warnings
- Production server: every route returns 200; unknown slugs render the not-found page with `noindex`
- Supplied photographs render on `/`, `/about`, `/campaign` and `/gallery` through the Next.js image optimiser (AVIF/WebP, blur placeholders); `/opengraph-image` renders the portrait card

**Not yet verified (needs credentials or a real browser):**
- Studio sign-in, publishing, image upload and webhook revalidation (needs a Sanity project)
- Contact form delivery (needs `SANITY_API_TOKEN`). Until it is set, the form shows a clear "not yet connected" error rather than pretending to succeed
- Visual checks with real biography text (headless Chrome screenshots of `/`, `/about`, `/gallery`, `/campaign` and the header at 360–1440 px were checked with the supplied photos; the full navigation shows from 1280 px, the menu button below that)
- Vercel deployment and the custom domain

**Known behaviour:** with Cache Components, an unknown slug that was not prerendered (e.g. `/news/typo`) shows the not-found page with HTTP 200 plus `<meta name="robots" content="noindex">`. Next.js documents this streaming behaviour, and search engines will not index those pages. Published slugs are prerendered and unaffected.
