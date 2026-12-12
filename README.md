<p align="center">
  <img src="assets/brume-icon-512.png" width="128" height="128" alt="Brume app icon" />
</p>

<h1 align="center">Brume</h1>

<p align="center">
  <b>A fast, private Mac cleaner with on-device AI.</b><br />
  See where your disk space went · clean safely to the Trash · uninstall apps with their leftovers.
</p>

<p align="center">
  <a href="https://brume.plumoratech.com/"><b>brume.plumoratech.com</b></a> ·
  <a href="https://github.com/achaudhary591/brume/releases">Releases</a> ·
  <a href="https://brume.plumoratech.com/privacy.html">Privacy</a> ·
  <a href="mailto:contact@plumoratech.com">Contact</a>
</p>

---

This repository is the **public home of Brume**: its website and, from the first public release, its
downloads. The app's source code is kept private and is **not** in this repository.

## What Brume is

Brume is a native macOS app (SwiftUI, Apple silicon, macOS 14 Sonoma or later) that comes with a command-line tool.

| | |
|---|---|
| **Disk analyzer** | A treemap of the whole disk with size and age filters. It only reads, so looking never changes anything. |
| **Safe cleaner** | Caches, logs and build leftovers that apps can regenerate. Every item has a risk level and a reason, and you preview it before anything moves. |
| **Uninstaller** | Removes an app together with the support files, caches and preferences it leaves behind, matched by its bundle ID. It knows Homebrew casks too. |
| **On-device AI** | On Macs with Apple Intelligence, Apple's on-device language model explains your disk in plain sentences, and each sentence is checked against the real numbers. Growth forecasts and anomaly hints come from statistics computed on your Mac. Nothing about your files leaves it. |
| **Menu bar and CLI** | Free space, memory pressure and CPU at a glance. The `brume` command runs `scan`, `analyze`, `clean` and `status`, with JSON output for scripts. |

### Safety model

- **Trash by default.** Cleaned items go to the Trash, so anything can be put back.
- **Only rules decide what is removable.** A rule from Brume's catalog has to mark an item removable. AI can
  explain and rank items, but it never deletes anything.
- **Hard limits.** A blocklist protects system files, and Brume never cleans inside Documents, Desktop, Downloads,
  iCloud Drive or the Photos library.
- **Logged.** Every operation is logged.

### Privacy

Brume has no account, no telemetry and no analytics. It goes online only to check for updates and to activate a
licence. This website has no cookies and no trackers; its only script remembers your light/dark choice in your browser. The full policy is at
[brume.plumoratech.com/privacy.html](https://brume.plumoratech.com/privacy.html).

## Download

Brume is nearly ready for its public release. Until then, the site's buttons ask for early access by email
([contact@plumoratech.com](mailto:contact@plumoratech.com?subject=Brume%20early%20access)).

From the first release on, every version is attached to this repository's
[Releases](https://github.com/achaudhary591/brume/releases) as a **Developer ID-signed, Apple-notarized DMG**, and
the site links straight to the latest one:

```
https://github.com/achaudhary591/brume/releases/latest/download/Brume.dmg
```

To check a download before you open it:

```sh
spctl -a -vv -t open --context context:primary-signature ~/Downloads/Brume.dmg   # expect: accepted, source=Notarized Developer ID
shasum -a 256 ~/Downloads/Brume.dmg                                              # compare with the release notes
```

**Why isn't Brume on the Mac App Store?** Apps from the App Store must run in Apple's sandbox. The sandbox doesn't
allow the disk-wide access or the privileged helper that a cleaner needs. Most Mac utilities like Brume are
distributed as notarized direct downloads for the same reason.

| Free | Pro: US$19, paid once |
|---|---|
| Full disk scan and analyzer | Unlimited cleanup |
| Cleanup of up to 2 GB a month | Uninstalls apps with their leftovers |
| Menu bar status | Smart features: AI summary, forecast, hints, unused apps |
| Shows what any app leaves behind | Use on up to 3 Macs |
| Command line: scan, analyze, status | All 1.x updates included |

---

## For maintainers

### How the site is hosted

| Piece | Where |
|---|---|
| Hosting | GitHub Pages serves branch `main`, folder `/` (root). There is no build step, and Jekyll is off (`.nojekyll`). |
| Domain | The `CNAME` file holds `brume.plumoratech.com`. The DNS record, in the Hostinger zone for `plumoratech.com`, is `brume` CNAME → `achaudhary591.github.io.` |
| HTTPS | GitHub Pages issues the certificate (Let's Encrypt). **Enforce HTTPS** is on in Settings → Pages. |
| Verified domain | `plumoratech.com` is verified for GitHub Pages on the `achaudhary591` account (TXT `_github-pages-challenge-achaudhary591`), so no other account can publish a Pages site on its subdomains. Keep that TXT record. |
| Downloads | GitHub Releases of this repository. Bandwidth is free and the `latest/download` URL never changes. |

### Files

```
index.html       Landing page: features, safety, on-device AI, pricing, FAQ, download
privacy.html     Privacy policy for the app and the website
404.html         Not-found page (GitHub Pages serves it automatically)
styles.css       All styles: dark theme first; light theme via the toggle or the system setting
theme.js         Light/dark toggle (runs in <head> so the saved choice applies before the page paints)
assets/          App icon (PNG/WebP/SVG), Apple touch icon, Open Graph image (1200×630)
robots.txt       Allows all crawlers and points to the sitemap
sitemap.xml      Update <lastmod> when a page changes
CNAME            Custom domain for GitHub Pages (don't delete it)
```

### Security

The pages are static HTML and CSS. The only script is `theme.js` (the light/dark toggle, saved in `localStorage`;
without JavaScript the site follows the system setting and the toggle stays hidden). GitHub Pages can't send custom
headers, so each page sets these in `<meta>` tags:

- `Content-Security-Policy`: `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:;
  base-uri 'none'; form-action 'none'; upgrade-insecure-requests`. Only this site's own script files can run (no
  inline or injected code), nothing loads from another site, and forms can't send anywhere.
- `referrer`: `strict-origin-when-cross-origin`.

To keep this policy working:

- Don't add inline `style="…"` attributes or inline `<script>` code; the CSP blocks them. Add a class to
  `styles.css` or code to a `.js` file instead.
- Don't add third-party fonts, analytics or embeds.

The JSON-LD block in `index.html` is a data block, not a script, so the CSP allows it.

### Preview locally

```sh
python3 -m http.server 4190 --bind 127.0.0.1   # then open http://127.0.0.1:4190/
```

### Publishing a release

1. In the app repository, `make release` builds `Brume.dmg`, signs it with the **Developer ID Application**
   certificate, notarizes it (`xcrun notarytool`, keychain profile `brume`) and staples the ticket.
2. Create a release in this repository tagged `v<version>` (for example `v1.0.0`). Attach the DMG named exactly
   **`Brume.dmg`**, so the `latest/download` link keeps working, and put its SHA-256 in the release notes.
3. For the first release only: in `index.html`, point both buttons marked `data-download` at the download URL
   above, change their text to "Download for Mac", and remove "Public release coming soon".
4. When in-app updates are switched on, add the Sparkle feed to this repository as `appcast.xml`, so it is served
   at `https://brume.plumoratech.com/appcast.xml`. Sign it with the EdDSA key, which only the release machine holds.

---

© 2026 Plumora Technologies Pvt Ltd. All rights reserved.
