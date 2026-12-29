import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { App } from '../src/App'
import { metadataEntries } from '../src/metadata'
import { assetUrl, localizedPath, pageMetadata, paths } from '../src/routes'

const base = process.env.PAGES_BASE_PATH || '/'
const publicUrl = process.env.SITE_URL ? new URL(process.env.SITE_URL).href.replace(/\/?$/, '/') : undefined
if (publicUrl && new URL(publicUrl).pathname !== base) {
  throw new Error('SITE_URL and PAGES_BASE_PATH must use the same path.')
}
const previewUrl = 'http://localhost:4173' + base
const absolute = (path: string) => assetUrl(publicUrl ?? previewUrl, path)
const template = await readFile('dist/index.html', 'utf8')

function escaped(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}

async function render(route: string, file: string) {
  const meta = pageMetadata(route)
  const path = assetUrl(base, route)
  const body = renderToString(<StaticRouter location={path} basename={base.replace(/\/$/, '') || '/'}>
    <App base={base} />
  </StaticRouter>)
  const head = ['<title>' + escaped(meta.title) + '</title>', ...metadataEntries(meta, publicUrl).map(([tag, attributes]) => {
    const strings = Object.entries(attributes).map(([key, value]) => key + '="' + escaped(value) + '"')
    return '<' + tag + ' data-page-meta ' + strings.join(' ') + '>'
  })].join('\n    ')
  const html = template
    .replace('<html lang="en">', '<html lang="' + meta.language + '"' + (publicUrl ? ' data-public-url="' + escaped(publicUrl) + '"' : '') + '>')
    .replace(/<!--page-head-->[\s\S]*?<!--\/page-head-->/, () => head)
    .replace('<div id="root"></div>', () => '<div id="root" data-route="' + escaped(path) + '">' + body + '</div>')
  await mkdir(join('dist', file, '..'), { recursive: true })
  await writeFile(join('dist', file), html)
}

await Promise.all([
  ...paths.map(route => render(route, join(route.slice(1), 'index.html'))),
  render('/404.html', '404.html'),
])

const sitemap = paths.map(route => {
  const { path } = pageMetadata(route)
  return '  <url><loc>' + escaped(absolute(route)) + '</loc>' + (['en', 'de'] as const).map(language =>
    '<xhtml:link rel="alternate" hreflang="' + language + '" href="' + escaped(absolute(localizedPath(language, path))) + '"/>'
  ).join('') + '</url>'
}).join('\n')

await Promise.all([
  writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n'
    + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
    + sitemap + '\n</urlset>\n'),
  writeFile('dist/robots.txt', 'User-agent: *\nDisallow: ' + (publicUrl ? '' : '/') + '\nSitemap: ' + absolute('/sitemap.xml') + '\n'),
  writeFile('dist/.nojekyll', ''),
])
console.log('Prerendered ' + paths.length + ' pages and the 404 page.')

