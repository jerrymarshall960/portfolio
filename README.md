# William Wekesa Murakhi — Portfolio

A single-page portfolio built with plain HTML, CSS and JavaScript. No build step, no
dependencies. Open `index.html` or put the folder on any host (Netlify, Vercel,
GitHub Pages).

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page structure and section text |
| `styles.css` | All styling and the mobile layout |
| `projects.js` | **Your data**: profile, skills, projects, categories |
| `script.js` | Builds the cards and reads your GitHub repos |

## How to add a project or a live link

Open `projects.js` and edit the `PROJECTS` list.

```js
{
  title: "New project",
  category: "websites",        // "websites" or "tools"
  description: "One or two short sentences.",
  repo: "repo-name",           // GitHub repo name, or "" to hide the code button
  live: "https://example.com", // live URL, or "" to hide the live button
  tags: ["HTML", "CSS"],
  featured: true,
}
```

- `category: "websites"` puts the card under **Websites**.
- `category: "tools"` puts the card under **Cybersecurity Tools**.
- The order in the list is the order on the page.

## GitHub connection

Each card links to `github.com/jerrymarshall960/<repo>`. When a repo is public,
the card also shows its main language and last update date. Private repos still
show the card and the code link, but GitHub blocks the extra details.

To change the account, set `PROFILE.github` in `projects.js`.

## Before you publish

1. Put your real email in `PROFILE.email` in `projects.js`.
2. Check the descriptions of your projects and make them your own.
3. Add live links for any site that is running.

## Your photo

Your picture is `william.jpeg`. It shows in the About section. To use a
new photo, replace that file and keep the same name. Keep the photo tall, about
2 by 3, so it fits the space.

The green **W** stays as your logo. To use your picture as the logo later, add
its path to `logo` in `projects.js`, for example `logo: "william.jpeg"`.

## Being found on Google

The page already has a title, a description, a schema block for Google,
`robots.txt` and `sitemap.xml`. Two steps are yours:

1. **Your address is already set** to
   `https://jerrymarshall960.github.io/portfolio/`. If you use another address,
   replace it in `index.html`, `robots.txt` and `sitemap.xml`.
2. **Ask Google to look at it.** Open `search.google.com/search-console`, add
   your site, verify it, then submit `https://YOUR-SITE/sitemap.xml`. Indexing
   can take a few days.

Google ignores the `keywords` meta tag, so it is only a reminder of your terms.
What counts is the title, the description, the headings, the real text, and
links to your site from your GitHub profile, LinkedIn and CV.

### Keywords to use

Put your name with these terms in your title, CV and LinkedIn headline:

- web developer in Kenya, freelance web developer, hire web developer
- business website, landing page, booking page, small business website
- React developer, TypeScript developer, JavaScript developer, HTML CSS
- website redesign, website speed, mobile-friendly website
- Supabase, Tailwind CSS, Node.js, Python automation

Use each term only where it reads as normal English. Do not repeat a term in a
list at the bottom of the page; Google treats that as spam.

## Publish on Vercel

The repo is connected to Vercel. The live copy is
`https://portfolio-william-jerrymarshall960.vercel.app/`. Each push to `main`
builds a new copy. There is no build step, so no settings are needed.

## Publish on GitHub Pages

1. Create a repository, for example `portfolio`.
2. Push these files to the `main` branch.
3. In the repo: **Settings → Pages → Source: main / root**.
4. The site goes live at `https://jerrymarshall960.github.io/portfolio/`.
