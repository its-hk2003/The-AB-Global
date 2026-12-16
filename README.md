# AB GLOBAL — Official Website Repository

**Technology Meets Creativity.** Digital Marketing, Branding, Paid Media & Web Engineering Agency (Jaipur, India).

This repository is structured for **zero-backend static hosting** on **GitHub Pages** (`https://<username>.github.io/<repo>/`) and **Custom Domains** (`https://yourdomain.com`).

---

## Repository Structure

```text
.
├── .github/workflows/
│   └── deploy.yml              # CI/CD: lint + vitest + build + GitHub Pages deploy
├── public/
│   ├── .nojekyll               # Prevents GitHub Pages Jekyll from skipping static assets
│   ├── 404.html                # Redirects unknown subpaths cleanly back to the homepage
│   ├── CNAME.example           # Template: rename to `public/CNAME` for custom domain builds
│   ├── robots.txt              # Search engine crawler permissions
│   └── images/
│       ├── brand/              # AB GLOBAL official logo
│       └── clients/            # Partner & verified Google review client logos
├── src/
│   ├── __tests__/              # Automated Vitest validation & UI tests
│   ├── assets/images/          # Bundled studio & service showcase photography
│   ├── components/             # Modular React UI sections & interactive modals
│   ├── data/agencyData.ts      # Services, clients, Google reviews, blogs, social & contact data
│   ├── utils/                  # Procedural canvas displacement helpers
│   ├── App.tsx
│   ├── index.css               # Tailwind CSS v4 theme tokens & utilities
│   └── main.tsx
├── .env.example                # Optional build-time variables (Web3Forms / hCaptcha)
├── index.html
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
npm test         # Run automated form, security, and UI test suite
npm run lint     # Run TypeScript check
npm run build    # Build production static bundle into ./dist
```

---

## Live Deployment via GitHub Pages

1. Create a new repository on GitHub (for example `ab-global-website`).
2. Push this repository to `main`:

```bash
git remote add origin https://github.com/<your-username>/<your-repo>.git
git branch -M main
git push -u origin main
```

3. Keep the repository **Public** *(GitHub Free accounts automatically turn off GitHub Pages if a repository is made Private)*, then open **Settings → Pages → Build and deployment → Source** and set it to **GitHub Actions** (never **Deploy from a branch** → `main`).
   > **Important:** Whenever a repository is toggled Private → Public, GitHub resets Pages settings. If you pick **Deploy from a branch** (`main`), Actions runs `pages build and deployment` and serves raw unbuilt source code (white page). Always choose **Source: GitHub Actions**, then run **`Deploy AB GLOBAL to GitHub Pages`** from the **Actions** tab.
4. *(Optional — Override Web3Forms Email Key)*: The agency's Web3Forms public access key is configured by default. If you ever rotate it, add `VITE_WEB3FORMS_ACCESS_KEY` under **Settings → Secrets and variables → Actions → Secrets**.
5. Every push to `main` (or manual run via **Actions → Deploy AB GLOBAL to GitHub Pages → Run workflow**) automatically runs typecheck, tests, Vite build, and deploys `./dist` to GitHub Pages.

---

## Connecting Your Purchased Custom Domain

Once GitHub Pages is active, connect the domain you purchased in **two steps**:

### Step 1: Add DNS Records at Your Domain Registrar (GoDaddy, Namecheap, Hostinger, Cloudflare, etc.)

- **If using your root domain (`yourdomain.com`):**
  Create **4 `A` records** for `@` (root) pointing to GitHub Pages IPs:
  - `185.199.108.153`
  - `185.199.109.153`
  - `185.199.110.153`
  - `185.199.111.153`
  *(Optional IPv6 `AAAA` records: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`)*

- **And for `www` (`www.yourdomain.com`):**
  Create a `CNAME` record for `www` pointing to:
  `<your-github-username>.github.io` *(do NOT add your repo name here)*.

### Step 2: Bind the Domain in GitHub Pages

1. On GitHub, go to **Settings → Pages → Custom domain**, enter `yourdomain.com` (or `www.yourdomain.com`), and click **Save**.
2. Wait for the DNS check to turn green (usually 5–30 minutes), then check **Enforce HTTPS** for a free SSL certificate.
3. *(Optional in CI/CD)*: Add a repository variable `CUSTOM_DOMAIN` (Settings → Secrets and variables → Actions → Variables) with `yourdomain.com`, or rename `public/CNAME.example` to `public/CNAME` containing only `yourdomain.com` so deployments preserve your domain file automatically.
