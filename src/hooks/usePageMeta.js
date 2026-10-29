import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { seoConfig, siteConfig } from '../data/siteConfig'

function upsertMeta({ attr, key, content }) {
  if (!content) return
  let el = document.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

function upsertLink(rel, href) {
  let el = document.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.rel = rel
    document.head.appendChild(el)
  }
  el.href = href
}

function upsertJsonLd(id, data) {
  let el = document.getElementById(id)
  if (!el) {
    el = document.createElement('script')
    el.type = 'application/ld+json'
    el.id = id
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}

function resolveUrl(path) {
  if (!path) return `${seoConfig.siteUrl}${seoConfig.defaultOgImage}`
  if (path.startsWith('http')) return path
  return `${seoConfig.siteUrl}${path.startsWith('/') ? path : `/${path}`}`
}

export default function usePageMeta({
  title,
  description,
  image,
  keywords,
  type = 'website',
  noIndex = false,
} = {}) {
  const location = useLocation()

  useEffect(() => {
    const pageTitle = title
      ? `${title} | ${seoConfig.siteName}`
      : seoConfig.defaultTitle
    const pageDesc = description || seoConfig.defaultDescription
    const pageUrl = `${seoConfig.siteUrl}${location.pathname === '/' ? '' : location.pathname}`
    const pageImage = resolveUrl(image)
    const pageKeywords = keywords || seoConfig.defaultKeywords

    document.title = pageTitle
    document.documentElement.lang = seoConfig.locale

    upsertMeta({ attr: 'name', key: 'description', content: pageDesc })
    upsertMeta({ attr: 'name', key: 'keywords', content: pageKeywords })
    upsertMeta({ attr: 'http-equiv', key: 'content-language', content: seoConfig.locale })
    upsertMeta({ attr: 'name', key: 'author', content: seoConfig.siteName })
    upsertMeta({ attr: 'name', key: 'geo.region', content: seoConfig.region })
    upsertMeta({ attr: 'name', key: 'geo.placename', content: 'Tenkasi, Tamil Nadu' })
    upsertMeta({ attr: 'name', key: 'theme-color', content: seoConfig.themeColor })
    upsertMeta({
      attr: 'name',
      key: 'robots',
      content: noIndex ? 'noindex, nofollow' : 'index, follow',
    })

    upsertMeta({ attr: 'property', key: 'og:type', content: type })
    upsertMeta({ attr: 'property', key: 'og:site_name', content: seoConfig.siteName })
    upsertMeta({ attr: 'property', key: 'og:title', content: pageTitle })
    upsertMeta({ attr: 'property', key: 'og:description', content: pageDesc })
    upsertMeta({ attr: 'property', key: 'og:url', content: pageUrl })
    upsertMeta({ attr: 'property', key: 'og:image', content: pageImage })
    upsertMeta({ attr: 'property', key: 'og:locale', content: seoConfig.locale })
    upsertMeta({ attr: 'property', key: 'og:image:alt', content: pageTitle })

    upsertMeta({ attr: 'name', key: 'twitter:card', content: 'summary_large_image' })
    upsertMeta({ attr: 'name', key: 'twitter:site', content: seoConfig.twitterHandle })
    upsertMeta({ attr: 'name', key: 'twitter:title', content: pageTitle })
    upsertMeta({ attr: 'name', key: 'twitter:description', content: pageDesc })
    upsertMeta({ attr: 'name', key: 'twitter:image', content: pageImage })

    upsertLink('canonical', pageUrl)

    upsertJsonLd('site-jsonld', {
      '@context': 'https://schema.org',
      '@type': 'HomeAndConstructionBusiness',
      name: seoConfig.siteName,
      description: seoConfig.defaultDescription,
      url: seoConfig.siteUrl,
      image: resolveUrl(seoConfig.defaultOgImage),
      telephone: siteConfig.phone,
      email: siteConfig.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: siteConfig.address,
        addressLocality: 'Tenkasi',
        addressRegion: 'Tamil Nadu',
        postalCode: '627811',
        addressCountry: 'IN',
      },
      areaServed: ['Tenkasi', 'Tamil Nadu', 'South India'],
      priceRange: '₹₹₹',
      sameAs: Object.values(siteConfig.social),
    })
  }, [title, description, image, keywords, type, noIndex, location.pathname])
}
