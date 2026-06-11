# SOC 2 Readiness Tool

Free SOC 2 compliance checker included with the SOC 2 Readiness Kit.

**Live tool features:**
- 60-point readiness checklist across all Trust Service Criteria (CC1–CC9, A1)
- Live compliance score with gap analysis
- Evidence Tracker: what to collect, which tools, how often, per control
- Etsy CTA footer linking to the full kit

---

## Deploy to Vercel (5 minutes, free)

### Option A: GitHub + Vercel (recommended)

1. Create a free account at **github.com**
2. Create a new repo called `soc2-readiness-tool`
3. Upload all files from this folder to the repo
4. Go to **vercel.com** → sign up free with GitHub
5. Click **Add New Project** → import `soc2-readiness-tool`
6. Click **Deploy** — Vite/React is auto-detected
7. Your tool is live at: `https://soc2-readiness-tool.vercel.app`
SOC 2 Readiness Tool:
https://soc2-readiness-tool.vercel.app
### Option B: Vercel CLI

```bash
npm install -g vercel
vercel
# Follow prompts, choose defaults
```

---

## After Deploying

1. Copy your live Vercel URL
2. Open `src/App.jsx`
3. Replace `YOUR_SHOP_NAME` in both Etsy URLs with your actual shop name
4. Commit the change — Vercel auto-redeploys in ~30 seconds

## Update Your Etsy ZIP

Add your live URL to the README.pdf inside your kit ZIP:

```
SOC 2 READINESS TOOLS (free, browser-based):
https://soc2-readiness-tool.vercel.app

No install required. Works on Mac, Windows, iPad.
```

---

## Local Development

```bash
npm install
npm run dev
# Open http://localhost:5173
```

## Build

```bash
npm run build
# Output in /dist
```
