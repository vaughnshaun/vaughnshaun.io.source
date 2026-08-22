# vaughnshaun.github.io — Source

Personal portfolio and blog of Shaun Vaughn, built with [Hugo](https://gohugo.io/).

Live site: [https://vaughnshaun.github.io](https://vaughnshaun.github.io)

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
│   │   └── single.html        # Individual blog post
│   ├── index.html             # Homepage
│   └── partials/
│       ├── head.html          # <head> — SEO meta, Open Graph, Twitter Card
│       ├── header.html        # Fixed site header with hide-on-scroll
│       ├── footer.html        # Contact info and social links
│       ├── card.html          # Reusable card component (experience/skills)
│       └── mission.html       # Hero/bio section
├── static/
│   └── images/                # All static images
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
- **`layouts/partials/`** — Reusable HTML fragments. `card.html` renders a single experience/skill card. `mission.html` renders the hero section.
- **`static/images/`** — Images served as-is at `/images/...`.
- **`assets/css/main.css`** — All CSS in one file. Hugo processes it through its asset pipeline (minification).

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

Deployment is fully automated. On every push to the `master` branch, the GitHub Actions workflow (`.github/workflows/deploy.yml`):

1. Checks out the code
2. Installs Hugo
3. Runs `hugo --minify`
4. Deploys the `public/` output to GitHub Pages

**Setup required (one-time):**

1. Go to your repo **Settings → Pages**.
2. Under **Source**, select **GitHub Actions**.

### Manual

If you prefer to deploy manually:

```bash
hugo --minify
# Then copy the public/ directory to your hosting provider
```

---

## License

MIT
