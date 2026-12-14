import type { MetadataRoute } from 'next'
import { hackathonPaths } from '@/lib/hackathon-locale'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://ealrobotik.com',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1
    },
    ...Object.values(hackathonPaths).map(path => ({ url: `https://ealrobotik.com${path}` }))
  ]
}
