# ProxiMeet Project Context

Last verified: 2026-10-04

## Product and site

ProxiMeet is presented by its website as a service for connecting people nearby based on real-time intent in public spaces. The site includes a main marketing page, a download page (Google Play link plus iOS waitlist; `waitlist.html` redirects to it), contact, child-safety, privacy policy, and terms pages. These descriptions reflect the repository content; they do not establish current product availability or operating status.

## Architecture

- The repository is a lightweight static website: top-level pages (index, waitlist, terms, privacy-policy, contact, child-safety) sharing one stylesheet (c.css) and one script (c.js), with photography under images/ and brand assets (logo, favicon, Oxanium font) under assets/. The former multi-concept layout (concept A at root, B under v2/, C under v3/) was consolidated on 2026-10-23: concept C is now the only site and lives at the root.
- The homepage additionally loads `tour.css` and `tour.js` (interactive app mockups for `#app` and `#call`, mounted on `[data-pmt]` containers, class names prefixed `pmt-`).
- CSS and JavaScript are embedded in the HTML pages. Shared visual assets are under `assets/`, including the Oxanium font, logo, and favicons.
- No package manifest, application framework, server-side application, or local test suite was found in the inspected repository.
- The pages use FormSubmit for contact and waitlist form submissions. Configuration in HTML does not prove that this third-party integration is currently operational.
- The Git remote is `https://github.com/Sevyn1/Proximeet-Website.git`, and the checked-out branch was `main` when this context was recorded.
- `.github/workflows/ci.yml` runs on pushes to `main`, pull requests, and manual dispatch. Its current check is only that `index.html` exists.
- No server-side deployment configuration exists in the repository. The site is served by GitHub Pages from the root of `main`. As of 2026-10-24 the custom domain proximeet.ca is connected (CNAME file in repo root; DNS in Cloudflare: 4 GitHub Pages A records on `@`, `www` CNAME → sevyn1.github.io, all DNS-only). Email for proximeet.ca is separate — Namecheap/jellyfish.systems MX records in the same Cloudflare zone; do not remove the mail/cPanel DNS records.

## Conventions and constraints

- The registered company name is "Proximeet Technologies Inc." (owner confirmed 2026-12-21), not "Ltd." or "Limited".
- Never alter, recolour or filter the ProxiMeet logo (owner instruction, 2026-12-21). If it is hard to read, change the background behind it.
- Marketing copy: the owner's approved source is `ProxiMeet_Prelaunch_Marketing_Final.docx` (supplied 2026-12-21, kept outside the repo). Primary line: "Meet people nearby. Connect in real life." Tone: human, confident, welcoming, conversational. Do not promise safety, friendship, or that someone is always nearby; do not sound like a dating app or emergency service; always write "ProxiMeet" outside legal names.
- Preserve the existing static-page architecture and page-specific layout unless the requested work calls for a broader change.
- Keep edits focused and follow nearby HTML, CSS, and JavaScript formatting.
- Check all links, form destinations, page metadata, responsive behavior, and related pages when changing shared or navigational content.
- Verify launch dates and other time-sensitive public claims against current product direction before updating them. (A stale March 27, 2026 launch date previously lived on the download page, which was removed on 2026-10-04.)
- Never put secrets, API keys, tokens, passwords, private credentials, or sensitive environment-variable values in project documentation or agent memory.
