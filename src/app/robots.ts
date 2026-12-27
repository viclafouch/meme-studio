import type { MetadataRoute } from 'next'
import { baseURL } from '@shared/constants/env'

const robots = (): MetadataRoute.Robots => {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${baseURL}/sitemap.xml`
  }
}

export default robots
