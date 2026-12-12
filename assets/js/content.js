/*
  All copy, numbers and links for the site live in this file.
  Edit text here; the pages read it and lay it out.

  Conventions
  - Text in [SQUARE BRACKETS AND CAPS] is a placeholder. It shows on the site
    with a dashed outline until you replace it.
  - A link set to null shows a placeholder instead of a link.
  - confirmed: false keeps a line off the site. Set it to true once checked.
  - show: false hides an optional item.
*/
window.SITE = {
  settings: {
    SHOW_TESTIMONIALS: false,
    // The contact flow sends its answers to your Google Sheet through a Google Apps Script web app.
    // Paste the web app's URL here (README: "Contact form to Google Sheets"). null: Send offers WhatsApp instead.
    sheetEndpoint: null, // e.g. "https://script.google.com/macros/s/xxxx/exec"
    resume: "resume.pdf"
  },

  person: {
    name: "Jatin Singh",
    jobTitle: "B2B Content Marketing Manager",
    email: "[PERSONAL EMAIL]",
    linkedin: "[LINKEDIN URL]",
    phone: { value: "[PHONE, OPTIONAL]", show: false },
    location: "Indore, India",
    city: "Indore",
    // Small caps line beside the name in the top bar
    role: "Content Lead · B2B Marketing",
    // WhatsApp number with country code, digits only, e.g. "919876543210"
    whatsapp: "[WHATSAPP NUMBER]",
    headshot: null, // e.g. "assets/img/headshot.webp" (square, at least 800 x 800 px)
    headshotPlaceholder: "[PHOTO: professional headshot, square, at least 800 x 800 px]",
    // The hero's sketch portrait (README: "The sketch portrait"); null shows a placeholder
    sketch: null, // e.g. "assets/img/portrait-sketch.webp"
    sketchPlaceholder: "[PHOTO: send a portrait to turn into the sketch]"
  },

  hero: {
    // The three big words, one per line; icon is the line drawing that slides in on hover
    words: [
      { text: "Content", icon: "pen" },
      { text: "SEO", icon: "search" },
      { text: "Automation", icon: "gear" }
    ],
    intro: "I'm Jatin Singh. I build B2B content programs that get found, read and trusted.",
    primary: "Let's work together",
    note: "Open for freelance projects",
    // Kept for the page description and the footer
    eyebrow: "B2B Content Marketing · Strategy · SEO · Editorial Operations"
  },

  work: {
    title: "Selected work",
    intro: "Five programs I've led or built, with the results.",
    // Heading over the last three case studies on the home page
    moreTitle: "More case studies"
  },

  caseStudies: [
    {
      slug: "social-growth",
      title: "Social growth across three brands",
      card: "Rebuilt the social engine for an IT staffing brand, a healthcare staffing brand and a tech-education brand.",
      headline: "5.8M impressions in 2026, 7.5x 2025",
      summary:
        "Social reach for an IT staffing brand, a healthcare staffing brand and a tech-education brand, run as one system.",
      facts: [
        { label: "Brands", value: "Cogent Infotech, CWS Health, Cogent University" },
        { label: "Role", value: "Content Lead" },
        { label: "Timeframe", value: "2024 to 2026" },
        { label: "Channels", value: "LinkedIn, Facebook, Instagram" }
      ],
      challenge:
        "Three brands with three different audiences: enterprise buyers, healthcare facilities and clinicians, and job seekers. In 2025 the combined accounts earned 773K post impressions. Reach was flat from the year before, and each brand needed its own voice without tripling the workload.",
      did: [
        { text: "Set content themes for each brand and a shared calendar so posts, blogs and campaigns supported each other.", confirmed: false },
        { text: "Briefed and reviewed the outside agency that runs CWS Health social, and kept the in-house team on the other two brands.", confirmed: false },
        { text: "Turned blogs, e-books and campaigns into social formats so every long piece fed several posts.", confirmed: false },
        { text: "[ADD ONE SPECIFIC CHANGE, E.G. POSTING CADENCE, FORMATS, CREATIVE STYLE]" }
      ],
      didPlaceholder: "[CONFIRM WHAT I DID: SET confirmed: true ON EACH LINE IN content.js]",
      stats: [
        { value: "5.8M", label: "post impressions in 2026" },
        { value: "6x", label: "reactions, 19K to 115K" },
        { value: "+73%", label: "combined followers since Dec 2024" }
      ],
      compare: [
        { label: "Post impressions", unit: "", before: { year: "2025", value: 773000, text: "773K" }, after: { year: "2026", value: 5800000, text: "5.8M" } },
        { label: "Reactions", unit: "", before: { year: "2025", value: 19000, text: "19K" }, after: { year: "2026", value: 115000, text: "115K" } }
      ],
      results: [
        "5.8M post impressions in 2026, 7.5x the 773K of 2025",
        "Reactions up 6x, from 19K to 115K",
        "Combined followers up 73% since Dec 2024, from 97.8K to 169.2K",
        "LinkedIn followers across three company pages up 68%, from 94.7K to 159.4K",
        "36K new LinkedIn followers in 2026, 75% more than in 2025"
      ],
      learned:
        "One calendar across three brands beats three separate plans. The long pieces do the heavy lifting; social spreads them.",
      dataNote: "Hootsuite, Feb to Dec of each year. Impressions are organic, plus paid promotion for CWS Health."
    },
    {
      slug: "cogent-university-website",
      title: "Cogent University website",
      card: "Wrote every core and course page for a career-training brand's new site.",
      headline: "+108% organic search sessions",
      summary: "I wrote every page of a career-training brand's new website.",
      facts: [
        { label: "Brand", value: "Cogent University" },
        { label: "Role", value: "Content Writer (sole writer for the site)" },
        { label: "Timeframe", value: "2024 to 2025" },
        { label: "Channels", value: "Website, organic search" }
      ],
      challenge:
        "Cogent University trains people for tech careers and places them with employers. Its new site had to speak to two audiences at once, learners deciding on a course and employers looking to hire, and it had to rank for course and career searches.",
      did: [
        { text: "Wrote all 24 core pages and 23 course pages." },
        { text: "Structured course pages around what learners search for: the skill, the career path and the outcome.", confirmed: false },
        { text: "Supported the site with an ongoing blog on careers, Java and AI skills; it is now indexed at 176 pages." }
      ],
      stats: [
        { value: "+108%", label: "organic search sessions" },
        { value: "+129%", label: "total users" },
        { value: "47", label: "pages written: 24 core, 23 course" }
      ],
      compare: [
        { label: "Organic search sessions", before: { year: "2024", value: 13700, text: "13.7K" }, after: { year: "2025", value: 28600, text: "28.6K" } },
        { label: "Total users", before: { year: "2024", value: 13800, text: "13.8K" }, after: { year: "2025", value: 31600, text: "31.6K" } }
      ],
      results: [
        "Organic search sessions up 108%, from 13.7K (2024) to 28.6K (2025)",
        "Total users up 129%, from 13.8K to 31.6K"
      ],
      learned: "Course pages win when they answer the learner's real question: will this get me hired?",
      dataNote: "GA4, Feb to Dec of each year."
    },
    {
      slug: "cws-health",
      title: "CWS Health, from launch to traffic",
      card: "Content for a healthcare staffing brand that launched in December 2024.",
      headline: "+76% site sessions in 2026",
      summary: "Content for a healthcare staffing brand from its launch in December 2024.",
      facts: [
        { label: "Brand", value: "CWS Health" },
        { label: "Role", value: "Content Lead", confirmed: false, placeholder: "[CONFIRM YOUR ROLE ON THE SITE: WROTE IT, LED IT, OR RAN THE BLOG]" },
        { label: "Timeframe", value: "2025 to 2026" },
        { label: "Channels", value: "Website, blog, social (with agency)" }
      ],
      challenge:
        "A new healthcare staffing brand with no audience, selling to facility decision-makers while also recruiting clinicians and allied health professionals.",
      did: [
        { text: "Ran the blog on healthcare workforce topics for both audiences." },
        { text: "Managed the outside agency running social, reviewing and approving its monthly plans." },
        { text: "Ran a monthly healthcare newsletter." },
        { text: "[ADD: ANY SITE COPY OR LANDING PAGES YOU WROTE]" }
      ],
      stats: [
        { value: "+76%", label: "site sessions, 2025 to 2026" },
        { value: "+71%", label: "organic search sessions" }
      ],
      compare: [
        { label: "Site sessions", before: { year: "2025", value: 6200, text: "6.2K" }, after: { year: "2026", value: 10900, text: "10.9K" } },
        { label: "Organic search sessions", before: { year: "2025", value: 3700, text: "3.7K" }, after: { year: "2026", value: 6400, text: "6.4K" } }
      ],
      results: [
        "Site sessions grew from about 6.2K in 2025 to 10.9K in 2026, up 76%",
        "Organic search sessions up 71%, from 3.7K to 6.4K"
      ],
      learned:
        "In healthcare staffing, trust comes before traffic. Content has to sound like it understands the shift on the floor.",
      dataNote: "GA4, Feb to Dec of each year. The brand launched in December 2024."
    },
    {
      slug: "blog-program",
      title: "A blog program that scales",
      card: "An editorial operation of 2 writers, 5 freelancers and an agency, plus a refresh system for 670+ old posts.",
      headline: "380+ blogs since Feb 2024",
      summary: "The editorial operation behind 380+ blogs across three brands, plus a system to keep old posts working.",
      facts: [
        { label: "Brands", value: "All three" },
        { label: "Role", value: "Content Lead" },
        { label: "Timeframe", value: "Feb 2024 to present" },
        { label: "Channels", value: "Blog, organic search" }
      ],
      challenge:
        "Three brands, seven service lines, one small team. New posts had to ship every month while 670+ older posts slowly went out of date and lost search traffic.",
      did: [
        { text: "Built the team: 2 direct reports, 5 freelance writers, and an outside agency for social. Wrote job descriptions, screened writers and trained them on new formats." },
        { text: "Set a monthly rhythm: briefs, writing, review, publishing on Webflow and Wix, and internal linking." },
        { text: "Created a refresh program for 670+ legacy blogs, with priority tiers by traffic and lead value and 6- and 12-month update cycles." },
        { text: "Planned the yearly calendar on monthly content pillars across AI, cloud, cybersecurity, data, application development and workforce solutions." }
      ],
      stats: [
        { value: "380+", label: "blogs since Feb 2024" },
        { value: "1.77M", label: "peak monthly Google impressions" },
        { value: "72K", label: "clicks from Google, Aug 2025 to Dec 2026" }
      ],
      results: [
        "380+ blogs published since Feb 2024 (162 in 2025; 114 from Feb to Dec 2026)",
        "cogentinfo.com monthly Google impressions passed 1M by Sep 2025 and peaked at 1.77M in Feb 2026",
        "72K clicks from Google to cogentinfo.com from Aug 2025 to Dec 2026"
      ],
      learned: "Publishing is half the job. A refresh system protects the traffic you already earned.",
      dataNote:
        "Blog counts from the team's publishing tracker. Search figures from Google Search Console. Search growth reflects the whole team's work, not blogs alone."
    },
    {
      slug: "cogent-university-campaign",
      title: "Cogent University repositioning",
      card: "Campaign, product launch and website content for a new career-services offer.",
      headline: "Campaign + launch + website",
      summary: "Content for a new career-services offer, from campaign to launch to website.",
      facts: [
        { label: "Brand", value: "Cogent University" },
        { label: "Role", value: "Content Lead" },
        { label: "Timeframe", value: "2026" },
        { label: "Channels", value: "Campaign, website, email, social" }
      ],
      challenge:
        "Cogent University was adding career services for job seekers alongside its training. It needed a sharper message for people in a tough job market, and a site to sell the new offer.",
      did: [
        { text: "Led content for the “Be Unignorable” campaign." },
        { text: "Led content for the H2H career-services launch." },
        { text: "Led content for the Cogent Career Accelerator website." }
      ],
      stats: [],
      results: [
        "[ADD RESULTS: SIGN-UPS, LEADS, TRAFFIC OR ENGAGEMENT, IF YOU HAVE THEM. IF NOT, SHOW SCREENSHOTS OF THE CAMPAIGN AND SITE INSTEAD]"
      ],
      screenshots: [
        { src: null, alt: "Be Unignorable campaign creative", placeholder: "[SCREENSHOT: CAMPAIGN CREATIVE]" },
        { src: null, alt: "Cogent Career Accelerator homepage", placeholder: "[SCREENSHOT: CAREER ACCELERATOR HOMEPAGE]" }
      ],
      learned: "[ONE LINE IN YOUR WORDS]",
      dataNote: null
    }
  ],

  services: {
    title: "What I can do",
    // icon: one of compass, search, calendar, pen, book, gear (line drawings in home.js)
    blocks: [
      { title: "Content strategy", icon: "compass", text: "Annual and monthly plans built on content pillars, tied to service lines and buyer stages." },
      { title: "SEO content", icon: "search", text: "Keyword-led blogs, page copy and content refresh, plus internal linking and AI search visibility." },
      { title: "Editorial operations", icon: "calendar", text: "Briefs, calendars, review workflows, freelancer management and publishing on Webflow and Wix." },
      { title: "Thought leadership", icon: "pen", text: "Ghostwritten articles and quotes for company leaders." },
      { title: "Lead magnets and long-form", icon: "book", text: "E-books, case studies, guides and newsletters." },
      { title: "AI-assisted workflows", icon: "gear", text: "Practical tools and automations that save the team time." }
    ],
    skills: [
      "B2B Content Strategy", "SEO Content and Content Refresh", "AI Search Visibility", "Editorial Planning",
      "Team and Freelancer Management", "Thought Leadership and Ghostwriting", "E-books and Lead Magnets",
      "Email Newsletters", "Website and Landing Page Copy", "Social Media Content", "Content Budgeting",
      "Marketing Analytics", "AI-Assisted Content Workflows"
    ]
  },

  experience: {
    title: "Experience",
    // The short strip on the home page: one line each. The full detail is in the resume.
    strip: [
      { company: "Cogent Infotech", role: "Content Lead", years: "Feb 2026 to present", line: "Lead content for three brands and manage 2 direct reports, 5 freelance writers and an outside social media agency." },
      { company: "Cogent Infotech", role: "Content Writer", years: "Feb 2024 to Jan 2026", line: "Wrote the full Cogent University website: 24 core pages and 23 course pages." },
      { company: "Prestige Institute of Management and Research", role: "MBA, Advertising and Public Relations", years: "2024", line: "Minor in Marketing, Indore." }
    ],
    roles: [
      {
        title: "Content Lead",
        company: "Cogent Infotech",
        dates: "Feb 2026 to present",
        place: "Remote",
        brands:
          "Brands: Cogent Infotech (IT staffing and consulting), CWS Health (healthcare staffing), Cogent University (tech-career training)",
        points: [
          "Lead content for three brands: blogs, e-books, newsletters, website pages, social posts, case studies and sales collateral for US enterprise buyers, healthcare facilities and job seekers.",
          "Manage 2 direct reports, 5 freelance writers and an outside social media agency.",
          "Oversaw 114 blogs published from Feb to Dec 2026.",
          "Built a refresh program for 670+ legacy blogs, with priority tiers by traffic and lead value.",
          "Run two monthly newsletters and plan the yearly content calendar across seven service lines.",
          "Grew social reach to 5.8M post impressions in 2026, 7.5x 2025."
        ],
        // The role's numbers, drawn as a panel beside its bullets (same wording as the bullets above)
        figures: [
          { value: "3", label: "brands led" },
          { value: "114", label: "blogs published, Feb to Dec 2026" },
          { value: "670+", label: "legacy blogs in the refresh program" },
          { value: "5.8M", label: "post impressions in 2026" }
        ]
      },
      {
        promoted: "Promoted: Content Writer to Content Lead in two years"
      },
      {
        title: "Content Writer",
        company: "Cogent Infotech",
        dates: "Feb 2024 to Jan 2026",
        place: "Remote",
        points: [
          "Wrote the full Cogent University website: 24 core pages and 23 course pages.",
          // Once confirmed, you can add the counts, e.g. "Wrote 30+ SEO blogs, 15+ e-books, ..."
          "Wrote SEO blogs, e-books, case studies, email campaigns, brochures and pitch decks.",
          "Proposed a monthly lead magnet program bringing marketing, sales and delivery together.",
          "Took on freelancer coordination, Webflow and Wix publishing, and internal linking, which led to promotion to Content Lead."
        ],
        figures: [
          { value: "24", label: "core pages on the Cogent University website" },
          { value: "23", label: "course pages" }
        ]
      }
    ],
    education: [
      "MBA, Advertising and Public Relations (Minor: Marketing), Prestige Institute of Management and Research (PIMR), Indore, 2024",
      "Bachelor of Journalism and Mass Communication (BJMC), [UNIVERSITY], [YEAR]"
    ]
  },

  writing: {
    title: "Writing samples",
    intro: "A few pieces I wrote, published under each brand's company byline.",
    pageIntro: "Published under each brand's company byline.",
    // featured: true puts a piece on the home page (8 at most)
    groups: [
      {
        brand: "Cogent Infotech",
        site: "cogentinfo.com",
        items: [
          { title: "AI Agents Have Access to Your Systems. Now How Do You Secure Them?", topic: "AI security", featured: true, url: "https://cogentinfo.com/resources/ai-agents-have-access-to-your-systems-now-how-do-you-secure-them" },
          { title: "Cloud Outages Are the New Normal: Here's How to Build Resilient Architectures", topic: "Cloud", featured: true, url: "https://cogentinfo.com/resources/cloud-outages-are-the-new-normal-heres-how-to-build-resilient-architectures" },
          { title: "How to Identify Security Threats in Source Code", topic: "Security", url: "https://cogentinfo.com/resources/how-to-identify-security-threats-in-source-code" },
          { title: "The Workforce Trends That Will Define Hiring Strategies in 2026", topic: "Workforce", featured: true, url: "https://cogentinfo.com/resources/the-workforce-trends-that-will-define-hiring-strategies-in-2026" },
          { title: "Future of SAP in the AI Era: Integrating AI and Machine Learning in ERP Processes", topic: "SAP and AI", featured: true, url: "https://cogentinfo.com/resources/future-of-sap-in-the-ai-era-integrating-ai-and-machine-learning-in-erp-processes" },
          { title: "From ECC to Public Cloud: The People Side of an Evergreen ERP", topic: "SAP", url: "https://cogentinfo.com/resources/from-ecc-to-public-cloud-the-people-side-of-an-evergreen-erp" },
          { title: "Low-Code at Enterprise Scale: Lessons from SAP Build Early Adopters", topic: "SAP", url: "https://cogentinfo.com/resources/low-code-at-enterprise-scale-lessons-from-sap-build-early-adopters" },
          { title: "Building Cyber-Resilience: What Organizations Need to Know About HEAT Preparedness", topic: "Security", url: "https://cogentinfo.com/resources/building-cyber-resilience-what-organizations-need-to-know-about-heat-preparedness" },
          { title: "Quantum Machine Learning: A Game-Changer for Predictive Analytics", topic: "AI", url: "https://cogentinfo.com/resources/quantum-machine-learning-a-game-changer-for-predictive-analytics" },
          { title: "How Generative AI is Revolutionizing the Merger and Acquisition Process", topic: "AI", url: "https://cogentinfo.com/resources/how-generative-ai-is-revolutionizing-the-merger-acquisition-process" },
          { title: "10 Fastest-Growing Tech Skills to Master in 2025", topic: "Careers", url: "https://cogentinfo.com/resources/10-fastest-growing-tech-skills-to-master-in-2025" },
          { title: "10 IoT Trends Poised to Transform Industries in 2025", topic: "IoT", url: "https://cogentinfo.com/resources/10-iot-trends-poised-to-transform-industries-in-2025" },
          { title: "Retail Revolution: Top 10 Trends Shaping the Industry in 2025", topic: "Retail", url: "https://cogentinfo.com/resources/retail-revolution-top-10-trends-shaping-the-industry-in-2025" },
          { title: "How Tech is Leveling Up the Super Bowl 2025 Experience", topic: "Tech", url: "https://cogentinfo.com/resources/how-tech-is-leveling-up-the-super-bowl-2025-experience" },
          { title: "Harvest Now, Decrypt Later: How Quantum Computing Puts Today's Data at Risk", topic: "Security", url: null, placeholder: "[ADD LINK]" }
        ]
      },
      {
        brand: "Cogent University",
        site: "cogentuniversity.com",
        items: [
          { title: "How to Become a Forward Deployed Engineer", topic: "Careers", featured: true, url: "https://www.cogentuniversity.com/post/how-to-become-a-forward-deployed-engineer-skills-roadmap-and-career-opportunities" },
          { title: "Enterprise Upskilling for the Agentic AI Era", topic: "L&D, AI", featured: true, url: "https://www.cogentuniversity.com/post/enterprise-upskilling-for-the-agentic-ai-era-preparing-your-tech-workforce-for-tomorrow" },
          { title: "Trust but Verify: Tips for Java Developers Reviewing AI-Generated Code", topic: "Engineering", featured: true, url: "https://www.cogentuniversity.com/post/trust-but-verify-practical-tips-for-java-developers-reviewing-ai-generated-code" },
          { title: "How to Optimize Your LinkedIn Profile for Tech Recruiters", topic: "Careers", url: "https://www.cogentuniversity.com/post/how-to-optimize-your-linkedin-profile-for-tech-recruiters" },
          { title: "The Human Edge in 2026: Why Foundational Problem-Solving Still Wins", topic: "Careers", url: "https://www.cogentuniversity.com/post/the-human-edge-in-2026-why-foundational-problem-solving-still-wins" },
          { title: "Code Is Half the Job: The Soft Skills That Make Junior Developers Promotion-Ready", topic: "Careers", url: "https://www.cogentuniversity.com/post/code-is-half-the-job-the-soft-skills-that-make-junior-developers-promotion-ready" },
          { title: "Top 10 In-Demand Tech Skills for the 2026 Job Market", topic: "Careers", url: "https://www.cogentuniversity.com/post/top-10-in-demand-tech-skills-for-the-2026-job-market" },
          { title: "Rust vs. Java: A Comprehensive Comparison of Memory-Safe Programming", topic: "Engineering", url: "https://www.cogentuniversity.com/post/rust-vs-java-a-comprehensive-comparison-of-memory-safe-programming-for-secure-high-performance-systems" },
          { title: "Why Investing in Future Talent Is the Most Patriotic Move a Company Can Make", topic: "Workforce", url: "https://www.cogentuniversity.com/post/why-investing-in-future-talent-is-the-most-patriotic-move-a-company-can-make" },
          { title: "What Will Tech Look Like in 2076? Predictions From the Next Generation", topic: "Tech", url: "https://www.cogentuniversity.com/post/what-will-tech-look-like-in-2076-predictions-from-the-next-generation" },
          { title: "MySQL vs. NoSQL: Why Relational Databases Are Still the Best Choice", topic: "Engineering", url: "https://www.cogentuniversity.com/post/mysql-vs-nosql-why-relational-databases-are-still-the-best-choice" },
          { title: "Microlearning for Developers", topic: "L&D", url: "https://www.cogentuniversity.com/post/microlearning-for-developers-affordable-bite-sized-training-to-boost-coding-skills-and-productivity" },
          { title: "Tech Hiring Trends 2025: Why Soft Skills Matter More Than Ever", topic: "Workforce", url: "https://www.cogentuniversity.com/post/tech-hiring-trends-2025-why-soft-skills-matter-more-than-ever" }
        ]
      },
      {
        brand: "CWS Health",
        site: "cwshealth.com",
        items: [
          { title: "Healing America: Why Investing in Healthcare Workers Strengthens the Nation", topic: "Healthcare workforce", featured: true, url: null, placeholder: "[ADD LINK]" },
          { title: "The Lost Lessons of Old Medicine: What We Can Learn from Treatments That Didn't Last", topic: "Healthcare", url: null, placeholder: "[ADD LINK]" }
        ]
      }
    ],
    ebooks: "[ADD: E-BOOK TITLES YOU WROTE OR LED, WITH LINKS TO PUBLIC LANDING PAGES. CONFIRM WHICH ONES WERE YOURS BEFORE LISTING]",
    thoughtLeadership: {
      text: "Ghostwritten articles and quotes for company leaders.",
      links: [] // e.g. { title: "...", url: "https://..." } if the leader is happy to be named
    }
  },

  built: {
    title: "Things I've built",
    intro: "I use AI tools to build what the team needs, not just to write faster.",
    // Each card: problem and result (shown as "problem → result"), tags, url (live link), caseUrl (case study or GitHub)
    freelance: "Open for freelance projects. Tell me what you need.",
    items: [
      { title: "Cost of Vacancy calculator", text: "An interactive calculator that shows hiring managers what an open role costs them each day.", problem: "Hiring managers can't see what an open role costs", result: "a calculator that shows the cost per day", tags: ["Calculator", "Hiring"], url: null, caseUrl: null, image: null, placeholder: "[ADD LINK OR SCREENSHOT]" },
      { title: "Marketing dashboard prototype", text: "Pulls GA4 and Search Console data into one view for leadership.", problem: "GA4 and Search Console numbers live in two places", result: "one view for leadership", tags: ["GA4", "Search Console", "Reporting"], url: null, caseUrl: null, image: null, placeholder: "[ADD SCREENSHOT WITH NUMBERS BLURRED]" },
      { title: "Cognitive training platform (prototype)", text: "Browser-based brain-training games for memory, attention, reaction speed, problem-solving and cognitive flexibility.", problem: "Brain training usually needs an app install", result: "browser games for memory, attention, reaction speed, problem-solving and cognitive flexibility", tags: ["Web app", "Games"], url: null, caseUrl: null, image: null, placeholder: "[ADD LINK]" },
      // Status still to confirm: prototype or in use, and time saved. Add it to the text once confirmed.
      { title: "AI content workflow", text: "An n8n workflow that pulls source documents from Google Drive and drafts long-form articles with an AI model, for editor review.", problem: "Long-form drafts start from scattered source documents", result: "an n8n workflow that drafts from Google Drive for editor review", tags: ["n8n", "Google Drive", "AI"], url: null, caseUrl: null, image: null, flow: ["Google Drive", "n8n", "AI draft", "Editor review"] },
      { title: "Numpad Deck", text: "A Windows app that turns numpad keys into configurable shortcuts, built with Tauri, React and TypeScript.", url: null, image: null, show: false }
    ]
  },

  tools: {
    title: "Tools I use",
    groups: [
      { name: "Analytics and SEO", items: ["Google Search Console", "Google Analytics 4"] },
      { name: "Web and CMS", items: ["Webflow", "Wix", "HubSpot"] },
      { name: "Social", items: ["Hootsuite", "Meta Ads Manager"] },
      { name: "Design and docs", items: ["Canva", "Google Workspace"] },
      { name: "Automation and AI", items: ["n8n", "Google Apps Script", "ChatGPT", "Claude", "Claude Code"] },
      { name: "Recruiting platform", items: ["SenseHQ"] }
    ]
  },

  about: {
    title: "About me",
    paragraphs: [
      "I started as a content writer in February 2024 and became Content Lead two years later. Today I run content for three brands under one US-focused group: an IT staffing and consulting company, a healthcare staffing company and a tech-career training brand.",
      "That mix taught me to write for very different readers in the same week: a CIO weighing a cloud partner, a hospital hiring manager short on nurses, and a career switcher deciding whether to learn Java. What works for all of them is the same: say something useful, back it with data, and make it easy to act on.",
      "I trained in journalism (BJMC) and hold an MBA in Advertising and PR. I like building systems as much as writing: calendars, refresh programs, review workflows, and small AI tools that take busywork off the team."
    ],
    personal: { text: "[OPTIONAL PERSONAL LINE: ONE SENTENCE ON LIFE OUTSIDE WORK, E.G. STRENGTH TRAINING, TRAVEL OR GAMING]", show: false }
  },

  testimonials: {
    title: "What colleagues say",
    items: [
      { quote: "[QUOTE]", name: "[NAME]", title: "[TITLE]", company: "[COMPANY]" },
      { quote: "[QUOTE]", name: "[NAME]", title: "[TITLE]", company: "[COMPANY]" },
      { quote: "[QUOTE]", name: "[NAME]", title: "[TITLE]", company: "[COMPANY]" }
    ]
  },

  contact: {
    title: "Let's talk",
    line: "Three quick questions, and I'll message you on WhatsApp.",
    // The one-question-at-a-time contact flow
    steps: {
      need: {
        question: "What do you need?",
        options: ["Website / landing page", "Automation / workflow", "Content & copy", "Product / UX help", "Full-time role", "Something else"],
        other: "Something else",
        otherLabel: "Tell me in a few words"
      },
      size: {
        question: "How big is the project?",
        options: ["Quick task (under a week)", "Small project (2–4 weeks)", "Ongoing / monthly", "Not sure yet"],
        // Shown instead when the answer to step 1 is "Full-time role"
        roleTrigger: "Full-time role",
        roleQuestion: "What's the role?",
        roleLabel: "Role title"
      },
      phone: {
        question: "Your WhatsApp number, and I'll reach out.",
        defaultCode: "+91"
      }
    },
    send: "Send",
    thanks: "Got it, I'll message you on WhatsApp within 24 hours.",
    direct: "Or message me directly on WhatsApp"
  }
};
