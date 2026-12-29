# Ben Studios

Zweisprachige Website für ein unabhängiges Spielestudio. Der Build erzeugt statische HTML-Seiten für jede bekannte URL. Die Website benötigt im Betrieb weder Serverlogik noch eine Datenbank.

## Lokal starten

Voraussetzung ist Node.js 24.

```sh
npm ci
npm run dev
```

Vite zeigt die lokale Adresse im Terminal an. Den Produktionsbuild kannst du mit `npm run build` erstellen und mit `npm run preview` öffnen. Die veröffentlichungsfertigen Dateien liegen in `dist/`.

## Inhalte pflegen

Spiele, News und Studio-Angaben stehen in [src/content.ts](src/content.ts). Die Texte der Benutzeroberfläche stehen in [src/i18n.ts](src/i18n.ts). Änderungen werden mit dem nächsten Build auf beiden Sprachversionen übernommen.

- **Spiele.** Ein neuer Eintrag in `games` erhält über `slug` eine eigene URL. Genre, Status, Plattformen, Spiellogo, Spielfunktionen, Datum im Format `YYYY-MM-DD` und Systemanforderungen kannst du ergänzen, sobald sie bestätigt sind. Bilder und Videos im Ordner `public/` werden mit ihren Pfaden relativ zu diesem Ordner eingetragen.
- **Spielstart.** Trage unter `play.url` die offizielle HTTPS-Adresse ein. Mit `mode: 'external'` führt der Play-Button zur Spielseite. Mit `mode: 'embed'` lädt der Player die URL erst bei Klick und bietet Vollbild sowie einen Link in einen neuen Tab. Der Hosting-Anbieter muss das Einbetten erlauben. Die Übersicht zeigt für Spiele mit einer Spiel-URL einen Play-Button. Lege für Ankündigungen ohne festes Bildmaterial einen Eintrag ohne Cover und Spiel-URL an.
- **Medien.** Für echte Screenshots verwende `screenshots`. Ein Trailer kann eine Videodatei, ein Vorschaubild und Untertitel im WebVTT-Format erhalten. Ein Cover kann über `small` eine 768 Pixel breite Variante für kleinere Bildschirme anbieten. Die Startseitenillustration steht in `pirateHero`.
- **News.** Ergänze unter `articles` einen Eintrag mit einem eindeutigen `slug`, Kategorie sowie Titel, Kurztext und Absätzen in beiden Sprachen. Die optionale Eigenschaft `game` referenziert den Slug eines Spiels. Die Reihenfolge im Array bestimmt die Darstellung. Artikel mit passendem Spiel erscheinen auch auf dessen Detailseite.
- **Studio.** Pflege die öffentlich freigegebenen Betreiber- und Kontaktdaten sowie die Social-Media-Profile unter `studio`. Die Entwürfe für Impressum und Datenschutz basieren auf Deutschland und geplantem GitHub-Pages-Hosting. Die Texte stehen in [src/legal.ts](src/legal.ts) und [src/pages.tsx](src/pages.tsx). Bestätige die Betreiberangaben und ergänze die offenen Punkte zur Datenverarbeitung vor der Veröffentlichung.

## Gestaltung und Bildmaterial

Die unveränderten Logo-Dateien liegen in [brand/](brand/). Der Web-Schriftzug nutzt einen engeren Beschnitt und einen transparent gesetzten Hintergrund. Das Favicon nutzt das gelieferte B-Emblem. Manrope und IBM Plex Mono werden zusammen mit der Website ausgeliefert.

Das Titelmotiv von **Pirate Legends** stammt aus dem Startbildschirm des verlinkten Spiels. Die übrigen Bilder zeigen das Hauptmenü und die Eröffnungsszene. **CoinKings** nutzt einen Ausschnitt aus der lokalen Pocket-Arcade-Werbegrafik, **Wildseed** das Vorschaubild des verlinkten Roblox-Erlebnisses. Die für das Web optimierten Dateien liegen in [public/images/](public/images/).

Pirate Legends kann direkt im eingebetteten Player geladen werden. Die CoinKings-Anmeldung und Wildseed bleiben auf ihren jeweiligen Plattformen.

## Über GitHub Pages veröffentlichen

Inhalte und offizielle Studio-Angaben vor dem öffentlichen Start vervollständigen. Lade den Projektordner anschließend in ein GitHub-Repository mit dem Standardbranch `main` hoch. Stelle unter **Settings → Pages → Build and deployment → Source** die Quelle **GitHub Actions** ein. Der [Workflow](.github/workflows/deploy.yml) baut bei Änderungen auf `main` und kann im Actions-Tab auch manuell gestartet werden.

GitHub Pages übergibt die Basisadresse und den Pfad für Repository-Websites an den Build. Damit erhalten die Seiten ihre Produktions-URLs in Canonical- und Open-Graph-Metadaten, Sitemap und Sprachalternativen. Ein Build ohne `SITE_URL` verwendet lokale URLs in der Sitemap und setzt für die Vorschau `noindex`. Beim Build für einen anderen statischen Host müssen `SITE_URL` und `PAGES_BASE_PATH` zum tatsächlich verwendeten Pfad passen. Für ein Hauptverzeichnis ist der Pfad `/`, für ein Repository beispielsweise `/ben-studios/`.

[GitHub Pages mit GitHub Actions einrichten](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
