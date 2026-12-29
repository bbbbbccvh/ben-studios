import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { m, useInView } from 'framer-motion'
import { studio, type Artwork, type Language } from './content'
import { translations } from './i18n'
import { assetUrl, localizedPath, matchPage } from './routes'

export const SiteContext = createContext({ language: 'en' as Language, base: '/' })

export function useSite() {
  const { language, base } = useContext(SiteContext)
  return {
    language,
    t: translations[language],
    path: (url?: string) => localizedPath(language, url),
    asset: (url: string) => assetUrl(base, url),
  }
}

type IconName = 'right' | 'up-right' | 'down' | 'menu' | 'close' | 'play' | 'fullscreen'
const iconPaths: Record<IconName, string> = {
  right: 'M3 9h11m-4-4 4 4-4 4',
  'up-right': 'M4.5 13.5l9-9m-7 0h7v7',
  down: 'M5 7l4 4 4-4',
  menu: 'M3 6h12M3 12h12',
  close: 'M4 4l10 10M14 4 4 14',
  play: 'm6 3.8 8 5.2-8 5.2z',
  fullscreen: 'M3 7V3h4m4 0h4v4m0 4v4h-4m-4 0H3v-4',
}

export function Icon({ name }: { name: IconName }) {
  return <svg viewBox="0 0 18 18" width="18" height="18" fill="none" stroke="currentColor"
    strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={iconPaths[name]} />
  </svg>
}

export function ButtonLink({ to, children, variant = 'primary', icon = 'right' }: {
  to: string; children: ReactNode; variant?: 'primary' | 'secondary'; icon?: IconName
}) {
  return <Link to={to} className={'button button--' + variant}>{children}<Icon name={icon} /></Link>
}

export function TextLink({ to, children, ariaLabel }: { to: string; children: ReactNode; ariaLabel?: string }) {
  return <Link to={to} className="text-link" aria-label={ariaLabel}>{children}<Icon name="up-right" /></Link>
}

export function Picture({ image, priority = false, sizes = '(max-width: 820px) 96vw, 65vw' }: {
  image: Artwork; priority?: boolean; sizes?: string
}) {
  const { language, asset } = useSite()
  return <img
    src={asset(image.src)}
    srcSet={image.small ? asset(image.small) + ' 768w, ' + asset(image.src) + ' ' + image.width + 'w' : undefined}
    sizes={image.small ? sizes : undefined}
    width={image.width}
    height={image.height}
    alt={image.alt[language]}
    loading={priority ? 'eager' : 'lazy'}
    fetchPriority={priority ? 'high' : undefined}
    decoding="async"
  />
}

export function ArtLabel({ image }: { image: Artwork }) {
  const { t } = useSite()
  return image.placeholder ? <span className="art-label">{t.artwork}</span> : null
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref, { once: true, margin: '0px 0px -24px 0px' })
  return <m.div ref={ref} className={className} initial={false}
    animate={visible ? { y: [10, 0] } : undefined}
    transition={{ duration: 0.4, ease: 'easeOut' }}>
    {children}
  </m.div>
}

const navigation = [
  ['home', '/'], ['games', '/games/'], ['news', '/news/'], ['about', '/about/'], ['contact', '/contact/'],
] as const

function Brand() {
  const { t, path, asset } = useSite()
  return <Link to={path()} className="brand" aria-label={'Ben Studios · ' + t.home}>
    <img src={asset('images/ben-studios-mark.webp')} width="560" height="167" alt="Ben Studios" />
  </Link>
}

function NavLinks({ footer = false }: { footer?: boolean }) {
  const location = useLocation()
  const route = matchPage(location.pathname)
  const { t, path } = useSite()
  const items = footer ? navigation.slice(1) : navigation
  return items.map(([name, href]) => {
    const current = route.path === href
    const inSection = current || (href !== '/' && route.path.startsWith(href))
    return <Link key={name} to={path(href)} className={inSection ? 'is-active' : undefined}
      aria-current={current ? 'page' : undefined}>{t[name]}</Link>
  })
}

function LanguageLinks() {
  const location = useLocation()
  const { t, language } = useSite()
  const route = matchPage(location.pathname)
  return <div className="languages" role="group" aria-label={t.language}>
    {(['en', 'de'] as const).map(lang => lang === language
      ? <span key={lang} lang={lang} aria-current="true" aria-label={lang === 'en' ? 'EN · English' : 'DE · Deutsch'}>{lang}</span>
      : <Link key={lang} lang={lang} hrefLang={lang}
          aria-label={lang === 'en' ? 'EN · English' : 'DE · Deutsch'}
          to={localizedPath(lang, route.path) + location.search + location.hash}>{lang}</Link>)}
  </div>
}

export function Header() {
  const { t } = useSite()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    dialog.current?.close()
  }, [location.key])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 821px)')
    const closeOnDesktop = () => { if (desktop.matches) dialog.current?.close() }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  function showMenu() {
    dialog.current?.showModal()
    setMenuOpen(true)
  }

  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <header className={'site-header' + (scrolled ? ' site-header--scrolled' : '')}>
      <div className="shell header-layout">
        <Brand />
        <nav className="main-nav" aria-label={t.nav}><NavLinks /></nav>
        <div className="header-language"><LanguageLinks /></div>
        <button ref={trigger} className="menu-toggle" onClick={showMenu} aria-haspopup="dialog" aria-controls="mobile-menu" aria-expanded={menuOpen}>
          {t.menu}<Icon name="menu" />
        </button>
      </div>
    </header>
    <dialog id="mobile-menu" ref={dialog} className="mobile-menu" aria-label={t.nav} onClose={() => {
      setMenuOpen(false)
      if (document.activeElement === document.body) trigger.current?.focus()
    }}>
      <div className="shell mobile-menu-bar">
        <Brand />
        <button className="mobile-close menu-toggle" autoFocus onClick={() => dialog.current?.close()}>
          {t.close}<Icon name="close" />
        </button>
      </div>
      <nav className="shell mobile-links" aria-label={t.nav}><NavLinks /></nav>
      <div className="shell mobile-language"><LanguageLinks /></div>
    </dialog>
  </>
}

export function Footer() {
  const { t, path } = useSite()
  return <footer className="site-footer">
    <div className="shell">
      <div className="footer-main">
        <div className="footer-brand"><Brand /><p>{t.studioLabel}</p></div>
        <nav aria-label={t.footerNav} className="footer-nav"><NavLinks footer /></nav>
        <div className="footer-social">
          <span className="eyebrow">{t.social}</span>
          {studio.socials.length
            ? studio.socials.map(social => <a key={social.url} href={social.url}>{social.name} <Icon name="up-right" /></a>)
            : <span>{t.socialPending}</span>}
        </div>
      </div>
      <div className="footer-bottom">
        <span>© Ben Studios. {t.rights}</span>
        <div><Link to={path('/privacy/')}>{t.privacy}</Link><Link to={path('/imprint/')}>{t.imprint}</Link></div>
      </div>
    </div>
  </footer>
}

export function PageIntro({ label, title, lead, actions, children }: {
  label?: string; title: string; lead?: string; actions?: ReactNode; children?: ReactNode
}) {
  return <header className="page-intro shell">
    {children}
    {label && <p className="eyebrow">{label}</p>}
    <h1>{title}</h1>
    {lead && <p className="page-lead">{lead}</p>}
    {actions && <div className="page-intro-actions">{actions}</div>}
  </header>
}
