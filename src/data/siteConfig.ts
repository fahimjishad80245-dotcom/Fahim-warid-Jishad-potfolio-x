import type { SiteConfig } from '../types/content';

/**
 * ============================================================================
 *  SINGLE SOURCE OF TRUTH — FAHIM WARID JISHAD PORTFOLIO & CV
 * ============================================================================
 *  Update your portfolio and CV by editing ONLY THIS FILE (`src/data/siteConfig.ts`).
 *  Every section on the website AND the generated CV (HTML, Markdown, PDF) read
 *  directly from the sections below:
 *
 *    1. PERSONAL INFORMATION        -> personalInfo
 *    2. CONTACT INFORMATION         -> contactInfo
 *    3. SOCIAL MEDIA LINKS          -> socialLinks
 *    4. PROFESSIONAL EXPERIENCE     -> siteConfig.experience
 *    5. EDUCATION                   -> siteConfig.education
 *    6. SKILLS                      -> siteConfig.skills
 *    7. CERTIFICATIONS              -> siteConfig.certifications
 *    8. PROJECTS & CASE STUDIES     -> siteConfig.portfolio
 *
 *  After editing this file:
 *    - Website updates automatically on reload / rebuild (`npm run build`)
 *    - Regenerate HTML, Markdown & PDF CV with: `npm run cv:generate`
 * ============================================================================
 */

/* ----------------------------------------------------------------------------
 * 1. PERSONAL INFORMATION
 *    Edit your name, headline, location, availability, portrait, or CV filename here.
 * ---------------------------------------------------------------------------- */
export const personalInfo = {
  fullName: 'Fahim Warid Jishad',
  headlineFirst: 'Fahim Warid',
  headlineLast: 'Jishad',
  monogram: 'FWJ',
  title: 'Digital Marketing Specialist',
  positioningLine: 'Performance Marketing  |  Social Media Strategy  |  Content & Video',
  location: 'Bangladesh · Remote Worldwide',
  cvLocation: 'Bangladesh (Open to Remote)',
  availabilityLabel: 'Open to remote roles, agencies & freelance work',
  // Replace public/images/portrait.jpg to swap your photo in both Hero & About
  portraitSrc: '/images/portrait.jpg',
  portraitAlt: 'Portrait of Fahim Warid Jishad, Digital Marketing Specialist',
  cvUrl: '/cv/Fahim-Warid-Jishad-CV.pdf',
  cvDownloadName: 'Fahim-Warid-Jishad-CV.pdf',
  // Update with your live domain after deploying to Vercel
  siteUrlPlaceholder: 'https://your-domain.vercel.app',
  // Editable CV-only line — replace with verified languages & proficiency
  languagesLine: '[Add Languages & Proficiency — e.g., Bangla (Native), English (Verify Level)]',
};

/* ----------------------------------------------------------------------------
 * 2. CONTACT INFORMATION
 *    Update email, phone, WhatsApp, or live form endpoint here ONCE.
 *    Contact cards, Call Phone button, WhatsApp Chat button, and CV update automatically.
 * ---------------------------------------------------------------------------- */
export const contactInfo = {
  email: 'fahim.w.jishad@gmail.com',
  phone: '+8801603756341',
  whatsapp: '+8801603756341',
  // Optional: paste a free Formspree or Web3Forms endpoint to enable live email delivery
  // e.g. 'https://formspree.io/f/yourFormId'
  formEndpoint: '',
};

/* ----------------------------------------------------------------------------
 * 3. SOCIAL MEDIA LINKS
 *    Add or update your verified social profiles here.
 *    (Do not add unverified or placeholder URLs as live profiles.)
 * ---------------------------------------------------------------------------- */
export const socialLinks = {
  linkedin: {
    label: 'LinkedIn',
    displayValue: 'linkedin.com/in/fahim-warid-jishad-10b77827a',
    url: 'https://www.linkedin.com/in/fahim-warid-jishad-10b77827a/',
    helper: 'Verified professional profile',
  },
};

const whatsappDigits = contactInfo.whatsapp.replace(/\D/g, '');

export const siteConfig: SiteConfig = {
  brand: {
    fullName: personalInfo.fullName,
    monogram: personalInfo.monogram,
    title: personalInfo.title,
    positioningLine: personalInfo.positioningLine,
    locationPlaceholder: personalInfo.location,
    availabilityLabel: personalInfo.availabilityLabel,
    portraitSrc: personalInfo.portraitSrc,
    portraitAlt: personalInfo.portraitAlt,
    cvUrl: personalInfo.cvUrl,
    cvDownloadName: personalInfo.cvDownloadName,
    linkedInUrl: socialLinks.linkedin.url,
    siteUrlPlaceholder: personalInfo.siteUrlPlaceholder,
  },

  nav: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#expertise' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#portfolio' },
    { label: 'Services', href: '#services' },
  ],

  hero: {
    eyebrow: personalInfo.title,
    headlineFirst: personalInfo.headlineFirst,
    headlineLast: personalInfo.headlineLast,
    intro:
      'Digital marketing professional with hands-on experience in social media operations, content planning, video editing, marketing, and sales—focused on combining creative clarity with structured performance strategy for modern brands.',
    primaryCta: { label: 'View Projects', href: '#portfolio' },
    secondaryCta: { label: 'Contact', href: '#contact' },
    cvCta: { label: 'Download CV' },
    metaNote: 'Portfolio & ATS CV · Factual, verified profile',
  },

  about: {
    eyebrow: 'About Me',
    statement: 'Connecting creative content operations with',
    statementHighlight: 'structured digital marketing.',
    paragraphs: [
      'I am Fahim Warid Jishad, a digital marketing professional with practical background in social media management, content planning, video editing, marketing, and sales. My experience across remote social media operations and customer-facing marketing roles has helped me understand how brand messaging, content consistency, and buyer communication work together.',
      'I focus on building clear digital marketing fundamentals—from audience research and campaign planning to short-form video execution, organic search basics, and clean tracking habits. Rather than relying on empty trends or guesswork, I aim to connect creative content with clear business objectives and measurable learning.',
      'Alongside my ongoing BBA in Finance & Banking at National University, Bangladesh, I actively strengthen my capabilities in performance marketing, analytics, and workflow automation through completed Coursera coursework and self-initiated strategy projects.',
    ],
    goalTitle: 'Professional Goal',
    goalBody:
      'To establish myself as a reliable Digital Marketing and Performance Marketing Specialist—contributing to international clients, remote teams, and digital marketing agencies while building a disciplined, long-term career in measurable growth.',
    principles: [
      {
        numeral: 'I',
        title: 'Strategy First',
        detail: 'Start with audience research, clear objectives, and honest channel fit.',
      },
      {
        numeral: 'II',
        title: 'Content With Purpose',
        detail: 'Pair short-form video and social content directly with brand positioning.',
      },
      {
        numeral: 'III',
        title: 'Continuous Learning',
        detail: 'Build practical fluency step by step—without overstating current skills.',
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * 6. SKILLS
   *    Add a new skill object inside any category's `skills` array.
   *    Use tier: 'practical' | 'basic' | 'working' (optional `note` tag).
   * -------------------------------------------------------------------------- */
  skills: {
    eyebrow: 'Expertise & Skills',
    heading: 'Structured Capabilities & Tool Stack',
    intro:
      'Skills are organized by discipline and transparently separated to distinguish practical experience from foundational (basic) knowledge and working tool familiarity.',
    honestyNote:
      'Credibility note: Basic / foundational skills and tools reflect active learning and working familiarity—not fabricated senior-level expertise.',
    categories: [
      {
        id: 'digital-marketing',
        index: '01',
        title: 'Digital Marketing',
        subtitle: 'Strategy, paid social, search basics & campaign planning',
        icon: 'target',
        skills: [
          { name: 'Digital Marketing Strategy', tier: 'practical' },
          { name: 'Meta Ads (Facebook & Instagram)', tier: 'practical' },
          { name: 'Google Ads', tier: 'basic', note: 'Basic' },
          { name: 'Social Media Marketing', tier: 'practical' },
          { name: 'SEO', tier: 'basic', note: 'Foundational' },
          { name: 'Content Marketing', tier: 'practical' },
          { name: 'Campaign Planning', tier: 'practical' },
          { name: 'Audience Research', tier: 'practical' },
          { name: 'Lead Generation', tier: 'practical' },
          { name: 'Conversion Rate Optimization', tier: 'basic', note: 'Basic' },
          { name: 'UTM Tracking', tier: 'basic', note: 'Foundational' },
          { name: 'Marketing Analytics', tier: 'basic', note: 'Foundational' },
        ],
      },
      {
        id: 'analytics-tracking',
        index: '02',
        title: 'Analytics & Tracking',
        subtitle: 'Measurement literacy, tagging & reporting foundations',
        icon: 'barChart',
        skills: [
          { name: 'Google Analytics 4 (GA4)', tier: 'basic', note: 'Foundational' },
          { name: 'Google Tag Manager', tier: 'basic', note: 'Basic' },
          { name: 'Meta Pixel', tier: 'basic', note: 'Basic' },
          { name: 'Google Search Console', tier: 'basic', note: 'Foundational' },
          { name: 'Looker Studio', tier: 'basic', note: 'Foundational' },
        ],
      },
      {
        id: 'creative-skills',
        index: '03',
        title: 'Creative Skills',
        subtitle: 'Short-form video production, scripting & content execution',
        icon: 'film',
        skills: [
          { name: 'Video Editing', tier: 'practical' },
          { name: 'Script Writing', tier: 'practical' },
          { name: 'Social Media Content Creation', tier: 'practical' },
          { name: 'Content Planning', tier: 'practical' },
          { name: 'Creative Strategy', tier: 'practical' },
          { name: 'Short-form Video Production', tier: 'practical' },
        ],
      },
      {
        id: 'tools-platforms',
        index: '04',
        title: 'Marketing Tools & Platforms',
        subtitle: 'Day-to-day platforms, creative tools, AI assistants & automation',
        disclaimer: 'Listed by working knowledge and familiarity—not classified as advanced mastery.',
        icon: 'wrench',
        skills: [
          { name: 'Meta Business Suite', tier: 'working' },
          { name: 'Google Ads', tier: 'working' },
          { name: 'Google Analytics', tier: 'working' },
          { name: 'Google Workspace', tier: 'working' },
          { name: 'Microsoft Office 365', tier: 'working' },
          { name: 'Canva', tier: 'working' },
          { name: 'CapCut', tier: 'working' },
          { name: 'ChatGPT', tier: 'working' },
          { name: 'Gemini', tier: 'working' },
          { name: 'Claude', tier: 'working' },
          { name: 'ElevenLabs', tier: 'working' },
          { name: 'Zapier', tier: 'working' },
          { name: 'n8n', tier: 'working' },
          { name: 'Salesforce', tier: 'working' },
          { name: 'HubSpot', tier: 'working' },
        ],
      },
      {
        id: 'soft-skills',
        index: '05',
        title: 'Soft Skills',
        subtitle: 'Remote collaboration, communication & execution discipline',
        icon: 'users',
        skills: [
          { name: 'Communication', tier: 'practical' },
          { name: 'Problem Solving', tier: 'practical' },
          { name: 'Time Management', tier: 'practical' },
          { name: 'Team Collaboration', tier: 'practical' },
          { name: 'Adaptability', tier: 'practical' },
          { name: 'Creativity', tier: 'practical' },
          { name: 'Leadership', tier: 'practical' },
        ],
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * 4. PROFESSIONAL EXPERIENCE
   *    To add a new job: copy one object inside `items: [...]`, paste it at
   *    the top (newest role first), and update period, role, company, summary,
   *    and responsibilities. Then run `npm run cv:generate` to update your PDF CV.
   * -------------------------------------------------------------------------- */
  experience: {
    eyebrow: 'Professional Experience',
    heading: 'Practical Roles & Operations Background',
    intro:
      'Confirmed employment roles presented accurately without invented performance metrics or fabricated business results.',
    items: [
      {
        id: 'garden-of-english',
        period: 'January 2025 – August 2026',
        role: 'Social Media Executive',
        company: 'Garden of English',
        employmentType: 'Remote',
        location: 'Remote',
        summary:
          'Managed day-to-day social media operations and content production workflows for an education-focused brand in a remote working environment.',
        responsibilities: [
          'Managed social media channels, publishing consistency, and ongoing content operations across core platforms.',
          'Planned structured educational content calendars aligned with brand voice and learner needs.',
          'Produced and edited short-form video content designed for clarity, pacing, and platform-native formats.',
          'Supported content creation—including hooks, captions, and creative briefs—for organic social campaigns.',
          'Assisted with broader digital marketing activities, campaign coordination, and audience engagement hygiene.',
        ],
      },
      {
        id: 'yamamah',
        period: 'April 2024 – October 2025',
        role: 'Marketing and Sales Executive',
        company: 'Yamamah Swimming Pool',
        employmentType: '[Full-Time / Part-Time]',
        location: '[Location / Remote]',
        summary:
          'Supported integrated marketing and sales activities, connecting product promotion with direct customer communication and business development.',
        responsibilities: [
          'Executed marketing and promotional activities to improve product awareness and buyer interest.',
          'Handled customer communication, inquiries, and follow-up discussions to support the sales pipeline.',
          'Assisted in sales outreach, product positioning, and day-to-day client coordination.',
          'Contributed to business development efforts by identifying opportunities and relaying customer feedback.',
        ],
        hasPlaceholders: true,
        placeholderNote:
          'Employment type and location can be added in src/data/siteConfig.ts if desired — dates are confirmed.',
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * 5. EDUCATION
   *    Update your dates or add a new degree object inside `items: [...]`.
   * -------------------------------------------------------------------------- */
  education: {
    eyebrow: 'Education',
    heading: 'Academic Background',
    items: [
      {
        id: 'nu-bba',
        period: '[Start Year] — [Expected Graduation Year]',
        degree: 'Bachelor of Business Administration (BBA) — Finance & Banking',
        institution: 'National University, Bangladesh',
        status: 'Ongoing',
        location: 'Bangladesh',
        notes:
          'Currently pursuing undergraduate studies in Finance & Banking, building commercial literacy across budgeting, financial reasoning, and business operations alongside digital marketing practice. [Verify exact years and optional coursework details; no CGPA is assumed.]',
        hasPlaceholders: true,
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * 7. CERTIFICATIONS
   *    To add a certificate: copy one object inside `items: [...]` and fill
   *    in title, issuer, platform, status, dateLabel, and verificationLabel.
   *    Remove `isPlaceholder: true` once verified.
   * -------------------------------------------------------------------------- */
  certifications: {
    eyebrow: 'Certifications',
    heading: 'Verified Learning & Credentials',
    intro:
      'Only completed and verifiable coursework is listed here. Placeholder entries should be updated with exact certificate titles, completion dates, and public verification links.',
    items: [
      {
        id: 'google-dm-ecom',
        title: 'Google Digital Marketing & E-commerce',
        issuer: 'Google',
        platform: 'Coursera',
        status: 'Completed',
        dateLabel: '[Completion Month Year]',
        verificationLabel: '[Add Coursera Verification Link]',
        description:
          'Completed structured training covering digital marketing fundamentals, search and social channels, email marketing, analytics basics, e-commerce concepts, and customer retention.',
      },
      {
        id: 'coursera-additional',
        title: '[Additional Completed Coursera Course Title]',
        issuer: '[Issuing Partner / Institution]',
        platform: 'Coursera',
        status: 'Completed — Verify Title',
        dateLabel: '[Completion Month Year]',
        verificationLabel: '[Add Coursera Verification Link]',
        description:
          'Editable placeholder for any additional verified Coursera courses you completed. Duplicate or remove entries in src/data/siteConfig.ts so every listed credential is fully verifiable.',
        isPlaceholder: true,
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * 8. PROJECTS & CASE STUDIES
   *    To add a project: copy one object inside `items: [...]`, pick a unique
   *    `id`, `index` ('06'), `code` ('CS-06'), `category`, honest `classification`,
   *    and `plateVariant` ('optera' | 'education' | 'googleAds' | 'seoGrowth' | 'automation').
   * -------------------------------------------------------------------------- */
  portfolio: {
    eyebrow: 'Portfolio / Case Studies',
    heading: 'Five Documented Strategy Case Studies',
    intro:
      'Each case study follows a consistent 10-part professional documentation framework—combining research, structured execution, visual schematics, and honest disclosure.',
    disclosureNote:
      'Transparency Disclosure: I currently do not present verified client campaign metrics for these projects. Each entry is honestly classified as a Concept Project, Self-Initiated Project, Strategy Demonstration, or Practice Project—all budgets and expected outcomes are strictly hypothetical.',
    categories: [
      'All',
      'Meta & E-commerce',
      'Social & Video',
      'Search Ads',
      'SEO & Analytics',
      'Automation',
    ],
    items: [
      {
        id: 'optera-fashion',
        index: '01',
        code: 'CS-01',
        title: 'Optera Fashion — E-commerce & Social Media Strategy',
        clientOrSubject: 'Optera Fashion (Hypothetical Bangladeshi Women’s Fashion Brand)',
        subtitle: 'Sample Offer: ৳999 · Full-Funnel Meta Ads & Social Strategy',
        category: 'Meta & E-commerce',
        classification: 'Concept Project',
        plateVariant: 'optera',
        plateLabel: '৳999 · META FUNNEL',
        plateMeta: 'Concept Project · Hypothetical Budget',
        summary:
          'Complete customer acquisition, Meta Ads funnel, creative direction, and retargeting blueprint for a Bangladeshi women’s fashion brand anchored around an accessible ৳999 sample product.',
        overview:
          'A structured e-commerce growth concept exploring how a local Bangladeshi women’s fashion label can position a ৳999 hero product competitively on Facebook and Instagram without relying solely on aggressive discounting.',
        businessProblem:
          'Early-stage local fashion brands face high creative competition, skeptical cold buyers concerned about fabric quality and delivery reliability, and inefficient single-ad-set campaigns that mix discovery audiences with ready-to-buy shoppers.',
        objectives: [
          'Define a clear brand and value positioning around an accessible ৳999 hero product offer.',
          'Build a disciplined 3-tier Meta Ads campaign architecture separating cold acquisition, consideration, and retargeting.',
          'Reduce buyer hesitation through trust-focused creative direction and streamlined checkout/inbox ordering flows.',
          'Document a hypothetical monthly budget allocation model for testing before scaling.',
        ],
        targetAudience: [
          'Primary: Bangladeshi women aged 18–34 across Dhaka, Chattogram, and major urban hubs active on Facebook & Instagram.',
          'Secondary: Working students and young professionals seeking presentable, trend-aligned modest or contemporary wear under ৳1,000–৳1,500.',
          'Key Buying Triggers: Fabric clarity, real-fit video previews, transparent Cash-on-Delivery policy, and reliable delivery timelines.',
        ],
        researchAndStrategy: [
          'Positioned the ৳999 product as an accessible entry-level hero item designed to lower first-purchase friction and introduce the Optera Fashion aesthetic.',
          'Split creative production into three intentional formats: real-life try-on Reels, fabric/stitching detail carousels, and trust/FAQ explanation clips.',
          'Paired Facebook/Instagram feed and Reels placements with clear Cash-on-Delivery messaging and fast DM/landing-page conversion paths.',
        ],
        strategyDeepDive: [
          {
            heading: 'Brand & Product Positioning (৳999 Sample Offer)',
            items: [
              { label: 'Core Promise', detail: 'Everyday polished elegance without boutique markups — clean photography and minimal packaging tone.' },
              { label: 'Hero Product Anchor', detail: '৳999 entry offer positioned for high trial appeal, with optional multi-piece bundle upsell concepts (e.g., 2 pieces) noted for future testing.' },
            ],
          },
          {
            heading: 'Meta Ads Campaign Structure & Funnel',
            items: [
              { label: 'TOFU — Discovery (Cold)', detail: 'Broad/interest-layered audiences (fashion, online shopping, Reels viewers). Objective: Sales or Messaging/Engagement video hooks to gather warm pools.' },
              { label: 'MOFU — Consideration (Warm)', detail: 'Retarget 50%+ video viewers, IG/FB engagers (30 days). Showcase fabric close-ups, size guidance, and delivery transparency.' },
              { label: 'BOFU — Conversion & Retargeting', detail: 'Website visitors, Add-to-Cart, or DM openers (7–14 days). Direct CTA, clear ৳999 price anchor, and easy COD order confirmation.' },
            ],
          },
          {
            heading: 'Creative Direction & Conversion Optimization',
            items: [
              { label: 'Visual Rules', detail: 'Natural lighting, true-color representation, legible captions in Bangla/English mix depending on audience test, and zero cluttered sticker frames.' },
              { label: 'Landing / DM CRO', detail: 'Fast mobile load, clear size chart, delivery charge stated upfront, simple 1-step order form or quick-reply Messenger script.' },
            ],
          },
        ],
        structuredTable: {
          heading: 'Hypothetical Monthly Budget Allocation Model (Sample: ৳30,000)',
          caption: 'Strictly hypothetical planning allocation — not actual ad spend or projected ROAS.',
          headers: ['Funnel Stage', 'Share', 'Sample Budget', 'Primary Focus'],
          rows: [
            ['Cold Acquisition (TOFU)', '60%', '৳18,000', 'Creative angle & audience testing'],
            ['Consideration (MOFU)', '25%', '৳7,500', 'Trust videos, fit checks & FAQ'],
            ['Retargeting (BOFU)', '15%', '৳4,500', 'High-intent cart / DM recovery'],
          ],
        },
        tools: ['Meta Ads Manager', 'Meta Business Suite', 'Canva', 'CapCut', 'Google Sheets', 'Meta Pixel (Basic)'],
        executionProcess: [
          'Audit comparable Bangladeshi women’s fashion pages for messaging tone, pricing presentation, and creative fatigue patterns.',
          'Create product positioning sheet and 6–9 short-form creative briefs anchored on the ৳999 offer.',
          'Structure naming taxonomy across Campaign → Ad Set → Ad for clean review inside Meta Ads Manager.',
          'Configure basic tracking checklist (UTM tags + landing-page event map / messaging tags) prior to hypothetical launch.',
          'Review early leading signals weekly (thumb-stop rate, CTR, cost per conversation/view content) before shifting budget.',
        ],
        expectedOutcomes: [
          'Projected deliverable: Complete launch-ready Meta funnel blueprint & creative angle matrix.',
          'Hypothetical planning goal: Clear separation of testing vs. retargeting spend to avoid wasted impressions.',
          'No live revenue, ROAS, or conversion figures are claimed—verify with actual test data when launched.',
        ],
        keyLearning: [
          'In price-sensitive fashion e-commerce, trust cues (real fit, delivery transparency, fabric close-ups) matter just as much as the ৳999 price hook.',
          'Clean campaign segmentation makes beginner-to-intermediate ad analysis dramatically clearer than boosting individual posts randomly.',
        ],
        disclaimer:
          'Concept Project — Optera Fashion, the ৳999 offer, and the ৳30,000 sample budget are strictly hypothetical planning demonstrations. No live client results are claimed.',
      },
      {
        id: 'garden-of-english-strategy',
        index: '02',
        code: 'CS-02',
        title: 'Garden of English — Education Brand Social Media Strategy',
        clientOrSubject: 'Garden of English (Strategy Demonstration)',
        subtitle: 'Educational Content Planning · Reels, Shorts & Video Workflow',
        category: 'Social & Video',
        classification: 'Strategy Demonstration',
        plateVariant: 'education',
        plateLabel: 'REELS · SHORTS · CALENDAR',
        plateMeta: 'Strategy Demonstration · No Invented Metrics',
        summary:
          'An education-focused social media strategy showcasing content pillars, Facebook/Instagram planning, short-form Reels & YouTube Shorts workflows, video editing cadence, and learner engagement design.',
        overview:
          'Drawing on practical familiarity with remote education social media operations, this strategy demonstration documents how an English-learning brand can turn lessons into a structured, repeatable short-form content and lead-generation system.',
        businessProblem:
          'Educational pages often struggle between being too academic (low watch retention) or too informal (weak brand authority), while irregular publishing breaks learner habit and reduces organic discovery.',
        objectives: [
          'Build a repeatable educational content framework for Facebook, Instagram, and YouTube Shorts.',
          'Standardize a lean short-form video editing workflow to maintain consistent output and visual polish.',
          'Strengthen brand positioning as an approachable, trustworthy learning resource.',
          'Design ethical lead-generation pathways connecting free lessons to structured courses or community inquiries.',
        ],
        targetAudience: [
          'Students and young professionals seeking practical spoken, grammar, or academic English improvement.',
          'Mobile-first learners consuming short vertical lessons during study breaks and commutes.',
          'Decision-makers (older students or parents) looking for clear teaching credibility and structured guidance.',
        ],
        researchAndStrategy: [
          'Organized output around four distinct pillars: Quick Micro-Lessons, Common Mistake Corrections, Study Strategy Tips, and Program/Community Highlights.',
          'Adapted single core recordings into cross-platform vertical assets (Facebook Reels, Instagram Reels, YouTube Shorts) with native caption styling.',
          'Used subtle, value-first CTAs ("save this checklist", "comment for the study sheet") to support community dialogue and lead capture.',
        ],
        strategyDeepDive: [
          {
            heading: 'Video Editing & Production Workflow',
            items: [
              { label: '01 · Script & Hook', detail: 'Open with one relatable learner mistake or question within the first 2–3 seconds.' },
              { label: '02 · Cut & Pace', detail: 'Trim pauses cleanly in CapCut, highlight key phrases visually, and keep text inside safe zones.' },
              { label: '03 · Repurpose & QA', detail: 'Export clean 9:16 master, adapt title/thumbnail framing for Reels and Shorts, proofread all subtitles carefully.' },
            ],
          },
          {
            heading: 'Brand Positioning & Lead Generation',
            items: [
              { label: 'Authority Without Intimidation', detail: 'Clear explanations, consistent typographic identity, and warm instructional pacing.' },
              { label: 'Lead Path Concept', detail: 'Value-first video → pinned resource/guide link or inbox prompt → organized lead log for follow-up.' },
            ],
          },
        ],
        structuredTable: {
          heading: 'Sample Weekly Educational Content Calendar (Repeatable Cadence)',
          caption: 'Illustrative publishing template demonstrating structured operations.',
          headers: ['Day', 'Pillar', 'Format', 'Primary Goal'],
          rows: [
            ['Sunday', 'Common Mistake Fix', 'Reel / Short (30–45s)', 'Discovery & saves'],
            ['Tuesday', 'Quick Concept Lesson', 'Educational Carousel', 'Clarity & shares'],
            ['Thursday', 'Practical Usage Example', 'Reel / Short (40–60s)', 'Authority & retention'],
            ['Saturday', 'Course / Community Prompt', 'Story / Static Post', 'Inquiries & trust'],
          ],
        },
        tools: ['Meta Business Suite', 'CapCut', 'Canva', 'Google Workspace', 'ChatGPT / Claude (Scripting Assist)', 'YouTube Studio'],
        executionProcess: [
          'Define weekly topic bank from real learner questions and recurring grammar/communication pain points.',
          'Draft concise scripts containing Hook → Micro-Explanation → Example → Quiet CTA.',
          'Batch edit short-form clips using standardized caption hierarchy and audio leveling.',
          'Schedule posts systematically with platform-native titles, descriptions, and hashtag restraint.',
          'Track qualitative audience questions and recurring watch-time patterns to guide next week’s scripts.',
        ],
        expectedOutcomes: [
          'Projected deliverable: Repeatable 4-pillar calendar and standardized vertical video editing SOP.',
          'Expected operational benefit: Faster batch turnaround and clearer cross-platform consistency.',
          'Zero invented follower counts, reach spikes, engagement rates, or enrollment figures are claimed.',
        ],
        keyLearning: [
          'Educational retention depends far more on script clarity, subtitle accuracy, and pacing than flashy video effects.',
          'Repurposing one strong teaching clip thoughtfully across Reels and Shorts prevents burnout without hurting quality.',
        ],
        disclaimer:
          'Strategy Demonstration — Inspired by education social media workflows; no proprietary internal analytics, engagement claims, or enrollment numbers are disclosed or invented.',
      },
      {
        id: 'google-ads-search',
        index: '03',
        code: 'CS-03',
        title: 'Google Ads Campaign — Search Advertising Strategy',
        clientOrSubject: 'Hypothetical Service Business (Search Demonstration)',
        subtitle: 'Keyword Intent · Ad Groups · Sample Copy · Tracking Plan',
        category: 'Search Ads',
        classification: 'Strategy Demonstration',
        plateVariant: 'googleAds',
        plateLabel: 'SEARCH INTENT · RSA',
        plateMeta: 'Demonstration Project · Basic/Foundational Scope',
        summary:
          'A realistic demonstration of a Google Search Ads campaign covering objectives, keyword research, search intent grouping, sample RSA copy, negative keywords, conversion tracking plan, and optimization routine.',
        overview:
          'A foundational Google Search Ads blueprint built to show disciplined account structure, commercial intent targeting, and budget protection habits before launching a real campaign.',
        businessProblem:
          'Small service businesses often launch broad Google Search campaigns with mixed keyword intent and missing negative keyword lists—causing irrelevant informational clicks to consume limited budgets quickly.',
        objectives: [
          'Capture high-intent search queries from prospects actively comparing or seeking a specific service.',
          'Separate keyword clusters into tightly themed ad groups for stronger ad-to-query relevance.',
          'Outline a practical negative keyword starter list and conversion tracking plan.',
          'Establish a calm, structured weekly optimization checklist.',
        ],
        targetAudience: [
          'High-intent searchers typing commercial-modifier queries (e.g., service + location, agency, pricing, consultation).',
          'Decision-makers evaluating credible providers with clear service scope and easy contact steps.',
        ],
        researchAndStrategy: [
          'Grouped keywords by search intent stage (Commercial Service vs. Comparison/Evaluation vs. Excluded Informational queries).',
          'Prioritized Phrase and Exact match framing for tighter initial control on a modest sample budget.',
          'Mapped dedicated responsive search ad (RSA) headlines directly to matching landing-page sections.',
        ],
        strategyDeepDive: [
          {
            heading: 'Sample Responsive Search Ad (RSA) Copy Direction',
            items: [
              { label: 'Headline Samples', detail: '“Digital Marketing Support” · “Structured Meta Ads Setup” · “Book a Free Intro Call”' },
              { label: 'Description Sample', detail: '“Clear campaign planning, audience research, and creative coordination for growing brands. Review scope and request a tailored proposal.”' },
            ],
          },
          {
            heading: 'Negative Keywords & Conversion Tracking Plan',
            items: [
              { label: 'Starter Negatives', detail: 'free, pdf, job, salary, internship, course, tutorial, login, template, meaning.' },
              { label: 'Tracking Plan', detail: 'Track Contact Form Submit + Email/WhatsApp Click via GTM (basic) → GA4 key event → import into Google Ads.' },
            ],
          },
        ],
        structuredTable: {
          heading: 'Sample Campaign Structure & Hypothetical Budget Plan',
          caption: 'Demonstration blueprint only — reflects basic/foundational Google Ads knowledge.',
          headers: ['Ad Group', 'Sample Intent Theme', 'Match Focus', 'Hypothetical Share'],
          rows: [
            ['AG-01: Core Service', '“hire digital marketing specialist”', 'Exact / Phrase', '55%'],
            ['AG-02: Paid Social', '“meta ads management service”', 'Phrase', '30%'],
            ['AG-03: Brand / Audit', '“social media audit service”', 'Exact / Phrase', '15%'],
          ],
        },
        tools: ['Google Ads', 'Keyword Planner', 'Google Tag Manager (Basic)', 'Google Analytics 4 (GA4)', 'Google Sheets'],
        executionProcess: [
          'Map commercial seed keywords and evaluate search intent manually before assigning match types.',
          'Organize tightly focused ad groups paired with relevant landing-page anchors.',
          'Apply starter negative keyword list prior to hypothetical campaign activation.',
          'Document weekly review routine: Search Terms report → add negatives → check CTR & conversion path health → test weak RSA headlines.',
        ],
        expectedOutcomes: [
          'Projected deliverable: Clean Search campaign map, RSA copy matrix, negative list, and GTM/GA4 tracking checklist.',
          'Hypothetical planning target: Higher query relevance and reduced spend waste on non-buying searches.',
          'No live CPC, CTR, CPA, or conversion rates are invented—marked strictly as a demonstration project.',
        ],
        keyLearning: [
          'Search Ads reward discipline and message match more than clever slogans—filtering irrelevant terms early protects small budgets.',
          'Documenting the tracking plan before building ad groups avoids blind optimization later.',
        ],
        disclaimer:
          'Strategy Demonstration (Basic/Foundational Level) — Built to demonstrate structured Google Search planning without claiming live client spend or verified campaign results.',
      },
      {
        id: 'seo-website-growth',
        index: '04',
        code: 'CS-04',
        title: 'SEO & Website Growth — Organic Search Strategy',
        clientOrSubject: 'Hypothetical Service / Content Business Website',
        subtitle: 'Keyword Map · On-Page & Technical SEO · GSC & GA4 Reporting',
        category: 'SEO & Analytics',
        classification: 'Practice Project',
        plateVariant: 'seoGrowth',
        plateLabel: 'TECHNICAL · ON-PAGE · CONTENT',
        plateMeta: 'Practice Project · Foundational SEO Scope',
        summary:
          'A practical SEO roadmap covering keyword research, on-page optimization, technical hygiene checks, content strategy, internal linking, metadata writing, GSC/GA4 tracking, and reporting structure.',
        overview:
          'A hands-on practice blueprint designed to turn an under-optimized hypothetical website into a clean, crawlable, intent-aligned organic asset supported by clear monthly measurement.',
        businessProblem:
          'Many growing business websites publish pages with generic titles, missing semantic headings, weak internal linking, and no structured Search Console review—limiting organic visibility over time.',
        objectives: [
          'Build a starter keyword-to-page map matching one primary intent per URL.',
          'Document foundational on-page and technical SEO checklists (metadata, headings, speed, sitemap, robots.txt).',
          'Plan an internal linking flow and educational content pillar strategy.',
          'Establish a simple Google Search Console + GA4 monthly reporting framework.',
        ],
        targetAudience: [
          'Prospective customers researching problems, comparisons, and service solutions via organic search.',
          'Site owners needing clear, jargon-free SEO hygiene documentation they can act on systematically.',
        ],
        researchAndStrategy: [
          'Separated informational blog topics (how-to guides, checklists) from commercial service pages to avoid keyword cannibalization.',
          'Standardized metadata formulas (unique `<title>` under 60 chars, clear meta description ~150 chars, clean semantic H1–H3 hierarchy).',
          'Outlined hub-and-spoke internal linking connecting educational articles naturally back to relevant core service pages.',
        ],
        strategyDeepDive: [
          {
            heading: 'Sample Metadata & Internal Linking Standards',
            items: [
              { label: 'Title Tag Formula', detail: '[Primary Topic / Service] | [Value Hook or Region] — [Brand Name]' },
              { label: 'Meta Description Rule', detail: 'Summarize page intent accurately, include one natural keyword, and invite the next step without clickbait.' },
              { label: 'Internal Linking', detail: 'Every informational article links contextually to 1–2 related guides and 1 relevant commercial page using descriptive anchor text.' },
            ],
          },
          {
            heading: 'Technical & Tracking Checklist',
            items: [
              { label: 'Technical Hygiene', detail: 'HTTPS, mobile responsiveness, clean URLs, compressed images with alt text, XML sitemap, robots.txt, and canonical tags.' },
              { label: 'GSC + GA4 Reporting', detail: 'Track non-branded impressions, clicks, average position, indexing warnings (GSC) alongside organic engagement and inquiry events (GA4).' },
            ],
          },
        ],
        structuredTable: {
          heading: '90-Day Foundational SEO Implementation Roadmap',
          caption: 'Practice project schedule — no invented traffic growth or ranking claims.',
          headers: ['Phase', 'Timeline', 'Core Deliverables', 'Measurement Check'],
          rows: [
            ['Audit & Setup', 'Days 1–30', 'Technical checklist, GSC/GA4 setup, keyword map', 'Index coverage & baseline'],
            ['On-Page Polish', 'Days 31–60', 'Metadata rewrite, heading cleanup, internal links', 'CTR & page relevance'],
            ['Content Cadence', 'Days 61–90', '4–6 intent-led guides + first monthly review', 'New query impressions'],
          ],
        },
        tools: ['Google Search Console', 'Google Analytics 4 (GA4)', 'Looker Studio', 'Google Sheets', 'Semantic HTML Checks'],
        executionProcess: [
          'Run baseline crawl and manual mobile UX check across core landing pages.',
          'Map one primary target keyword theme per page and remove duplicate metadata.',
          'Draft descriptive titles, meta descriptions, image alt attributes, and logical H1–H3 outlines.',
          'Connect GSC and GA4 into a concise monthly Looker Studio reporting view.',
        ],
        expectedOutcomes: [
          'Projected deliverable: Actionable SEO audit checklist, metadata sheet, internal link map, and reporting template.',
          'Hypothetical expectation: Stronger crawl clarity and better organic query alignment over time.',
          'No organic traffic percentages, domain authority claims, or #1 ranking guarantees are invented.',
        ],
        keyLearning: [
          'Consistent fundamentals—clean site structure, useful content, and accurate indexing—outlast short-term SEO shortcuts.',
          'Pairing GSC query data with GA4 engagement keeps SEO reporting grounded in real visitor behavior.',
        ],
        disclaimer:
          'Practice Project (Foundational Level) — Demonstrates practical SEO planning and reporting structure without claiming live client rankings or traffic results.',
      },
      {
        id: 'marketing-automation-workflow',
        index: '05',
        code: 'CS-05',
        title: 'Marketing Automation — Lead Capture & Follow-Up Workflow',
        clientOrSubject: 'n8n / Zapier Lead Management Architecture',
        subtitle: 'Form → Google Sheets → Alert → Email Follow-Up → CRM Concept',
        category: 'Automation',
        classification: 'Self-Initiated Project',
        plateVariant: 'automation',
        plateLabel: 'N8N · ZAPIER · CRM CONCEPT',
        plateMeta: 'Self-Initiated Concept · Not a Live Tested Client Integration',
        summary:
          'A documented marketing automation workflow illustrating automated lead capture, Google Sheets logging, instant team notifications, welcome email sequencing, and CRM segmentation logic using n8n or Zapier.',
        overview:
          'A modern lead-operations concept designed to eliminate slow manual spreadsheet entry and delayed inquiry responses for small agencies, service businesses, or e-commerce teams.',
        businessProblem:
          'When incoming inquiries sit unread in scattered inboxes or manual lists, response times slip, follow-ups are missed, and sales teams lose visibility into where each lead originated.',
        objectives: [
          'Capture form or ad leads automatically into one centralized tracking sheet.',
          'Trigger immediate internal notifications so inquiries receive timely human attention.',
          'Deliver a clean, immediate confirmation/follow-up email to acknowledge the prospect.',
          'Outline simple lead segmentation tags preparing the workflow for HubSpot or Salesforce CRM handoff.',
        ],
        targetAudience: [
          'Small business owners, solo consultants, and marketing teams handling inbound web or social inquiries.',
          'Teams looking for transparent, low-maintenance automation concepts using n8n or Zapier.',
        ],
        researchAndStrategy: [
          'Designed a linear, failure-visible architecture where every incoming lead is logged first (Google Sheets) before downstream alerts/emails trigger.',
          'Included UTM source/medium/campaign fields inside the capture schema to keep attribution intact into CRM segmentation.',
          'Planned duplicate-email checking and clear error-notification rules inside workflow documentation.',
        ],
        workflowSteps: [
          '1. Trigger: Website Form / Lead Ad Webhook',
          '2. Sanitize & Parse (Name, Email, Service, UTM Tags)',
          '3. Log Row in Google Sheets (Master Lead Tracker)',
          '4. Instant Internal Alert (Email / Slack / Telegram)',
          '5. Send Immediate Welcome / Acknowledgment Email',
          '6. CRM Concept: Segment Tag (HubSpot / Salesforce)',
        ],
        strategyDeepDive: [
          {
            heading: 'Lead Segmentation Logic (Concept)',
            items: [
              { label: 'Tag: Paid Social', detail: 'Leads carrying utm_source=facebook/instagram — route with campaign angle note for tailored follow-up.' },
              { label: 'Tag: High-Intent Inquiry', detail: 'Specific service selected + project notes populated — flag for priority manual outreach.' },
              { label: 'Tag: General / Resource', detail: 'Early-stage interest — send helpful resource email before soft check-in.' },
            ],
          },
          {
            heading: 'Documentation & Reliability Notes',
            items: [
              { label: 'Data Hygiene', detail: 'Enforce lowercase emails, standardized timestamps, and fallback values when UTM fields are empty.' },
              { label: 'Honest Implementation Status', detail: 'Presented as a documented workflow blueprint—connect and test live API keys/webhooks prior to production deployment.' },
            ],
          },
        ],
        tools: ['n8n', 'Zapier', 'Google Sheets', 'HubSpot (Concept)', 'Salesforce (Concept)', 'Google Workspace'],
        executionProcess: [
          'Define required form payload fields and standardized lead-tracking spreadsheet columns.',
          'Diagram end-to-end node flow including trigger, transform, logging, notification, and email follow-up.',
          'Document segmentation rules mapping source/service values to CRM pipeline stages.',
          'Outline pre-launch QA checklist: submit dummy test lead, verify sheet row, inspect email formatting, confirm alert timing.',
        ],
        expectedOutcomes: [
          'Projected deliverable: Complete workflow diagram, spreadsheet schema, segmentation rules, and QA test checklist.',
          'Hypothetical operational benefit: Faster lead acknowledgment and reduced manual copy-paste errors once deployed and tested.',
          'Explicitly documented as a blueprint—does NOT claim an active live client integration.',
        ],
        keyLearning: [
          'Strong automation starts with clean data structure (standardized fields + UTM hygiene) before connecting multiple apps.',
          'Logging leads to a reliable sheet first ensures no inquiry is lost if a downstream email step needs troubleshooting.',
        ],
        disclaimer:
          'Self-Initiated Workflow Blueprint — Not presented as a live tested client integration. Credentials, webhooks, and email deliverability must be verified during real deployment.',
      },
    ],
  },

  services: {
    eyebrow: 'Services',
    heading: 'How I Can Support Your Team',
    intro:
      'Practical, honest digital marketing support for remote teams, agencies, and small businesses—clearly labeled by current capability level.',
    scopeNote:
      'Services tagged "Basic" are offered transparently as foundational execution and setup support, not senior specialist consulting.',
    items: [
      {
        id: 'social-media-mgmt',
        index: '01',
        title: 'Social Media Management',
        levelTag: 'Practical Experience',
        tagline: 'Organized content operations',
        description:
          'Day-to-day scheduling, publishing consistency, audience engagement hygiene, and organized social channel coordination across Facebook and Instagram.',
        deliverables: ['Publishing Calendar', 'Channel Hygiene', 'Content Coordination', 'Basic Insights Log'],
        icon: 'layers',
      },
      {
        id: 'meta-ads-mgmt',
        index: '02',
        title: 'Meta Ads Management',
        levelTag: 'Practical Focus',
        tagline: 'Structured Facebook & Instagram campaigns',
        description:
          'Campaign hierarchy setup, audience hypothesis planning, creative briefing, retargeting structure, and clear periodic review without inflated promises.',
        deliverables: ['Funnel Structure', 'Audience Testing Plan', 'Creative Briefs', 'Campaign Review'],
        icon: 'megaphone',
      },
      {
        id: 'google-ads-basic',
        index: '03',
        title: 'Google Ads (Basic)',
        levelTag: 'Basic · Foundational',
        isBasic: true,
        tagline: 'Search campaign setup support',
        description:
          'Entry-level Search campaign planning covering keyword intent clustering, starter negative keyword lists, RSA ad copy drafts, and structured checklists.',
        deliverables: ['Keyword Map', 'Negative List Draft', 'RSA Copy Matrix', 'Setup Checklist'],
        icon: 'compass',
      },
      {
        id: 'seo-service',
        index: '04',
        title: 'SEO',
        levelTag: 'Foundational Support',
        isBasic: true,
        tagline: 'Clean on-page & hygiene fundamentals',
        description:
          'Keyword-to-page mapping, metadata writing, semantic heading hygiene, internal linking recommendations, and starter Search Console/GA4 checks.',
        deliverables: ['On-Page Audit', 'Metadata Sheet', 'Internal Link Plan', 'GSC/GA4 Checklist'],
        icon: 'globe',
      },
      {
        id: 'content-strategy',
        index: '05',
        title: 'Content Strategy',
        levelTag: 'Practical Experience',
        tagline: 'Audience-aligned planning & scripts',
        description:
          'Translating brand positioning and audience questions into structured content pillars, hook angles, short-form scripts, and repeatable editorial plans.',
        deliverables: ['Content Pillars', 'Hook Frameworks', 'Short-Form Scripts', 'Caption Copy'],
        icon: 'pen',
      },
      {
        id: 'video-editing-service',
        index: '06',
        title: 'Video Editing',
        levelTag: 'Practical Experience',
        tagline: 'Short-form Reels, Shorts & ad cuts',
        description:
          'Editing crisp vertical videos tailored for Facebook Reels, Instagram Reels, YouTube Shorts, and social ad concepts using CapCut workflows.',
        deliverables: ['Reels / Shorts Cuts', 'Clean Subtitles', 'Pacing & Hooks', 'Format Repurposing'],
        icon: 'clapperboard',
      },
      {
        id: 'marketing-strategy',
        index: '07',
        title: 'Marketing Strategy',
        levelTag: 'Practical Focus',
        tagline: 'Cohesive campaign & funnel documentation',
        description:
          'Structuring practical brand positioning notes, target audience profiles, channel priorities, and clear execution roadmaps tailored to your stage.',
        deliverables: ['Positioning Brief', 'Audience Research', 'Funnel Blueprint', 'Action Roadmap'],
        icon: 'target',
      },
      {
        id: 'marketing-automation',
        index: '08',
        title: 'Marketing Automation (Basic)',
        levelTag: 'Basic · Concept & Setup',
        isBasic: true,
        tagline: 'Simple lead-flow documentation & workflows',
        description:
          'Foundational workflow planning and basic setup assistance using Zapier or n8n to connect forms, Google Sheets, notifications, and simple follow-ups.',
        deliverables: ['Workflow Diagram', 'Sheet Lead Schema', 'Notification Setup', 'Test Checklist'],
        icon: 'workflow',
      },
    ],
  },

  journey: {
    eyebrow: 'Career Journey',
    heading: 'How I Work & Where I’m Heading',
    intro:
      'Every project follows a calm, disciplined four-step working rhythm—aligned with my long-term goal of growing as an international Digital & Performance Marketing Specialist.',
    milestones: [
      {
        index: '01',
        stage: 'Foundation',
        title: 'Research & Understanding',
        summary:
          'Ground every decision in real audience questions, customer communication insights (shaped by sales and social operations), and honest brand context.',
        focus: ['Audience Research', 'Offer Clarity', 'Channel Audit'],
      },
      {
        index: '02',
        stage: 'Structure',
        title: 'Strategy & Documentation',
        summary:
          'Turn findings into readable campaign architectures, content pillars, keyword maps, or automation flowcharts before executing tactics.',
        focus: ['Campaign Blueprints', 'Content Calendars', 'Tracking Plans'],
      },
      {
        index: '03',
        stage: 'Execution',
        title: 'Creative & Operational Delivery',
        summary:
          'Produce polished short-form video edits, social content, structured ad setups, and clean metadata with reliable remote communication.',
        focus: ['Short-Form Video', 'Social Publishing', 'Clean Setup'],
      },
      {
        index: '04',
        stage: 'Growth',
        title: 'Measurement & Continuous Learning',
        summary:
          'Review signals honestly using GA4, GSC, and platform insights—sharpening performance marketing, analytics, and automation fluency every quarter.',
        focus: ['Honest Reporting', 'GA4 / GSC Literacy', 'Agency Readiness'],
      },
    ],
  },

  contact: {
    eyebrow: 'Contact',
    heading: 'Let’s Work Together',
    intro:
      'Open to international remote roles, digital marketing agency positions, and thoughtful freelance collaborations. Reach out on LinkedIn, download my CV, or send an inquiry below.',
    // Controlled automatically by `contactInfo.formEndpoint` at the top of this file
    formEndpoint: contactInfo.formEndpoint,
    serviceOptions: [
      'Remote Role / Agency Opportunity',
      'Social Media Management',
      'Meta Ads Management',
      'Google Ads (Basic)',
      'SEO Support',
      'Content Strategy',
      'Video Editing',
      'Marketing Strategy',
      'Marketing Automation (Basic)',
    ],
    // Built automatically from `contactInfo` & `socialLinks` above (zero duplication)
    channels: [
      {
        id: 'email',
        label: 'Email',
        value: contactInfo.email,
        href: `mailto:${contactInfo.email}`,
        actionLabel: 'Send Email',
        helper: 'Direct email for roles, agencies & project inquiries',
        isPlaceholder: false,
      },
      {
        id: 'phone',
        label: 'Phone',
        value: contactInfo.phone,
        href: `tel:${contactInfo.phone}`,
        actionLabel: 'Call Now',
        helper: 'Direct phone call',
        isPlaceholder: false,
      },
      {
        id: 'whatsapp',
        label: 'WhatsApp',
        value: contactInfo.whatsapp,
        href: `https://wa.me/${whatsappDigits}`,
        actionLabel: 'Chat on WhatsApp',
        helper: 'Fast messaging on WhatsApp',
        isPlaceholder: false,
      },
      {
        id: 'linkedin',
        label: socialLinks.linkedin.label,
        value: socialLinks.linkedin.displayValue,
        href: socialLinks.linkedin.url,
        actionLabel: 'View Profile',
        helper: socialLinks.linkedin.helper,
        isPlaceholder: false,
      },
    ],
  },

  footer: {
    copyrightHolder: personalInfo.fullName,
    tagline: `${personalInfo.title} · ${personalInfo.positioningLine.replace(/\s+\|\s+/g, ' | ')}`,
    note: 'Built with factual transparency — concept case studies and editable placeholders clearly labeled.',
  },
};
