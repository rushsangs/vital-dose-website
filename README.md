# The Vital Dose — website

One-page Jekyll site for The Vital Dose homeopathy clinic (Mumbai), based on the
[Jekyll Serif](https://github.com/zerostaticthemes/jekyll-serif-theme) theme (MIT, see `LICENSE-THEME`).

## Run locally

Needs Ruby 3.x+ (Homebrew: `brew install ruby`).

```bash
bundle install
bundle exec jekyll serve --livereload
```

Then open http://localhost:4000.

## Where to edit content

| What | File |
|---|---|
| Hero headline and intro | `index.md` |
| About Dr. Mallika Kenia (+ photo) | `_sections/about.md` |
| Treatment cards (one file each, ordered by `weight`) | `_treatments/*.md` |
| "Our approach" cards | `_data/features.yml` |
| Address, phone, email, hours, Google Map | `_data/contact.yml` |
| WhatsApp number and pre-filled message | `_config.yml` → `whatsapp` |
| Navigation links | `_data/menus.yml` |
| Social links in footer | `_data/social.yml` |
| Colours | `assets/css/style.scss` (top of file) |
| Section styles | `_sass/_site.scss` |

## Adding the logo

Put the logo file in `images/logo/` and set `logo.desktop` (and optionally
`logo.mobile`) in `_config.yml`. Until then the header shows a text wordmark.
Replace `images/favicon.svg` for the browser-tab icon.
