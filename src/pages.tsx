import { useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { m, useScroll, useTransform } from 'framer-motion'
import { articles, categories, featuredGameSlug, games, pirateHero, statuses, studio, type Article, type Game, type Language } from './content'
import { ArtLabel, ButtonLink, Icon, PageIntro, Picture, Reveal, TextLink, useSite } from './ui'
import { GameStart, PlayAction, Screenshots, Trailer } from './player'
import { imprintSource, legalDraftNotice, privacySections, type LegalKind } from './legal'

function formattedDate(date: string, language: Language) {
  return new Intl.DateTimeFormat(language, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date))
}

function Hero() {
  const { t, path } = useSite()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '5%'])
  const featuredGame = games.find(game => game.slug === featuredGameSlug)

  return <section ref={ref} className="shell hero">
    <div className="hero-copy">
      <p className="eyebrow hero-label"><span />{t.studioLabel}</p>
      <h1 className="hero-title">{t.headline.map(line => <span key={line}>{line}</span>)}</h1>
      <p className="hero-lead">{t.heroText}</p>
      <div className="hero-actions">
        <ButtonLink to={path('/games/')}>{t.explore}</ButtonLink>
        <ButtonLink to={path('/about/')} variant="secondary">{t.discover}</ButtonLink>
      </div>
    </div>
    <figure className="hero-figure">
      <div className="hero-art artwork">
        <m.div className="hero-image-layer" style={{ y }}>
          <Picture image={pirateHero} priority sizes="(max-width: 820px) calc(100vw - 36px), (max-width: 1100px) 57vw, min(58vw, 840px)" />
        </m.div>
        <ArtLabel image={pirateHero} />
      </div>
      {featuredGame && <figcaption className="hero-caption">
        <span className="eyebrow">{t.featured}</span>
        <TextLink to={path('/games/' + featuredGame.slug + '/')}>{featuredGame.name}</TextLink>
      </figcaption>}
    </figure>
  </section>
}

function GameFeature({ game, priority = false, heading: Heading = 'h3' }: {
  game: Game; priority?: boolean; heading?: 'h2' | 'h3'
}) {
  const { t, path, language, asset } = useSite()
  const destination = path('/games/' + game.slug + '/')
  const platforms = game.platforms?.map(platform => platform[language]).join(', ')
  const label = game.status ? statuses[game.status][language] : platforms
  const facts = [game.genre?.[language], game.status && platforms].filter(Boolean)

  return <article className={game.cover ? 'game-feature' : 'game-feature game-feature--text'}>
    {game.cover && <div className="game-art artwork">
      <Link to={destination} className="game-art-link" aria-label={t.gameDetails + ' · ' + game.name}>
        <Picture image={game.cover} priority={priority} sizes="(max-width: 820px) 96vw, 65vw" />
      </Link>
      <ArtLabel image={game.cover} />
    </div>}
    <div className="game-copy">
      {label && <p className="eyebrow">{label}</p>}
      {game.logo && <img className="game-logo" src={asset(game.logo)} loading="lazy" decoding="async" alt="" />}
      <Heading>{game.name}</Heading>
      <p className="game-summary">{game.summary[language]}</p>
      {facts.length > 0 && <p className="game-facts">{facts.join(' · ')}</p>}
      <div className="game-actions">
        <TextLink to={destination} ariaLabel={t.gameDetails + ' · ' + game.name}>{t.gameDetails}</TextLink>
        <GameStart game={game} to={destination} />
      </div>
    </div>
  </article>
}

function ArticleCard({ article }: { article: Article }) {
  const { t, path, language } = useSite()
  const game = games.find(entry => entry.slug === article.game)
  return <article className="news-card">
    <div className="news-meta eyebrow">
      <span>{categories[article.category][language]}</span>
      {article.date
        ? <time dateTime={article.date}>{formattedDate(article.date, language)}</time>
        : game && <span>{game.name}</span>}
    </div>
    <h3><Link to={path('/news/' + article.slug + '/')}>{article.title[language]}<Icon name="up-right" /></Link></h3>
    <p>{article.excerpt[language]}</p>
    <span className="sr-only">{t.news}</span>
  </article>
}

function SectionHeading({ title, link, to }: { title: string; link?: string; to?: string }) {
  return <div className="section-heading">
    <h2>{title}</h2>
    {link && to && <TextLink to={to}>{link}</TextLink>}
  </div>
}

export function Home() {
  const { t, path } = useSite()
  return <>
    <Hero />
    <section className="shell home-games">
      <SectionHeading title={t.ourGames} link={t.allGames} to={path('/games/')} />
      {games.map(game => <Reveal key={game.slug} className="game-preview"><GameFeature game={game} /></Reveal>)}
    </section>
    <section className="shell home-news">
      <SectionHeading title={t.latest} link={t.allNews} to={path('/news/')} />
      <Reveal className="news-grid">
        {articles.slice(0, 3).map(article => <ArticleCard key={article.slug} article={article} />)}
      </Reveal>
    </section>
    <section className="studio-band">
      <Reveal className="shell studio-layout">
        <div><p className="eyebrow">{t.studioLabel}</p><h2>{t.studioHeadline}</h2></div>
        <div className="studio-band-copy"><p>{t.aboutLead}</p><TextLink to={path('/about/')}>{t.discover}</TextLink></div>
      </Reveal>
    </section>
  </>
}

export function Games() {
  const { t } = useSite()
  return <>
    <PageIntro label={t.studioLabel} title={t.ourGames} lead={t.gameLead} />
    <section className="shell page-body" aria-label={t.ourGames}>
      {games.map((game, index) => <GameFeature key={game.slug} game={game} priority={index === 0} heading="h2" />)}
    </section>
  </>
}

export function GamePage({ game }: { game: Game }) {
  const { t, path, asset, language } = useSite()
  const updates = articles.filter(article => article.game === game.slug)
  const destination = path('/games/' + game.slug + '/')
  const platforms = game.platforms?.map(platform => platform[language]).join(', ')
  const hasDetails = Boolean(game.description || game.genre || platforms || game.releaseDate || game.requirements || game.features?.length || game.credits?.length)
  const details = [
    [t.genre, game.genre?.[language]],
    [t.status, game.status ? statuses[game.status][language] : undefined],
    [t.platforms, platforms],
    [t.release, game.releaseDate && formattedDate(game.releaseDate, language)],
  ]

  return <>
    <PageIntro label={game.status ? statuses[game.status][language] : platforms} title={game.name} lead={game.summary[language]}
      actions={game.play && <GameStart game={game} to={destination} />}>
      <Link className="back-link" to={path('/games/')}>← {t.backGames}</Link>
      {game.logo && <img src={asset(game.logo)} className="game-logo page-game-logo" alt="" />}
    </PageIntro>
    <div className="shell">
      {game.cover && <figure className="artwork detail-art">
        <Picture image={game.cover} priority sizes="(max-width: 820px) 96vw, 92vw" />
        <ArtLabel image={game.cover} />
      </figure>}
      {hasDetails && <div className="detail-layout">
        <div className="prose-copy">
          {game.description && <><h2>{t.aboutGame}</h2><p>{game.description[language]}</p></>}
          {game.features?.length ? <><h2>{t.features}</h2><ul>{game.features.map(feature => <li key={feature.en}>{feature[language]}</li>)}</ul></> : null}
          {game.requirements && <><h2>{t.requirements}</h2><p>{game.requirements[language]}</p></>}
          {game.credits?.length ? <>
            <h2>{t.credits}</h2>
            <ul>{game.credits.map(credit => <li key={credit.name}>{credit.name} · {credit.role[language]}</li>)}</ul>
          </> : null}
        </div>
        <aside className="game-details" aria-label={t.information}>
          <h2>{t.information}</h2>
          <dl>{details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value || t.pending}</dd></div>)}</dl>
        </aside>
      </div>}
      <PlayAction game={game} />
      {game.screenshots?.length ? <Screenshots images={game.screenshots} /> : null}
      {game.trailer && <Trailer trailer={game.trailer} />}
      {updates.length > 0 && <section className="detail-section">
        <SectionHeading title={t.updates} link={t.allNews} to={path('/news/') + '?game=' + game.slug} />
        <div className="news-grid">{updates.map(article => <ArticleCard key={article.slug} article={article} />)}</div>
      </section>}
    </div>
  </>
}

export function News() {
  const { t, path, language } = useSite()
  const [params, setParams] = useSearchParams()
  const rawCategory = params.get('category') ?? ''
  const rawGame = params.get('game') ?? ''
  const category = Object.hasOwn(categories, rawCategory) ? rawCategory : ''
  const game = rawGame === 'studio' || games.some(entry => entry.slug === rawGame) ? rawGame : ''
  const news = articles.filter(entry => (!category || entry.category === category)
    && (!game || (game === 'studio' ? !entry.game : entry.game === game)))

  function filter(key: 'category' | 'game', value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { preventScrollReset: true })
  }

  return <>
    <PageIntro label={t.news} title={t.latest} lead={t.newsLead} />
    <section className="shell page-body" aria-label={t.news}>
      <form className="filters" action={path('/news/')} onSubmit={event => event.preventDefault()}>
        <div className="filter-field"><label htmlFor="news-game">{t.game}</label><select id="news-game" name="game" value={game} onChange={event => filter('game', event.target.value)}>
          <option value="">{t.allGames}</option>
          <option value="studio">{t.studioOnly}</option>
          {games.map(entry => <option value={entry.slug} key={entry.slug}>{entry.name}</option>)}
        </select></div>
        <div className="filter-field"><label htmlFor="news-category">{t.category}</label><select id="news-category" name="category" value={category} onChange={event => filter('category', event.target.value)}>
          <option value="">{t.allCategories}</option>
          {Object.entries(categories).map(([key, title]) => <option key={key} value={key}>{title[language]}</option>)}
        </select></div>
        {(category || game) && <Link className="text-link filter-clear" to={path('/news/')}>{t.clearFilters}<Icon name="close" /></Link>}
      </form>
      <div aria-live="polite">
        {news.length > 0
          ? <div className="news-grid">{news.map(article => <ArticleCard key={article.slug} article={article} />)}</div>
          : <p className="empty-state">{t.noArticles}</p>}
      </div>
    </section>
  </>
}

export function ArticlePage({ article }: { article: Article }) {
  const { language, t, path } = useSite()
  const game = games.find(entry => entry.slug === article.game)
  return <article>
    <PageIntro label={categories[article.category][language]} title={article.title[language]} lead={article.excerpt[language]}>
      <Link className="back-link" to={path('/news/')}>← {t.backNews}</Link>
    </PageIntro>
    {article.image && <figure className="shell">
      <div className="artwork article-art">
        <Picture image={article.image} priority sizes="(max-width: 820px) 96vw, 85vw" />
        <ArtLabel image={article.image} />
      </div>
    </figure>}
    <div className="shell page-body">
      <div className="prose-copy">
        {article.date && <time className="eyebrow" dateTime={article.date}>{formattedDate(article.date, language)}</time>}
        {article.paragraphs.map(paragraph => <p key={paragraph.en}>{paragraph[language]}</p>)}
        {game && <TextLink to={path('/games/' + game.slug + '/')}>{t.relatedGame} · {game.name}</TextLink>}
      </div>
    </div>
  </article>
}

export function About() {
  const { t, path } = useSite()
  return <>
    <PageIntro label={t.studioLabel} title={t.studioHeadline} lead={t.aboutLead} />
    <section className="shell page-body">
      <div className="about-grid">
        <div className="prose-copy"><h2>{t.approach}</h2><p>{t.approachText}</p></div>
        <div className="prose-copy"><h2>{t.goals}</h2><p>{t.goalsText}</p></div>
      </div>
      <ButtonLink to={path('/games/')}>{t.explore}</ButtonLink>
    </section>
  </>
}

export function Contact() {
  const { t, path } = useSite()
  return <>
    <PageIntro label="Ben Studios" title={t.contact} lead={t.contactLead} />
    <section className="shell page-body">
      <div className="prose-copy contact-content">
        {studio.email ? <a className="text-link" href={'mailto:' + studio.email}>{studio.email}<Icon name="up-right" /></a> : <p>{t.contactsPending}</p>}
        <h2>{t.social}</h2>
        {studio.socials.length > 0
          ? <ul>{studio.socials.map(social => <li key={social.url}><a href={social.url}>{social.name}</a></li>)}</ul>
          : <p>{t.socialPending}</p>}
        <TextLink to={path('/imprint/')}>{t.imprint}</TextLink>
      </div>
    </section>
  </>
}

export function Legal({ kind }: { kind: LegalKind }) {
  const { t, language } = useSite()
  const privacy = kind === 'privacy'

  return <>
    <PageIntro label="Ben Studios" title={t[kind]} lead={privacy ? t.privacyLead : t.imprintLead} />
    <div className="shell page-body">
      <div className="prose-copy legal-copy">
        {privacy && !studio.operatorAddress && <aside className="legal-note">
          <strong>{t.legalDraft}</strong>
          <p>{legalDraftNotice[language]}</p>
        </aside>}
        <section>
          <h2>{privacy ? t.controller : t.operator}</h2>
          <address className="legal-address">
            <strong>Ben Studios</strong>
            <span>{studio.operatorName}</span>
            <dl>
              <dt>{t.legalCountry}</dt>
              <dd>{studio.operatorCountry[language]}</dd>
              <dt>{t.legalAddress}</dt>
              <dd>{studio.operatorAddress ?? (privacy ? t.legalAddressPending : t.imprintAddressPlaceholder)}</dd>
              <dt>{t.legalEmail}</dt>
              <dd>{studio.email ? <a href={'mailto:' + studio.email}>{studio.email}</a> : t.legalEmailPending}</dd>
            </dl>
          </address>
        </section>
        {privacy ? privacySections.map(section => <section key={section.title.en}>
          <h2>{section.title[language]}</h2>
          {section.paragraphs.map(paragraph => <p key={paragraph.en}>{paragraph[language]}</p>)}
          {section.source && <a className="text-link" href={section.source.url}>
            {section.source.label[language]}<Icon name="up-right" />
          </a>}
        </section>) : <a className="text-link" href={imprintSource.url}>
          {imprintSource.label[language]}<Icon name="up-right" />
        </a>}
      </div>
    </div>
  </>
}

export function NotFound() {
  const { t, path } = useSite()
  return <>
    <PageIntro label="404" title={t.notFound} lead={t.notFoundText} />
    <div className="shell page-body"><ButtonLink to={path()}>{t.backHome}</ButtonLink></div>
  </>
}
