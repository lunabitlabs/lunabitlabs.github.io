# lunabitlabs.com

The Lunabit Labs website: the studio's home page, the apps, each app's page and
policies, and a blog. Built with [Eleventy](https://www.11ty.dev) and published
to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Working on it

```
npm install          # once
npm start            # preview at http://localhost:8080, updates as you edit
npm run build        # build into _site/
npm run check        # after a build: every link, image and #anchor resolves
```

The deploy runs the same build and check; if the check fails, nothing is
published and the live site stays as it was.

## Where things are

| Address | File |
|---|---|
| `/` | `src/index.njk` |
| `/ar/` | `src/ar/index.njk`, the home page in Arabic, right to left |
| `/ar/miqat/`, `/ar/thaqib/`, `/ar/aan/` | `src/ar/miqat.njk`, `src/ar/thaqib.njk`, `src/ar/aan.njk`: Miqat's, Thaqib's and Aan's pages in Arabic |
| `/apps/` | forwards to the home page's list (`/#apps`); each app is listed once there, as a card (`src/_includes/partials/app-card.njk`), two across: `"status": "live"` apps first, with the App Store badge, then `"soon"` apps, with "coming to the App Store" in its place. The four phones above them are `partials/hero-shots.njk` (Aan's in `src/assets/home/`) |
| `/<app>/` | `src/<app>/index.njk` |
| `/<app>/privacy/` | `src/<app>/privacy.njk` |
| `/aan/help/`, `/ar/aan/help/` | `src/aan/help.njk`, `src/ar/aan-help.njk` |
| `/thaqib/terms/` | `src/thaqib/terms.njk` |
| `/privacy/` | `src/privacy.njk`, every app's policy |
| `/blog/` | `src/blog/index.njk`, posts in `src/blog/posts/` |
| `/social/<app>/` | `src/social/<app>/`: pictures for the apps' social posts (`day-1.png`, `pinned.png`), copied as they are. Buffer downloads them from here when a post is scheduled; nothing on the site links to them |
| `/monday/` | `src/monday/index.njk`, «لقاء الاثنين»: a one-off page for friends, in Arabic, with its styles and script inline. Nothing links to it and it is left out of the sitemap |

- **Every app's name, subtitle, platforms, App Store ID and colours** are in
  `src/_data/apps.json`. The home page's list and the footers read it; the
  footers list the apps alphabetically, by the name shown in the page's language.
  Add an app there, then give it a folder like `src/miqat/`. Each app's Arabic
  subtitle and summary are its `"ar"`; the Arabic page shows its `arabicName`
  (or its Latin name if it has none).
- **Arabic:** a page is Arabic and right to left with `lang: ar` in its front
  matter. The words around every page (menu, footer, the app list's labels,
  the phones' descriptions) are in `src/_data/i18n.js`, in both languages; each
  page keeps its own copy. `/` and `/ar/` share the phones
  (`partials/hero-shots.njk`) and the app list (`partials/app-lists.njk`), so
  change their copy together. Pages with a version in the other language list
  it in `translations:`, which the menu's language link and search engines use.
  Arabic headings and labels are in Noto Kufi Arabic (self-hosted, OFL), reading
  text in the system's Arabic.
- **Miqat and Thaqib in Arabic** (`src/ar/miqat.njk`, `src/ar/thaqib.njk`) are
  the same pages as their English ones, with the same styles and scripts:
  `sky.js` and `thaqib.js` write their words (prayer names, the Hijri month,
  the countdown, the star's "6 of 10") in Arabic on a page with `lang="ar"`.
  Change a page and its Arabic one together. An app's Arabic page is `arPage`
  in `apps.json`, and the Arabic home page, footer and phones link to it.
  Thaqib's star outline is shared by both pages in `partials/thaqib-defs.svg`.
  Screenshots of the apps in Arabic sit in `src/miqat/img/ar/` and
  `src/thaqib/img/ar/`, with the same names as the English ones; the Arabic
  pages and the Arabic home page's phones use them. Their words follow the
  apps' Arabic: Miqat's live sky in Arabic-Indic digits («المغرب بعد ٣٦ دقيقة»),
  Thaqib's star card as «4 نقاط وتكتمل!».
- **Shared look:** `src/assets/css/site.css`, and the layouts in
  `src/_includes/layouts/` (`base` for every page, `app` for an app's page,
  `policy` for privacy and terms, `post` for the blog).
- **The studio's frame on the apps' own pages.** Miqat's, Tiqan's, Thaqib's and Aan's
  pages (and the Arabic ones) keep their own bar, colours and type, inside the
  studio's frame: a thin strip above the app's bar with the lunabit.labs_ lockup,
  "all apps" and "contact" (`partials/lb-strip.njk`; navy in both modes, as the
  other three pages are dark in both, and it scrolls away while the app's bar stays), the same help line under
  each page's closing words (`partials/lb-help.njk`), and the studio footer with
  the same columns as every other page, in the app's colours
  (`partials/lb-footer.njk`; its App Store link shows once the app has an `appStoreId`). Styles in `src/assets/css/frame.css`, words in
  `src/_data/i18n.js` (`frame`). An Arabic page says `lang: ar` in its front
  matter, so the frame is in Arabic there.
- **Tiqan** keeps its own hand-made page (`src/tiqan/index.njk`, the app's
  "Vector" palette, its styles inline), with the same studio frame as Miqat's and
  Thaqib's; its images sit beside it.
- **Miqat** has its own themed page too: `src/miqat/index.njk` (a whole HTML
  document, no shared layout), `src/miqat/assets/miqat.css` and
  `src/miqat/assets/sky.js`. The hero is the live sky over Makkah: the app's sky
  colours and sun path, with prayer times from adhan-js (npm `adhan`, pinned in
  `package.json`, copied in at build) by the Umm al-Qura method, as the app.
  Add `?at=2026-10-20T09:00:00Z` to the address to see the sky at another
  moment. Screenshots in `src/miqat/img/` are raw app captures, framed by CSS.
- **Thaqib** has its own page as well: `src/thaqib/index.njk`, with
  `src/thaqib/assets/thaqib.css` and `thaqib.js`. The night with twinkling and
  shooting stars is ported from the app's `OnboardingSky.swift`, the filling star
  from `StarRules.swift`/`StarProgress.swift`, and `img/glyphs.svg` holds the
  app's star outline and prayer glyphs. Its `<head>` keeps the script that sends
  the App Store's old `#terms`/`#privacy` links on. Nothing moves with Reduce Motion.
- **Aan** has its own page and a Help page, each in English and Arabic from one
  template: `src/_includes/layouts/aan.njk` (the head, the bar, the footer) with
  `partials/aan-day.njk` or `partials/aan-help.njk`. All their words, in both
  languages, are in `src/_data/aanPage.js`; `src/aan/index.njk`, `src/ar/aan.njk`,
  `src/aan/help.njk` and `src/ar/aan-help.njk` only say which page and language.
  Styles in `src/aan/assets/aan.css`, in the system's type and the app's own
  colours, light or dark; what moves is in `src/aan/assets/aan.js`. The page is "a
  day in Aan" (lab X167 in the Aan design package): each feature is a reminder with
  its ring and its time, under Morning, Afternoon and Evening, and what has no hour
  is under Anytime. The rings follow the scroll. At the top, a ring for each device
  changes the picture. Snooze, typing and alerts are drawn in the page. Snooze plays
  once (never with Reduce Motion), then works. Nothing is hidden until it plays, and the
  script measures nothing at the start: on a first visit Safari can run it before the
  styles are in. The rest are parts of the app's screens,
  `src/aan/img/<en|ar>/part-*.webp`. Every picture is 1.2's. They stay the
  same in light and dark mode, and so do the parts drawn in the page: all light, but for
  Prayer times, the alerts and the widget, which are dark, so both looks show. The Mac's
  window and menu bar panel are cut out of the desktop, on a clear ground. The price is
  written in `aanPage.js` (the top, the close and Help). `img/link-preview.jpg` and
  `img/link-preview-ar.jpg` are its link previews, with the page's own headline; give
  them a new name when they change, since apps keep the picture they already have for an
  address.
- **Policies** were moved from the old one-page sites word for word. When an
  app's policy changes, change it here and in the app (Thaqib also shows its
  terms and policy inside the app, in `LegalDocuments.swift`).

## Writing a blog post

Copy `src/blog/posts/2026-10-20-example.md`, name it with the date and a short
title (`2026-11-02-miqat-2-3.md`), set the title and description, delete
`draft: true`, and write in Markdown. It's published at `/blog/miqat-2-3/`.
The Blog link appears in the menu once there's a published post. The feed is
at `/blog/feed.xml`.

## Addresses that must keep working

Shipped apps and App Store listings link to these, so they're checked on every
deploy (`scripts/check.mjs`):

- `/thaqib/#terms`, `#terms-ar`, `#privacy`, `#privacy-ar` (Thaqib's App Store
  description) are forwarded by a script on `/thaqib/` to the terms and privacy
  pages.
- `lunabitlabs.github.io/<anything>` forwards to `lunabitlabs.com/<anything>`
  (GitHub does this).
- `/Miqat/` (the old site; addresses are case-sensitive) is forwarded to
  `/miqat/privacy/`, by the old repo while it's published, and by `src/404.njk`
  after.
- `tiqan.app` and `www.tiqan.app`, including `/privacy` and `/privacy.html`,
  forward to `/tiqan/` from the `lunabitlabs/tiqan.app` repo. Keep the
  tiqan.app domain renewed: the Tiqan app links to it.
