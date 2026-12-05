# favour. — portfolio site

Static site. No build step, no dependencies. Open `index.html` in a browser.

```
portfolio/
├── index.html home: nav, hero, work, process, contact, footer
├── styles.css all styling; tokens live on :root
├── script.js scroll reveal, nav shrink, reading progress, scroll-spy
├── assets/
│ ├── 10.jpg hero photo (140px round, natural colour)
│ ├── favicon.png square crop of the same photo, 180×180
│ └── work/ email screenshots for the case studies (optional)
└── work/
  ├── rillwork-lifecycle-strategy.html
  ├── rillwork-lead-capture.html
  ├── rillwork-activation.html
  ├── dealintent-trial-to-paid.html
  └── rillwork-retention-winback.html
```

`work/full/` holds the earlier long-form case pages, kept for reference.

## Before it goes live

All links are live: email (`hello@favourrobert.com`), LinkedIn, Upwork, Calendly and the
resume. The resume points at a shared
Google Drive file, so if you delete or move it there, update the nav link in `index.html`
(and make sure the file's sharing is still "anyone with the link").

The `<figure>` blocks in the case-study pages point at files in `assets/work/`. A missing
file hides its own figure, so the pages read fine without screenshots. Drop the real images
in when you have them.

## The five case studies

These are B2B SaaS email marketing strategy projects. Campaign results, metrics
and testimonials are not claimed anywhere. The visible project names are descriptive work names: Lifecycle Strategy,
Lead Capture & Nurture, Welcome & User Activation, Free Trial Conversion, and
Retention & Win-Back. The product names (Rillwork, Blinkmetrics,
DealIntent) appear inside the case studies themselves. The other four
pages follow the same four-part shape:

- **The situation** — what the product was up against
- **What I built** — the work, flow by flow and email by email
- **Decisions** — the choices that shaped it, and why
- **What I'd test** — what is still an assumption

That last section is doing real work. It shows judgement without needing a client to vouch
for you.

## Design tokens

All colour and type is defined once on `:root` in `styles.css`:

| Token | Value | Use |
|---|---|---|
| `--cream` | `#F3EEE3` | page background |
| `--ink` | `#111111` | text, primary buttons, dark tiles |
| `--orange` | `#D9541E` | accent — underline, hover, active, small dots |
| `--muted` | `rgba(17,17,17,.72)` | secondary text |
| `--line` | `rgba(17,17,17,.1)` | borders and dividers |
| `--font-display` | Inter Tight | headlines and UI |
| `--font-serif` | Playfair Display italic | one emphasised phrase per heading |
| `--font-body` | Inter | body copy |

Orange is used as an accent and as a fill on the dark statement band and primary CTA.

## The hero underline

An empty `.uline__bar` span under "a little harder." It is absolutely positioned, with a
curved `border-bottom` in orange, and animates from `scaleX(0)` to `scaleX(1)` on load. It
is disabled under `prefers-reduced-motion`.
