import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { domAnimation, LazyMotion, m, MotionConfig, useReducedMotion } from 'framer-motion'
import { About, ArticlePage, Contact, GamePage, Games, Home, Legal, News, NotFound } from './pages'
import { pageMetadata } from './routes'
import { Footer, Header, SiteContext } from './ui'
import { metadataEntries } from './metadata'

export function App({ base }: { base: string }) {
  const location = useLocation()
  const meta = pageMetadata(location.pathname)
  const previous = useRef(location.pathname)
  const main = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const changed = previous.current !== location.pathname

  useEffect(() => {
    document.title = meta.title
    document.documentElement.lang = meta.language
    document.head.querySelectorAll('[data-page-meta]').forEach(node => node.remove())
    const publicUrl = document.documentElement.dataset.publicUrl
    for (const [tag, attrs] of metadataEntries(meta, publicUrl)) {
      const element = document.createElement(tag)
      element.setAttribute('data-page-meta', '')
      for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value)
      document.head.append(element)
    }
  }, [location.pathname])

  useEffect(() => {
    const navigated = previous.current !== location.pathname
    previous.current = location.pathname
    if (location.hash) {
      const element = document.getElementById(location.hash.slice(1))
      if (element) {
        element.scrollIntoView({ behavior: 'instant' })
        if (navigated) {
          const focusTarget = element.querySelector<HTMLElement>('button, a[href]') ?? element
          focusTarget.focus({ preventScroll: true })
        }
        return
      }
    }
    if (!navigated) return
    window.scrollTo({ top: 0, behavior: 'instant' })
    main.current?.focus({ preventScroll: true })
  }, [location.pathname, location.hash])

  let page
  switch (meta.path) {
    case '/': page = <Home />; break
    case '/games/': page = <Games />; break
    case '/news/': page = <News />; break
    case '/about/': page = <About />; break
    case '/contact/': page = <Contact />; break
    case '/privacy/': page = <Legal kind="privacy" />; break
    case '/imprint/': page = <Legal kind="imprint" />; break
    default: page = meta.game ? <GamePage game={meta.game} /> : meta.article ? <ArticlePage article={meta.article} /> : <NotFound />
  }

  return <SiteContext.Provider value={{ language: meta.language, base }}>
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <Header />
        <main id="main" ref={main} tabIndex={-1}>
          <m.div key={location.pathname} initial={changed && !reduced ? { y: 6 } : false}
            animate={{ y: 0 }} transition={{ duration: reduced ? 0 : 0.25 }}>
            {page}
          </m.div>
        </main>
        <Footer />
      </LazyMotion>
    </MotionConfig>
  </SiteContext.Provider>
}
