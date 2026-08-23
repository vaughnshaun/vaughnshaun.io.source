# vaughnshaun.github.io — Source

Personal portfolio and blog of Shaun Vaughn, built with [Hugo](https://gohugo.io/).

Live site: [https://shaunvaughn.com](https://shaunvaughn.com)

---

## Architecture

This is a Hugo static site with **no external theme dependencies**. All templates are custom and live in `layouts/`.

```
.
├── hugo.toml                  # Site configuration (title, metadata, social links)
├── content/
│   └── posts/                 # Blog posts (Markdown with YAML frontmatter)
├── data/
│   └── homepage.yaml          # Homepage content: bio, experience, skills
├── layouts/
│   ├── _default/
│   │   ├── baseof.html        # Base HTML shell (head, header, footer, scripts)
│   │   ├── list.html          # Post listing page
│   │   ├── single.html        # Individual blog post
│   │   └── sinhala.html       # Dedicated Sinhala landing-page wrapper
│   ├── index.html             # Homepage
│   └── partials/
│       ├── head.html          # <head> — SEO meta, Open Graph, Twitter Card
│       ├── header.html        # Fixed site header with responsive navigation
│       ├── footer.html        # Contact info and social links
│       ├── card.html          # Reusable card component (experience/skills)
│       └── mission.html       # Hero/bio section
├── static/
│   ├── CNAME                  # Preserve shaunvaughn.com in the published repository
│   └── images/                # All static images
├── scripts/
│   └── assemble-sinhala.mjs   # Merge the validated private PWA bundle into public/
├── assets/
│   └── css/
│       └── main.css           # All styles
├── .github/
│   └── workflows/
│       └── deploy.yml         # CI/CD: auto-deploy to GitHub Pages
└── .gitignore
```

### How It Works

- **`hugo.toml`** — Site-wide settings: base URL, title, author, description, social links, and Goldmark markdown config.
- **`data/homepage.yaml`** — All homepage content (bio text, experience entries, skill entries) is defined here as structured YAML data. Templates loop over this data to render cards. To update your bio or add a new job, edit this file.
- **`layouts/`** — Hugo templates written in Go template syntax. `baseof.html` wraps every page. `index.html` renders the homepage. `single.html` renders blog posts.
- **`layouts/partials/`** — Reusable HTML fragments. `header.html` provides an always-visible fixed header with Home and Sinhala app navigation, an active-page state, and a mobile hamburger menu, `card.html` renders a single experience/skill card, and `mission.html` renders the homepage hero.
- **`static/images/`** — Images served as-is at `/images/...`.
- **`assets/css/main.css`** — All CSS in one file. Hugo processes it through its asset pipeline with minification and content-hashed cache busting.
- **`content/sinhala.md`** — Public information and installation page for the Sinhala PWA. Its primary action opens the standalone app in a new browser tab.
- **`scripts/assemble-sinhala.mjs`** — Adds the already validated app bundle beneath `public/sinhala/app/` after Hugo creates the landing page.

---

## Prerequisites

Install Hugo:

```bash
brew install hugo
```

Verify:

```bash
hugo version
```

---

## Local Development

Start the local development server with live reload:

```bash
hugo server -D
```

Your site will be available at **http://localhost:1313/**. Changes to templates, content, CSS, and data files are reflected instantly.

### Useful flags

| Flag | Description |
|------|-------------|
| `-D` | Include draft posts |
| `--bind 0.0.0.0` | Expose to local network |
| `--port 8080` | Use a different port |

---

## Building for Production

```bash
hugo --minify
```

Output is written to the `public/` directory.

---

## Adding a New Blog Post

1. Create a new Markdown file:

```bash
hugo new posts/my-new-post.md
```

2. Edit the file in `content/posts/my-new-post.md`:

```markdown
---
title: "My New Post"
date: "2026-01-15"
tags: ['topic1', 'topic2']
draft: false
---

Your content here...
```

3. Preview locally with `hugo server -D`.

---

## Editing Homepage Content

All homepage content is in **`data/homepage.yaml`**:

- **Bio** — Update `bio.header` and `bio.content`.
- **Experience** — Add or modify entries under `experience:` (fields: `header`, `meta`, `logo`, `description`).
- **Skills** — Add or modify entries under `skills:` (fields: `header`, `icon`, `description`, `link`).

No template changes are needed to update content.

---

## Deployment

### Automatic (GitHub Actions)

Deployment is fully automated. The existing GitHub Actions workflow (`.github/workflows/deploy.yml`) runs for a `master` push, a manual request, or a validated `sinhala-updated` event from the private app repository. It remains the only workflow that publishes the site:

1. Checks out this Hugo source and the requested revision of private `vaughnshaun/learn-sinhala-free`.
2. Builds and validates the complete offline Sinhala bundle.
3. Runs `hugo --minify`.
4. Adds the app at `/sinhala/app/` while retaining the Hugo landing page at `/sinhala/`.
5. Pushes the combined `public/` output to `vaughnshaun/vaughnshaun.github.io:master` with the existing deploy key.

**Setup required (one-time):**

1. Keep `DEPLOY_KEY` configured with write access to `vaughnshaun/vaughnshaun.github.io`.
2. Add `SINHALA_REPO_TOKEN`, a fine-grained token with read-only Contents access to `vaughnshaun/learn-sinhala-free`.
3. In the private app repository, add `SITE_DISPATCH_TOKEN`, a fine-grained token with Contents read/write access only to this source repository.

The custom domain is generated into `public/CNAME` and the Hugo canonical base URL is `https://shaunvaughn.com/`.

### Local combined build

First build the app bundle from the sibling Sinhala repository:

```bash
cd /path/to/learn-sinhala
npm run build:deploy
```

Then build and assemble the site from this repository:

```bash
hugo --minify
node scripts/assemble-sinhala.mjs /path/to/learn-sinhala/.deploy/sinhala/app
```

The ignored `public/` directory will then match the structure published by Actions. For a manual release or rollback, run **Deploy Hugo Site to GitHub Pages** in Actions and enter a branch, tag, or commit SHA in `sinhala_ref`.

### Manual

If you prefer to deploy manually:

```bash
hugo --minify
# Then copy the public/ directory to your hosting provider
```

---

## License

MIT
