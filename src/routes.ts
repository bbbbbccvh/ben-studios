import { articles, games, pirateHero, type Language } from './content'
import { translations } from './i18n'

export function localizedPath(language: Language, path = '/') {
  if (language === 'en') return path
  return path === '/' ? '/de/' : '/de' + path
}

export function matchPage(pathname: string) {
  const language: Language = /^\/de(?:\/|$)/.test(pathname) ? 'de' : 'en'
  const path = (language === 'de' ? pathname.slice(3) : pathname).replace(/\/+$/, '') || '/'
  const parts = path.split('/')
  const game = parts.length === 3 && parts[1] === 'games' ? games.find(entry => entry.slug === parts[2]) : undefined
  const article = parts.length === 3 && parts[1] === 'news' ? articles.find(entry => entry.slug === parts[2]) : undefined
  const known = ['/', '/games', '/news', '/about', '/contact', '/privacy', '/imprint'].includes(path) || Boolean(game || article)
  return { language, path: path === '/' ? path : path + '/', game, article, known }
}

const sections = ['/', '/games/', '/news/', '/about/', '/contact/', '/privacy/', '/imprint/']

export const paths = [
  ...sections,
  ...games.map(game => '/games/' + game.slug + '/'),
  ...articles.map(article => '/news/' + article.slug + '/'),
].flatMap(path => [localizedPath('en', path), localizedPath('de', path)])

export function pageMetadata(pathname: string) {
  const route = matchPage(pathname)
  const { language, path, game, article } = route
  const t = translations[language]
  const labels: Record<string, [string, string]> = {
    '/': [t.studioLabel, t.heroText],
    '/games/': [t.ourGames, t.gameLead],
    '/news/': [t.latest, t.newsLead],
    '/about/': [t.about, t.aboutLead],
    '/contact/': [t.contact, t.contactLead],
    '/privacy/': [t.privacy, t.privacyLead],
    '/imprint/': [t.imprint, t.imprintLead],
  }
  const [label, description] = game ? [game.name, game.summary[language]]
    : article ? [article.title[language], article.excerpt[language]]
      : labels[path] ?? [t.notFound, t.notFoundText]
  const studioArtwork = {
    src: 'images/ben-studios-mark.webp',
    width: 560,
    height: 167,
    alt: { en: 'Ben Studios logo', de: 'Ben-Studios-Logo' },
  }
  const image = game ? game.cover ?? studioArtwork : article?.image ?? pirateHero
  return {
    ...route,
    title: path === '/' ? 'Ben Studios · ' + label : label + ' · Ben Studios',
    description,
    image,
    type: article ? 'article' : 'website',
  }
}

export function isRemote(url: string) {
  return /^https?:\/\//i.test(url)
}

export function assetUrl(base: string, url: string) {
  return isRemote(url) ? url : base + url.replace(/^\/+/, '')
}
