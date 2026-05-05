import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://webworks-co.dev' // Replace with actual domain
  
  const routes = [
    '',
    '/about',
    '/service',
    '/web',
    '/mobile',
    '/desktop',
    '/logiciel',
    '/team',
    '/booking',
    '/contact',
  ]

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: route === '' ? 1 : 0.8,
  }))
}
