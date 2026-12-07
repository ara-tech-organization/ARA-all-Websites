import { SITE } from './site'

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.brand,
    url: SITE.domain,
    logo: `${SITE.domain}/logo.png`,
    sameAs: Object.values(SITE.social),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Thanjavur',
      addressRegion: 'Tamil Nadu',
      addressCountry: 'IN',
    },
  }
}

export function softwareApplicationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE.name,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: SITE.description,
    url: SITE.domain,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
    },
    provider: {
      '@type': 'Organization',
      name: SITE.brand,
    },
  }
}

export function faqSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function howToSchema(name, steps) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.title,
      text: step.body,
    })),
  }
}

export function breadcrumbSchema(path, label) {
  const items = [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE.domain }]
  if (path && path !== '/') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: label,
      item: `${SITE.domain}${path}`,
    })
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items,
  }
}
