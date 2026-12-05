# Launching this site on Vercel

Your site is static: HTML, one CSS file, one JS file, a PDF and an `assets` folder. Vercel
serves the folder as-is on its free plan, with HTTPS set up for you.

---

## Before you start

**Upload the `portfolio` folder only.** These are the site files:

```
portfolio/
  index.html          ← your homepage
  styles.css
  script.js
  vercel.json         ← tells Vercel this is a static site (already added)
  assets/             ← photo, favicon, resume PDF
  work/docs/*.html    ← the case studies
```

Leave these out of the upload — they are drafts, not part of the site:

```
*.md                  the source copy files (rillwork-*.md, getinboxzero-*.md, LAUNCH.md)
preview/              the mobile preview image and its build script
```

Vercel will serve a `.md` file if it's there, but you don't want visitors finding your notes.
Easiest way: sort by type and skip the `.md` files when you drag, or delete them from your
upload copy.

---

## Step 1 — Make a Vercel account

Go to **vercel.com** and sign up. Signing in with GitHub or Google is fine; it's your login,
not something you hand to me. Stay on the **Hobby** (free) plan.

## Step 2 — Upload the folder

1. In the dashboard, click **Add New… → Project**.
2. Choose the upload route, not "Import Git Repository". Vercel calls it **Deploy from a
   template or no framework** in some versions of the UI; look for the box that lets you drag
   files, or for an option like **"Deploy without Git"**.

   If you only see a list of repos, there is a link under it — usually "Deploy without a
   repository" or "Upload your files" — that opens the drag box.

3. Drag the `portfolio` folder into that box.

   **Important:** the site's `index.html` must end up at the top level of the upload. If
   Vercel shows a folder called `portfolio` with `index.html` inside it, upload the *contents*
   instead, or set the root directory to `portfolio` in the project settings.

4. Vercel may ask what kind of project this is. Choose **Other** / **No framework**. There is
   nothing to build: no build command, no output directory. Leave both blank.

5. Click **Deploy**. It takes about a minute.

**Check it works:** open the `your-project.vercel.app` address it gives you, on your phone.
If the site loads there, the upload is done and the rest is just your domain.

## Step 3 — Add your domain

1. Open the project → **Settings → Domains**.
2. Type your bare domain (`favourrobert.com`) and click **Add**.
3. Add `www.favourrobert.com` as well.
4. Vercel shows you the DNS records it wants. Leave that page open.

## Step 4 — Point the domain at Vercel

Log in where you bought the domain, open its **DNS** settings, and add the records Vercel
listed. With GoDaddy, Namecheap and others this is on the domain's own page, not the hosting
page.

| Type | Name | Value |
|---|---|---|
| `A` | `@` | `76.76.21.21` |
| `CNAME` | `www` | `cname.vercel-dns.com` |

Use the values Vercel shows you if they differ from the table. Delete any old `A` or `CNAME`
record that points the domain somewhere else, but **keep your `MX` records** — those carry
your email.

**Check it works:** give DNS 10–60 minutes, then open `https://yourdomain.com` on mobile
data. The padlock should be there; Vercel issues the certificate automatically once the DNS
resolves.

---

## Updating the site later

Edit the files in `portfolio/`, then in the project click **Deployments → Create new**, and
drag the folder in again. Vercel keeps every past deployment, so you can go back to an older
one in one click if a change breaks something.

## Things that trip people up

| Symptom | Cause |
|---|---|
| The deployed site is a directory listing, or the homepage 404s | `index.html` isn't at the upload root. Re-upload the folder's contents. |
| Vercel asks for a build command | It thinks this is a framework. Pick **Other** and leave build settings empty. |
| Works on `www`, not the bare domain (or the reverse) | Only one domain was added. Add both. |
| Certificate never issues | DNS hasn't propagated yet, or two `A` records exist for `@`. |
| Email stops arriving | You deleted the `MX` records while clearing DNS. Put them back. |
| Changes don't show | Browser cache. Hard-refresh with Ctrl+F5, or check on mobile data. |
| Preview image missing | `preview/` was left out — that's fine, it's only for you. |

## Why there's a `vercel.json`

It tells Vercel three things: treat this as static files with no build step, cache the photo
and PDF for a long time (so they load fast), and don't cache the case studies so aggressively
(so your edits appear). You don't need to touch it.
