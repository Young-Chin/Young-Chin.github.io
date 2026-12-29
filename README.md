# Young Chin Personal Homepage

A Notion-styled personal portfolio built with Jekyll and hosted on GitHub Pages.

Originally forked from [academicpages](https://github.com/academicpages/academicpages.github.io), then fully redesigned into a clean, minimal Notion-inspired layout.

**Live site:** https://young-chin.github.io/

---

## Architecture

```
.
├── _config.yml              # Site configuration (title, defaults, plugins)
├── _pages/
│   └── about.md             # Homepage content (Hero, Expertise, News, Blog, CV modal)
├── _posts/                  # Blog posts (6 articles)
├── _layouts/
│   ├── notion.html          # Homepage layout
│   └── notion-post.html     # Blog post layout
├── _sass/
│   ├── _home.scss           # Homepage styles
│   └── notion.scss          # Design tokens + blog post / portfolio styles
├── _includes/
│   ├── head.html            # HTML head template
│   └── home/post-card.html  # Homepage blog card
├── assets/css/main.scss     # SCSS entry (imports theme base + notion.scss + _home.scss)
├── _demo/                   # Standalone homepage preview (ignored by Jekyll)
├── assets/js/home.js        # Homepage interactions (reveal, CV dialog, colour controls, hero dot field)
├── assets/js/home-palette.js # Homepage colours, plus the visitor's saved hue and light/dark choice
├── images/                  # Images used by the site
│   ├── personal photo.jpeg  # Hero profile photo
│   └── Optimization.png     # Used by a blog post
├── files/                   # Static files (PDFs, etc.)
│   └── SimplexMethod.pdf
└── _data/
    ├── home_posts.yml       # Homepage blog card label / colour / pattern
    └── navigation.yml       # Nav links (currently unused by Notion layout)
```

### Key files to edit

| File | Purpose |
|------|---------|
| `_pages/about.md` | **Main homepage**. Edit your bio, work experience, news, expertise cards, blog gallery, and CV modal content here. |
| `_posts/*.md` | **Blog articles**. Add or edit posts. Front matter controls permalink, date, and tags. |
| `_sass/_home.scss` | **Homepage styles**. Colors (light and dark), hero, cards, timeline, CV dialog, responsive breakpoints. |
| `_sass/notion.scss` | Shared design tokens, blog post and portfolio styles. |
| `_data/home_posts.yml` | Label, colour and pattern of each homepage blog card. |
| `_config.yml` | Site-wide config. `defaults` section sets `layout: notion-post` for blog posts. |

---

## How to modify content

### Edit homepage text

Open `_pages/about.md` and edit the HTML/Liquid directly. The page is divided into sections:

- **Hero** — name, location, social icons, bio paragraph
- **Expertise** — 2x2 skill panel
- **News** — timeline items with date tags
- **Blog** — latest 6 posts from `_posts/`, arranged as a spiral that shrinks with age
- **CV Modal** — inline CV content shown in a popup
- **Footer** — closing quote + copyright

> The site uses Jekyll + GitHub Pages. After pushing changes, wait 1–2 minutes for the site to rebuild.

### Add or edit a blog post

Create a new file in `_posts/` with the naming convention `YYYY-MM-DD-title.md`:

```markdown
---
title: 'Your Post Title'
date: 2024-01-15
permalink: /posts/category/permalink-name
tags:
  - Tag1
  - Tag2
---

Your markdown content here.
```

The homepage blog gallery auto-picks up new posts (latest 6). To give the new post its own card title, label, colour or pattern, add an entry to `_data/home_posts.yml`.

### Modify styles

Homepage styles live in `_sass/_home.scss`; blog post styles live in `_sass/notion.scss`. The original academicpages SASS files are kept in `_sass/` but overridden or hidden by the Notion layout.

Common tweaks:
- Page width: `.home-container { max-width: ... }`
- Name size: `.home-name-primary { font-size: ... }`
- Page greens, hero gradient and hero spacing: tune with the sliders in `_demo/home.html`, copy the values into `PARAMS` in `assets/js/home-palette.js`, then run `node _demo/palette.js && python3 _demo/build.py`
- Blog card colours: `.home-post--olive`, `.home-post--sea`, etc.

### Add images or files

- Images → `images/`, reference with `{{ base_path }}/images/filename.jpg`
- PDFs/downloads → `files/`, reference with `{{ base_path }}/files/filename.pdf`

---

## Deployment

The site is deployed via **GitHub Pages** automatically on every push to `master`.

No local build required. Just push and wait 1–2 minutes.

If you want to preview locally:

```bash
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.

For a quick look without Jekyll, run `python3 _demo/build.py` and open `_demo/site.html` (same as the real homepage) or `_demo/home.html` (with the tuning panel).

---

## License

The original academicpages theme is © Michael Rose, MIT License.
Custom Notion-style redesign and content are personal.
