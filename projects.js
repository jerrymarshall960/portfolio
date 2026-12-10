/* ============================================================
   YOUR PORTFOLIO DATA
   This is the only file you edit to change the site content.
   ============================================================ */

const PROFILE = {
  name: "William Wekesa Murakhi",
  role: "Web Developer",
  location: "Kenya",
  intro:
    "I design and build clean, fast websites that work on every screen. I focus on real results: clear layout, quick load times and code that is easy to maintain.",
  about: [
    "I am a web developer based in Kenya. I build websites from the first sketch to the final deploy.",
    "I write clean HTML, CSS and JavaScript, and I work with modern tools like React, TypeScript and Tailwind CSS. I also build backend pieces with Python when a project needs them.",
    "I take each project to a live URL, so you can click it and use it. My next goal is cybersecurity, and I am building the web foundation for it now.",
    "I work with clients in Kenya and abroad. I take on business websites, landing pages, web apps with login and data, and fixes for slow or broken sites.",
  ],
  github: "jerrymarshall960",
  email: "williamwekesa071@gmail.com",
  logo: "", // your picture, for example "assets/logo.png"
  skills: [
    { name: "HTML5", note: "Clean, accessible markup" },
    { name: "CSS3", note: "Flexbox, Grid, responsive layout" },
    { name: "JavaScript", note: "DOM, fetch, ES6+" },
    { name: "React", note: "Components and state" },
    { name: "TypeScript", note: "Typed web apps" },
    { name: "Tailwind CSS", note: "Fast, consistent styling" },
    { name: "Python", note: "Scripts and small services" },
    { name: "Git & GitHub", note: "Version control and deploys" },
  ],
};

/* ------------------------------------------------------------
   PROJECTS
   category: "websites"  ->  goes under Websites
             "tools"     ->  goes under Cybersecurity Tools
   repo:     the GitHub repository name (leave "" to hide the code button)
   live:     the live website URL (leave "" to hide the live button)
   featured: true puts a "Featured" badge on the card
   The order here is the order on the page.
   ------------------------------------------------------------ */

const PROJECTS = [
  {
    title: "Barbershop Website",
    category: "websites",
    description:
      "A two-page site for a barbershop: a landing page that sells the service and a booking page. I added a sitemap and robots file so search engines find it, and it runs live on Vercel.",
    repo: "Barbershop_Website",
    live: "https://tash-p.vercel.app",
    tags: ["HTML", "CSS", "JavaScript", "SEO"],
    featured: true,
  },
  {
    title: "UrbanStay",
    category: "websites",
    description:
      "A control panel for Deriv trading sites. Users log in with OAuth2, connect a live WebSocket feed, change the brand and colours, and watch a real-time preview. My largest front-end build.",
    repo: "urban-stay",
    live: "https://urbanstay.lovable.app",
    tags: ["React", "TypeScript", "Tailwind", "WebSocket"],
    featured: true,
  },
  {
    title: "Kuria Grand Hotel",
    category: "websites",
    description:
      "A site for a Kenyan hotel and restaurant. It shows the rooms, the logo and a photo menu of local dishes. Every image sits in the repo, so the site does not wait on another server.",
    repo: "Kuria-Grand-Hotel",
    live: "",
    tags: ["HTML", "CSS", "Image optimisation"],
    featured: false,
  },
  {
    title: "Saidia",
    category: "websites",
    description:
      "A full-stack app, not only a page. It has a Node server, a public front end and a private area, with deploy settings for Netlify already in place.",
    repo: "Saidia",
    live: "",
    tags: ["Node.js", "JavaScript", "Netlify"],
    featured: false,
  },
  {
    title: "Maseno Xchange",
    category: "websites",
    description:
      "A marketplace where people buy and sell. It has sign-up and login, item listings, buyer-to-seller chat, seller profiles and an admin page that controls the listings.",
    repo: "masenoxchange",
    live: "",
    tags: ["React", "TypeScript", "Supabase", "Auth"],
    featured: false,
  },
  {
    title: "Gold Vest",
    category: "websites",
    description:
      "A gold investing app. Visitors see a sales page, sign up, and then reach a members-only area that only a logged-in user can open.",
    repo: "gold-vest",
    live: "",
    tags: ["React", "TypeScript", "Supabase", "Auth"],
    featured: false,
  },
  {
    title: "Telegram Bot",
    category: "tools",
    description:
      "A Python bot that runs from a Telegram chat. It answers commands and does the work without a browser, which is the same habit cybersecurity work needs.",
    repo: "Telegram_bot",
    live: "",
    tags: ["Python", "Telegram API", "Automation"],
    featured: true,
  },
];
