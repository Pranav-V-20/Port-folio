# Pranav Vijayakumar | Red Team Portfolio

React + TypeScript + Vite single-page portfolio styled as a red team command center.
Core features need no backend: particle/network background, boot preloader, 3D hero (React Three Fiber),
desktop-style draggable windows + dock, a working simulated terminal, command palette (Ctrl/Cmd+K),
Recruiter Mode, certificate vault viewer, live GitHub dashboard, and a validated contact form.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-checks, then builds to dist/
npm run preview
npm run audit      # dependency security check
```

## Deploy to GitHub Pages
1. Push this project to the `main` branch of your repository (the current site lives at `https://pranav-v-20.github.io/Portfolio/`, so use the repo that serves it).
2. Repo **Settings > Pages > Build and deployment > Source: GitHub Actions**.
3. The workflow `.github/workflows/deploy.yml` builds and publishes on every push to `main`.

`vite.config.ts` uses `base: './'`, so every asset path is relative and works under a repo subpath or a custom domain.
Navigation uses hash links (`#projects`, `#/project/c2-simulation`), so deep links work on GitHub Pages without server rewrites.
`public/404.html` is a themed 404 for unknown paths.

**Custom domain later:** add a `public/CNAME` file containing the domain, set it in Pages settings, then update the
canonical/OG URLs in `index.html`, `public/robots.txt` and `public/sitemap.xml`.

## Updating content (no component edits needed)
All content lives in `src/data/`:

| File | What it controls |
|---|---|
| `profile.ts` | name, titles, bio, links, resume URL, About cards, photo path |
| `skills.ts` | skill categories (each skill has a "what I use it for" note) and radar domains |
| `experience.ts` | internships. Empty fields (dates, responsibilities...) are simply not shown |
| `projects.ts` | projects and case-study sections. Only sections you fill in are rendered |
| `certifications.ts` | credentials |
| `education.ts` | academic timeline and CGPA |
| `activity.ts` | static TryHackMe values |

### Replace the resume
Add `public/resume/Pranav_Vijayakumar_Resume.pdf`, then set `links.resume` in `profile.ts` to `'resume/Pranav_Vijayakumar_Resume.pdf'`.
(Currently it points to the Google Drive link from your previous portfolio.)

### Add certificates
Put images in `public/certificates/` (webp/jpg), then in `certifications.ts` set
`image: 'certificates/crta.webp'`, and optionally `issued`, `credentialId`, `verifyUrl`.
The "Verifiable" mark and the "Verify with issuer" button appear **only** when `verifyUrl` is set.

### Project screenshots / architecture diagrams
Put files in `public/projects/` and set `image` / `gallery: ['projects/x.png']` on the project.

## Items to complete (not invented on purpose)
- **Defsecone, Elevate Labs, Edunet Foundation, UptoSkills** were taken from your brief; your old portfolio did not list them. Add dates, responsibilities, technologies and certificates in `experience.ts`.
- **Null Class** is still "Mar 2025 - Present" as on your old site. Update if it ended.
- **Projects without a `repo`** (C2 framework, Android malware, scanner, SIEM, SOC bot, Splunk, attack-surface, ML-IDS, BadUSB, BLE, hardware) were added from the brief with high-level text only. Add `repo`, `stack`, `results` and screenshots.
- **Certification issuers** for C3SA, Certified AI Security Fundamentals and Blue Team Fundamentals are blank. Add `issuer` exactly as printed on the credential. CRTA / Web-RTA / AD-RTS list CyberWarFare Labs; confirm against your certificates.
- **CGPA 8.74** is from your old portfolio (4 semesters). Update `education.ts`. Add `finalYearProject` when ready.
- **TryHackMe** has no public CORS API; fill `activity.ts` with rank/rooms/badges if you want them shown.
- Old-portfolio projects with abusive potential (Instagram brute-forcer, BlackPhisher, keylogger, Wi-Fi password grabber, location tracker) were intentionally **not** featured. They remain on your GitHub; add them back in `projects.ts` if you disagree.

## Contact form
The form validates input, has a honeypot, minimum fill time and a 60 s client-side rate limit.
Success is shown **only** when a configured endpoint returns 2xx. Without one, it opens your email client instead (no fake success).
To enable delivery: create a form at https://formspree.io, then
- locally: copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT`;
- on GitHub: **Settings > Secrets and variables > Actions > New secret** named `VITE_FORM_ENDPOINT`.
(The endpoint URL is public in the built JS by design; it is not a secret key. If you use a non-Formspree host, add it to `connect-src`/`form-action` in the CSP meta tag in `index.html`.)

## Security notes
- CSP meta tag, no `dangerouslySetInnerHTML`, all terminal output rendered as text, external links use `rel="noopener noreferrer"`, URLs from data pass through `safeUrl`.
- The terminal is a pure client-side simulation: no shell, no network scanning, no access to visitor files.
- No analytics, cookies or fingerprinting. Only localStorage for your mode/reduced-effects preference.
- The GitHub dashboard calls the public GitHub API from the visitor's browser (their IP goes to GitHub, not to you). Failures/rate limits show a message.
- Hero status panel and all "system" widgets are simulated and labelled as such.

## Controls
`Ctrl/Cmd+K` palette | `` ` `` terminal | Window title bar: arrow keys move, Shift+arrows resize, Esc closes.
Toolbar: Recruiter Mode, sound (off by default), reduced effects (auto-on if the OS requests reduced motion).
Terminal: `help`, `projects <n>`, `open operator_profile.exe`, Tab to autocomplete, plus a few hidden commands.

## Structure
`src/components` (Navigation, Hero, Particles, Terminal, WindowManager, Cards, Modals, Footer) | `src/sections` | `src/data` | `src/hooks` | `src/utils` | `src/styles`.
