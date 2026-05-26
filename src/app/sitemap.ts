import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://webworks-co.dev'
  
  const routes = [
    '',
    '/about',
    '/service',
    '/web',
    '/mobile',
    '/desktop',
    '/cybersecurity',
    '/team',
    '/booking',
    '/contact',
  ]

  const teamSlugs = [
    'jacob-wilson',
    'komivi-agbeviade',
    'mathieu-akakpo-djakpata'
  ]

  const sitemapEntries: MetadataRoute.Sitemap = []

  // Add general routes
  routes.forEach((route) => {
    // French entry
    sitemapEntries.push({
      url: `${baseUrl}/fr${route}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: route === '' ? 1.0 : 0.8,
      alternates: {
        languages: {
          fr: `${baseUrl}/fr${route}`,
          en: `${baseUrl}/en${route}`,
        },
      },
    })

    // English entry
    sitemapEntries.push({
      url: `${baseUrl}/en${route}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: route === '' ? 1.0 : 0.8,
      alternates: {
        languages: {
          fr: `${baseUrl}/fr${route}`,
          en: `${baseUrl}/en${route}`,
        },
      },
    })
  })

  // Add dynamic team member profiles
  teamSlugs.forEach((slug) => {
    // French profile entry
    sitemapEntries.push({
      url: `${baseUrl}/fr/team/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
      alternates: {
        languages: {
          fr: `${baseUrl}/fr/team/${slug}`,
          en: `${baseUrl}/en/team/${slug}`,
        },
      },
    })

    // English profile entry
    sitemapEntries.push({
      url: `${baseUrl}/en/team/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
      alternates: {
        languages: {
          fr: `${baseUrl}/fr/team/${slug}`,
          en: `${baseUrl}/en/team/${slug}`,
        },
      },
    })
  })

  return sitemapEntries
}
