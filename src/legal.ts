import type { Localized } from './content'

export type LegalKind = 'imprint' | 'privacy'

interface LegalSection {
  title: Localized
  paragraphs: Localized[]
  source?: { label: Localized; url: string }
}

const gdprUrl = 'https://eur-lex.europa.eu/eli/reg/2016/679/oj'

export const legalDraftNotice = {
  en: 'The official postal address and the final details about hosting and the game player are still pending.',
  de: 'Die offizielle Anschrift und die endgültigen Angaben zum Hosting und zum Spiele-Player stehen noch aus.',
}

export const imprintSource = {
  label: { en: 'Section 5 of the German Digital Services Act (DDG)', de: '§ 5 Digitale-Dienste-Gesetz (DDG)' },
  url: 'https://www.gesetze-im-internet.de/ddg/__5.html',
}

export const privacySections: LegalSection[] = [
  {
    title: { en: 'Hosting and access data', de: 'Hosting und Zugriffsdaten' },
    paragraphs: [
      {
        en: 'GitHub Pages is the intended host for this website. The browser sends the information needed to deliver pages and files, including its IP address. GitHub states that it logs and stores visitor IP addresses for security purposes.',
        de: 'Für die Veröffentlichung dieser Website ist GitHub Pages vorgesehen. Beim Abruf übermittelt dein Browser die für die Auslieferung der Seiten und Dateien nötigen Angaben, darunter die IP-Adresse. GitHub gibt an, die IP-Adressen von Besuchern aus Sicherheitsgründen zu protokollieren und zu speichern.',
      },
      {
        en: 'The site operator’s interest is to provide the website reliably and protect it from misuse. The intended legal basis is Article 6(1)(f) GDPR. The relevant retention periods and safeguards for any transfers outside the EU or EEA still need to be confirmed for the final hosting setup.',
        de: 'Das Interesse des Website-Betreibers liegt in der zuverlässigen Bereitstellung der Website und im Schutz vor Missbrauch. Als Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO vorgesehen. Speicherdauer und Garantien bei einer möglichen Übermittlung außerhalb der EU oder des EWR werden für das endgültige Hosting noch geprüft.',
      },
    ],
    source: {
      label: { en: 'GitHub Pages Data Collection', de: 'Datenerhebung bei GitHub Pages' },
      url: 'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection',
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
        en: 'Pirate Legends connects to its game host when you select “Load browser game”. The browser then sends its IP address and technical request information to the game host. Pirate Legends uses local browser storage for features such as saved voyages and best times. You can clear these records in your browser’s site-data settings. Details about online co-op, the applicable legal basis and retention still need to be confirmed.',
        de: 'Pirate Legends stellt eine Verbindung zur Spielseite her, wenn du „Browserspiel laden“ auswählst. Dabei übermittelt dein Browser seine IP-Adresse und technische Verbindungsdaten an den Spielhost. Pirate Legends nutzt den lokalen Browserspeicher etwa für gespeicherte Reisen und Bestzeiten. Diese Daten kannst du in den Website-Dateneinstellungen deines Browsers löschen. Angaben zum Online-Koop, zur Rechtsgrundlage und zur Speicherdauer sind noch zu bestätigen.',
      },
      {
        en: 'The TikTok, CoinKings and Roblox links take you to external sites. Those sites provide their own privacy information for what happens there.',
        de: 'Die Links zu TikTok, CoinKings und Roblox führen auf externe Seiten. Wie dort Daten verarbeitet werden, steht in den Datenschutzhinweisen der jeweiligen Seiten.',
      },
    ],
  },
  {
    title: { en: 'Contact by email', de: 'Kontakt per E-Mail' },
    paragraphs: [
      {
        en: 'If you email the operator, your email address and message are used to handle your inquiry. The intended basis is Article 6(1)(f) GDPR for general inquiries, or Article 6(1)(b) GDPR for inquiries relating to a contract. Messages are intended to be deleted once the inquiry has been handled and any applicable retention periods have ended.',
        de: 'Wenn du dem Betreiber eine E-Mail schickst, werden deine E-Mail-Adresse und der Inhalt deiner Nachricht zur Bearbeitung der Anfrage verwendet. Für allgemeine Anfragen ist Art. 6 Abs. 1 lit. f DSGVO vorgesehen, bei vertragsbezogenen Anfragen Art. 6 Abs. 1 lit. b DSGVO. Nachrichten sollen gelöscht werden, sobald die Anfrage erledigt ist und mögliche Aufbewahrungsfristen abgelaufen sind.',
      },
    ],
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
