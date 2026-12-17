import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site-url'

/** Public routes only. `/explore`, `/review` and `/todo` are omitted on
 *  purpose — see app/robots.ts. `/mixer` is a redirect to `/stems` and must
 *  not be listed: a redirect in a sitemap is a crawl error.
 *  Every new public route needs an entry here. */
const ROUTES: { path: string; priority: number }[] = [
  { path: '',           priority: 1 },
  { path: '/about',     priority: 0.9 },
  { path: '/mixes',     priority: 0.8 },
  { path: '/originals', priority: 0.7 },
  { path: '/stems',     priority: 0.7 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map(r => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: r.priority,
  }))
}
