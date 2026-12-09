# SEO audit — favourrobert.com

Audit only. Nothing was changed, created or deployed for this report.

Every finding is marked **Verified** (inspected the code or tested the live site),
**Not verified** (couldn't confirm) or **Recommendation** (proposed work).

---

## 1. Overall assessment

The site is technically sound and fast, but it is close to invisible to search engines. It has
no sitemap, no robots.txt, no canonical tags, no structured data and no social sharing metadata.
Its headings are written as design statements rather than descriptions of your services, so a
searcher looking for "SaaS email copywriter" finds no matching text in the page structure.

The good news: every case study is substantial (1,445–3,653 words each), which is exactly what
ranks for competitive service keywords. The content is there. What's missing is the scaffolding
that lets Google understand and surface it.

**Priority:** fix indexing infrastructure first (sitemap, robots, canonicals), then retitle the
pages around your services. Those two changes matter more than anything else on this list.

---

## 2. Technical SEO

| Item | Finding | Status |
|---|---|---|
| Page title (homepage) | `Favour Robert — Email Copywriter & Strategist` — clear, 47 characters, contains your main keyword | Verified — correct |
| Meta description (homepage) | Present, 186 characters, mentions B2B SaaS, lifecycle, lead nurture, onboarding, trial-to-paid, retention | Verified — slightly long; Google truncates around 160 |
| Titles on case studies | `Rillwork Lead Capture & Nurture · Favour Robert` and similar — brand names a stranger doesn't know | Verified — weak |
| Meta description on case studies | Missing on all six pages | Verified — critical gap |
| Meta robots | No `<meta name="robots">` anywhere, so nothing blocks crawling | Verified — fine |
| Canonical URLs | Missing on all seven pages | Verified — critical gap |
| XML sitemap | `https://www.favourrobert.com/sitemap.xml` returns **404** | Verified — critical gap |
| robots.txt | Returns **404**. Not blocking, but no sitemap pointer either | Verified — critical gap |
| HTTPS | Working. `Strict-Transport-Security: max-age=63072000` present | Verified — correct |
| Preferred domain | Bare domain issues a **308** to `www`, which serves 200. Consistent, one canonical host | Verified — correct |
| URL structure | Clean paths: `/work/docs/rillwork-lead-capture`. Vercel strips `.html` via `cleanUrls` | Verified — good |
| Semantic HTML | `<section>`, `<header>`, `<nav>`, `<ol>` used properly; `<html lang="en">` set | Verified — good |
| Crawlability | All five linked case studies return 200 and are reachable from the homepage | Verified — good |
| Accidental restrictions | None found. Drafts correctly excluded (`LAUNCH.md` → 404, `work/full/` → 404) | Verified — good |

One structural note worth knowing: `vercel.json` sets `cleanUrls: true`, so both
`/work/docs/rillwork-lead-capture.html` and `/work/docs/rillwork-lead-capture` resolve, the
second after a 308 redirect. Without canonical tags, Google sees those as two URLs for one page.
This is the practical reason the canonicals matter here.

---

## 3. On-page SEO

### Headings

Every page has exactly one H1, which is structurally correct. The problem is what they say.

| Page | Current H1 | Issue |
|---|---|---|
| Homepage | "I like making words work a little harder" | A slogan. Contains no keyword and tells a searcher nothing about your service |
| Lifecycle strategy | "Rillwork Lifecycle Strategy" | Brand name only |
| Lead capture | "Rillwork Lead Capture & Nurture" | Brand name only |
| Activation | "Welcome & User Activation" | Descriptive, but no service keyword |
| Trial conversion | "Free Trial Conversion" | Two pages share this exact H1 |
| Retention | "Retention & Win-Back" | Fine, generic |

The homepage H2s have the same issue: "Five projects, each with one job to do", "What I actually
do all day", "How the words get to the inbox". They're good writing and poor SEO. None contains
a phrase someone would search.

**Duplicate H1s across two different pages** (trial conversion appears twice — once as
`dealintent-trial-to-paid.html` and once as `rillwork-trial-conversion.html`) means Google may
treat them as competing versions of the same thing.

### Content

| Page | Words | Assessment |
|---|---|---|
| Homepage | 971 | Thin for a service page ranking internationally |
| Dealintent trial | 1,445 | Solid |
| Rillwork activation | 2,787 | Strong |
| Rillwork lead capture | 3,653 | Strong |
| Rillwork lifecycle | 2,035 | Good |
| Rillwork retention | 3,070 | Strong |
| Rillwork trial | 2,934 | Strong |

The case studies are genuinely deep. The homepage is the weak link, and it's the page that
should rank for "email copywriter for B2B SaaS".

### Images

Only one image exists on the whole site: the hero photo at [index.html:50](index.html:50),
`alt="Favour Robert"` with explicit width and height. That's correct practice — the alt is
present and the dimensions prevent layout shift. It could be more descriptive ("Favour Robert,
email copywriter") but it isn't broken.

### Internal linking — the biggest on-page problem

**The six case-study pages contain zero links.** Verified by counting `href=` occurrences in
every file: `grep -c 'href=' work/docs/rillwork-lead-capture.html` returns **0**, confirmed
against the live page too.

That means a crawler reaching a case study has no path back to your homepage, to your contact
page, or to any other case study. They are dead ends. For a portfolio whose entire purpose is
to convert visitors into clients, this hurts twice: it strands readers who want to hire you, and
it gives Google no authority flow between your pages.

There is CSS for a back-link (`.case-nav-back` at [styles.css:1307](styles.css:1307)) but no
matching markup in any document.

### Case study discoverability

They are indexable — linked from the homepage, returning 200, substantial content. But with no
descriptions, no canonicals and no inbound links, Google has little to rank them on.

---

## 4. Structured data

No JSON-LD exists on any page. Verified: `grep -c "ld+json" index.html` returns 0.

Three types would fit naturally:

| Type | Why it fits |
|---|---|
| `Person` | You're a named individual with a job title, employer history and profile links already on the page |
| `WebSite` | Enables the sitename in search results |
| `ProfessionalService` | Would let you declare the service offered and territory served |

None of these require inventing facts — the LinkedIn URL, Upwork profile, Calendly link,
employer and role are all already in the HTML.

---

## 5. Social sharing

Nothing is configured. Verified against the live homepage: no `og:` properties, no
`twitter:` meta, no canonical.

| Item | Status |
|---|---|
| Open Graph title/description/image | Missing |
| Twitter/X card | Missing |
| Preview image | Missing — sharers will fall back to the favicon or nothing |
| Favicon | Present and working (`assets/favicon.png`, referenced twice — once as `icon`, once as `apple-touch-icon`) |

This matters for you specifically because you send the link in cold DMs and emails. When a
founder clicks your link in a message, the unfurl is often the first impression. Right now it
unfurls as bare text.

---

## 6. Performance and mobile

| Item | Finding | Status |
|---|---|---|
| Render-blocking resources | One CSS file, no `@import` chains | Verified — good |
| Fonts | Two Google Fonts requests, both `preconnect`ed | Verified — acceptable |
| JavaScript | `script.js` is 7KB, loaded with `defer` | Verified — good |
| Hero image | 53KB JPEG with explicit dimensions and `loading="eager"` | Verified — good |
| Mobile responsiveness | Breakpoints at 860/760/660/620/560px; case studies adapted at 640/460px | Verified — good |
| Core Web Vitals | Cannot measure without running Lighthouse or PageSpeed Insights | **Not verified** |
| Cache headers | Assets cached per `vercel.json`; HTML set to `max-age=0, must-revalidate` | Verified — reasonable |

Performance is not a concern. The site is small and simple.

---

## 7. Keyword strategy

Evaluated against existing copy, not against what should be stuffed in.

| Target keyword | Currently present? | Natural fit? |
|---|---|---|
| B2B SaaS email copywriter | Yes — "B2B SaaS" appears 3×, "email copywriter" 4× | Strong. Already the meta description's framing |
| SaaS email copywriter | Partially — "SaaS" and "email copywriter" appear but not adjacent | Strong |
| SaaS email marketing strategist | Yes — meta description says "email marketing strategist for B2B SaaS brands" | Strong |
| Lifecycle email marketing | Yes — "lifecycle" appears 17× | Strongest term on the site |
| Email nurture sequence copywriter | Partially — "nurture" 4×, mostly in project labels | Good |
| SaaS onboarding email copywriter | Partially — "onboarding" 3× | Good |
| Customer retention email strategy | Yes — "retention" 11×, "win-back" 6× | Strong |

Your positioning already matches these searches. The vocabulary is right. The issue is placement:
the terms live in body copy and project labels, while the headings — the strongest ranking signal
on a page — carry none of them.

**Recommendation:** move existing vocabulary into the headings rather than adding new words.
"Lifecycle email marketing for B2B SaaS" is a heading you can write from terms already on the
page. Nothing needs forcing.

---

## 8. Google Search readiness

| Question | Answer |
|---|---|
| Technically ready to be indexed? | Yes — crawlable, fast, mobile-friendly, no blockers |
| Will it rank well? | Unlikely in its current state. No sitemap, no descriptions, headings don't describe services |
| Is a sitemap available? | No — 404 |
| Issues preventing indexing? | None found. Nothing blocks Google |
| External configuration needed? | Yes — see below |

### External steps you need to take

1. **Google Search Console** — add the property for `favourrobert.com`, verify ownership (DNS TXT
   record is easiest since you control DNS), then submit the sitemap once it exists.
2. **Bing Webmaster Tools** — optional, but it imports from Search Console in one click.
3. **Google Business Profile** — only if you want local visibility. Probably not relevant for
   international client work.

---

## 9. Ranked recommendations

Ordered by impact relative to effort.

| # | Change | Why first | Effort |
|---|---|---|---|
| 1 | Add `sitemap.xml` listing all seven pages | Without it, discovery depends entirely on links you don't have | Small |
| 2 | Add `robots.txt` pointing at the sitemap | Standard practice, pairs with #1 | Trivial |
| 3 | Add canonical tags to all seven pages | Resolves the `.html` vs clean-URL duplication | Small |
| 4 | Add meta descriptions to the six case studies | Every page shared now has none | Small |
| 5 | Rewrite homepage H1 and H2s using existing vocabulary | Headings are the strongest on-page signal | Medium |
| 6 | Add a back-link to the homepage on every case study | Fixes the dead-end problem and helps conversion | Small |
| 7 | Add Open Graph and Twitter card tags | Controls how your link looks in DMs and email | Small |
| 8 | Add JSON-LD `Person` and `WebSite` schema | Helps Google identify you as a person and entity | Small |
| 9 | Differentiate the two trial-conversion titles and H1s | Removes duplicate-content ambiguity | Trivial |
| 10 | Expand homepage copy toward 1,500 words | Gives the money page something to rank on | Large |

Items 1–4 are pure additions with no design impact. Items 5 and 10 change visible copy, so they
need your approval on wording before implementation.

---

## 10. What is already correct

Worth stating plainly, because it means the foundation is solid:

- HTTPS with HSTS, single canonical host, consistent www redirect
- Clean, readable URL structure
- Valid semantic HTML with `lang` attribute
- Correct viewport and full mobile adaptation, including the case studies
- Deferred JavaScript, preconnected fonts, sized images
- Substantial, genuinely useful case-study content
- Keyword vocabulary that matches real search demand
- Draft files correctly excluded from the public site
- No accidental indexing restrictions

---

## 11. Not verified

Honest gaps in this audit:

- **Core Web Vitals** — requires running Lighthouse or PageSpeed Insights against the live site.
  I inspected the code but did not measure field or lab data.
- **Actual search rankings** — cannot be assessed without Search Console data, which needs your
  verification step.
- **Indexation status** — whether Google has crawled the site yet. Check with `site:favourrobert.com`
  once Search Console is connected.
- **Whether the site has been submitted anywhere** — I found no evidence of prior submission.
