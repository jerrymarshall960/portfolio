/* Builds the page from projects.js */
(function () {
  const githubUrl = (repo) => `https://github.com/${PROFILE.github}/${repo}`;
  const profileUrl = `https://github.com/${PROFILE.github}`;
  const mailUrl = `mailto:${PROFILE.email}?subject=Website%20project%20enquiry`;

  const $ = (id) => document.getElementById(id);

  /* ---------- profile ---------- */
  $("intro").textContent = PROFILE.intro;
  $("hero-role").textContent = `${PROFILE.role} · ${PROFILE.location}`;

  /* Photo: try assets/william.jpg, then william.jpg. If both are missing,
     hide the figure so the page never shows a broken image. */
  const aboutImg = document.querySelector(".about-photo img");
  if (aboutImg) {
    const PHOTO_PATHS = ["assets/william.jpg", "william.jpg"];
    let pathIndex = 0;
    const hidePhoto = () => {
      const figure = aboutImg.closest("figure");
      if (figure) figure.style.display = "none";
    };
    aboutImg.addEventListener("error", () => {
      pathIndex += 1;
      if (pathIndex < PHOTO_PATHS.length) aboutImg.src = PHOTO_PATHS[pathIndex];
      else hidePhoto();
    });
    aboutImg.src = PHOTO_PATHS[0];
  }

  /* Logo: shows your picture when PROFILE.logo is set, otherwise the W mark */
  if (PROFILE.logo) {
    const logo = $("brand-logo");
    logo.addEventListener("load", () => {
      logo.classList.add("is-on");
      $("brand-mark").style.display = "none";
    });
    logo.src = PROFILE.logo;
  }

  ["header-github", "hero-github", "contact-github", "footer-github"].forEach((id) => {
    const el = $(id);
    if (!el) return;
    el.href = profileUrl;
    if (id === "footer-github") el.textContent = `github.com/${PROFILE.github}`;
  });

  $("contact-email").href = mailUrl;
  $("hero-email").href = mailUrl;
  $("year").textContent = new Date().getFullYear();

  /* ---------- about ---------- */
  const aboutBody = $("about-body");
  PROFILE.about.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    aboutBody.appendChild(p);
  });

  /* ---------- skills ---------- */
  const skillsGrid = $("skills-grid");
  PROFILE.skills.forEach((skill) => {
    const el = document.createElement("div");
    el.className = "skill";
    const name = document.createElement("strong");
    name.textContent = skill.name;
    const note = document.createElement("span");
    note.textContent = skill.note;
    el.append(name, note);
    skillsGrid.appendChild(el);
  });

  /* ---------- projects ---------- */
  const KIND = { websites: "Website", tools: "Cybersecurity tool" };
  const grid = $("projects");
  const empty = $("empty");

  function card(project) {
    const el = document.createElement("article");
    el.className = "card" + (project.featured ? " is-featured" : "");

    const top = document.createElement("div");
    top.className = "card-top";

    const kind = document.createElement("span");
    kind.className = "card-kind";
    kind.textContent = KIND[project.category] || "Project";
    top.appendChild(kind);

    if (project.featured) {
      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = "Featured";
      top.appendChild(badge);
    }

    const title = document.createElement("h3");
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.textContent = project.description;

    const tags = document.createElement("div");
    tags.className = "tags";
    (project.tags || []).forEach((tag) => {
      const t = document.createElement("span");
      t.textContent = tag;
      tags.appendChild(t);
    });

    const links = document.createElement("div");
    links.className = "card-links";

    if (project.live) {
      const live = document.createElement("a");
      live.className = "link-btn solid";
      live.href = project.live;
      live.target = "_blank";
      live.rel = "noopener";
      live.textContent = "Live site ↗";
      links.appendChild(live);
    }

    if (project.repo) {
      const code = document.createElement("a");
      code.className = "link-btn";
      code.href = githubUrl(project.repo);
      code.target = "_blank";
      code.rel = "noopener";
      code.textContent = "GitHub code";
      links.appendChild(code);
    }

    const meta = document.createElement("span");
    meta.className = "meta";
    meta.dataset.repo = project.repo || "";
    meta.textContent = "";
    if (project.repo) links.appendChild(meta);

    el.append(top, title, desc, tags, links);
    return el;
  }

  function render(filter) {
    grid.textContent = "";
    const list = PROJECTS.filter(
      (p) => filter === "all" || p.category === filter
    );
    list.forEach((p) => grid.appendChild(card(p)));
    empty.hidden = list.length > 0;
  }

  const filters = $("filters");
  filters.addEventListener("click", (event) => {
    const button = event.target.closest(".filter");
    if (!button) return;
    filters.querySelectorAll(".filter").forEach((b) => {
      b.classList.toggle("is-active", b === button);
      b.setAttribute("aria-selected", b === button ? "true" : "false");
    });
    render(button.dataset.filter);
  });

  render("all");

  /* ---------- GitHub details (public repos only) ---------- */
  async function addRepoDetails() {
    const nodes = [...document.querySelectorAll(".meta")];
    for (const node of nodes) {
      const repo = node.dataset.repo;
      if (!repo) continue;
      try {
        const res = await fetch(
          `https://api.github.com/repos/${PROFILE.github}/${repo}`
        );
        if (!res.ok) continue;
        const data = await res.json();
        const bits = [];
        if (data.language) bits.push(data.language);
        if (data.pushed_at) {
          bits.push("updated " + new Date(data.pushed_at).toLocaleDateString(
            "en-GB", { month: "short", year: "numeric" }
          ));
        }
        node.textContent = bits.join(" · ");
      } catch (e) {
        /* private or offline: the card still works */
      }
    }
  }
  addRepoDetails();
})();
