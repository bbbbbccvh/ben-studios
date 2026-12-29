import { useRef, useState } from 'react'
import { type Artwork, type Game } from './content'
import { ArtLabel, ButtonLink, Icon, Picture, useSite } from './ui'

export function GameStart({ game, to }: { game: Game; to: string }) {
  const { t, language } = useSite()
  if (!game.play) return null
  const label = game.play.label?.[language] ?? t.play
  return game.play.mode === 'external'
    ? <a className="button button--primary" href={game.play.url}>{label}<Icon name="up-right" /></a>
    : <ButtonLink to={to + '#play'} icon="play">{label}</ButtonLink>
}

export function PlayAction({ game }: { game: Game }) {
  const { t } = useSite()
  const [loaded, setLoaded] = useState(false)
  const [fullscreenError, setFullscreenError] = useState(false)
  const player = useRef<HTMLDivElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const play = game.play

  if (play?.mode !== 'embed') return null

  async function fullscreen() {
    try {
      if (!player.current?.requestFullscreen) throw new Error(t.fullscreenUnavailable)
      await player.current.requestFullscreen()
      setFullscreenError(false)
    } catch {
      setFullscreenError(true)
    }
  }

  return <section id="play" className="detail-section">
    <h2>{t.play}</h2>
    <p className="player-note">{t.playerExplanation}</p>
    {!loaded && <button className="button button--primary" ref={opener} onClick={() => setLoaded(true)}>{t.loadPlayer}<Icon name="play" /></button>}
    {loaded && <div ref={player} className="player">
      <div className="player-controls">
        <button className="button button--secondary" autoFocus onClick={fullscreen}>{t.fullscreen}<Icon name="fullscreen" /></button>
        <button className="button button--secondary" onClick={() => {
          setLoaded(false)
          requestAnimationFrame(() => opener.current?.focus())
        }}>{t.closePlayer}<Icon name="close" /></button>
      </div>
      {fullscreenError && <p role="status">{t.fullscreenUnavailable}</p>}
      <iframe allow="fullscreen" allowFullScreen src={play.url} title={game.name} />
    </div>}
    <a className="text-link player-external" href={play.url} target="_blank" rel="noopener noreferrer">{t.openGame}<Icon name="up-right" /></a>
  </section>
}

export function Screenshots({ images }: { images: Artwork[] }) {
  const { language, t } = useSite()
  const [active, setActive] = useState<Artwork | null>(null)
  const ref = useRef<HTMLDialogElement>(null)

  return <section className="detail-section">
    <h2>{t.screenshots}</h2>
    <div className="screenshot-grid">
      {images.map(image => <button key={image.src} className="artwork screenshot" onClick={() => {
        setActive(image)
        ref.current?.showModal()
      }}><Picture image={image} /><ArtLabel image={image} /></button>)}
    </div>
    <dialog ref={ref} className="lightbox" aria-label={active?.alt[language] ?? t.screenshots} onClose={() => setActive(null)}>
      <button className="button button--secondary" autoFocus onClick={() => ref.current?.close()}>{t.close}<Icon name="close" /></button>
      {active && <div className="artwork"><Picture image={active} /><ArtLabel image={active} /></div>}
    </dialog>
  </section>
}

export function Trailer({ trailer }: { trailer: NonNullable<Game['trailer']> }) {
  const { asset, t } = useSite()
  return <section className="detail-section">
    <h2>{t.trailer}</h2>
    <video className="trailer" controls playsInline preload="none" poster={trailer.poster && asset(trailer.poster)} aria-label={t.trailer}>
      <source src={asset(trailer.src)} />
      {Object.entries(trailer.captions ?? {}).map(([lang, src]) =>
        <track kind="captions" key={lang} srcLang={lang} label={lang === 'de' ? 'Deutsch' : 'English'} src={asset(src)} />)}
      <a href={asset(trailer.src)}>{t.videoFallback}</a>
    </video>
  </section>
}
