import type { Localized } from './content'

export type LegalKind = 'imprint' | 'privacy'

interface LegalSection {
  title: Localized
  paragraphs: Localized[]
  source?: { label: Localized; url: string }
}

const gdprUrl = 'https://eur-lex.europa.eu/eli/reg/2016/679/oj'

export const legalDraftNotice = {
  en: 'The operator’s postal address has yet to be provided.',
  de: 'Die zustellfähige Anschrift des Betreibers steht noch aus.',
}

export const imprintSource = {
  label: { en: 'Information on imprint requirements in Germany', de: 'Informationen zur Impressumspflicht in Deutschland' },
  url: 'https://medienanstalt-nrw.de/aufsicht/transparenz-im-internet.html',
}

export const privacySections: LegalSection[] = [
  {
    title: { en: 'Hosting and access data', de: 'Hosting und Zugriffsdaten' },
    paragraphs: [
      {
        en: 'This website is hosted on GitHub Pages. When you visit, your browser sends technical request information such as your IP address to GitHub so it can deliver the page and its files. GitHub states that it records visitor IP addresses for security purposes.',
        de: 'Diese Website wird über GitHub Pages bereitgestellt. Beim Besuch übermittelt dein Browser technische Abrufdaten wie deine IP-Adresse an GitHub, damit die Seite und ihre Dateien ausgeliefert werden können. GitHub gibt an, die IP-Adressen von Besuchern aus Sicherheitsgründen zu protokollieren.',
      },
      {
        en: 'The legal basis for providing and protecting the website is our legitimate interest in reliable, secure operation under Article 6(1)(f) GDPR. GitHub describes retention as dependent on the purpose and applicable legal obligations. GitHub may also process data in the United States. Its privacy statement explains when it relies on the EU–U.S. Data Privacy Framework or standard contractual clauses.',
        de: 'Rechtsgrundlage für den Betrieb der Website ist das berechtigte Interesse an einer zuverlässigen und sicheren Bereitstellung nach Art. 6 Abs. 1 lit. f DSGVO. GitHub beschreibt die Aufbewahrung als abhängig vom Zweck und von gesetzlichen Pflichten. GitHub kann Daten auch in den USA verarbeiten. In seiner Datenschutzerklärung erläutert GitHub, wann es sich auf das EU–US Data Privacy Framework oder auf Standardvertragsklauseln stützt.',
      },
    ],
    source: {
      label: { en: 'GitHub privacy statement', de: 'Datenschutzerklärung von GitHub' },
      url: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
    },
  },
  {
    title: { en: 'Fonts, language and analytics', de: 'Schriften, Sprache und Reichweitenmessung' },
    paragraphs: [
      {
        en: 'The studio website serves its fonts and images with the site itself. The language is determined by the page address. The studio website uses no audience-tracking scripts and sets no cookies of its own for language or analytics.',
        de: 'Die Studio-Website liefert Schriften und Bilder zusammen mit der Seite aus. Die Sprache ergibt sich aus der Seitenadresse. Die Studio-Website setzt keine eigenen Cookies für Sprache oder Statistik und bindet keine Skripte zur Reichweitenmessung ein.',
      },
    ],
  },
  {
    title: { en: 'Browser game and external links', de: 'Browserspiel und externe Links' },
    paragraphs: [
      {
        en: 'When you choose “Load browser game”, your browser loads Pirate Legends from GitHub Pages and sends its IP address and technical request data. The game uses local browser storage for things like saved voyages and best times. You can delete these records in your browser’s site-data settings.',
        de: 'Wenn du „Browserspiel laden“ auswählst, ruft dein Browser Pirate Legends über GitHub Pages ab und übermittelt deine IP-Adresse und technische Abrufdaten. Das Spiel nutzt den lokalen Browserspeicher etwa für gespeicherte Reisen und Bestzeiten. Du kannst diese Einträge in den Website-Dateneinstellungen deines Browsers löschen.',
      },
      {
        en: 'The TikTok, CoinKings and Roblox links take you to external sites. Those sites provide their own privacy information for what happens there.',
        de: 'Die Links zu TikTok, CoinKings und Roblox führen auf externe Seiten. Wie dort Daten verarbeitet werden, steht in den Datenschutzhinweisen der jeweiligen Seiten.',
      },
    ],
  },
  {
    title: { en: 'Online co-op in Pirate Legends', de: 'Online-Koop in Pirate Legends' },
    paragraphs: [
      {
        en: 'The online co-op mode uses the public HiveMQ service to establish sessions and exchange game messages. When you use that mode, your browser transmits connection data such as your IP address and the game exchanges session data needed for multiplayer. The purpose is to provide the co-op session you request. The legal basis is our legitimate interest in enabling multiplayer under Article 6(1)(f) GDPR. Keep personal contact information out of game messages.',
        de: 'Der Online-Koop nutzt den öffentlichen Dienst von HiveMQ, um Sitzungen aufzubauen und Spielnachrichten auszutauschen. Wenn du diesen Modus nutzt, übermittelt dein Browser Verbindungsdaten wie deine IP-Adresse. Das Spiel überträgt außerdem die für den Mehrspielermodus benötigten Sitzungsdaten. Zweck ist der von dir angeforderte Online-Koop. Rechtsgrundlage ist das berechtigte Interesse an der Bereitstellung des Mehrspielermodus nach Art. 6 Abs. 1 lit. f DSGVO. Gib in Spielnachrichten keine persönlichen Kontaktdaten weiter.',
      },
    ],
    source: {
      label: { en: 'HiveMQ privacy policy', de: 'Datenschutzerklärung von HiveMQ' },
      url: 'https://www.hivemq.com/legal/privacy-policy/',
    },
  },
  {
    title: { en: 'Contact by email', de: 'Kontakt per E-Mail' },
    paragraphs: [
      {
        en: 'When you email Ben Studios, we use your email address and the contents of your message to handle the inquiry. Our email provider is GMX (1&1 Mail & Media GmbH). The legal basis is our legitimate interest in answering inquiries under Article 6(1)(f) GDPR, or Article 6(1)(b) GDPR for inquiries about a contract or steps you request before entering into one. Retention depends on how long the inquiry needs to be handled and on any statutory retention obligations.',
        de: 'Wenn du Ben Studios eine E-Mail schickst, verwenden wir deine E-Mail-Adresse und den Inhalt deiner Nachricht, um deine Anfrage zu bearbeiten. Unser E-Mail-Anbieter ist GMX (1&1 Mail & Media GmbH). Rechtsgrundlage ist das berechtigte Interesse an der Beantwortung nach Art. 6 Abs. 1 lit. f DSGVO. Geht es um einen Vertrag oder um vorvertragliche Maßnahmen auf deinen Wunsch, gilt Art. 6 Abs. 1 lit. b DSGVO. Die Speicherdauer richtet sich nach der Bearbeitungsdauer und möglichen gesetzlichen Aufbewahrungspflichten.',
      },
    ],
    source: {
      label: { en: 'GMX privacy information', de: 'Datenschutzhinweise von GMX' },
      url: 'https://www.gmx.net/datenschutz/',
    },
  },
  {
    title: { en: 'Your rights', de: 'Deine Rechte' },
    paragraphs: [
      {
        en: 'Under the conditions set out in the GDPR, you may request access to your personal data, rectification, erasure, restriction or portability. You may object to processing based on legitimate interests as provided by Article 21. If processing is based on your consent, you can withdraw it for the future. You may also lodge a complaint with a data protection supervisory authority.',
        de: 'Unter den Voraussetzungen der DSGVO kannst du Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung oder Datenübertragbarkeit verlangen. Gegen eine Verarbeitung auf Grundlage berechtigter Interessen kannst du nach Art. 21 Widerspruch einlegen. Eine erteilte Einwilligung kannst du mit Wirkung für die Zukunft widerrufen. Du kannst dich außerdem bei einer Datenschutzaufsichtsbehörde beschweren.',
      },
    ],
    source: {
      label: { en: 'General Data Protection Regulation (GDPR)', de: 'Datenschutz-Grundverordnung (DSGVO)' },
      url: gdprUrl,
    },
  },
]
