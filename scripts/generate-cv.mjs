/**
 * Automated CV Generator — Reads directly from src/data/siteConfig.ts
 * -------------------------------------------------------------------
 * Usage:  npm run cv:generate
 * Outputs:
 *   1. cv/Fahim-Warid-Jishad-CV.html       (ATS-friendly printable HTML source)
 *   2. cv/Fahim-Warid-Jishad-CV.md         (Editable Markdown source)
 *   3. public/cv/Fahim-Warid-Jishad-CV.pdf (Generated via headless Edge/Chrome)
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const { personalInfo, contactInfo, socialLinks, siteConfig } = await import(
  pathToFileURL(path.join(rootDir, 'src', 'data', 'siteConfig.ts')).href
);

function escapeHtml(text) {
  return String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function isBracketPlaceholder(text) {
  return /\[[^\]]+\]/.test(String(text ?? ''));
}

function buildHtmlCv() {
  const experienceHtml = siteConfig.experience.items
    .map(
      (job) => `
      <div class="entry">
        <div class="entry-header">
          <span class="entry-title">${escapeHtml(job.role)} — ${escapeHtml(job.company)}</span>
          <span class="entry-date${isBracketPlaceholder(job.period) ? ' placeholder' : ''}">${escapeHtml(job.period)}</span>
        </div>
        <p class="entry-org${isBracketPlaceholder(job.location) || isBracketPlaceholder(job.employmentType) ? ' placeholder' : ''}">${
          job.location === job.employmentType
            ? escapeHtml(job.location)
            : `${escapeHtml(job.location)} · ${escapeHtml(job.employmentType)}`
        }</p>
        <ul>
          ${job.responsibilities.map((item) => `<li>${escapeHtml(item)}</li>`).join('\n          ')}
        </ul>
      </div>`,
    )
    .join('\n');

  const educationHtml = siteConfig.education.items
    .map(
      (edu) => `
      <div class="entry">
        <div class="entry-header">
          <span class="entry-title">${escapeHtml(edu.degree)}</span>
          <span class="entry-date${isBracketPlaceholder(edu.period) ? ' placeholder' : ''}">${escapeHtml(edu.period)} (${escapeHtml(edu.status)})</span>
        </div>
        <p class="entry-org">${escapeHtml(edu.institution)}</p>
        <p>${escapeHtml(edu.notes)}</p>
      </div>`,
    )
    .join('\n');

  const certsHtml = siteConfig.certifications.items
    .map(
      (cert) => `
      <div class="entry">
        <div class="entry-header">
          <span class="entry-title${cert.isPlaceholder ? ' placeholder' : ''}">${escapeHtml(cert.title)}</span>
          <span class="entry-date${isBracketPlaceholder(cert.dateLabel) ? ' placeholder' : ''}">${escapeHtml(cert.status)} · ${escapeHtml(cert.dateLabel)}</span>
        </div>
        <p class="entry-org${cert.isPlaceholder ? ' placeholder' : ''}">${escapeHtml(cert.issuer)} via ${escapeHtml(cert.platform)} · <span class="${isBracketPlaceholder(cert.verificationLabel) ? 'placeholder' : ''}">${escapeHtml(cert.verificationLabel)}</span></p>
        ${cert.isPlaceholder ? '' : `<p>${escapeHtml(cert.description)}</p>`}
      </div>`,
    )
    .join('\n');

  const skillsHtml = siteConfig.skills.categories
    .map((cat) => {
      const practical = cat.skills.filter((s) => s.tier === 'practical').map((s) => s.name);
      const basic = cat.skills
        .filter((s) => s.tier === 'basic')
        .map((s) => (s.note ? `${s.name} (${s.note})` : s.name));
      const working = cat.skills.filter((s) => s.tier === 'working').map((s) => s.name);

      if (cat.id === 'tools-platforms') {
        return `<p class="skill-row"><span class="skill-label">${escapeHtml(cat.title)} (Working Knowledge):</span> ${escapeHtml(working.join(', '))}.</p>`;
      }
      if (basic.length > 0 && practical.length > 0) {
        return `<p class="skill-row"><span class="skill-label">${escapeHtml(cat.title)}:</span> ${escapeHtml(practical.join(', '))}; <em>Basic / Foundational:</em> ${escapeHtml(basic.join(', '))}.</p>`;
      }
      if (basic.length > 0) {
        return `<p class="skill-row"><span class="skill-label">${escapeHtml(cat.title)} (Foundational / Basic):</span> ${escapeHtml(basic.join(', '))}.</p>`;
      }
      return `<p class="skill-row"><span class="skill-label">${escapeHtml(cat.title)}:</span> ${escapeHtml(practical.join(', '))}.</p>`;
    })
    .join('\n      ');

  const projectsHtml = siteConfig.portfolio.items
    .map(
      (proj) => `
      <div class="project-item">
        <strong>${escapeHtml(proj.index)}. ${escapeHtml(proj.title)} (${escapeHtml(proj.classification)}):</strong>
        ${escapeHtml(proj.summary)}
      </div>`,
    )
    .join('\n');

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>${escapeHtml(personalInfo.fullName)} — CV (ATS-Friendly)</title>
    <style>
      @page {
        size: A4;
        margin: 14mm 16mm;
      }
      * { box-sizing: border-box; }
      html, body {
        margin: 0;
        padding: 0;
        font-family: Arial, Helvetica, sans-serif;
        color: #161616;
        background: #ffffff;
        font-size: 9.75pt;
        line-height: 1.46;
      }
      h1 { margin: 0; font-size: 21pt; font-weight: 700; letter-spacing: 0.4px; color: #0f0f0f; }
      .subtitle { margin: 3pt 0 6pt; font-size: 10pt; font-weight: 700; color: #7c6028; letter-spacing: 0.25px; }
      .contact-line { margin: 0; font-size: 8.8pt; color: #3a3a3a; line-height: 1.5; }
      .contact-line a { color: #161616; text-decoration: none; }
      header { border-bottom: 1.5px solid #161616; padding-bottom: 9pt; margin-bottom: 11pt; }
      section { margin-bottom: 11pt; }
      h2 {
        margin: 0 0 5pt;
        font-size: 9.8pt;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 1px;
        color: #111111;
        border-bottom: 0.75px solid #c6a45c;
        padding-bottom: 2.5pt;
      }
      p { margin: 0 0 5pt; }
      .entry { margin-bottom: 8.5pt; page-break-inside: avoid; }
      .entry-header { display: flex; justify-content: space-between; align-items: baseline; gap: 10pt; }
      .entry-title { font-weight: 700; font-size: 9.8pt; color: #111111; }
      .entry-date { font-size: 8.7pt; color: #444444; white-space: nowrap; }
      .entry-org { font-size: 9pt; font-style: italic; color: #3d3d3d; margin: 1pt 0 3.5pt; }
      ul { margin: 0; padding-left: 14pt; }
      li { margin-bottom: 2.5pt; }
      .skill-row { margin-bottom: 3.5pt; }
      .skill-label { font-weight: 700; color: #111111; }
      .tag-note { font-size: 8.4pt; color: #555555; font-style: italic; }
      .project-item { margin-bottom: 6.5pt; page-break-inside: avoid; }
      .page-break-section { page-break-before: always; break-before: page; padding-top: 2pt; }
      .placeholder { color: #5b4922; }
      .footer-note {
        display: block;
        margin-top: 8pt;
        padding-top: 5pt;
        border-top: 0.5px solid #d4d4d4;
        font-size: 7.8pt;
        color: #666666;
      }
    </style>
  </head>
  <body>
    <header>
      <h1>${escapeHtml(personalInfo.fullName)}</h1>
      <p class="subtitle">${escapeHtml(personalInfo.title)} | ${escapeHtml(personalInfo.positioningLine.replace(/\s+\|\s+/g, ' | '))}</p>
      <p class="contact-line">
        ${escapeHtml(personalInfo.cvLocation)} &nbsp;|&nbsp;
        <a href="mailto:${escapeHtml(contactInfo.email)}">${escapeHtml(contactInfo.email)}</a> &nbsp;|&nbsp;
        <a href="tel:${escapeHtml(contactInfo.phone)}">${escapeHtml(contactInfo.phone)}</a> (Phone &amp; WhatsApp)
      </p>
      <p class="contact-line">
        LinkedIn: <a href="${escapeHtml(socialLinks.linkedin.url)}">${escapeHtml(socialLinks.linkedin.displayValue)}</a>
        &nbsp;|&nbsp; Portfolio: <span class="placeholder">${escapeHtml(personalInfo.siteUrlPlaceholder)}</span>
      </p>
    </header>

    <section>
      <h2>Professional Summary</h2>
      <p>${escapeHtml(siteConfig.about.paragraphs[0])}</p>
    </section>

    <section>
      <h2>Professional Experience</h2>
      ${experienceHtml}
    </section>

    <section>
      <h2>Education</h2>
      ${educationHtml}
    </section>

    <section>
      <h2>Certifications &amp; Completed Coursework</h2>
      ${certsHtml}
    </section>

    <section class="page-break-section">
      <h2>Core Skills &amp; Competencies</h2>
      ${skillsHtml}
    </section>

    <section>
      <h2>Selected Strategy &amp; Portfolio Case Studies</h2>
      <p class="tag-note">${escapeHtml(siteConfig.portfolio.disclosureNote)}</p>
      ${projectsHtml}
    </section>

    <section>
      <h2>Career Objective &amp; Availability</h2>
      <p>${escapeHtml(siteConfig.about.goalBody)}</p>
      <p class="skill-row"><span class="skill-label">Languages:</span> <span class="${isBracketPlaceholder(personalInfo.languagesLine) ? 'placeholder' : ''}">${escapeHtml(personalInfo.languagesLine)}</span></p>
    </section>

    <span class="footer-note">Auto-generated from src/data/siteConfig.ts via npm run cv:generate — replace any bracketed placeholders ([...]) with verified details before submitting job applications.</span>
  </body>
</html>
`;
}

function buildMarkdownCv() {
  const experienceMd = siteConfig.experience.items
    .map(
      (job) => `### ${job.role} — ${job.company}
*${job.location === job.employmentType ? job.location : `${job.location} · ${job.employmentType}`} | ${job.period}*
${job.responsibilities.map((r) => `- ${r}`).join('\n')}`,
    )
    .join('\n\n');

  const educationMd = siteConfig.education.items
    .map(
      (edu) => `### ${edu.degree}
*${edu.institution} | ${edu.period} (${edu.status})*
- ${edu.notes}`,
    )
    .join('\n\n');

  const certsMd = siteConfig.certifications.items
    .map(
      (cert) =>
        `- **${cert.title}** — ${cert.issuer} via ${cert.platform} (${cert.status} · ${cert.dateLabel}) · ${cert.verificationLabel}`,
    )
    .join('\n');

  const skillsMd = siteConfig.skills.categories
    .map((cat) => {
      const names = cat.skills.map((s) => (s.note ? `${s.name} (${s.note})` : s.name)).join(', ');
      return `- **${cat.title}:** ${names}.`;
    })
    .join('\n');

  const projectsMd = siteConfig.portfolio.items
    .map((proj) => `${proj.index}. **${proj.title}** *(${proj.classification})*: ${proj.summary}`)
    .join('\n');

  return `# ${personalInfo.fullName.toUpperCase()}
**${personalInfo.title} | ${personalInfo.positioningLine.replace(/\s+\|\s+/g, ' | ')}**

- **Location:** ${personalInfo.cvLocation}
- **Email:** ${contactInfo.email}
- **Phone / WhatsApp:** ${contactInfo.phone}
- **LinkedIn:** ${socialLinks.linkedin.url}
- **Portfolio:** ${personalInfo.siteUrlPlaceholder}

---

## PROFESSIONAL SUMMARY
${siteConfig.about.paragraphs[0]}

---

## PROFESSIONAL EXPERIENCE

${experienceMd}

---

## EDUCATION

${educationMd}

---

## CERTIFICATIONS & COMPLETED COURSEWORK
${certsMd}

---

## CORE SKILLS & COMPETENCIES
${skillsMd}

---

## SELECTED STRATEGY & PORTFOLIO CASE STUDIES
*${siteConfig.portfolio.disclosureNote}*

${projectsMd}

---

## CAREER OBJECTIVE & AVAILABILITY
${siteConfig.about.goalBody}

- **Languages:** ${personalInfo.languagesLine}

---
*Auto-generated from \`src/data/siteConfig.ts\` via \`npm run cv:generate\`.*
`;
}

function findBrowserExecutable() {
  const candidates = [
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ];
  return candidates.find((p) => fs.existsSync(p)) ?? null;
}

const cvDir = path.join(rootDir, 'cv');
const publicCvDir = path.join(rootDir, 'public', 'cv');
fs.mkdirSync(cvDir, { recursive: true });
fs.mkdirSync(publicCvDir, { recursive: true });

const htmlPath = path.join(cvDir, 'Fahim-Warid-Jishad-CV.html');
const mdPath = path.join(cvDir, 'Fahim-Warid-Jishad-CV.md');
const pdfDest = path.join(publicCvDir, personalInfo.cvDownloadName);

fs.writeFileSync(htmlPath, buildHtmlCv(), 'utf8');
fs.writeFileSync(mdPath, buildMarkdownCv(), 'utf8');
console.log('Generated:', path.relative(rootDir, htmlPath));
console.log('Generated:', path.relative(rootDir, mdPath));

const browser = findBrowserExecutable();
if (!browser) {
  console.warn(
    'No local Edge/Chrome executable found. Open cv/Fahim-Warid-Jishad-CV.html in your browser and Print -> Save as PDF to public/cv/' +
      personalInfo.cvDownloadName,
  );
  process.exit(0);
}

// Write to a space-free temp path first so Chromium CLI handles Windows paths reliably
const tmpPdf = path.join(os.tmpdir(), personalInfo.cvDownloadName);
const tmpProfile = path.join(os.tmpdir(), 'fwj-cv-pdf-profile');
const fileUrl = pathToFileURL(htmlPath).href;

execFileSync(
  browser,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    `--user-data-dir=${tmpProfile}`,
    `--print-to-pdf=${tmpPdf}`,
    fileUrl,
  ],
  { stdio: 'pipe' },
);

fs.copyFileSync(tmpPdf, pdfDest);
const size = fs.statSync(pdfDest).size;
console.log(`Generated: ${path.relative(rootDir, pdfDest)} (${size} bytes)`);
