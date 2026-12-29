import { assetUrl, localizedPath, pageMetadata } from './routes'

type MetadataEntry = [tag: 'meta' | 'link', attributes: Record<string, string>]

const shareArtwork = {
  src: 'images/ben-studios-share.png',
  width: '1536',
  height: '1024',
  alt: { en: 'Ben Studios logo', de: 'Ben-Studios-Logo' },
}

export function metadataEntries(meta: ReturnType<typeof pageMetadata>, publicUrl?: string): MetadataEntry[] {
  const tags: MetadataEntry[] = [
    ['meta', { name: 'description', content: meta.description }],
    ['meta', { property: 'og:site_name', content: 'Ben Studios' }],
    ['meta', { property: 'og:title', content: meta.title }],
    ['meta', { property: 'og:description', content: meta.description }],
    ['meta', { property: 'og:type', content: meta.type }],
    ['meta', { property: 'og:locale', content: meta.language === 'de' ? 'de_DE' : 'en_US' }],
    ['meta', { property: 'og:locale:alternate', content: meta.language === 'de' ? 'en_US' : 'de_DE' }],
  ]
  if (!meta.known || !publicUrl) tags.push(['meta', { name: 'robots', content: 'noindex, follow' }])
  if (!meta.known || !publicUrl) return tags

  const absolute = (path: string) => assetUrl(publicUrl, path)
  const url = absolute(localizedPath(meta.language, meta.path))
  const image = absolute(shareArtwork.src)
  const imageAlt = shareArtwork.alt[meta.language]
  tags.push(
    ['link', { rel: 'canonical', href: url }],
    ['link', { rel: 'alternate', hreflang: 'en', href: absolute(meta.path) }],
    ['link', { rel: 'alternate', hreflang: 'de', href: absolute(localizedPath('de', meta.path)) }],
    ['link', { rel: 'alternate', hreflang: 'x-default', href: absolute(meta.path) }],
    ['meta', { property: 'og:url', content: url }],
    ['meta', { property: 'og:image', content: image }],
    ['meta', { property: 'og:image:type', content: 'image/png' }],
    ['meta', { property: 'og:image:width', content: shareArtwork.width }],
    ['meta', { property: 'og:image:height', content: shareArtwork.height }],
    ['meta', { property: 'og:image:alt', content: imageAlt }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: image }],
    ['meta', { name: 'twitter:image:alt', content: imageAlt }],
  )
  if (meta.article?.date) tags.push(['meta', { property: 'article:published_time', content: meta.article.date }])
  return tags
}

