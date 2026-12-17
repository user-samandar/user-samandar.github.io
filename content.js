/* ==========================================================================
   CONTENT.JS — Samandar Karimov's website
   All the words, links and pictures on the website live in this file.
   This is the only file you need to edit.

   HOW TO EDIT
   - Change the text between the quotes. Keep the quotes, and keep the
     comma at the end of the line.
   - To add an item to a list, copy one whole { ... } block (including the
     comma after it) and paste it next to the others.
   - To remove an item, delete its whole { ... } block.
   - A line that starts with // is switched off. Delete the // to turn it on.
   - Save this file, then refresh the website in your browser.

   FORMATTING YOU CAN USE INSIDE ANY TEXT
   - **bold words**
   - [link text](https://example.com)
   - Long text can go between `backticks` instead of "quotes". Inside
     backticks you can freely use "quotes" and apostrophes, and an empty
     line starts a new paragraph.

   IF SOMETHING BREAKS
   The website shows a red box with the line number to check. It is almost
   always a missing comma, quote or bracket on that line or the line above.
   ========================================================================== */

var SITE = {

  /* ======================================================================
     ABOUT YOU (used on every page)
     ====================================================================== */
  name: "Samandar Karimov",
  tagline: "Samandar Karimov | Software engineering and applied AI", // browser-tab title of the home page
  description: "Software Engineering student at New Uzbekistan University and founder of E-Tender AI, building practical AI and software in Uzbekistan.",
  email: "samandarkarimov899@gmail.com",
  location: "Tashkent, Uzbekistan",    // shown in the footer
  photo: "images/samandar.webp",       // a portrait photo (3:4) in the images folder (see README, "Your photo")

  // The website's address once it is online. Used by Google (see README).
  url: "https://karimov-dev.uz/",

  // Helps Google understand who you are.
  jobTitle: "Software Engineering student and founder of E-Tender AI",
  organizations: [{ name: "New Uzbekistan University", url: "https://newuu.uz/" }, { name: "E-Tender AI" }],
  topics: ["Machine learning", "Software engineering", "Public procurement technology", "Automation"],

  // Links at the bottom of every page. Your contact details are only on
  // the Contact page (the `contact` part further down this file).
  links: [
    { label: "Contact", url: "contact.html" },
    { label: "Donate", url: "donate.html" },
  ],

  /* ======================================================================
     VISITOR LOG (Telegram)
     With a visitor's OK, your bot sends you a private Telegram message
     about their visit: where they are (roughly), their network, device,
     language and local time, the site or app they came from, and then,
     as they read, the pages they open with reading time and scroll depth,
     and what they do (links, PDFs, videos, news stories, copying your
     contact details, QR codes, the contact card, the meeting forms).
     - endpoint: your bot's address + /api/visit, for example
       "https://samandar-bot.vercel.app/api/visit". Empty = switched off.
     - popup: the privacy popup visitors see first. Nothing is logged
       until they press Accept. This is the only place on the site that
       explains the log, so keep it true if you change what's logged.
       Changing its text asks everyone again.
     Your own visits: open the site once on each of your devices with
     ?notrack=1 at the end of the address (?notrack=0 to undo).
     ====================================================================== */
  visits: {
    endpoint: "",
    popup: {
      title: "Your privacy",
      text: "May this site note your visit? If you accept, I get a private message about it in Telegram, which shows me who reads this site and what they find useful. If you decline, nothing is sent.",
      detailsLabel: "What the message includes",
      details: `- **Your visit:** the pages you open, how long you read each one and how far you scroll; the links, PDFs, videos, news stories and notes you open; whether you copy my contact details, open a QR code, save my contact card or open a meeting form; and, if you send a meeting request, what you read before sending it.
- **About you:** your IP address and the approximate place it points to (city, region, postal code and a rough spot on a map), your internet provider, your device and browser (on Android, the phone model), your language, time zone and local time, and the site or app that linked here.
- **Where it goes:** only to my private Telegram chat, through a small server on Vercel. Your IP address is also looked up with IPinfo to name your internet provider. No cookies, no ads, nothing sold or shared.
- **How long it's kept:** until I delete the message. Ask me through the [Contact page](contact.html) and I'll delete yours.
- **Your choice:** saved in this browser, together with a short note during your visit that lets later pages update the same message. Change it any time with **Privacy settings** at the bottom of every page. Browsers that send Global Privacy Control or Do Not Track are never logged and don't see this message.`,
      decline: "Decline",
      accept: "Accept",
      settings: "Privacy settings", // the link at the bottom of every page that opens this popup again
    },
  },

  // Falling snow over every page, like on cctld.uz. Set to false to stop it.
  // Visitors whose device asks for less motion never see it.
  snow: true,

  /* ======================================================================
     COLORS AND FONTS
     ====================================================================== */
  theme: {
    accent: "#2558e5",       // buttons, links and highlights
    accentDark: "#173fae",   // links when hovered
    navy: "#101b32",         // dark banner
    green: "#168267",        // small label above the big titles
    font: "Inter",           // any font name from fonts.google.com
    headingFont: "Inter Tight", // titles on the inner pages
  },

  /* ======================================================================
     TOP MENU
     Pages on this site: projects, news, contact, and donate (linked from
     the bottom of every page).
     moreMenu: the pages under "More" (it opens when the mouse moves over
     it; on phones, tap it). Their content is at the end of this file.
     The site can also build these pages (ask Claude to add one):
     writing (blog with article pages), publications, talks, teaching
     (with full course pages), consulting (services, in several languages),
     people, join, service, letter.
     ====================================================================== */
  menu: ["projects", "news", "contact"],
  moreMenu: ["hobbies", "countries", "recommendations", "studies", "thoughts", "experiments"],


  /* ======================================================================
     HOME PAGE (index.html)
     ====================================================================== */
  home: {
    menuLabel: "Home",
    eyebrow: "Applied machine learning",
    headline: "Practical AI, built in Uzbekistan.",
    intro: "I'm a Software Engineering student at [New Uzbekistan University](https://newuu.uz/) who builds software end to end: scrapers and data pipelines, fine-tuned language models, APIs and the interfaces on top. Long term, I want to contribute to Uzbekistan's autonomous systems and EV sector.",

    buttons: [
      { label: "See projects", url: "projects.html", primary: true },
      { label: "Contact me", url: "contact.html" },
      { label: "CV", url: "files/Samandar_Karimov_CV_Europass.pdf" },
    ],

    // The short facts in the strip under the top section (up to four).
    credentials: [
      { title: "Software Engineering student", subtitle: "[New Uzbekistan University](https://newuu.uz/)" },
      { title: "Founder, E-Tender AI", subtitle: "Alpaca Lab" },
      { title: "SMM manager", subtitle: "[IZB School](https://izb-school.uz/home/), Namangan" },
    ],

    // Three cards with pictures. Each link opens that project's own page.
    selected: {
      title: "Selected projects",
      text: "Work spanning machine learning, web applications and robotics.",
      items: [
        {
          image: "images/work-1.svg",
          imageAlt: "Diagram: tender records go into a fine-tuned model that produces a match score",
          label: "Procurement intelligence · In development",
          title: "E-Tender AI",
          text: "Find, match and analyze Uzbekistan's government tenders on the web and in Telegram, with a Qwen2.5 model fine-tuned with LoRA on 66,000+ scraped records.",
          links: [{ label: "Python · FastAPI · Qwen2.5 · Telegram →", url: "e-tender-ai.html" }],
        },
        {
          image: "images/work-crm.svg",
          imageAlt: "Diagram: student and parent records feed attendance and fee tracking, which send alerts to parents",
          label: "School management · MVP",
          title: "IZB CRM",
          text: "A school management system for [IZB School](https://izb-school.uz/home/): students and parents, attendance, fees with automatic discounts, and Telegram alerts to parents.",
          links: [{ label: "Laravel · PHP · Telegram Bot API →", url: "izb-crm.html" }],
        },
        {
          image: "images/work-robotics.svg",
          imageAlt: "Diagram: sensor readings feed a control policy that moves the G1 humanoid and Go2 quadruped, and the robots' movement feeds back to the sensors",
          label: "Robotics · Internship",
          title: "Robotics internship",
          text: "At [NewUU](https://newuu.uz/)'s School of Engineering: simulating robot motion in MuJoCo, a safety project for the Unitree G1 humanoid and Go2 quadruped, and measuring the Go2's sim2real gap.",
          links: [{ label: "Python · MuJoCo · Unitree G1 and Go2 →", url: "internship.html" }],
        },
      ],
      more: { label: "All projects and skills →", url: "projects.html" },
    },

    // The dark banner.
    banner: {
      title: "Get in touch",
      text: "Questions about a project, a collaboration or an internship? You'll find all the ways to reach me on the Contact page.",
      button: { label: "Contact me →", url: "contact.html" },
    },

    // Shows the newest items from the News page (further down this file).
    updates: {
      title: "Latest updates",
      text: "Recent milestones from projects, studies and work.",
      count: 3,
      more: { label: "All updates →", url: "news.html" },
    },
  },


  /* ======================================================================
     PROJECTS PAGE (projects.html)
     ====================================================================== */
  projects: {
    menuLabel: "Projects",
    eyebrow: "Projects and skills",
    title: "Projects, skills, and experience",
    intro: "What I'm building, the tools I use, and where I study and work.",

    // The order of the sections below, top to bottom. Remove a name to hide that section.
    order: ["featured", "interests", "grants", "vision", "places"],

    vision: {
      title: "About me",
      text: `I'm a second-year Software Engineering student at [New Uzbekistan University](https://newuu.uz/) in Tashkent; I spent my first year in Applied Mathematics. Alongside my studies I'm building **E-Tender AI**, an AI platform for Uzbekistan's government tenders, and I manage social media and automation for **[IZB School](https://izb-school.uz/home/)** in Namangan.

I'm most interested in machine learning, cybersecurity and autonomous systems. Long term, I want to contribute to Uzbekistan's autonomous systems and EV sector.`,
    },

    interests: {
      title: "Toolbox",
      text: "What I work with, from models to marketing.",
      items: [
        { title: "Models and data", text: "Python, Hugging Face, LoRA fine-tuning of Qwen2.5, web scraping with DrissionPage" },
        { title: "Backends and servers", text: "FastAPI, MariaDB and MySQL, Telegram bots, Linux (Fedora, Ubuntu), VPS deployment" },
        { title: "Interfaces", text: "React, Vite, Tailwind CSS, Framer Motion, Java with JavaFX" },
        { title: "Marketing", text: "Meta Ads Manager, Instagram campaigns, social media management for IZB School" },
      ],
    },

    places: {
      title: "Where I study and work",
      text: "Studying in Tashkent and working with a school in Namangan.",
      items: [
        { image: "images/newuu-building.webp", title: "New Uzbekistan University", subtitle: "Software Engineering student · Tashkent", url: "https://newuu.uz/" },
        { image: "images/izb-school-building.webp", focus: "center 15%", title: "IZB School", subtitle: "SMM manager · Namangan", url: "https://izb-school.uz/home/" },
      ],
    },

    // `id` lets other pages link to a card (projects.html#robot-safety).
    // A project with a page of its own links to it with "Read more".
    featured: {
      title: "Featured projects",
      text: "What each project does, how it's built, and where it stands.",
      items: [
        {
          id: "e-tender-ai",
          label: "Procurement intelligence · In development",
          title: "E-Tender AI",
          text: "Finds the government tenders in Uzbekistan that fit a supplier, explains each one and helps decide whether to bid, on the web and in Telegram, in Uzbek and Russian. Built with Python and FastAPI, with a Qwen2.5 model fine-tuned with LoRA on 66,000+ scraped tender records. It runs as an MVP, and the launch is next.",
          links: [{ label: "Read more →", url: "e-tender-ai.html" }, { label: "Live demo ↗", url: "https://karimov-dev.uz/demos/e-tender-ai/" }],
        },
        {
          id: "doc-ai",
          label: "Health · Pilot",
          title: "Doc AI",
          text: "Tells a patient how urgent a problem is and which doctor to see, shows nearby clinics with prices and books a visit, in Telegram and on the web, in Uzbek, Russian and English. Fixed red-flag rules run before any AI, and it never names a disease or a medicine. Built with Python and FastAPI. It's pilot code: a doctor's review comes before real patients.",
          links: [{ label: "Read more →", url: "doc-ai.html" }, { label: "Live demo ↗", url: "https://karimov-dev.uz/demos/doc-ai/" }],
        },
        {
          id: "izb-crm",
          label: "School management · MVP",
          title: "IZB CRM",
          text: "A school management system for [IZB School](https://izb-school.uz/home/), built with Laravel on the open-source Unifiedtransform. It covers families, classes and attendance, monthly fees with automatic discounts, payments with receipts, debtors and Telegram messages to parents, in Uzbek and Russian. It's an MVP, getting ready for use at the school.",
          links: [{ label: "Read more →", url: "izb-crm.html" }],
        },
        {
          id: "robot-safety",
          label: "Robotics · Internship project",
          title: "G1 and Go2 robot safety",
          text: "Safety work for the Unitree G1 humanoid and Go2 quadruped robots, part of my robotics internship at [New Uzbekistan University](https://newuu.uz/). For the G1, I wrote a safety guide based on Unitree's official user manual: operator roles, start-up and shutdown, emergency stops, a hardware inspection checklist, a risk assessment, rules for testing new code safely, and a short safety briefing for the team.",
          links: [{ label: "About the internship →", url: "internship.html" }],
        },
        {
          id: "smmshchik",
          label: "Automation · Live",
          title: "SMMщик",
          text: "A Telegram bot that writes social media posts for IZB School and rewrites them from feedback. Built with Python and the Telegram Bot API, and running on an Ubuntu server.",
        },
        {
          id: "restaurantms",
          label: "Desktop software · Group project",
          title: "RestaurantMS",
          text: "A restaurant management system with a workspace for every role: reception, waiter, kitchen, cashier and manager. A JavaFX desktop app (Java 21, MySQL) built by a team of five for a university course, plus a web demo that runs the same rules in the browser.",
          links: [{ label: "Read more →", url: "restaurant-ms.html" }, { label: "Live demo ↗", url: "https://karimov-dev.uz/RestaurantManagementSystem/" }],
        },
        {
          id: "tasbih",
          label: "Mobile app · Group project",
          title: "Tasbih",
          text: "A calm, private dhikr counter for iPhone, built in SwiftUI by a team of four for a design course, starting from interviews and a survey. Tap counting with haptics, goals, a phrase library, streaks and a weekly chart, and counting with the volume buttons while the phone is locked, in Uzbek and English. Nothing leaves the phone.",
          links: [{ label: "Read more →", url: "tasbih-app.html" }],
        },
      ],
    },

    grants: {
      title: "Experience",
      text: "Roles, ventures and events I've worked on.",
      items: [
        { title: "Founder, E-Tender AI", lines: ["Alpaca Lab · Tashkent", "Product, model training and full-stack development"] },
        { title: "SMM manager, IZB School (Istiqbol Zamon Bolalari)", lines: ["Namangan", "Instagram and Meta Ads campaigns, content, and the SMMщик posting bot", "Also organized a week-long visit for the school's Korean partner school, handled a furniture supply shortfall and drafted teacher employment contracts"], link: { label: "Official website", url: "https://izb-school.uz/home/" } },
        { title: "Manager, Global IWD'25 Techathon in AI", lines: ["2025"] },
        { title: "B.Sc. Software Engineering, New Uzbekistan University", lines: ["Tashkent · from 2026, after a first year in Applied Mathematics", "Current courses: Algorithms and Data Structures, Data Science Fundamentals, Digital Logic Design, Information Systems and Digital Technologies, Physics 1"], link: { label: "Official website", url: "https://newuu.uz/" } },
      ],
    },
  },


  /* ======================================================================
     PROJECT PAGES (e-tender-ai.html, doc-ai.html, izb-crm.html, restaurant-ms.html,
     tasbih-app.html)
     A page of its own for a project, linked from its card on the Projects
     page. Built from `sections` like the "More" menu pages (the list of
     section types is above the Hobbies page, further down this file);
     screens, flow, steps and chips suit projects best.
     - description: the line search engines show for the page.
     - screenshots go in images/projects/<project>. Use made-up data in
       them, never real customers, students or parents.
     ====================================================================== */
  etender: {
    menuLabel: "E-Tender AI",
    description: "E-Tender AI finds the government tenders in Uzbekistan that fit a supplier, explains each one and helps decide whether to bid, on the web and in Telegram.",
    eyebrow: "Project · Procurement intelligence",
    title: "E-Tender AI",
    intro: "A tender assistant for Uzbekistan's government procurement. It follows the tenders published on [etender.uzex.uz](https://etender.uzex.uz/), finds the ones that fit each supplier, explains them in plain words and helps decide whether to bid. It works on the web and in Telegram, in Uzbek and Russian.",
    facts: ["Founder · Alpaca Lab", "MVP", "Python · FastAPI", "Telegram bot", "Qwen2.5 · LoRA", "Uzbek and Russian"],
    buttons: [
      { label: "Try the live demo", url: "https://karimov-dev.uz/demos/e-tender-ai/", primary: true },
    ],
    sections: [
      {
        type: "demo",
        title: "Try it",
        text: "Sign in as a seller, an intermediary, a buyer or the admin and look around. The pages are saved copies of the real application with made-up tenders and companies, so they are read-only: buttons that would save or send something only show a note. The interface is in Uzbek, as its users see it.",
        url: "https://karimov-dev.uz/demos/e-tender-ai/",
        name: "the E-Tender AI live demo",
        poster: "images/projects/e-tender-ai/demo-seller.webp",
        alt: "The seller's tender feed in the demo, with a matching tender for laptops and printers",
        button: "Start the demo",
        note: "Four roles: the seller's feed and board, the intermediary's workspace with clients and commissions, the buyer's own tenders with the warnings suppliers see, and the admin panel.",
      },
      {
        type: "text",
        title: "Why I'm building it",
        body: `Government buyers in Uzbekistan publish their tenders on etender.uzex.uz. To find the right ones, a supplier has to search the portal every day, open each lot to see what it asks for, and keep track of deadlines that can be only a few days away.

E-Tender AI does that for them. An account says what it sells, where and in what price range, and gets a feed of matching tenders with alerts in Telegram. Each tender comes with its terms laid out, its risks flagged and a verdict on whether to bid.

It's made for suppliers, construction firms and consultants, and for intermediaries: people who find tenders for the suppliers they work with. They can sign up without a company.`,
      },
      {
        type: "cards",
        title: "What it does",
        items: [
          { icon: "search", title: "A personal feed", text: "Tenders that match what an account sells, where and for how much, with up to five more searches. A tender marked “not for me” stays hidden." },
          { icon: "shield", title: "Risk flags and a verdict", text: "Short deadlines, no advance payment, a guarantee, no equivalents allowed, a buyer that often cancels, a budget far below usual prices. A “should we bid?” verdict sums it up, with its reasons." },
          { icon: "users", title: "Buyer profiles", text: "How often a buyer publishes and cancels tenders, its usual advance, deadline and guarantee, and what it buys most." },
          { icon: "chart", title: "Prices", text: "Typical unit prices from past tenders on each tender page, and a calculator for the bid price." },
          { icon: "layers", title: "A board for bids", text: "Saved tenders move from found to studying, preparing and submitted, with a checklist, comments and deadlines for a calendar. Won and lost bids keep their results, and won ones get a contract calendar with reminders." },
          { icon: "briefcase", title: "Documents", text: "A vault of the company's documents, checked against what each tender asks for. The cover letter, guarantee letter and price offer come filled in as Word files." },
          { icon: "send", title: "Telegram", text: "Alerts for new matching tenders, a daily digest and deadline reminders. Anyone can also search tenders in the bot, without an account." },
          { icon: "userplus", title: "Teams and partners", text: "A team of up to five shares one board. Intermediaries keep a list of partner suppliers, see each partner's tenders and send a tender on in one tap." },
          { icon: "sparkle", title: "Questions and drafts with Claude", text: "Ask about a tender in plain words or get a draft of a bid letter, with a monthly spending limit. Built, and switched on at launch." },
        ],
      },
      {
        type: "screens",
        title: "Screens",
        text: "From a copy running on my computer, with made-up tenders and a demo company. Click a screen to see it full size.",
        items: [
          { src: "images/projects/e-tender-ai/landing.webp", wide: true, caption: "The landing page: “Tenders that fit you, every day, in one place.”" },
          { src: "images/projects/e-tender-ai/feed.webp", caption: "The feed of a demo computer supplier: the match score, days left and risk flags on each tender." },
          { src: "images/projects/e-tender-ai/tender.webp", caption: "A tender: the verdict on whether to bid and why, its key terms and the bid price calculator." },
          { src: "images/projects/e-tender-ai/buyer.webp", caption: "A buyer's profile: its open tenders, how often it publishes and cancels, and its usual terms." },
          { src: "images/projects/e-tender-ai/board.webp", caption: "The board: saved tenders by stage, with days left, documents ready and the steps of the bid." },
        ],
        phones: [
          { src: "images/projects/e-tender-ai/feed-phone.webp", caption: "The feed on a phone" },
          { src: "images/projects/e-tender-ai/tender-phone.webp", caption: "A tender's verdict on a phone" },
        ],
      },
      {
        type: "flow",
        title: "How it works",
        text: "All in Python. Accounts, boards and documents are kept in a database with daily backups, and an admin panel shows how the service is doing.",
        items: [
          { title: "etender.uzex.uz", text: "The portal's public tender data" },
          { title: "Scraper", text: "Collects new lots every hour and rechecks open ones daily, so cancelled lots are never offered" },
          { title: "Matcher", text: "Matches each tender to every account's words, categories, regions and price range" },
          [
            { title: "Web app", text: "FastAPI and Jinja pages in Uzbek (Latin and Cyrillic) and Russian" },
            { title: "Telegram bot", text: "Alerts, digests and reminders from a separate worker" },
          ],
        ],
      },
      {
        type: "text",
        title: "The model",
        body: `In spring 2026 I collected 66,330 tender records from the portal and fine-tuned Qwen2.5 models on them with LoRA: a 1.5B model, which reached a training loss of 0.36, and a larger 7B run. They learnt to summarize a tender, list the documents it requires, pull out its key fields and check a bid against the requirements.

Everything the portal publishes about a tender is already structured, so the app shows those details straight from the data: instantly, exactly and in any language. The model earns its place on text that isn't structured: specification files, the documents users upload, and their bids.

Next, I'm retraining it as a Qwen2.5-3B model in 4 bits, small enough for a laptop GPU, to answer in Uzbek and Russian. The first model answered only in English.`,
      },
      {
        type: "steps",
        title: "Where it stands",
        columns: 4,
        items: [
          { title: "Web app and Telegram bot", status: "Built", text: "Running as an MVP, with more than 600 automated tests." },
          { title: "The model", status: "In progress", tone: "progress", text: "Collecting new tenders to retrain it as a 3B model." },
          { title: "Launch", status: "Next", tone: "planned", text: "A domain and a server, terms of use, then payments through Payme and Click." },
          { title: "More sources", status: "Planned", tone: "planned", text: "Reading specification files, and contract results from xarid.mf.uz for winning prices and competitors." },
        ],
      },
      {
        type: "chips",
        title: "Built with",
        items: ["Python", "FastAPI", "Jinja", "SQLAlchemy", "SQLite", "requests", "Telegram Bot API", "Hugging Face Transformers", "PEFT (LoRA)", "Qwen2.5", "bitsandbytes", "Claude API", "pytest", "Cloudflare Tunnel"],
      },
    ],
  },
  // Doc AI (doc-ai.html). The screenshots and the demo use made-up clinics and patients.
  docai: {
    menuLabel: "Doc AI",
    description: "Doc AI tells a patient in Uzbekistan how urgent a problem is and which doctor to see, shows nearby clinics with prices, and books a visit, in Telegram and on the web.",
    eyebrow: "Project · Health",
    title: "Doc AI",
    intro: "Something hurts: how urgent is it, which doctor do I need, what will it cost, and can you book me in? Doc AI answers that in a few short questions, in Telegram and on the web, in Uzbek, Russian and English. It gives guidance, not a diagnosis, and it is pilot code: not for real patients until a doctor has approved its questions.",
    facts: ["Founder · Alpaca Lab", "Pilot · not for real patients yet", "Python · FastAPI", "Telegram bot", "Uzbek, Russian and English", "146 automated tests"],
    buttons: [
      { label: "Try the live demo", url: "https://karimov-dev.uz/demos/doc-ai/", primary: true },
    ],
    sections: [
      {
        type: "demo",
        title: "Try it",
        text: "Be a patient, a clinic administrator, an operator or the admin and look around. The pages are saved copies of the real application with made-up clinics and patients, so they are read-only. The patient's part is one recorded toothache: every answer leads to the same next step. It opens in English, and the language buttons at the top switch it to Uzbek or Russian.",
        url: "https://karimov-dev.uz/demos/doc-ai/",
        name: "the Doc AI live demo",
        poster: "images/projects/doc-ai/demo-roles.webp",
        alt: "The demo's start page with four roles to choose from: patient, clinic administrator, operator and admin",
        button: "Start the demo",
        note: "Four roles: the patient's path from complaint to booking, the clinic's requests and schedule, the operator's desk, and the admin's readiness page and audit log.",
      },
      {
        type: "text",
        title: "Why I'm building it",
        body: `When something hurts, people in Uzbekistan usually ask an acquaintance which doctor to see. Prices stay unknown until they sit in the chair, booking means phone calls during working hours, and it's hard to tell whether a problem can wait.

Doc AI does one job: it says how urgent the problem is, which specialist to see and what nearby clinics charge, then books the visit. It starts small on purpose, with dentistry in one district of Tashkent, where patients pay privately and the same consultation can cost many times more next door.

Clinics pay, patients don't. And health data is never sold or used for advertising.`,
      },
      {
        type: "cards",
        title: "What it does",
        items: [
          { icon: "shield", title: "Red flags first", text: "Hard-coded danger signs are checked before anything else. Chest pain, trouble breathing or signs of a stroke stop the conversation and show 103 and 112." },
          { icon: "chat", title: "A few short questions", text: "Three to seven questions with buttons, from protocols a doctor can read and correct. The result is an urgency level, the specialist to see and what to do meanwhile." },
          { icon: "search", title: "Clinics with prices", text: "Nearby clinics with their price range, their own price list and ratings from verified visits only. The location sorts one page and is never stored." },
          { icon: "check", title: "Booking", text: "A clinic confirms a time, offers another or declines with a reason. The patient gets reminders, and afterwards says whether they went and rates the visit." },
          { icon: "briefcase", title: "A cabinet for clinics", text: "Requests, a day schedule that also holds the clinic's own phone-in patients, its public page and price list, and a monthly report with arrivals and no-shows." },
          { icon: "eye", title: "Privacy by design", text: "The complaint and the phone are encrypted. Clinic staff see a masked phone until they ask, every look is logged, and the summary is shown only with the patient's permission." },
        ],
      },
      {
        type: "screens",
        title: "Screens",
        text: "From the demo, with made-up clinics and patients. Click a screen to see it full size.",
        items: [
          { src: "images/projects/doc-ai/question.webp", caption: "A question: big buttons, one question at a time." },
          { src: "images/projects/doc-ai/result.webp", caption: "The result: how soon to see a doctor and which one, then the free polyclinic option." },
          { src: "images/projects/doc-ai/clinics.webp", caption: "Choosing a clinic: verified rating, price range and the clinic's own price list." },
          { src: "images/projects/doc-ai/emergency.webp", caption: "A red flag: the conversation stops and asks to call 103 or 112." },
          { src: "images/projects/doc-ai/clinic-requests.webp", caption: "The clinic's cabinet: requests waiting for an answer and confirmed visits." },
          { src: "images/projects/doc-ai/clinic-request.webp", caption: "One request: the phone and the summary appear only after pressing Show, and the look is logged." },
          { src: "images/projects/doc-ai/admin.webp", wide: true, caption: "The admin's overview: only counts, and what still stands between the pilot and real patients." },
        ],
        phones: [
          { src: "images/projects/doc-ai/result-phone.webp", caption: "The result on a phone" },
          { src: "images/projects/doc-ai/clinics-phone.webp", caption: "Clinics on a phone" },
        ],
      },
      {
        type: "flow",
        title: "How it works",
        text: "The Telegram bot and the web platform share one triage engine, one set of booking rules and one database.",
        items: [
          { title: "The complaint", text: "Typed in Uzbek (Latin or Cyrillic), Russian or English" },
          { title: "Red-flag rules", text: "Keyword rules run first; a danger sign mentioned with a \"no\" is double-checked, not ignored" },
          { title: "Protocol questions", text: "Dental, fever and general protocols in plain YAML files" },
          { title: "Optional AI", text: "Sees only text with names and numbers removed. It may raise the urgency, never lower it, and can't declare an emergency alone" },
          [
            { title: "Telegram bot", text: "The first channel: no install, and most people already use it" },
            { title: "Web platform", text: "Patients, clinic cabinet, operator desk and admin, also in English" },
          ],
        ],
      },
      {
        type: "text",
        title: "What it will not do",
        body: `Doc AI never names a disease and never suggests a medicine. Rules in Uzbekistan bar relying on AI alone for diagnosis or treatment, and research on symptom chatbots shows why: a model can sound right while the person still picks the wrong next step. So the red flags are fixed rules that a doctor reviews, and the AI is an optional extra layer that can only make the answer more cautious.

The code enforces the pilot status. In production mode it refuses to start while any protocol is still a draft, while demo clinics are active or while it runs on a development database.`,
      },
      {
        type: "steps",
        title: "Where it stands",
        columns: 4,
        items: [
          { title: "Telegram bot", status: "Built", text: "Triage, booking through an operator, reminders, ratings and privacy controls." },
          { title: "Web platform", status: "Built", text: "Four kinds of account, in review before it joins the main code." },
          { title: "Doctor's review", status: "Next", tone: "planned", text: "A doctor has to approve the red-flag rules and the three protocols." },
          { title: "Clinic pilot", status: "Planned", tone: "planned", text: "Sign dental clinics in one district in person, then test with real bookings." },
        ],
      },
      {
        type: "chips",
        title: "Built with",
        items: ["Python", "FastAPI", "Jinja", "aiogram", "SQLAlchemy", "PostgreSQL", "SQLite", "cryptography (Fernet)", "scrypt", "YAML protocols", "Claude API (optional)", "pytest", "Docker", "GitHub Actions"],
      },
    ],
  },

  izbcrm: {
    menuLabel: "IZB CRM",
    description: "IZB CRM is a school management system for IZB School in Namangan: families, monthly fees with discounts, payments, debts and Telegram messages to parents.",
    eyebrow: "Project · School management",
    title: "IZB CRM",
    intro: "A school management system for [IZB School](https://izb-school.uz/home/) (Istiqbol Zamon Bolalari) in Namangan. It keeps students and their families, monthly fees with the school's discounts, payments and debts in one place, and messages parents in Telegram when a child is absent or a month is unpaid. Staff use it in Uzbek or Russian.",
    facts: ["Alpaca Lab", "MVP", "Laravel · PHP", "Telegram Bot API", "Uzbek and Russian", "GPL-3.0"],
    sections: [
      {
        type: "text",
        title: "Why I built it",
        body: `When a developer offered IZB School a ready-made CRM, I wanted to build one myself, fitted to how the school actually charges its fees and talks to parents.

I started with a foundation in Django and React: sign-in, roles, an audit log and both languages, with 85 backend tests. Then I moved the project onto [Unifiedtransform](https://github.com/changeweb/Unifiedtransform), an open-source school system in Laravel that already handles classes, teachers, timetables, exams and attendance, and built what IZB needs on top of it.`,
      },
      {
        type: "cards",
        title: "What it does",
        items: [
          { icon: "users", title: "Families", text: "Each parent is one record, linked to their children. Children who share a parent's phone number become brothers and sisters automatically." },
          { icon: "card", title: "Prices", text: "One standard monthly price, a class's own price where it differs (the preparatory class, the Master classes), and a price for a single student." },
          { icon: "sparkle", title: "Discounts that add up", text: "Sibling 5%, early payment 8% when the month is paid in full by the 5th, and special terms the director agrees, with a required reason. All are taken from the price." },
          { icon: "clock", title: "Monthly charges", text: "Every student is charged on the 1st with that month's rates. A charge with a payment is never recalculated, and charges stop after a student leaves." },
          { icon: "check", title: "Payments and receipts", text: "Cash, card, Click, Payme or bank transfer, each with a numbered receipt to print. A payment is never deleted, only cancelled with a reason." },
          { icon: "chart", title: "Debtors and the journal", text: "Who owes for which months, and every payment by date and method, with totals." },
          { icon: "shield", title: "Roles", text: "The accountant takes payments but can't change prices or cancel a payment; the director can. Admin pages check permissions." },
          { icon: "send", title: "Telegram for parents", text: "Parents connect through a personal link. They get a message when their child is marked absent, and reminders about unpaid months in their own language." },
          { icon: "eye", title: "A dashboard", text: "Money received this month, what's still unpaid, and how many students are in school today." },
        ],
      },
      {
        type: "flow",
        title: "How a month's fee is worked out",
        text: "For example, a Master-class student whose sister is also at the school, on 20% special terms, pays 3,000,000 soʻm instead of 4,000,000, or 2,680,000 if the month is paid by the 5th.",
        items: [
          { title: "Price", text: "Standard, for the class, or for this student" },
          { title: "Discounts", text: "Sibling 5%, early payment 8%, special terms" },
          { title: "Monthly charge", text: "Made on the 1st with that month's rates" },
          [
            { title: "Payment", text: "Recorded with a numbered receipt" },
            { title: "Reminder", text: "Sent in Telegram while the month is unpaid" },
          ],
        ],
      },
      {
        type: "screens",
        title: "Screens",
        text: "From a copy running on my computer, with made-up students and parents. Click a screen to see it full size.",
        items: [
          { src: "images/projects/izb-crm/dashboard.webp", caption: "Home: money received this month, what's unpaid, and who is in school today." },
          { src: "images/projects/izb-crm/student.webp", caption: "A student's fees: the sibling discount, special terms with the director's reason and the early-payment discount, adding up." },
          { src: "images/projects/izb-crm/month.webp", caption: "The month: each student's price, discounts, what's paid and what's left." },
          { src: "images/projects/izb-crm/debtors.webp", caption: "Debtors, with the months each one owes and a button that sends Telegram reminders." },
          { src: "images/projects/izb-crm/journal.webp", caption: "The payments journal, with totals for each way of paying." },
          { src: "images/projects/izb-crm/prices.webp", caption: "Prices: one standard price, and a class's own price only where it differs." },
          { src: "images/projects/izb-crm/receipt.webp", caption: "A receipt, ready to print, sign and stamp." },
          { src: "images/projects/izb-crm/sign-in.webp", caption: "Sign-in in the school's colors, in Uzbek or Russian." },
        ],
        phones: [
          { src: "images/projects/izb-crm/dashboard-phone.webp", caption: "Home on a phone" },
          { src: "images/projects/izb-crm/student-phone.webp", caption: "A student's fees on a phone" },
        ],
      },
      {
        type: "text",
        title: "Built on Unifiedtransform",
        body: `IZB CRM is built on [Unifiedtransform](https://github.com/changeweb/Unifiedtransform), an open-source school management system released under the [GPL-3.0 license](https://www.gnu.org/licenses/gpl-3.0.html). IZB CRM keeps that license, and its pages credit the original. Classes and sections, teachers and students, timetables, exams and grades, attendance, notices and events come from Unifiedtransform. What I added:

- a dark glass design in the colors of the school's logo
- Uzbek and Russian on every page, with Uzbek as the default
- families, prices and discounts, monthly charges, payments, receipts, debtors and the journal
- director and accountant roles, and permission checks on admin pages
- a staff page, and money and attendance on the dashboard
- Telegram messages to parents
- 29 automated tests, including the discount calculations`,
      },
      {
        type: "steps",
        title: "Where it stands",
        columns: 4,
        items: [
          { title: "Families, fees and payments", status: "Built", text: "Done and tested on a copy with sample data." },
          { title: "Ready for the school", status: "Next", tone: "planned", text: "A server with HTTPS and backups, a Laravel upgrade, login lockout and a full audit log, importing students and opening debts from Excel, and a test with the real Telegram bot." },
          { title: "Finance", status: "Planned", tone: "planned", text: "Excel export, advance payments and refunds, income and expenses, salaries, a daily cash-up, and paying through Click or Payme." },
          { title: "Parents and lessons", status: "Planned", tone: "planned", text: "Messages to a whole class, balance and grades in the bot, attendance marks for late, excused and sick, and report cards." },
        ],
      },
      {
        type: "chips",
        title: "Built with",
        items: ["Laravel 8", "PHP", "Blade", "Bootstrap 5", "spatie/laravel-permission", "MySQL", "Telegram Bot API", "PHPUnit", "Docker"],
      },
    ],
  },


  // RestaurantMS (restaurant-ms.html). `buttons` sit under the title. The demo section shows a
  // picture with a Start button; pressing it loads the live demo into the page (on a phone it
  // opens in a new tab). The demo itself lives in the RestaurantManagementSystem repository,
  // in its docs/ folder, served by GitHub Pages.
  restaurantms: {
    menuLabel: "RestaurantMS",
    description: "RestaurantMS is a restaurant management system with a workspace for every role: a JavaFX desktop app built by a team of five, plus a live web demo.",
    eyebrow: "Project · University group project",
    title: "RestaurantMS",
    intro: "A restaurant management system with a workspace for every role (reception, waiter, kitchen, cashier and manager) on one shared database. My team of five built it as a JavaFX desktop app for Computer Programming 2 at [New Uzbekistan University](https://newuu.uz/). Version 2, in my own copy, finishes every role and adds a browser version that runs the same rules, so anyone can try it without installing anything.",
    facts: ["Alpaca Lab", "Team of five", "Java 21 · JavaFX", "MySQL / MariaDB", "JDBC", "Live web demo"],
    buttons: [
      { label: "Try the live demo", url: "https://karimov-dev.uz/RestaurantManagementSystem/", primary: true },
      { label: "Source code on GitHub", url: "https://github.com/user-samandar/RestaurantManagementSystem" },
    ],
    sections: [
      {
        type: "demo",
        title: "Try it",
        text: "The web demo runs the same rules as the desktop app, in a made-up restaurant. Pick any role on the sign-in screen. Your changes stay in your own browser and reset at midnight.",
        url: "https://karimov-dev.uz/RestaurantManagementSystem/",
        name: "the RestaurantMS live demo",
        poster: "images/projects/restaurant-ms/web-waiter.webp",
        alt: "The waiter's floor plan in the web demo, with an order open for table T-03",
        button: "Start the demo",
        note: "Tip: open the waiter and the chef in two tabs to watch an order move between them.",
      },
      {
        type: "cards",
        title: "What each role does",
        items: [
          { icon: "book", title: "Receptionist", text: "Finds a free table for the party size and time, or for walk-ins, books guests, handles changes, cancellations and no-shows, and checks guests in. A reminder pops up 30 minutes before each booking." },
          { icon: "coffee", title: "Waiter", text: "Opens a table, takes the order seat by seat, sees which orders the kitchen has finished, and sends the bill to the cashier." },
          { icon: "flask", title: "Chef", text: "Works through the kitchen queue from the oldest ticket, with the dishes listed per seat and the waiting time shown. Tickets go from New to Cooking to Ready." },
          { icon: "card", title: "Cashier", text: "Prints an itemized check, adds a tip, and takes cash with change, card or check. Paying frees the table." },
          { icon: "chart", title: "Manager", text: "Sees revenue, open orders, bills and bookings per branch, a seven-day revenue chart and best sellers. Approves new staff and sets up branches, tables and the menu." },
        ],
      },
      {
        type: "flow",
        title: "How an order moves",
        text: "If guests order more after the bill was sent, the new food goes back to the kitchen and the bill returns to the waiter, so the cashier never charges for an unfinished meal.",
        items: [
          { title: "Receptionist", text: "Books the table and checks the guests in" },
          { title: "Waiter", text: "Opens the table and orders seat by seat" },
          { title: "Chef", text: "New, then Cooking, then Ready" },
          { title: "Waiter", text: "Serves the food and sends the bill" },
          { title: "Cashier", text: "Takes a tip and cash, card or check; the table is free again" },
        ],
      },
      {
        type: "screens",
        title: "Screens",
        text: "The web demo, and the JavaFX desktop app it mirrors. The restaurant, its staff and its guests are made up. Click a screen to see it full size.",
        items: [
          { src: "images/projects/restaurant-ms/web-manager.webp", caption: "Web demo: the manager's overview, with today's revenue, a seven-day chart and best sellers." },
          { src: "images/projects/restaurant-ms/web-kitchen.webp", caption: "Web demo: the kitchen board, with tickets moving from New to Cooking to Ready to serve." },
          { src: "images/projects/restaurant-ms/web-cashier.webp", caption: "Web demo: the cashier taking a cash payment, with the itemized receipt beside it." },
          { src: "images/projects/restaurant-ms/desktop-manager.webp", caption: "Desktop app: the manager's branch overview in JavaFX." },
          { src: "images/projects/restaurant-ms/desktop-cashier.webp", caption: "Desktop app: the cashier's itemized check and payment methods." },
          { src: "images/projects/restaurant-ms/desktop-waiter.webp", caption: "Desktop app: the waiter's table layout and the orders ready to serve." },
        ],
      },
      {
        type: "text",
        title: "How it's built",
        body: `The desktop app is built in layers: JavaFX dashboards on top, then services, then data access objects that talk to MySQL or MariaDB through JDBC. The dashboards never chain database calls themselves; every rule that spans several tables lives in the order and reservation services.

- **Transactions with row locks.** Taking a payment, booking a table or starting an order happens in one transaction that locks the rows it depends on, so two cashiers can't charge the same bill and two receptionists can't book the same table for overlapping times.
- **Screens that don't freeze.** Database work runs on a background thread, a reminder thread watches upcoming bookings, and the kitchen and floor screens refresh themselves.
- **Rules both versions share.** A 10% tax on every bill. A party keeps its table for 2 hours, and a booked table is held from 60 minutes before to 30 minutes after the booking. Each order line keeps the price it was ordered at, so menu changes never alter old receipts.
- **The web demo** is the browser twin of the Java services: the same limits, rules and error messages, on a small database in the browser's storage, with the same all-or-nothing behavior as a SQL transaction.`,
      },
      {
        type: "text",
        title: "Security",
        body: `- Passwords are stored as salted PBKDF2-HMAC-SHA256 hashes with 600,000 iterations. The web demo checks them the same way, with the browser's Web Crypto API.
- Sign-in locks for 30 seconds after 5 wrong passwords, and unknown usernames take as long to check as real ones, so the form doesn't reveal which accounts exist.
- New accounts stay inactive until a manager approves them, and the last active manager can't be removed.
- Every input is checked, and all SQL runs as prepared statements.
- The app connects with its own database account that can only read and change data, with its password taken from environment variables.`,
      },
      {
        type: "text",
        title: "The team",
        body: `Built by Team Friends for Computer Programming 2 at [New Uzbekistan University](https://newuu.uz/), 2026:

- **Nursulton Tursunqulov:** architect and team lead; the manager dashboard, the entry point and routing, and the database connection
- **Hamidullo Tursunboyev:** the waiter and receptionist dashboards
- **Samandar Karimov (me):** the cashier and chef dashboards, and Quick Setup for admins
- **Muhammadaziz Mirzakarimov:** the database schema and the DAO classes
- **Shohjahon Abduqahhorov:** the models, enums, exceptions and the reservation notifier

After the course, I finished version 2 in my own copy, working with Claude Code: every role completed, the security work above, a new database schema and the web demo. The original team repository is [Tursunqulov/RestaurantManagementSystem](https://github.com/Tursunqulov/RestaurantManagementSystem).`,
      },
      {
        type: "chips",
        title: "Built with",
        items: ["Java 21", "JavaFX 21", "Maven", "MySQL", "MariaDB", "JDBC", "PBKDF2", "IntelliJ IDEA", "HTML, CSS and JavaScript", "Web Crypto API", "GitHub Pages"],
      },
    ],
  },


  // Tasbih (tasbih-app.html). The screenshots come from the iOS Simulator, taken by the app's
  // automatic build on GitHub with demo data. The research personas stay unnamed here.
  tasbih: {
    menuLabel: "Tasbih",
    description: "Tasbih is a calm, private dhikr counter for iPhone, built in SwiftUI by a team of four at New Uzbekistan University, starting from interviews and a survey.",
    eyebrow: "Project · University group project",
    title: "Tasbih",
    intro: "A calm, private dhikr counter for iPhone. Tap a big circle to count, set a goal, pick a phrase from a small library and keep a daily streak, in Uzbek or English, with everything kept on the phone. My team of four built it in SwiftUI for DSG101, a design course at [New Uzbekistan University](https://newuu.uz/), starting from interviews and a survey about how people count.",
    facts: ["Alpaca Lab", "Team of four", "Swift · SwiftUI", "iPhone · iOS 17.5+", "Uzbek and English", "No account, no tracking"],
    buttons: [
      { label: "Source code on GitHub", url: "https://github.com/user-samandar/tasbih-app", primary: true },
    ],
    sections: [
      {
        type: "text",
        title: "Why we built it",
        body: `Dhikr is the Muslim practice of repeating short phrases of remembrance, such as Subhanallah, often in sets of 33. Many people count on a tasbih, a string of prayer beads, or on a phone app.

We started by asking people how they count and what gets in the way. Our team interviewed volunteers and ran a Google Forms survey, which I created and analyzed. We turned the answers into five personas, each with their own needs, and every feature in the app answers one of them.`,
      },
      {
        type: "cards",
        title: "What people asked for",
        text: "Five personas from our research, and how the app answers each one.",
        items: [
          { icon: "sparkle", title: "Calm and fast, with no ads", text: "No ads or pop-ups, an instant response to every tap, a quiet layout and six color themes." },
          { icon: "check", title: "Their own goals, without lag", text: "Goals of 33, 99, 100, 1,000 or 10,000, or any number up to 100,000. Counting never waits for an animation, so the rhythm doesn't break." },
          { icon: "globe", title: "Uzbek, and a timer", text: "The whole app switches between Uzbek and English at once, and a timer inside the circle shows how long each round takes." },
          { icon: "shield", title: "Counting they can trust", text: "Count with the volume buttons while the phone is locked. One press is one count, a reset needs a hold and a confirmation, and every count gets a soft haptic tap." },
          { icon: "book", title: "Help to keep going", text: "The count is saved with every tap, so nobody loses their place. The library has the phrases with their meaning, and streaks and a weekly chart help build a habit." },
        ],
      },
      {
        type: "screens",
        title: "Screens",
        text: "Real screenshots from Apple's iOS Simulator, taken by the app's automatic build on GitHub with demo data. Click a screen to see it full size.",
        phones: [
          { src: "images/projects/tasbih/counter.webp", caption: "Counting: tap the big circle. The ring fills toward the goal, with the round's timer inside." },
          { src: "images/projects/tasbih/goal-reached.webp", caption: "Goal reached: the round's time and today's total, then start again or pick another zikr." },
          { src: "images/projects/tasbih/library.webp", caption: "The zikr library: Arabic text, transliteration and meaning. Picking one sets its goal." },
          { src: "images/projects/tasbih/stats.webp", caption: "Stats: the current and longest streak, today's sessions and a seven-day chart." },
          { src: "images/projects/tasbih/profile.webp", caption: "Profile: totals, language, the goal grid and the six themes." },
          { src: "images/projects/tasbih/counting-privacy.webp", caption: "Switches for haptics and screen-off counting, and a reminder that the data stays on the phone." },
          { src: "images/projects/tasbih/reset.webp", caption: "Hold the circle to reset, then confirm. The unfinished round still goes to the stats." },
          { src: "images/projects/tasbih/uzbek.webp", caption: "The whole app in Uzbek, with the Sand theme." },
          { src: "images/projects/tasbih/day-theme.webp", caption: "The light Day theme." },
        ],
      },
      {
        type: "flow",
        title: "How a count is saved",
        text: "A tap and a volume press go through the same counting engine, and every round is saved when it ends, even an unfinished one.",
        items: [
          [
            { title: "Tap", text: "On the big circle" },
            { title: "Volume button", text: "With the screen locked" },
          ],
          { title: "Counting engine", text: "Adds one, gives a haptic tap and saves the count" },
          { title: "Round ends", text: "Goal reached, a reset, or a new goal or zikr" },
          { title: "History", text: "The zikr, count and time, kept on the phone" },
          { title: "Stats", text: "Today's sessions, streaks and a seven-day chart" },
        ],
      },
      {
        type: "text",
        title: "How it's built",
        body: `The app is written in SwiftUI. A few shared models hold its state: the counting engine, the session history, the phrase library, the round timer and screen-off counting. Every screen reads from them, so a count made with a volume button shows up everywhere at once.

- **One tap, one count.** Only the circle counts, and taps closer together than 50 milliseconds count once. A reset needs a 0.7-second hold and a confirmation.
- **Haptics.** A light tap on every count and a stronger pattern at the goal, through UIKit's feedback generators. They can be turned off.
- **Screen-off counting.** A one-second silent sound loops so iOS keeps the app running in the background. The app watches the system volume, counts each press and moves the volume back to the middle so both buttons keep working. If a call or an alarm stops the sound, it starts again afterwards.
- **A timer that stays right.** The round timer works from the clock, so it's correct with the screen off, and it pauses while the app is closed.
- **Stats from the history:** today's sessions, the current and longest streak, and a seven-day chart drawn with Swift Charts.
- **Automatic builds.** GitHub Actions builds the app on a Mac for every pull request, so code that doesn't compile shows a red ✗ before anyone merges it. The same build runs the app in the iOS Simulator with demo data and takes the screenshots on this page.`,
      },
      {
        type: "text",
        title: "Privacy",
        body: `- Religious practice is personal, so the app keeps only what the stats need, and only on the phone: the current count and goal, the settings and the history of sessions.
- There's no account, no ads, no analytics and no network code at all.
- **Clear history**, under Profile, deletes every saved session.
- The automatic build runs with a read-only token. Only the small step that saves the screenshots can write to the repository.`,
      },
      {
        type: "text",
        title: "The team",
        body: `Built by Team 2363 for DSG101 at [New Uzbekistan University](https://newuu.uz/), 2026:

- **Samandar Karimov (me):** created the survey and analyzed the answers; the counting engine, the counter screen, the app's structure and the GitHub repository
- **Hamidullo Tursunboyev:** interviewed volunteers; the themes, the settings and the shared interface pieces
- **Nursulton Tursunqulov:** analyzed the problems and proposed solutions; screen-off counting, the zikr library and the two languages
- **Muhammadaziz Mirzakarimov:** collected data through interviews and surveys; the timer, the session history and stats, the goal-reached screen and the profile

I wrote the app with Claude as a pair programmer, and finished it with Claude Code in December 2026: the counting bugs fixed, the stats and settings completed, and the automatic builds that take the screenshots on this page.`,
      },
      {
        type: "steps",
        title: "Where it stands",
        items: [
          { title: "Research", status: "Done", text: "Interviews, a survey and five personas, turned into the list of features." },
          { title: "The app", status: "Built", text: "Every feature works in the iOS Simulator, and the app builds automatically on GitHub." },
          { title: "A real iPhone", status: "Next", tone: "planned", text: "Screen-off counting needs real volume buttons, which the Simulator doesn't have, so it still needs a test on an iPhone. Apple may not accept this technique on the App Store." },
        ],
      },
      {
        type: "chips",
        title: "Built with",
        items: ["Swift", "SwiftUI", "Swift Charts", "UIKit haptics", "AVFoundation", "MediaPlayer", "UserDefaults", "Xcode", "GitHub Actions", "iOS Simulator", "Google Forms"],
      },
    ],
  },


  /* ======================================================================
     INTERNSHIP PAGE (internship.html)
     The robotics project on the Projects page links here.
     - timeline: the cards at the top; `url: "#g1-safety"` jumps to the
       part of the page with that id
     - sections: one block per stage of the internship, top to bottom.
       To add the next week, copy a whole { ... } block and change it.
       A block can have any of: text, steps, callout, flow, points,
       figures (charts that open full size; wide: true takes a whole
       row), documents, videos, media (photos and videos together; add
       layout: "portrait" for phone-shaped ones), tools, links and note.
     - status and tone: the colored label. tone "done" is green,
       tone "progress" is amber.
     - documents: PDFs go in files/internship, their pictures in
       images/internship
     ====================================================================== */
  internship: {
    menuLabel: "Robotics internship",
    eyebrow: "Internship · School of Engineering",
    title: "Robotics internship",
    intro: "From November to December 2026 I was a robotics intern at the School of Engineering at [New Uzbekistan University](https://newuu.uz/), working with the lab's Unitree G1 humanoid and Go2 quadruped robots. This page collects what I did and the documents I wrote: the task that got me in, a safety guide for the G1, a study of how differently the Go2 behaves in simulation and in reality, and the recommendation letter I received at the end.",
    facts: ["November – December 2026", "Junior track", "Unitree G1 EDU · Go2", "Python · MuJoCo"],
    buttons: [
      { label: "NewUU Engineering on GitHub", url: "https://github.com/NewUU-engineering", primary: true },
      { label: "Team docs repository", url: "https://github.com/NewUU-engineering/docs" },
    ],

    timeline: {
      title: "On this page",
      items: [
        { date: "October 2026", title: "The application task", status: "Done", tone: "done", url: "#application" },
        { date: "Week 1", title: "A safety guide for the G1", status: "Completed", tone: "done", url: "#g1-safety" },
        { date: "Week 2", title: "The Go2's sim2real gap", status: "Completed", tone: "done", url: "#go2-sim2real" },
        { date: "December 2026", title: "A recommendation letter", status: "Received", tone: "done", url: "#letter" },
      ],
    },

    sections: [
      {
        id: "application",
        label: "Before the internship · October 2026",
        title: "The application task",
        text: `To apply, I completed the junior track's two-part task with the Unitree G1 in the MuJoCo physics simulator. I was new to robotics simulation, so I learned it from the ground up: how a robot's pose is stored as numbers, what a walking policy sees and what it outputs, and how a PD controller turns that output into motor torques. An interview followed, and in November I got my place.`,
        videos: {
          items: [
            {
              src: "images/internship/g1-arm-bow.mp4",
              poster: "images/internship/arm-bow-poster.webp",
              alt: "Simulated Unitree G1 raising its right arm forward, then bowing",
              label: "Part A · Human motion to robot",
              title: "A motion from a text prompt, played on the G1",
              text: `I generated a 5-second motion in UltimateBots Studio from the prompt "raise the right arm to 130 degrees to the front, then bow", worked out what each of the 36 columns in the exported file means, and wrote a Python script that plays it on the G1 in MuJoCo and renders this video.`,
            },
            {
              src: "images/internship/g1-circle-walk.mp4",
              poster: "images/internship/circle-walk-poster.webp",
              alt: "Simulated Unitree G1 walking in a circle in MuJoCo, its path drawn in orange around a dotted ideal circle",
              label: "Part B · Walking policy",
              title: "Unitree's walking policy, steered into a circle",
              text: "I ran Unitree's pretrained G1 walking policy in MuJoCo and changed the command it follows from walking straight ahead at 0.5 m/s to keeping that speed while turning at 0.5 rad/s, so the robot walks in a circle. The white dots show the ideal circle, 1 m in radius, and the orange trail shows the path it actually walked.",
            },
          ],
        },
        links: [
          { label: "My solution on GitHub →", url: "https://github.com/user-samandar/newuu-robotics-junior-task" },
          { label: "The task →", url: "https://newuu-engineering.github.io/internship/tasks/junior/" },
        ],
      },
      {
        id: "g1-safety",
        label: "Week 1 · November 2026",
        status: "Completed",
        tone: "done",
        title: "A safety guide for the Unitree G1",
        text: `My first assignment was the safety rules for the lab's Unitree G1 EDU, a humanoid 1.32 m tall that weighs about 35 kg. It has no physical emergency stop button, so the remote controller is the safety system, and its button combinations change between firmware versions. I built the guide around the button label on our own remote and backed the rules with page references to Unitree's official user manual.

The guide is written for interns using the robot for the first time: who does what in a session, every remote command they need, how to start and stop the robot on the hanging frame or from a chair, what to do in an emergency, how to handle the battery, and how to test their own code safely. I also made a five-minute safety briefing and presented it to the team, and the guide became the first pull request merged into the team's documentation repository.`,
        points: {
          title: "The rules that matter most",
          items: [
            "**L2 + B is the stop.** It puts the robot into damping in every mode, and it's tested with the robot hanging at the start of every session.",
            "**Never alone.** Two trained people at every session: an operator who never puts the remote down, and a spotter who watches the robot and the room.",
            "**Start and stop only on the frame or seated.** A standing robot that loses power or goes into damping falls to the ground.",
            "**Your own code climbs four stages:** simulation, a second simulator, the hanging frame, and only then the floor, with the rope still attached.",
          ],
        },
        documents: {
          title: "Documents",
          text: "PDF copies to read or print. The guide, the checklist and the risk assessment are also in the team's docs repository on GitHub.",
          items: [
            { image: "images/internship/doc-briefing.webp", label: "Slides · 9 pages", title: "Safety briefing", text: "Five minutes on what everyone must know before the robot is powered on.", url: "files/internship/g1-safety-briefing.pdf" },
            { image: "images/internship/doc-guide.webp", label: "Guide · 9 pages", title: "Safety guide", text: "Roles, the remote's commands, starting and stopping, emergencies, batteries and testing your own code.", url: "files/internship/g1-safety-guide.pdf" },
            { image: "images/internship/doc-checklist.webp", label: "Checklist · 2 pages", title: "Inspection checklist", text: "To print for every session: before and after power-on, after the session and after a fall.", url: "files/internship/g1-inspection-checklist.pdf" },
            { image: "images/internship/doc-risk.webp", label: "Table · 2 pages", title: "Risk assessment", text: "16 hazards, how likely and how severe each one is, and what prevents it.", url: "files/internship/g1-risk-assessment.pdf" },
          ],
        },
        media: {
          title: "The briefing and the G1 in the lab",
          layout: "portrait",
          items: [
            {
              image: "images/internship/g1-briefing-talk.webp",
              alt: "Samandar presenting the safety briefing to the team, with the slide on batteries and hands on screen",
              label: "The briefing",
              title: "Presenting the safety briefing",
              text: "Taking the team through the safety rules. On screen: the slide on batteries and hands.",
            },
            {
              image: "images/internship/g1-team-frame.webp",
              alt: "The team standing around the G1 as it hangs from the frame, with the operator holding the remote",
              label: "On the frame",
              title: "A session on the hanging frame",
              text: "The G1 hangs from the frame while the operator holds the remote and the rest of the team watches.",
            },
            {
              image: "images/internship/g1-straps.webp",
              alt: "Close-up of the G1 hanging from two straps clipped near its shoulders",
              label: "Close up",
              title: "Hanging from its straps",
              text: "Two straps clipped near its shoulders hold the G1, so it stays up while it's started, stopped or tested.",
            },
            {
              image: "images/internship/g1-hoist.webp",
              alt: "The G1 hanging from a mobile frame with a yellow hand winch in the lab",
              label: "The frame",
              title: "The hanging frame",
              text: "A mobile frame with a hand winch lifts the robot for starts, shutdowns and tests.",
            },
            {
              src: "images/internship/g1-floor-test.mp4",
              poster: "images/internship/g1-floor-test-poster.webp",
              alt: "The G1 walking and turning on the floor in a supervised test",
              label: "Floor test",
              title: "Walking on the floor",
              text: "The G1 walking and turning in a supervised floor test, in a space approved for walking.",
            },
          ],
        },
        links: [
          { label: "The guide on GitHub →", url: "https://github.com/NewUU-engineering/docs/tree/main/safety-guides/unitree-g1" },
          { label: "Pull request #1 →", url: "https://github.com/NewUU-engineering/docs/pull/1" },
        ],
      },
      {
        id: "go2-sim2real",
        label: "Week 2 · 18 November – 3 December 2026",
        status: "Completed",
        tone: "done",
        title: "Measuring the sim2real gap on the Go2",
        text: `A walking policy trained in simulation never behaves exactly the same on a real robot, and that difference is called the sim2real gap. The lab's deployment team runs an RL walking policy on its Go2 quadruped with rl_sar. Our assignment was to measure how far the real robot's behavior is from the simulation, find out where the difference comes from, and recommend what to change in the next round of training.

We tested the real Go2 on 30 November, with our mentor supervising and me as the operator. I then analyzed my part and fitted a corrected model of the robot's joints to the measurements. On 3 December I created a team repository on GitHub for the code, logs and analysis of both parts, and added our seven research documents to the team's docs through a pull request, which a mentor merged the same day.`,
        steps: {
          title: "What we did",
          items: [
            { title: "Literature review", text: "How research measures the gap (step and sine tests on a hanging robot, the same command script in simulation and on the robot, replaying the robot's real actions in simulation) and how it reduces it (domain randomization, actuator networks and system identification, latency and sensor-noise modeling, matching PD gains, teacher-student training such as RMA)." },
            { title: "Prepare in simulation", text: "The test protocol, the command scripts, and the logging and analysis scripts, all rehearsed in MuJoCo before the real robot was switched on." },
            { title: "Robot day, 30 November", text: "My joint tests first: one leg at a time, 73 seconds each, five runs with no stop. Then the walking tests on the floor." },
            { title: "Analysis", text: "Every real run compared with the simulation, joint by joint, then a corrected joint model fitted to one run and checked on the other four." },
            { title: "On GitHub", text: "A new team repository with the code, logs and analysis, and the seven research documents, merged into the team's docs." },
          ],
        },
        callout: {
          title: "My part",
          text: `We split the work by test level. I took the **joint level**: step and sine tests on one joint at a time while the robot hangs, so walking and balance don't get in the way. Comparing how much each joint lags, how far it overshoots and how much torque it uses shows how much of the gap comes from the motors and delays. I also wrote the joint tests' logging and analysis scripts and the joint-level half of the literature review.

A fellow intern took the **behavior level**, the walking tests themselves. Her results are in the same set of documents.`,
        },
        flow: {
          title: "How the joint tests work",
          items: [
            { title: "One test script", text: "Steps and sines, one joint at a time, at the walking policy's gains" },
            [
              { title: "MuJoCo", text: "Unitree's Go2 model, stepped in time with the commands, its body fixed or hanging" },
              { title: "The real Go2", text: "Hanging, after the Go2 safety checks" },
            ],
            { title: "The same log format", text: "Joint positions, velocities and torques, IMU, foot forces and commands" },
            { title: "Compare", text: "Lag, overshoot, tracking error and torque, joint by joint" },
            { title: "Fit", text: "A corrected joint model, fitted to one run and checked on the other four" },
          ],
        },
        points: {
          title: "What the real Go2 showed",
          items: [
            "**The simulator models the motors well overall.** On average the simulated and real joint angles differ by 0.3–0.8°, and the communication delay is only about 2 ms.",
            "**The knees are the biggest gap, on all four legs.** They respond 11–26 ms later than in simulation, most during slow movements, and need 40% more torque. That fits about 2.5 times the model's friction plus a 10 ms lag that only the knees have, likely from the knee's own drive.",
            "**Hips and thighs are better damped than the model.** After a step they overshoot about half as much (9% instead of 18% for the hips). About a third of the hip difference came from the body swinging on the frame, not from the motors.",
            "**A corrected joint model closes 40–60% of the gap on every leg.** I fitted the delay, damping, rotor inertia and friction to a single run, and the other four runs improved just as much.",
            "**For the next round of training:** use the corrected values and randomize around them, and keep the simulated communication delay small (0–5 ms), since the real one is about 2 ms.",
          ],
        },
        figures: {
          title: "Results",
          text: "Orange is the real robot, blue is Unitree's model as it comes, and green is my corrected model. Click a chart to see it full size.",
          items: [
            {
              src: "images/internship/go2-overlay-fr.webp",
              wide: true,
              alt: "Four line charts for the front-right leg comparing the command, the real robot, Unitree's model and the corrected model in a hip step, a fast hip sine, a knee step and a slow knee sine",
              caption: "The front-right leg, hip on top and knee below: a step on the left and a sine on the right, with the command dashed. Unitree's model overshoots the hip and moves the knee too early; the corrected model follows the real robot.",
            },
            {
              src: "images/internship/go2-gap-by-model.webp",
              alt: "Bar chart of the gap between simulated and real joint angles for hip, thigh and knee, for three models",
              caption: "How far the simulated joint angles are from the real ones, averaged over the four legs (the knee is labeled calf). Letting the model's body hang helps the hips, and the corrected joints cut every gap.",
            },
            {
              src: "images/internship/go2-frequency-response.webp",
              alt: "Six line charts of amplitude and delay against sine speed for hip, thigh and knee, for the real robot, Unitree's model and the corrected model",
              caption: "Sine tests at four speeds, averaged over the four legs: how much of the motion each joint makes (top) and how late it is (bottom). At slow speeds the real knee lags up to 26 ms more than the model.",
            },
          ],
        },
        media: {
          title: "In the lab",
          layout: "portrait",
          items: [
            {
              image: "images/internship/go2-lab.webp",
              alt: "The Unitree Go2 lying on the lab floor, with a LiDAR mounted on its back and cables plugged in",
              label: "The robot",
              title: "The lab's Go2",
              text: "Lying down, with an extra LiDAR mounted on its back and the cable that connects it to a laptop.",
            },
            {
              src: "images/internship/go2-laptop.mp4",
              poster: "images/internship/go2-laptop-poster.webp",
              alt: "The Go2 standing in the lab, connected by a cable to a laptop that shows the robot's 3D model",
              label: "The setup",
              title: "Connected to a laptop",
              text: "The real Go2 standing in the lab, on a cable to a laptop that shows its model in a 3D view.",
            },
            {
              src: "images/internship/go2-built-in-walk.mp4",
              poster: "images/internship/go2-built-in-walk-poster.webp",
              alt: "The Go2 walking on a stone floor, then standing up on its hind legs",
              label: "Out of the box",
              title: "Unitree's built-in controller",
              text: "The Go2 walking, turning and standing up on its hind legs with the controller it comes with. For the joint tests and the RL policy, that controller has to be switched off so the robot takes low-level commands from our code.",
            },
            {
              image: "images/internship/go2-hung-g1-frame.webp",
              alt: "The Go2 hanging by a red hook from the G1's lifting frame, its legs in the air",
              label: "Robot day",
              title: "Hanging from the G1's frame",
              text: "There was no narrow support at hand, so we hung the Go2 from the G1's lifting frame by its back handle. The body swung during the tests, so I added a hanging version of the simulation to separate that effect from the motors.",
            },
            {
              src: "images/internship/go2-joint-test.mp4",
              poster: "images/internship/go2-joint-test-poster.webp",
              alt: "The laptop that runs the joint tests, then the Go2 hanging by a red hook from the G1's frame, then the G1 humanoid sitting on a chair nearby",
              label: "Robot day",
              title: "Between two joint tests",
              text: "The Go2 on the G1's frame just after the front-left leg's test and before the rear-right one, with the G1 sitting on its chair nearby.",
            },
            {
              src: "images/internship/go2-walking-policy.mp4",
              poster: "images/internship/go2-walking-policy-poster.webp",
              alt: "The Go2 lying on the lab floor with a blue cable attached, then standing up and stepping",
              label: "Walking policy",
              title: "The RL policy in control",
              text: "The Go2 gets up when the RL walking policy starts, then walks under its control, still on its cable to the laptop. This is the policy whose sim2real gap we measured.",
            },
          ],
        },
        tools: { title: "Tools", items: ["Python", "MuJoCo", "unitree_mujoco", "Unitree SDK 2", "rl_sar", "NumPy", "pandas", "Matplotlib", "pytest", "Ubuntu", "Git and GitHub"] },
        links: [
          { label: "The research on GitHub →", url: "https://github.com/NewUU-engineering/docs/tree/main/research/go2-sim2real" },
          { label: "My joint-level report →", url: "https://github.com/NewUU-engineering/docs/blob/main/research/go2-sim2real/07-joint-level-report.md" },
          { label: "Code, data and analysis →", url: "https://github.com/NewUU-engineering/go2-sim2real" },
          { label: "Pull request #2 →", url: "https://github.com/NewUU-engineering/docs/pull/2" },
        ],
      },
      {
        id: "letter",
        label: "After the internship · December 2026",
        title: "A recommendation letter",
        text: "When the internship ended, Dr. Aleksandr Kapitonov, Dean of the Specialized School at [New Uzbekistan University](https://newuu.uz/), who leads the internship, wrote me a recommendation letter about my work on the two assignments.",
        callout: {
          title: "From the letter",
          text: "“What I value most in Samandar's work is its reliability. He checks his assumptions, states the limits of his results openly, and documents his work so that others in the lab can build on it.”",
        },
        documents: {
          items: [
            { image: "images/internship/doc-letter.webp", label: "Letter · 1 page", title: "Recommendation letter", text: "From Dr. Aleksandr Kapitonov, 14 December 2026.", url: "files/letters/aleksandr-kapitonov-2026-12.pdf" },
          ],
        },
        links: [{ label: "All my recommendations →", url: "recommendations.html" }],
      },
    ],
  },


  /* ======================================================================
     NEWS PAGE (news.html)
     Put the newest item at the top. The home page shows the first three.
     A short item needs only `date` and `text`. A story people can open
     also has:
     - id: its address, e.g. news.html#space-fest-2026
     - title: the headline; `text` is then the short line under it
     - details: the full story (an empty line starts a new paragraph)
     - photos: shown when the story is opened. Put the pictures in the
       images/news folder and list them, e.g.
       { src: "images/news/space-fest-1.jpg", caption: "Our rocket on the launch pad" },
     - videos: shown above the photos, each with src, poster (the picture
       before it plays), title and text. Add videoLayout: "portrait" to
       the story for videos filmed upright on a phone.
     - links: sources, such as the event's announcement
     A short item can have `photos` too: they show beside it, and open
     full-screen when clicked.
     ====================================================================== */
  news: {
    menuLabel: "News",
    eyebrow: "Updates",
    title: "News",
    intro: "Milestones from my projects, studies and work, newest first. Open a story to read more and see photos.",
    items: [
      {
        id: "techstars-startup-week-2026",
        date: "November 2026",
        tag: "Event",
        title: "Techstars Startup Week in Tashkent",
        text: "Attended Techstars Startup Week, held 24–26 November at Humo Arena in Tashkent, with around 5,000 participants, 500+ startups and speakers from 23 countries.",
        details: `I attended **Techstars Startup Week**, held 24–26 November 2026 at Humo Arena in Tashkent. It's the first Techstars Startup Week in Central Asia, organized by Techstars, Uzbekistan's national venture fund UzVC and Hackonnect, together with the Ministry of Economy and Finance, and it brings together around 5,000 participants, more than 500 startups, 200 investors and speakers from 23 countries.

The photos and the video are from the first day, 24 November, and I came away with valuable insights. The panel on industries going through reinvention showed how traditional sectors are becoming tech-driven, the same shift I'm working on in government procurement with [E-Tender AI](e-tender-ai.html). The talk on Constructor Group's mission showed how computing, software and robotics can make education and research more effective. Hearing founders and investors talk about building and growing companies gave me a clearer picture of what it takes to turn a project into a startup.`,
        videoLayout: "portrait",
        videos: [
          {
            src: "images/news/techstars-opening.mp4",
            poster: "images/news/techstars-opening-poster.webp",
            title: "The opening",
            text: "A look around Humo Arena on the first day.",
            alt: "Humo Arena during the opening of Techstars Startup Week: the main stage, the crowd and the giant screens",
          },
        ],
        photos: [
          { src: "images/news/techstars-1.webp", caption: "Me at Techstars Startup Week" },
          { src: "images/news/techstars-2.webp", caption: "Screens announcing the next sessions around the arena" },
          { src: "images/news/techstars-3.webp", caption: "A talk on Constructor Group's mission: computing, software and robotics for science and education" },
          { src: "images/news/techstars-4.webp", caption: "Panel: the industries going through reinvention, from traditional to tech-driven" },
          { src: "images/news/techstars-5.webp", caption: "The main stage during the panel" },
          { src: "images/news/techstars-6.webp", caption: "Humo Arena from above" },
        ],
        links: [
          { label: "About the event (The Tech, in Russian)", url: "https://the-tech.kz/?p=45751" },
        ],
      },
      {
        id: "dobriborsci-lecture",
        date: "November 2026",
        tag: "Lecture",
        title: "Lecture by Prof. Dmitrii Dobriborsci on robotics and reinforcement learning",
        text: "Attended a lecture by Prof. Dmitrii Dobriborsci, Professor of Autonomous Robotics at Deggendorf Institute of Technology in Germany, on his research in robotics and reinforcement learning.",
        details: `I attended a lecture by **Prof. Dmitrii Dobriborsci**, Professor of Autonomous Robotics at the Deggendorf Institute of Technology (DIT) in Germany. He explained his research in robotics and reinforcement learning at DIT and shared his insights on how to carry on research in robotics.

Prof. Dobriborsci has taught at DIT's Cham campus since 2023. His research covers autonomous robotics, reinforcement learning and AI-based control systems for robots, including reinforcement learning agents designed to keep a robot stable while they learn. He studied automation and control engineering and intelligent robotics at ITMO University in St. Petersburg, earned his doctorate in adaptive robust control, and previously led an intelligent robotics lab at MISIS in Moscow.`,
        photos: [
          // { src: "images/news/lecture-1.jpg", caption: "..." },
        ],
        links: [
          { label: "His Google Scholar profile", url: "https://scholar.google.com/citations?user=XRKhDB8AAAAJ&hl=en" },
          { label: "DIT announcement of his professorship (in German)", url: "https://www.th-deg.de/de/Presseartikel?id=8323228" },
          { label: "CALF paper (arXiv, 2024)", url: "https://arxiv.org/abs/2409.09869" },
        ],
      },
      {
        id: "robotics-internship",
        date: "November 2026",
        tag: "Internship",
        title: "Admitted to the NewUU robotics internship",
        text: "Got a place in the robotics internship at the School of Engineering at New Uzbekistan University, working with the Unitree G1 humanoid robot.",
        details: `I've been admitted to the **robotics internship** at the School of Engineering at [New Uzbekistan University](https://newuu.uz/), on the junior track.

To apply, I completed a two-part task in the MuJoCo physics simulator with the **Unitree G1** humanoid robot. In the first part, I generated a human motion from a text prompt ("raise the right arm forward, then bow"), worked out what each column of the exported motion file means, and wrote a Python script that plays the motion on the robot and records it as a video. In the second part, I ran Unitree's pretrained walking policy and changed the speed and turning command it receives, so the robot walks in a circle instead of straight ahead.

I was new to robotics simulation when I started, so I learned it from the ground up: how a robot's pose is stored as numbers, the difference between kinematics and dynamics, and how a walking policy and its motor controllers make the robot move. After the task came an interview, and in November I got my place.

During the internship I'll work on simulation and motion tasks for humanoid robots, ending with hands-on work on the real G1. What I've done so far is on my [internship page](internship.html).`,
        photos: [
          // { src: "images/news/internship-1.jpg", caption: "..." },
        ],
        links: [
          { label: "The application task", url: "https://newuu-engineering.github.io/internship/tasks/junior/" },
        ],
      },
      {
        id: "space-fest-2026",
        date: "October 2026",
        tag: "Event",
        title: "Rocket launch at Space Fest 2026",
        text: "Took part in the rocket launch at Space Fest 2026, a day of space competitions at New Uzbekistan University for World Space Week.",
        details: `On 10 October, New Uzbekistan University hosted **Space Fest 2026**, organized by the MUBL Club together with Uzcosmos, Uzbekistan's space agency, to celebrate World Space Week.

Teams of up to five took on five challenges: a hydraulic rocket launch, a Zakovat quiz, a Mars transportation challenge, a debate battle and a CubeSat game. Between rounds there was an art workshop, board games and a live concert from the Music Club.

The rocket launch was the engineering challenge, where teams put their ideas to the test with water-powered rockets. The day ended with an award ceremony in the Conference Hall, where the winners received prizes and certificates from Uzcosmos.`,
        photos: [
          // { src: "images/news/space-fest-1.jpg", caption: "..." },
        ],
        links: [
          { label: "MUBL Club announcement", url: "https://t.me/marvelousacosmos/525" },
          { label: "Uzcosmos post", url: "https://t.me/uzcosmos_official/2938" },
        ],
      },
      {
        date: "September 2026",
        text: "Started my second year at **[New Uzbekistan University](https://newuu.uz/)**, now studying Software Engineering.",
        photos: [{ src: "images/newuu-building.webp", caption: "New Uzbekistan University, Tashkent", alt: "Aerial view of the New Uzbekistan University building among trees in Tashkent" }],
      },
      { date: "August 2026", text: "Finished the landing, tender search and AI analysis pages of **E-Tender AI**." },
      { date: "August 2026", text: "Organized a week-long visit for IZB School's Korean partner school across Namangan, Samarkand and Tashkent." },
      {
        id: "harbin-2026",
        date: "July–August 2026",
        tag: "Summer school",
        title: "Summer school at Harbin Institute of Technology",
        text: "Two weeks at HIT's Global Summer School in Harbin, China, studying intelligent information and communication technology, followed by a few days in Shanghai.",
        details: `In July I joined the **2026 HIT Global Summer School** at Harbin Institute of Technology, one of China's leading engineering universities. My program, Intelligent Information and Communication Technology, ran from 20 to 31 July at the School of Electronics and Information Engineering and covered 5G and 6G networks, artificial intelligence, edge computing and the Internet of Things.

Along with the lectures, the course included hands-on experiments. The module on LiDAR odometry and sensor fusion for localization connected closely with my interest in autonomous systems.

It was also my first time travelling on my own. After the program I spent a few days exploring Shanghai before flying home in early August.`,
        photos: [
          // { src: "images/news/harbin-1.jpg", caption: "..." },
        ],
      },
      { date: "2025", text: "Managed the **Global IWD'25 Techathon in AI**." },
    ],
  },


  /* ======================================================================
     CONTACT PAGE (contact.html)
     Every card has a Copy button. Cards with a `url` also get an Open
     button and a QR code that people can scan with their phone.
     - value: what the card shows
     - copy:  what the Copy button copies, if different from `value`
     - url:   where the Open button goes; leave it out for IDs with no link
     - action: the Open button's text
     - qr: false hides the QR code button
     - qrData: what the QR code holds, when it isn't the `url` (WeChat)
     - qrHint: the line under that card's QR code
     Icons: mail, send, briefcase, code, chat, dumbbell, link, globe
     ====================================================================== */
  contact: {
    menuLabel: "Contact",
    eyebrow: "Contact",
    title: "Get in touch",
    intro: "Questions about a project, a collaboration or an internship? Email is the quickest way to reach me, and you can also find me on the platforms below.",

    // Shows your current local time, so people know when to expect a reply.
    timeZone: "Asia/Tashkent",
    timeNote: "in Tashkent (UTC+5)",

    items: [
      { icon: "mail", label: "Email", value: "samandarkarimov899@gmail.com", url: "mailto:samandarkarimov899@gmail.com", action: "Write an email", note: "The quickest way to reach me." },
      { icon: "send", label: "Telegram", value: "@krmv_xan", url: "https://t.me/krmv_xan", action: "Open chat", note: "Message me on Telegram." },
      { icon: "briefcase", label: "LinkedIn", value: "samandar-karimov", copy: "https://www.linkedin.com/in/samandar-karimov", url: "https://www.linkedin.com/in/samandar-karimov", action: "View profile", note: "Connect with me on LinkedIn." },
      { icon: "code", label: "GitHub", value: "user-samandar", copy: "https://github.com/user-samandar", url: "https://github.com/user-samandar", action: "See profile", note: "My code and repositories." },
      { icon: "layers", label: "CV", value: "Europass CV (PDF)", url: "files/Samandar_Karimov_CV_Europass.pdf", action: "Open the CV", note: "My CV in Europass format, updated December 2026." },
      { icon: "chat", label: "WeChat", value: "Samandarkarimov", qrData: "https://u.wechat.com/kDAtRk0qcTVgBUCeiHBHtyc?s=4", qrHint: "In WeChat, tap + → Scan and point it at this code.", note: "Scan my QR code in WeChat, or copy the ID and add me with + → Add Contacts." },
      { icon: "dumbbell", label: "1Fit", value: "SamandarKarimov", note: "My username on the 1Fit fitness app." },
    ],

    qrHint: "Scan with your phone's camera",

    /* MEETING REQUESTS
       People can ask for a Google Meet call or a coffee. Each request is
       sent to `endpoint`, the web address your Telegram bot listens on; the
       bot then messages you. Leave it "" until the bot is ready: until then,
       people are offered to send the same request by email.
       Never put the bot's token in this file. Anyone can read it. */
    requests: {
      endpoint: "",
      title: "Book a time",
      text: "Prefer to talk? Schedule a video call, or meet me for coffee in Tashkent.",
      success: "Thanks, {name}! I'll get back to you at {contact}.",

      meet: {
        title: "Schedule a Google Meet",
        formTitle: "Request a Google Meet call",
        text: "Tell me what you'd like to discuss and suggest a few times that suit you.",
        where: "Online",
        button: "Request a call",
        topicHint: "For example: a project idea, feedback on E-Tender AI, or an internship",
        durations: [15, 30, 45, 60], // minutes people can choose from
        minTimes: 2,                 // how many times people must suggest
        maxTimes: 5,
      },

      coffee: {
        title: "Grab a coffee together",
        formTitle: "Grab a coffee together",
        text: "Meet in person. Suggest a place, a time, how long, and what you'd like to talk about.",
        where: "In person, Tashkent",
        button: "Suggest a coffee",
        topicHint: "What would you like to talk about?",
        placeHint: "A café or area in Tashkent",
        durations: [30, 45, 60, 90],
        minTimes: 1,
        maxTimes: 3,
      },
    },

    // The dark banner at the bottom: downloads a contact card (.vcf) with
    // your name, email and links, ready to save on a phone.
    saveContact: {
      title: "Save my contact",
      text: "Add my email and profiles to your phone's contacts in one tap.",
      button: "Save contact",
    },
  },


  /* ======================================================================
     DONATE PAGE (donate.html), linked from the bottom of every page.
     People send money to your card with the Click or Payme app.
     Only the CARD NUMBER goes here. Never add the expiry date, the CVV or
     SMS codes: nobody needs them to send you money.
     ====================================================================== */
  donate: {
    menuLabel: "Donate",
    eyebrow: "Support",
    title: "Support my work",
    intro: "If my projects have been useful to you, you can buy me a coffee or send any amount with Click or Payme.",

    // "Buy me a coffee": visitors choose how many coffees and see the total,
    // then send it to your card like any other donation.
    coffee: {
      title: "Buy me a coffee",
      text: "Pick how many coffees, then send the total with Click or Payme.",
      price: 25000,         // the price of one coffee
      currency: "so'm",
      options: [1, 3, 5],   // the choices people see
    },

    methods: {
      title: "Donate with Click or Payme",
      text: "Send any amount to my card from the Click or Payme app.",
      cardNumber: "9860 1801 0458 4198",                 // your card number, e.g. "8600 1234 5678 9012"
      cardType: "Humo",                   // "Uzcard" or "Humo"
      cardName: "Samandar Karimov",   // the name on the card, so people can check it
      soon: "Card details are coming soon.", // shown while cardNumber is empty
      apps: [
        { name: "Click", steps: "Open the Click app, choose a transfer to a card, then paste the card number and the amount." },
        { name: "Payme", steps: "Open the Payme app, choose a transfer to a card, then paste the card number and the amount." },
      ],
    },

    thanks: "Thank you for supporting my work!",
  },


  /* ======================================================================
     THE "MORE" MENU PAGES
     Each page has:
     - menuLabel, menuText, menuIcon: its name, the short line under it and
       its icon in the More menu. Icons: mountain, run, paddle, dumbbell,
       book, globe, award, cap, bulb, pen, flask, sparkle, code, camera.
     - eyebrow, title, intro: the top of the page.
     - sections: the parts of the page, top to bottom. Each has a `type`:
         cards      boxes with an icon, photo or video, a title and text
         countries  countries with their flag, cities and when
         letters    recommendation letters
         learning   subjects, and what you learnt from each
         notes      short posts, newest first
         gallery    photos that open full-screen
         text       plain paragraphs (in `body`)
         screens    screenshots with captions under them; `wide: true`
                    takes a whole row, and `phones` are phone screenshots
         flow       boxes joined by arrows, up to four in a row
         steps      numbered boxes, each with an optional status and tone
                    ("done" green, "progress" amber, "planned" blue)
         chips      a row of short labels, such as the tools used
         demo       a live web app shown in the page after a click (`url`,
                    `poster`); on a phone it opens in a new tab
       and an optional `title` and `text` above it.

     ADD A PAGE OF YOUR OWN
     1. Copy one of the pages below and give it a new name, for example
        `volunteering: { ... },`
     2. Add "volunteering" to moreMenu at the top of this file.
     3. Copy hobbies.html to volunteering.html and change
        data-page="hobbies" in it to data-page="volunteering".
     ====================================================================== */

  /* ---- Hobbies (hobbies.html) ---- */
  hobbies: {
    menuLabel: "Hobbies",
    menuText: "Hiking, running, table tennis and more",
    menuIcon: "mountain",
    eyebrow: "Outside work",
    title: "Hobbies",
    intro: "What I do when I'm away from the keyboard.",
    sections: [
      {
        type: "cards",
        // Each card can also have `facts`, for example
        // facts: [{ label: "Favorite trail", value: "..." }, { label: "Since", value: "2023" }],
        // and a photo instead of the icon: image: "images/hobbies/hiking.jpg",
        items: [
          { icon: "mountain", title: "Hiking", text: "Getting out of the city and onto mountain trails." },
          { icon: "run", title: "Running", text: "Running to stay fit and clear my head." },
          { icon: "paddle", title: "Table tennis", text: "Quick rallies with friends." },
          { icon: "dumbbell", title: "Gym", text: "Regular strength training." },
          { icon: "book", title: "Reading", text: "Stoic philosophy." },
        ],
      },
      // Photos: put them in images/hobbies and turn this on.
      // { type: "gallery", title: "Photos", items: [
      //   { src: "images/hobbies/hike-1.jpg", caption: "..." },
      // ] },
    ],
  },

  /* ---- Countries I've visited (countries.html) ----
     code: the two-letter country code (UZ, CN, KR, DE, TR...). The name
     and flag come from it. home: true marks your home country. */
  countries: {
    menuLabel: "Countries",
    menuText: "Where I've been so far",
    menuIcon: "globe",
    eyebrow: "Travel",
    title: "Countries I've visited",
    intro: "Places I've been, for study and for the joy of it.",
    sections: [
      {
        type: "countries",
        items: [
          { code: "UZ", home: true, cities: ["Tashkent", "Namangan"], text: "Home. I'm from Namangan and live in Tashkent, where I study." },
          {
            code: "CN",
            when: "July–August 2026",
            cities: ["Harbin", "Shanghai"],
            text: "Two weeks at the HIT Global Summer School in Harbin, then a few days exploring Shanghai. My first trip on my own.",
            links: [{ label: "The summer school →", url: "news.html#harbin-2026" }],
          },
        ],
      },
    ],
  },

  /* ---- People who recommend me (recommendations.html) ----
     For each letter: put the PDF in files/letters and a picture of its first
     page in images/letters (or send them to Claude to prepare).
     Ask the writer before you publish their letter, and black out their
     phone number, email and signature: anyone can download the files. */
  recommendations: {
    menuLabel: "Recommendations",
    menuText: "Letters from people I've worked with",
    menuIcon: "award",
    eyebrow: "Recommendations",
    title: "People who recommend me",
    intro: "Letters from teachers and supervisors I've worked with, shared with their permission.",
    sections: [
      {
        type: "letters",
        empty: "The first letters are on their way.",
        items: [
          {
            name: "Dr. Aleksandr Kapitonov",
            role: "Dean of the Specialized School, [New Uzbekistan University](https://newuu.uz/)",
            relation: "Led my [robotics internship](internship.html), November – December 2026",
            date: "December 2026",
            quote: "He checks his assumptions, states the limits of his results openly, and documents his work so that others in the lab can build on it.",
            url: "files/letters/aleksandr-kapitonov-2026-12.pdf",
            image: "images/letters/aleksandr-kapitonov-2026-12.webp",
          },
          // {
          //   name: "Dr. ...",
          //   role: "... at [New Uzbekistan University](https://newuu.uz/)",
          //   relation: "My teacher for ...",
          //   date: "November 2026",
          //   quote: "One sentence from the letter.",
          //   url: "files/letters/....pdf",
          //   image: "images/letters/....webp",
          // },
        ],
      },
    ],
  },

  /* ---- Studies (studies.html) ----
     learnt: a list of what you took away from each subject. */
  studies: {
    menuLabel: "Studies",
    menuText: "What I've learnt, at university and beyond",
    menuIcon: "cap",
    eyebrow: "Learning",
    title: "Studies",
    intro: "The subjects I've studied, at university and on my own, and what I took away from each.",
    sections: [
      {
        type: "learning",
        title: "At university",
        text: "[New Uzbekistan University](https://newuu.uz/), Tashkent. I spent my first year in Applied Mathematics and now study Software Engineering.",
        groups: [
          {
            title: "Year 2 · Software Engineering",
            status: "In progress",
            tone: "progress",
            items: [
              { title: "Algorithms and Data Structures", when: "Fall 2026" },
              { title: "Information Systems and Digital Technologies", when: "Fall 2026" },
              { title: "Data Science Fundamentals", when: "Fall 2026" },
              { title: "Digital Logic Design", when: "Fall 2026" },
              { title: "Physics 1", when: "Fall 2026" },
              {
                title: "Social and ethical issues in computing",
                where: "Lecture",
                learnt: [
                  "Judging a design decision by moral rules, by its consequences for society, and by the social contract, including laws like GDPR",
                  "Respecting intellectual property",
                  "Handling personal data responsibly: collect only what's needed, keep it accurate, be open about it, let people correct it, use it only for its stated purpose, and ask for consent",
                  "Building security in from the start: least-privilege access, strong passwords and MFA, logging, encryption, and backups with a recovery plan",
                ],
              },
            ],
          },
          // {
          //   title: "Year 1 · Applied Mathematics",
          //   status: "Completed",
          //   items: [
          //     { title: "...", when: "2025–26", learnt: ["..."] },
          //   ],
          // },
        ],
      },
      {
        type: "learning",
        title: "Outside university",
        items: [
          {
            title: "Robotics simulation",
            where: "NewUU robotics internship",
            when: "October – December 2026",
            learnt: [
              "How a robot's pose is stored as numbers, and the difference between kinematics and dynamics",
              "What a walking policy sees and outputs, and how a PD controller turns that output into motor torques",
              "How research measures and reduces the gap between simulation and the real robot",
            ],
            links: [{ label: "Internship page →", url: "internship.html" }],
          },
          {
            title: "Intelligent information and communication technology",
            where: "HIT Global Summer School, Harbin",
            when: "July 2026",
            learnt: [
              "5G and 6G networks, edge computing and the Internet of Things",
              "LiDAR odometry and sensor fusion for localization, in hands-on experiments",
            ],
            links: [{ label: "The story →", url: "news.html#harbin-2026" }],
          },
          {
            title: "Fine-tuning language models",
            where: "Building E-Tender AI",
            when: "2026",
            learnt: [
              "Fine-tuning Qwen2.5 with LoRA on 66,000+ scraped tender records",
              "Serving a model behind a FastAPI backend",
            ],
            links: [{ label: "E-Tender AI →", url: "e-tender-ai.html" }],
          },
          {
            title: "Cybersecurity",
            where: "Self-study",
            learnt: [
              "Security tools",
              "Linux kernel internals",
              "How malware works, in theory",
            ],
          },
        ],
      },
    ],
  },

  /* ---- Thoughts (thoughts.html) ----
     Newest first. A short note needs only a date and text; a longer one
     can add a title, tags, and `more`, which shows after "Read more".
     Each note gets its own address, like thoughts.html#first-note. */
  thoughts: {
    menuLabel: "Thoughts",
    menuText: "Notes I share freely",
    menuIcon: "bulb",
    eyebrow: "Notes",
    title: "Thoughts",
    intro: "A place where I share my thoughts freely.",
    sections: [
      {
        type: "notes",
        empty: "The first notes are on their way.",
        items: [
          // {
          //   id: "first-note",
          //   date: "24 November 2026",
          //   title: "...",
          //   tags: ["Learning"],
          //   text: `The first paragraph.`,
          //   more: `The rest, shown after "Read more".`,
          // },
        ],
      },
    ],
  },

  /* ---- AI experiments (ai-experiments.html) ----
     status: "Done" (green) or "In progress" with tone: "progress" (amber).
     A card can show a video (video + poster) or a picture (image). */
  experiments: {
    menuLabel: "AI experiments",
    menuText: "Things I've tried with AI",
    menuIcon: "flask",
    eyebrow: "Experiments",
    title: "AI experiments",
    intro: "Experiments with AI models: what I tried, what happened, and what I learnt.",
    sections: [
      {
        type: "cards",
        columns: 2,
        items: [
          {
            title: "A robot motion from a text prompt",
            date: "October 2026",
            status: "Done",
            video: "images/internship/g1-arm-bow.mp4",
            poster: "images/internship/arm-bow-poster.webp",
            alt: "Simulated Unitree G1 raising its right arm forward, then bowing",
            notes: [
              { label: "What I tried", text: `Generating a 5-second human motion in UltimateBots Studio from the prompt "raise the right arm to 130 degrees to the front, then bow", and playing it on the Unitree G1 humanoid in the MuJoCo simulator.` },
              { label: "What happened", text: "Once I'd worked out what each of the 36 columns in the exported file means, my Python script played the motion on the robot and rendered this video." },
              { label: "What I learnt", text: "How a robot's pose is stored as numbers, and how to map a generated human motion onto a robot's joints." },
            ],
            tags: ["Text to motion", "MuJoCo", "Python"],
            links: [
              { label: "Internship page →", url: "internship.html#application" },
              { label: "Code on GitHub →", url: "https://github.com/user-samandar/newuu-robotics-junior-task" },
            ],
          },
          {
            title: "Steering a learned walking policy",
            date: "October 2026",
            status: "Done",
            video: "images/internship/g1-circle-walk.mp4",
            poster: "images/internship/circle-walk-poster.webp",
            alt: "Simulated Unitree G1 walking in a circle in MuJoCo, its path drawn in orange around a dotted ideal circle",
            notes: [
              { label: "What I tried", text: "Running Unitree's pretrained G1 walking policy in MuJoCo and changing its command from walking straight ahead at 0.5 m/s to keeping that speed while turning at 0.5 rad/s." },
              { label: "What happened", text: "The robot walks in a circle. The white dots show the ideal circle, 1 m in radius, and the orange trail the path it actually walked." },
              { label: "What I learnt", text: "What a walking policy sees and outputs, and how a PD controller turns that output into motor torques." },
            ],
            tags: ["Reinforcement learning", "MuJoCo", "Unitree G1"],
            links: [{ label: "Internship page →", url: "internship.html#application" }],
          },
          {
            title: "Fine-tuning Qwen2.5 for government tenders",
            date: "2026",
            status: "In progress",
            tone: "progress",
            image: "images/work-1.svg",
            alt: "Diagram: tender records go into a fine-tuned model that produces a match score",
            notes: [
              { label: "What I tried", text: "Fine-tuning a Qwen2.5 model with LoRA on 66,000+ scraped records of Uzbekistan's government tenders." },
              { label: "What happened", text: "The 1.5B model reached a training loss of 0.36 and summarized tenders through a FastAPI backend. It answered only in English, so the next one, a 3B model in 4 bits, is trained for Uzbek and Russian." },
            ],
            tags: ["Qwen2.5", "LoRA", "Hugging Face", "FastAPI"],
            links: [{ label: "E-Tender AI →", url: "e-tender-ai.html" }],
          },
        ],
      },
    ],
  },

};
