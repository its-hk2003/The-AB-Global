# AB GLOBAL — Official Website Repository (`https://theabglobal.in`)

**Technology Meets Creativity.** SEO-Optimized Digital Marketing, Branding, Paid Media & Web Engineering Agency (Malviya Nagar, Jaipur, India).

This repository is pre-configured for **GitHub Pages** and the custom domain **`theabglobal.in`** (purchased on **Wix Studio**).

---

## Repository Structure

```text
.
├── .github/workflows/
│   └── deploy.yml              # CI/CD: lint + vitest + build + GitHub Pages deploy (keeps CNAME)
├── public/
│   ├── .nojekyll               # Prevents GitHub Pages Jekyll from skipping static assets
│   ├── 404.html                # Redirects unknown subpaths cleanly back to the homepage
│   ├── CNAME                   # Custom domain `theabglobal.in` copied into ./dist/CNAME
│   ├── robots.txt              # Search engine crawler rules + XML sitemap pointer
│   ├── sitemap.xml             # Google Search Console XML sitemap for https://theabglobal.in/
│   └── images/
│       ├── brand/              # AB GLOBAL official logo
│       └── clients/            # Partner & verified Google review client logos
├── src/
│   ├── __tests__/              # Automated Vitest validation, SEO & UI tests
│   ├── assets/images/          # Bundled studio & service showcase photography
│   ├── components/             # Modular React UI sections & interactive modals
│   ├── data/agencyData.ts      # Services, portfolio, industries, FAQs, Google reviews & blog SEO articles
│   ├── utils/                  # Procedural canvas displacement helpers
│   ├── App.tsx
│   ├── index.css               # Tailwind CSS v4 theme tokens & utilities
│   └── main.tsx
├── .env.example                # Optional build-time variables (Web3Forms / hCaptcha)
├── index.html                  # SEO meta tags, OpenGraph/Twitter cards, Geo tags & JSON-LD Schema
├── package.json
├── tsconfig.json
├── vite.config.ts              # Configured with `base: './'` and chunk splitting
└── vitest.config.ts
```

---

## Local Development & Verification

```bash
npm install
npm run dev      # Start local dev server (http://localhost:3000)
npm test         # Run automated form, security, SEO, and UI test suite
npm run lint     # Run TypeScript check
npm run build    # Build production static bundle into ./dist
```

---

## Live Deployment via GitHub Pages

1. Push the latest changes from AI Studio to the **`main`** branch of `its-hk2003/The-AB-Global`.
2. Keep the repository **Public** *(GitHub Free accounts turn off GitHub Pages if toggled Private)*, then open **Settings → Pages → Build and deployment → Source** and ensure it is set to **GitHub Actions** *(never **Deploy from a branch** → `main`)*.
3. Every push to `main` (or manual run via **Actions → Deploy AB GLOBAL to GitHub Pages → Run workflow**) builds `./dist` (including `CNAME`, `sitemap.xml`, and `robots.txt`) and publishes to **`https://theabglobal.in/`**.

---

## Connecting `theabglobal.in` Bought on Wix Studio

### Step 1: Update DNS Records inside Wix Studio

1. Sign in to **Wix Studio / Wix Dashboard** and click your profile → **Domains**.
2. Click **`...` (More Actions)** next to **`theabglobal.in`** → **Manage DNS Records**.
3. Under **A (Host)** records for **`@`** (or blank host pointing to `theabglobal.in`):
   - Remove any default Wix parking IP, and add **all 4 GitHub Pages IPv4 `A` records**:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
4. Under **CNAME (Aliases)** records:
   - Edit or create **`www`** (`www.theabglobal.in`) and point it to:
     - `its-hk2003.github.io` *(do NOT add `/The-AB-Global` or `https://`)*.
5. Save DNS changes *(DNS propagation takes ~15–60 minutes, up to 24 hours globally)*.

### Step 2: Bind `theabglobal.in` & Enable HTTPS on GitHub

1. Open GitHub → `its-hk2003/The-AB-Global` → **Settings → Pages**.
2. Confirm **Source** is **GitHub Actions**.
3. Under **Custom domain**, enter **`theabglobal.in`** and click **Save**.
4. Wait until **DNS check successful** turns green, then check **Enforce HTTPS** so **`https://theabglobal.in`** and **`https://www.theabglobal.in`** load securely with a free SSL certificate.

### Step 3: Submit Sitemap to Google Search Console (Fastest Ranking)

1. Open [Google Search Console](https://search.google.com/search-console) and add property **`https://theabglobal.in`**.
2. Verify ownership via DNS TXT record in Wix Studio (or HTML verification).
3. Under **Sitemaps**, submit **`https://theabglobal.in/sitemap.xml`** and request indexing for `https://theabglobal.in/`.
