# Fahim Warid Jishad — Portfolio & ATS-Friendly CV

A Dark Luxury personal portfolio website and automated ATS-friendly CV system built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Lucide Icons**.

---

## The ONE File You Edit for Future Updates

> **`src/data/siteConfig.ts`**

All personal data, contact details, social links, jobs, education, skills, certifications, and case studies live in this **single file**, organized into 8 clearly commented sections:

1. `personalInfo` — Personal Information (name, title, location, portrait, CV filename, languages)
2. `contactInfo` — Contact Information (email, phone, WhatsApp, form endpoint)
3. `socialLinks` — Social Media Links (LinkedIn)
4. `siteConfig.experience` — Professional Experience
5. `siteConfig.education` — Education
6. `siteConfig.skills` — Skills (5 categorized groups)
7. `siteConfig.certifications` — Certifications
8. `siteConfig.portfolio` — Projects and Case Studies

---

## Quick How-To Guides

### 1. How to Add a New Job
1. Open **`src/data/siteConfig.ts`** and scroll to **`4. PROFESSIONAL EXPERIENCE`**.
2. Copy one existing object inside `experience.items: [ ... ]` and paste it at the **top** (newest role first).
3. Update `id`, `period`, `role`, `company`, `employmentType`, `location`, `summary`, and `responsibilities`.
4. Save — the website updates automatically! Run `npm run cv:generate` to update your downloadable PDF CV too.

### 2. How to Add a Certificate
1. Open **`src/data/siteConfig.ts`** and scroll to **`7. CERTIFICATIONS`**.
2. Copy one object inside `certifications.items: [ ... ]` (or replace the existing editable placeholder).
3. Update `id`, `title`, `issuer`, `platform`, `status`, `dateLabel`, `verificationLabel`, and `description`.
4. Remove `isPlaceholder: true` so it displays with the verified gold checkmark.
5. Run `npm run cv:generate` to update your PDF CV.

### 3. How to Add a Project or Case Study
1. Open **`src/data/siteConfig.ts`** and scroll to **`8. PROJECTS & CASE STUDIES`**.
2. Copy one object inside `portfolio.items: [ ... ]`.
3. Give it a unique `id`, next `index` (e.g. `'06'`), `code` (e.g. `'CS-06'`), `category`, honest `classification` (`'Concept Project' | 'Self-Initiated Project' | 'Strategy Demonstration' | 'Practice Project'`), and pick a `plateVariant` (`'optera' | 'education' | 'googleAds' | 'seoGrowth' | 'automation'`).
4. Fill in the 10-part documentation fields (`overview`, `businessProblem`, `objectives`, `targetAudience`, `researchAndStrategy`, `strategyDeepDive`, `tools`, `executionProcess`, `expectedOutcomes`, `keyLearning`, `disclaimer`).
5. Save and run `npm run cv:generate` if you want it listed on your CV.

### 4. How to Update Your Contact Information
1. Open **`src/data/siteConfig.ts`** and edit **`2. CONTACT INFORMATION`** (`contactInfo`) or **`3. SOCIAL MEDIA LINKS`** (`socialLinks`) at the top.
2. Email, Phone card, WhatsApp card, `Call Phone` button, `WhatsApp Chat` button, and LinkedIn link **all update automatically** from that single block.
3. To receive live form emails on Vercel, paste a free [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com) endpoint URL into `contactInfo.formEndpoint`.

### 5. How to Update Your CV (HTML, Markdown & PDF)
After making any change in **`src/data/siteConfig.ts`**, run **one command**:

```bash
npm run cv:generate
```

This automatically regenerates:
- `cv/Fahim-Warid-Jishad-CV.html` (ATS-friendly printable HTML source)
- `cv/Fahim-Warid-Jishad-CV.md` (editable Markdown copy for Word/Google Docs)
- `public/cv/Fahim-Warid-Jishad-CV.pdf` (served directly by all **Download CV** buttons)

*(If you run on a machine without Edge/Chrome installed, open `cv/Fahim-Warid-Jishad-CV.html` in a browser and press `Ctrl + P → Save as PDF` to `public/cv/Fahim-Warid-Jishad-CV.pdf`.)*

### 6. How to Deploy the Updated Website to Vercel
1. Verify everything locally:
   ```bash
   npm run cv:generate
   npm run build
   ```
2. Push your updates to GitHub:
   ```bash
   git add .
   git commit -m "Update portfolio details and CV"
   git push
   ```
3. **First-time deploy:** Import your repository at [vercel.com/new](https://vercel.com/new) (Framework: **Vite**, Build Command: `npm run build`, Output Directory: `dist`) and click **Deploy**. `vercel.json` is already configured.
4. **Future updates:** Every `git push` triggers an automatic free Vercel rebuild and redeploy.
5. After your first live deploy, replace `https://your-domain.vercel.app` inside `personalInfo.siteUrlPlaceholder`, `index.html`, `public/robots.txt`, and `public/sitemap.xml`, then run `npm run cv:generate` and push.

---

## Local Development Commands

```bash
npm install          # Install dependencies
npm run dev          # Start local dev server with live reload
npm run cv:generate  # Regenerate HTML, Markdown & PDF CV from siteConfig.ts
npm run typecheck    # Verify TypeScript types
npm run build        # Build production bundle in dist/
npm run preview      # Preview production build locally
```
