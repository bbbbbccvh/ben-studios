export type Language = 'en' | 'de'
export type Localized = Record<Language, string>
export type GameStatus = 'development' | 'soon' | 'early-access' | 'released'
export type Category = 'studio' | 'announcements' | 'development' | 'updates' | 'patchnotes' | 'trailers' | 'releases'

export interface Artwork {
  src: string
  small?: string
  width: number
  height: number
  alt: Localized
  placeholder?: boolean
}

export interface Game {
  slug: string
  name: string
  summary: Localized
  description?: Localized
  cover?: Artwork
  logo?: string
  genre?: Localized
  status?: GameStatus
  platforms?: Localized[]
  releaseDate?: string
  features?: Localized[]
  credits?: { name: string; role: Localized }[]
  requirements?: Localized
  screenshots?: Artwork[]
  trailer?: {
    src: string
    poster?: string
    captions?: Partial<Localized>
  }
  play?: { url: string; mode: 'embed' | 'external'; label?: Localized }
}

export interface Article {
  slug: string
  category: Category
  game?: string
  date?: string
  title: Localized
  excerpt: Localized
  paragraphs: Localized[]
  image?: Artwork
}

export const pirateHero: Artwork = {
  src: 'images/pirate-hero.webp', small: 'images/pirate-hero-small.webp',
  width: 1536, height: 864,
  alt: { en: 'Pirate Legends title artwork with a ship in a tropical harbor', de: 'Titelgrafik von Pirate Legends mit einem Schiff in einer tropischen Bucht' },
}

const pirateCover: Artwork = {
  src: 'images/pirate-coast.webp', small: 'images/pirate-coast-small.webp',
  width: 1440, height: 720,
  alt: { en: 'Ships and palm trees on the coast in the Pirate Legends opening scene', de: 'Schiffe und Palmen an der Küste in der Anfangsszene von Pirate Legends' },
}

const pirateTitle: Artwork = {
  src: 'images/pirate-title.webp', small: 'images/pirate-title-small.webp',
  width: 1440, height: 900,
  alt: { en: 'Pirate Legends main menu and The Forgotten Seas title', de: 'Hauptmenü von Pirate Legends mit dem Untertitel The Forgotten Seas' },
}

export const featuredGameSlug = 'pirate-legends'

export const games: Game[] = [
  {
    slug: 'pirate-legends',
    name: 'Pirate Legends',
    cover: pirateCover,
    genre: { en: 'Pirate adventure', de: 'Piratenabenteuer' },
    platforms: [{ en: 'Browser', de: 'Browser' }],
    summary: {
      en: 'Set sail in The Forgotten Seas.',
      de: 'Setz die Segel in The Forgotten Seas.',
    },
    description: {
      en: 'Begin a solo voyage, visit the harbor at Kronhafen or build your own ship in the shipyard. Pirate Legends also offers a sandbox with modpacks and a separate online co-op mode.',
      de: 'Starte eine Solo-Reise, besuche den Hafen von Kronhafen oder baue in der Werft dein eigenes Schiff. Pirate Legends bietet außerdem eine Sandbox mit Modpacks und einen eigenen Online-Koop-Modus.',
    },
    features: [
      { en: 'Solo voyages and online co-op', de: 'Solo-Reisen und Online-Koop' },
      { en: 'Sandbox with modpacks', de: 'Sandbox mit Modpacks' },
      { en: 'Shipyard and pirate creation', de: 'Eigene Werft und Piraten erstellen' },
    ],
    screenshots: [pirateCover, pirateTitle],
    play: { mode: 'embed', url: 'https://bbbbbccvh.github.io/Pirate_Legends/' },
  },
  {
    slug: 'coinkings',
    name: 'CoinKings',
    cover: {
      src: 'images/coinkings.webp', small: 'images/coinkings-small.webp',
      width: 1120, height: 630,
      alt: { en: 'CoinKings Pocket Arcade artwork with three minigames on a phone', de: 'CoinKings-Pocket-Arcade-Grafik mit drei Minispielen auf einem Smartphone' },
    },
    genre: { en: 'Arcade collection', de: 'Arcade-Sammlung' },
    platforms: [{ en: 'Browser', de: 'Browser' }],
    summary: {
      en: 'A browser arcade with minigames, leagues and live duels.',
      de: 'Eine Browser-Arcade mit Minispielen, Ligen und Live-Duellen.',
    },
    description: {
      en: 'Play quick arcade rounds, earn in-game coins and climb the leaderboard. CoinKings uses a game account to save your progress.',
      de: 'Spiele kurze Arcade-Runden, sammle Spiel-Coins und steig in der Rangliste auf. CoinKings speichert deinen Fortschritt über ein Spielkonto.',
    },
    features: [
      { en: 'Pocket Arcade with Signal Sprint, Zieljagd and Code Rush', de: 'Pocket Arcade mit Signal Sprint, Zieljagd und Code Rush' },
      { en: 'Leagues, leaderboards and live duels', de: 'Ligen, Ranglisten und Live-Duelle' },
    ],
    play: { mode: 'external', url: 'https://coinkings.spacke2012.workers.dev/' },
  },
  {
    slug: 'wildseed',
    name: 'Wildseed',
    cover: {
      src: 'images/wildseed.webp', width: 498, height: 280,
      alt: { en: 'Wildseed cover art with a garden, animals and the game logo', de: 'Wildseed-Titelbild mit Garten, Tieren und Spiellogo' },
    },
    genre: { en: 'Garden and exploration', de: 'Garten und Erkundung' },
    platforms: [{ en: 'Roblox', de: 'Roblox' }],
    summary: {
      en: 'Grow a garden and explore a world of plants, animals and hidden finds.',
      de: 'Lege einen Garten an und erkunde eine Welt voller Pflanzen, Tiere und versteckter Fundstücke.',
    },
    description: {
      en: 'Wildseed is a Roblox game about growing a garden and exploring different biomes. Harvest plants, discover unusual eggs and collect animals as you expand your garden.',
      de: 'Wildseed ist ein Roblox-Spiel, in dem du einen Garten aufbaust und verschiedene Biome erkundest. Ernte Pflanzen, finde ungewöhnliche Eier und sammle Tiere, während dein Garten wächst.',
    },
    features: [
      { en: 'Plant, harvest and expand your garden', de: 'Pflanzen, ernten und den eigenen Garten erweitern' },
      { en: 'Discover eggs, animals and hidden treasures', de: 'Eier, Tiere und versteckte Schätze entdecken' },
    ],
    play: {
      mode: 'external',
      url: 'https://www.roblox.com/share?code=649883d1cc723f4ca0696b5eb9c8054c&type=ExperienceDetails&stamp=1798548833554',
      label: { en: 'Play on Roblox', de: 'Auf Roblox spielen' },
    },
  },
  {
    slug: 'banner-of-the-fallen',
    name: 'Banner of the Fallen',
    status: 'soon',
    platforms: [{ en: 'Roblox', de: 'Roblox' }],
    summary: { en: 'An upcoming Roblox game from Ben Studios.', de: 'Ein kommendes Roblox-Spiel von Ben Studios.' },
    credits: [{ name: 'Dominik Peter Jahn', role: { en: 'Co-developer', de: 'Mitentwickler' } }],
  },
  {
    slug: 'shooter',
    name: 'Shooter',
    status: 'soon',
    summary: { en: 'A new shooter game is coming soon.', de: 'Ein neues Shooter-Game kommt bald.' },
  },
]

export const articles: Article[] = [
  {
    slug: 'a-home-for-ben-studios',
    category: 'studio',
    title: { en: 'A home for Ben Studios', de: 'Ein Zuhause für Ben Studios' },
    excerpt: {
      en: 'One place to discover our games and follow what we’re building.',
      de: 'Ein Ort für unsere Spiele und alles, woran wir arbeiten.',
    },
    paragraphs: [
      {
        en: 'Welcome to Ben Studios. This site brings together our game pages, studio news and development notes.',
        de: 'Willkommen bei Ben Studios. Auf dieser Website kommen unsere Spieleseiten, Studio-News und Entwicklungsberichte zusammen.',
      },
      {
        en: 'Each project has its own page, so you can find details and related news in one place. Pirate Legends is the first title you can explore here.',
        de: 'Jedes Projekt hat seine eigene Seite mit Details und passenden Neuigkeiten. Pirate Legends ist der erste Titel, den du hier entdecken kannst.',
      },
    ],
  },
  {
    slug: 'meet-pirate-legends',
    category: 'announcements',
    game: 'pirate-legends',
    title: { en: 'Meet Pirate Legends', de: 'Entdecke Pirate Legends' },
    excerpt: {
      en: 'Find the official project page and follow future announcements.',
      de: 'Die offizielle Projektseite ist der Anlaufpunkt für kommende Ankündigungen.',
    },
    paragraphs: [
      {
        en: 'Pirate Legends has a home in our games lineup. Its project page is the place to find new information as it becomes available.',
        de: 'Pirate Legends hat seinen eigenen Platz in unserer Spieleübersicht. Auf der Projektseite findest du neue Informationen, sobald sie vorliegen.',
      },
      {
        en: 'To see everything we’ve shared about Pirate Legends, choose the title in the news filter or follow the link below to its game page.',
        de: 'Im News-Bereich kannst du nach Pirate Legends filtern. Über den Link unten gelangst du direkt zur Spieleseite.',
      },
    ],
    image: pirateCover,
  },
  {
    slug: 'how-we-think-about-worlds',
    category: 'development',
    title: { en: 'How we think about worlds', de: 'Wie wir über Spielwelten nachdenken' },
    excerpt: {
      en: 'A short look at the questions that guide our approach to game design.',
      de: 'Ein kurzer Blick auf die Fragen, die unseren Ansatz beim Spieldesign leiten.',
    },
    paragraphs: [
      {
        en: 'Great games start with great ideas. When we think about a game world, we start by asking what makes someone want to take another step into it.',
        de: 'Gute Spiele beginnen mit guten Ideen. Bei einer Spielwelt fragen wir uns zuerst, was jemanden dazu bringt, noch einen Schritt weiterzugehen.',
      },
      {
        en: 'A strong premise gives us a way to judge the details. We want the mood of a place, the choices a player makes and the way the game responds to support one another.',
        de: 'Eine starke Grundidee hilft uns, die Details zu beurteilen. Die Atmosphäre eines Ortes, die Entscheidungen der Spielenden und die Reaktion des Spiels sollen einander unterstützen.',
      },
    ],
  },
]

interface StudioSettings {
  operatorName: string
  operatorCountry: Localized
  operatorAddress?: string
  email?: string
  socials: { name: string; url: string }[]
}

export const studio: StudioSettings = {
  operatorName: 'Ben-Luca Guß',
  operatorCountry: { en: 'Germany', de: 'Deutschland' },
  email: 'benstudios@gmx.de',
  socials: [{ name: 'TikTok', url: 'https://www.tiktok.com/@ben.studios1' }],
}

export const categories: Record<Category, Localized> = {
  studio: { en: 'Studio', de: 'Studio' },
  announcements: { en: 'Announcements', de: 'Ankündigungen' },
  development: { en: 'Development', de: 'Entwicklung' },
  updates: { en: 'Updates', de: 'Updates' },
  patchnotes: { en: 'Patch notes', de: 'Patchnotes' },
  trailers: { en: 'Trailers', de: 'Trailer' },
  releases: { en: 'Releases', de: 'Veröffentlichungen' },
}

export const statuses: Record<GameStatus, Localized> = {
  development: { en: 'In Development', de: 'In Entwicklung' },
  soon: { en: 'Coming Soon', de: 'Demnächst' },
  'early-access': { en: 'Early Access', de: 'Early Access' },
  released: { en: 'Released', de: 'Veröffentlicht' },
}
