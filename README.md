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
  <a href="https://github.com/achaudhary591/brume/releases/latest/download/Brume.dmg"><b>Download</b></a> ·
  <a href="https://brume.plumoratech.com/install.html">Install guide</a> ·
  <a href="https://youtu.be/otVTl0hIFNY">Watch the tour</a> ·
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

## Install

Brume is in **public beta**: every feature, Pro included, is free while the beta lasts. Purchases open with
version 1.0. The full illustrated guide is at **[brume.plumoratech.com/install.html](https://brume.plumoratech.com/install.html)**.

### Requirements

- A Mac with **Apple silicon** (M1 or later). Intel Macs aren't supported.
- **macOS 14 Sonoma** or later. The AI summary also needs macOS 26 with Apple Intelligence turned on.

Check under Apple menu › **About This Mac**: "Chip" should be Apple M1 or newer, and "macOS" 14 or higher.

### Steps

1. **Download** [`Brume.dmg`](https://github.com/achaudhary591/brume/releases/latest/download/Brume.dmg) (about 4 MB).
   This link always points to the newest release.
2. **Open** `Brume.dmg` from your Downloads folder. A window shows Brume and an Applications folder.
3. **Drag Brume onto Applications.** Then eject the disk image (⏏ next to "Brume" in Finder's sidebar) and delete the DMG.
4. **Open Brume** from Applications. macOS asks "Brume is an app downloaded from the Internet. Are you sure you want
   to open it?": click **Open**. Brume is Developer ID-signed and notarized by Apple, so there's no "unidentified
   developer" warning and no security setting to change.
5. **Allow Full Disk Access** (recommended). On first launch, click **Open Privacy Settings**, turn on Brume in the
   Full Disk Access list (not listed? click **Show Brume in Finder** and drag it in), then reopen Brume if macOS asks.
   Without it Brume runs in a limited mode and says which folders it couldn't see. Brume only measures sizes and
   names; it never reads file contents.

### Optional

- **Helper**, to uninstall apps only an administrator can remove (App Store apps, Xcode): Settings (⌘,) › Helper ›
  **Install Helper…**, then turn on Brume in System Settings › General › Login Items & Extensions.
- **Command-line tool**: Settings › Command Line › **Install** links `brume` into `~/.local/bin` (no password needed).

  ```sh
  brume status                # disk space, memory, CPU
  brume analyze ~/Library     # what's using space here
  brume scan                  # what can be cleaned
  brume clean                 # dry run; --apply cleans (moves to the Trash)
  brume uninstall "App Name"  # dry run; --apply removes the app and its leftovers
  ```

### Updates

Brume checks for updates itself and asks before installing. Check now from Brume menu › **Check for Updates…**;
turn automatic checks off in Settings › General. A check sends the app version only.

### Verify a download (optional)

```sh
spctl -a -vv -t open --context context:primary-signature ~/Downloads/Brume.dmg   # expect: accepted, source=Notarized Developer ID
shasum -a 256 ~/Downloads/Brume.dmg                                              # compare with the release notes
```

Every version and its SHA-256 is on [Releases](https://github.com/achaudhary591/brume/releases).

### Uninstall

1. Helper installed? Settings › Helper › **Remove**. Command-line tool? `rm ~/.local/bin/brume`.
2. Quit Brume (⌘Q) and drag it from Applications to the Trash.
3. To remove its history too, delete `~/Library/Application Support/Brume` (disk-size history and the log of what
   Brume moved to the Trash).

### Troubleshooting

| You see | Do this |
|---|---|
| "Not supported on this type of Mac" | It's an Intel Mac; Brume needs Apple silicon. |
| "Can't be used with this version of macOS" | Update to macOS 14 Sonoma or later. |
| "Damaged and can't be opened" | Delete the DMG, download again, and run the checks above. |
| Still "Limited access" after allowing Full Disk Access | Quit and reopen Brume. |
| Helper "Waiting for approval" | Turn on Brume in System Settings › General › Login Items & Extensions. |

Questions: [contact@plumoratech.com](mailto:contact@plumoratech.com).

### Why isn't Brume on the Mac App Store?

Apps from the App Store must run in Apple's sandbox. The sandbox doesn't
allow the disk-wide access or the privileged helper that a cleaner needs. Most Mac utilities like Brume are
distributed as notarized direct downloads for the same reason.

## Pricing

Free during the public beta. From version 1.0:

| Free | Pro: US$19, paid once | Pro: US$19, paid once |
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
assets/brume-tour.mp4  34-second product tour (720p, self-hosted so the page loads no YouTube player); also on
                 YouTube: https://youtu.be/otVTl0hIFNY (channel @plumoratech)
install.html     Install guide: requirements, steps, Full Disk Access, helper, CLI, updates, uninstall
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
3. When purchases open (1.0): change the beta wording in `index.html` (hero fine print, pricing note, download band,
   buttons marked `data-download`) back to "Download for Mac" and the paid tiers.
4. When in-app updates are switched on, add the Sparkle feed to this repository as `appcast.xml`, so it is served
   at `https://brume.plumoratech.com/appcast.xml`. Sign it with the EdDSA key, which only the release machine holds.

---

© 2026 Plumora Technologies Pvt Ltd. All rights reserved.
