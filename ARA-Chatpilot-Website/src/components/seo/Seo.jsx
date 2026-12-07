import { Helmet } from 'react-helmet-async'
import { SITE } from '../../lib/site'
import { breadcrumbSchema } from '../../lib/schema'

export default function Seo({ title, description, path = '/', breadcrumbLabel, schemas = [] }) {
  const fullTitle = title ? `${title} | ${SITE.name}` : `${SITE.name} — ${SITE.tagline}`
  const desc = description || SITE.description
  const url = `${SITE.domain}${path}`
  const allSchemas = breadcrumbLabel ? [...schemas, breadcrumbSchema(path, breadcrumbLabel)] : schemas

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:image" content={`${SITE.domain}/og-image.png`} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={`${SITE.domain}/og-image.png`} />

      {allSchemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  )
}
