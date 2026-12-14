/**
 * js/portfolio.js
 * Renders the portfolio view from PORTFOLIO_DATA without duplicating data in HTML.
 */
(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
  }

  function getLevelMeta(level) {
    if (level === "professional") {
      return { label: "Professional", className: "level-pill level-professional" };
    }
    if (level === "project") {
      return { label: "Project / Lab", className: "level-pill level-project" };
    }
    return { label: "Exploring", className: "level-pill level-learning" };
  }

  function renderHero() {
    const p = data.profile;
    document.getElementById("hero-availability").textContent = `${p.location} • ${p.availability}`;
    document.getElementById("hero-name").textContent = p.fullName;
    document.getElementById("hero-headline").textContent = p.headline;
    document.getElementById("hero-intro").textContent = p.intro;

    const tagsEl = document.getElementById("hero-tags");
    tagsEl.textContent = "";
    (p.tags || []).forEach((t) => {
      tagsEl.appendChild(createEl("span", "tag", t));
    });

    document.getElementById("link-hero-github").href = p.github;
    document.getElementById("link-hero-linkedin").href = p.linkedin;

    const cvLink = document.getElementById("btn-download-cv");
    cvLink.href = p.resumePath;

    const avatar = document.getElementById("hero-avatar");
    avatar.src = p.avatarPath;
    avatar.alt = `${p.fullName}`;
    avatar.addEventListener("error", () => {
      avatar.classList.add("hidden-el");
    });
  }

  function renderAboutAndEducation() {
    const aboutWrap = document.getElementById("about-content");
    aboutWrap.textContent = "";
    aboutWrap.appendChild(createEl("p", "", data.profile.aboutText));

    const eduList = document.getElementById("education-list");
    eduList.textContent = "";
    data.education.forEach((item) => {
      const entry = createEl("article", "timeline-entry");
      entry.appendChild(createEl("h3", "", item.degree));
      entry.appendChild(createEl("p", "meta-line", `${item.institution} • ${item.period}`));
      entry.appendChild(createEl("p", "muted", item.summary));
      eduList.appendChild(entry);
    });
  }

  function renderExperience() {
    const container = document.getElementById("experience-timeline");
    container.textContent = "";

    const exp = data.experience;
    if (!exp || !Array.isArray(exp.stages)) return;

    const header = createEl("div", "career-header");
    header.appendChild(createEl("h3", "career-org", exp.organization));
    header.appendChild(createEl("span", "career-span", exp.span));
    container.appendChild(header);

    const steps = createEl("div", "career-steps");
    exp.stages.forEach((stage) => {
      const step = createEl("div", "career-step");
      const top = createEl("div", "career-step-top");
      top.appendChild(createEl("h4", "career-role", stage.role));
      top.appendChild(createEl("span", "career-period", stage.period));
      step.appendChild(top);
      step.appendChild(createEl("p", "", stage.detail));
      steps.appendChild(step);
    });

    container.appendChild(steps);
  }

  function renderProjects() {
    const list = document.getElementById("projects-list");
    list.textContent = "";

    data.existingProjects.forEach((proj) => {
      const item = createEl("article", "project-item");

      const topBlock = createEl("div", "");
      const top = createEl("div", "project-top");
      top.appendChild(createEl("h3", "", proj.title));
      const badgeLabel = proj.status ? `${proj.origin} • ${proj.status}` : proj.origin;
      top.appendChild(createEl("span", "origin-tag", badgeLabel));
      topBlock.appendChild(top);
      topBlock.appendChild(createEl("p", "", proj.description));
      item.appendChild(topBlock);

      const bottomBlock = createEl("div", "");
      const stackRow = createEl("div", "project-stack");
      proj.stack.forEach((tech) => {
        stackRow.appendChild(createEl("span", "chip", tech));
      });
      bottomBlock.appendChild(stackRow);

      if (proj.repoUrl) {
        const link = createEl("a", "action-link", "Repository ->");
        link.href = proj.repoUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        bottomBlock.appendChild(link);
      }

      item.appendChild(bottomBlock);
      list.appendChild(item);
    });

    const upcomingList = document.getElementById("upcoming-projects-list");
    upcomingList.textContent = "";

    data.upcomingProjects.forEach((up) => {
      const card = createEl("article", "upcoming-item");
      card.appendChild(createEl("h4", "", up.title));
      card.appendChild(createEl("p", "", up.summary));
      upcomingList.appendChild(card);
    });
  }

  function renderSkills() {
    const list = document.getElementById("skills-list");
    list.textContent = "";

    data.skillCategories.forEach((cat) => {
      const group = createEl("article", "skill-group");
      group.appendChild(createEl("h3", "", cat.category));

      cat.items.forEach((item) => {
        const row = createEl("div", "skill-row");
        row.appendChild(createEl("span", "", item.name));
        const meta = getLevelMeta(item.level);
        row.appendChild(createEl("span", meta.className, meta.label));
        group.appendChild(row);
      });

      list.appendChild(group);
    });
  }

  function renderCredentialsAndContact() {
    const certList = document.getElementById("certifications-list");
    certList.textContent = "";
    data.certifications.forEach((cert) => {
      certList.appendChild(createEl("li", "", `${cert.name} — ${cert.issuer}`));
    });

    const journalList = document.getElementById("journal-list");
    journalList.textContent = "";
    data.journalNotes.forEach((topic) => {
      journalList.appendChild(createEl("li", "", topic));
    });

    const contactStrip = document.getElementById("contact-panel");
    contactStrip.textContent = "";

    const emailP = createEl("p", "contact-item");
    emailP.appendChild(document.createTextNode("email: "));
    const emailA = createEl("a", "", data.profile.email);
    emailA.href = `mailto:${data.profile.email}`;
    emailP.appendChild(emailA);
    contactStrip.appendChild(emailP);

    const ghP = createEl("p", "contact-item");
    ghP.appendChild(document.createTextNode("github: "));
    const ghA = createEl("a", "", data.profile.github);
    ghA.href = data.profile.github;
    ghA.target = "_blank";
    ghA.rel = "noopener noreferrer";
    ghP.appendChild(ghA);
    contactStrip.appendChild(ghP);

    const liP = createEl("p", "contact-item");
    liP.appendChild(document.createTextNode("linkedin: "));
    const liA = createEl("a", "", data.profile.linkedin);
    liA.href = data.profile.linkedin;
    liA.target = "_blank";
    liA.rel = "noopener noreferrer";
    liP.appendChild(liA);
    contactStrip.appendChild(liP);

    document.getElementById("footer-text").textContent =
      `${data.profile.fullName} • ${data.profile.headline}`;
  }

  function setCvUnavailable() {
    window.PORTFOLIO_CV_AVAILABLE = false;
    const cvLink = document.getElementById("btn-download-cv");
    const noteEl = document.getElementById("cv-feedback");

    cvLink.classList.add("btn-disabled");
    cvLink.setAttribute("aria-disabled", "true");
    cvLink.removeAttribute("href");
    cvLink.removeAttribute("download");
    noteEl.textContent = "CV PDF currently unavailable.";
    noteEl.classList.remove("hidden-el");
  }

  function setCvAvailable() {
    window.PORTFOLIO_CV_AVAILABLE = true;
    const cvLink = document.getElementById("btn-download-cv");
    const noteEl = document.getElementById("cv-feedback");

    cvLink.classList.remove("btn-disabled");
    cvLink.removeAttribute("aria-disabled");
    cvLink.href = data.profile.resumePath;
    cvLink.setAttribute("download", "");
    noteEl.textContent = `${data.profile.curlCommand}`;
    noteEl.classList.remove("hidden-el");
  }

  function verifyResumePdf() {
    if (window.location.protocol === "file:") {
      setCvUnavailable();
      return;
    }

    fetch(data.profile.resumePath, { method: "HEAD", cache: "no-store" })
      .then((res) => {
        const contentType = (res.headers.get("content-type") || "").toLowerCase();
        if (res.ok && contentType.includes("pdf")) {
          setCvAvailable();
        } else {
          setCvUnavailable();
        }
      })
      .catch(() => {
        setCvUnavailable();
      });
  }

  renderHero();
  renderAboutAndEducation();
  renderExperience();
  renderProjects();
  renderSkills();
  renderCredentialsAndContact();
  verifyResumePdf();
})();
