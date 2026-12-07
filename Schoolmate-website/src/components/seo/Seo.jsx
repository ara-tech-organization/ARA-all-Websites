import { useEffect } from 'react'

const SITE_URL = 'https://www.araschoolmate.com'

function setMetaTag(attr, key, content) {
  if (!content) return
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonicalLink(href) {
  if (!href) return
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * Sets document title and head meta tags (description, keywords, canonical,
 * Open Graph, Twitter Card) for the current route. Renders nothing.
 */
function Seo({
  title,
  description,
  keywords,
  path,
  ogTitle,
  ogDescription,
  twitterTitle,
  twitterDescription,
}) {
  useEffect(() => {
    const canonicalUrl = `${SITE_URL}${path}`

    if (title) document.title = title
    setMetaTag('name', 'description', description)
    setMetaTag('name', 'keywords', keywords)
    setCanonicalLink(canonicalUrl)

    setMetaTag('property', 'og:type', 'website')
    setMetaTag('property', 'og:url', canonicalUrl)
    setMetaTag('property', 'og:title', ogTitle || title)
    setMetaTag('property', 'og:description', ogDescription || description)

    setMetaTag('name', 'twitter:card', 'summary_large_image')
    setMetaTag('name', 'twitter:title', twitterTitle || title)
    setMetaTag('name', 'twitter:description', twitterDescription || description)
  }, [title, description, keywords, path, ogTitle, ogDescription, twitterTitle, twitterDescription])

  return null
}

export default Seo
