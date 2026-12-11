(function () {
  const data = window.PORTFOLIO_DATA;
  const { initTheme, copyText, mountAvatar, escapeHtml } = window.PortfolioUtils;

  let activeFilter = "all";

  function renderMetrics() {
    const el = document.getElementById("metricsGrid");
    if (!el) return;
    el.innerHTML = data.metrics
      .map(
        (m) => `
        <article class="metric-card">
          <div class="metric-value">${escapeHtml(m.value)}</div>
          <div class="metric-label">${escapeHtml(m.label)}</div>
          <p class="metric-detail">${escapeHtml(m.detail)}</p>
        </article>
      `
      )
      .join("");
  }

  function renderPillars() {
    const el = document.getElementById("pillarsGrid");
    if (!el) return;
    el.innerHTML = data.decisionPillars
      .map(
        (p) => `
        <article class="card">
          <div class="pillar-tag">${escapeHtml(p.tag)}</div>
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.description)}</p>
        </article>
      `
      )
      .join("");
  }

  function renderExperience() {
    const el = document.getElementById("experienceList");
    if (!el) return;
    el.innerHTML = data.experience
      .map(
        (exp, idx) => `
        <article class="exp-card ${idx === 0 ? "featured" : ""}">
          <div class="exp-top">
            <div>
              <h3 class="exp-role">${escapeHtml(exp.role)}</h3>
              <p class="exp-company">
                ${
                  exp.url
                    ? `<a href="${escapeHtml(exp.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(exp.company)} ↗</a>`
                    : escapeHtml(exp.company)
                }
                ${
                  exp.highlight
                    ? ` · <span class="tag ${idx === 0 ? "tag-success" : "tag-accent"}">${escapeHtml(exp.highlight)}</span>`
                    : ""
                }
              </p>
            </div>
            <div class="exp-meta">
              <div>${escapeHtml(exp.period)}</div>
              <div>${escapeHtml(exp.location)}</div>
            </div>
          </div>
          <ul class="exp-bullets">
            ${exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
        </article>
      `
      )
      .join("");
  }

  function renderProjects(filter) {
    const el = document.getElementById("projectsGrid");
    if (!el) return;

    const list =
      filter === "all"
        ? data.projects
        : data.projects.filter((p) => p.category === filter);

    el.innerHTML = list
      .map(
        (proj) => `
        <article class="project-card">
          <div>
            <div class="project-top">
              <span class="tag tag-accent">${escapeHtml(proj.categoryLabel)}</span>
              <span class="project-year">${escapeHtml(proj.year)}</span>
            </div>
            <h3>${escapeHtml(proj.title)}</h3>
            <div class="case-study-rows">
              <div class="case-study-row">
                <strong>Business Need:</strong> ${escapeHtml(proj.businessProblem)}
              </div>
              <div class="case-study-row">
                <strong>Architecture Decision:</strong> ${escapeHtml(proj.engineeringDecision)}
              </div>
              <div class="case-study-row">
                <strong>Outcome:</strong> ${escapeHtml(proj.outcome)}
              </div>
            </div>
            <div class="spec-tags">
              ${proj.stack.map((tech) => `<span class="tag">${escapeHtml(tech)}</span>`).join("")}
            </div>
          </div>
          <div class="project-footer">
            <span class="subtle">Medium Case Study</span>
            <a class="btn btn-sm" href="${escapeHtml(proj.url)}" target="_blank" rel="noopener noreferrer">
              Read Article ↗
            </a>
          </div>
        </article>
      `
      )
      .join("");
  }

  function initProjectFilters() {
    const bar = document.getElementById("projectFilters");
    if (!bar) return;

    const categories = [
      { id: "all", label: "All Projects (7)" },
      { id: "serverless", label: "Serverless & FinOps" },
      { id: "iac", label: "IaC & CI/CD" },
      { id: "security", label: "Cloud Security" },
      { id: "architecture", label: "Containers & VPC" },
      { id: "ai", label: "Cloud AI (Bedrock)" }
    ];

    bar.innerHTML = categories
      .map(
        (c) => `
        <button
          type="button"
          class="filter-btn ${c.id === activeFilter ? "active" : ""}"
          data-filter="${escapeHtml(c.id)}"
        >
          ${escapeHtml(c.label)}
        </button>
      `
      )
      .join("");

    bar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      activeFilter = btn.getAttribute("data-filter") || "all";
      bar.querySelectorAll(".filter-btn").forEach((el) => {
        el.classList.toggle("active", el === btn);
      });
      renderProjects(activeFilter);
    });
  }

  function renderSkills() {
    const el = document.getElementById("skillsGrid");
    if (!el) return;
    el.innerHTML = data.skills
      .map(
        (group) => `
        <article class="card">
          <div class="skill-head">
            <h3>${escapeHtml(group.category)}</h3>
            <span class="tag tag-accent">${escapeHtml(group.level)}</span>
          </div>
          <div class="spec-tags">
            ${group.items.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("")}
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderCreds() {
    const eduEl = document.getElementById("educationList");
    if (eduEl) {
      eduEl.innerHTML = data.education
        .map(
          (edu) => `
          <li>
            <div>
              <strong>${escapeHtml(edu.school)}</strong>
              <div class="muted">${escapeHtml(edu.degree)}</div>
            </div>
            <div class="subtle" style="text-align:right">
              <div>${escapeHtml(edu.period)}</div>
              <div>${escapeHtml(edu.location)}</div>
            </div>
          </li>
        `
        )
        .join("");
    }

    const certEl = document.getElementById("certList");
    if (certEl) {
      certEl.innerHTML = data.certifications
        .map(
          (cert) => `
          <li>
            <div>
              <strong>${escapeHtml(cert.name)}</strong>
              <div class="muted">${escapeHtml(cert.issuer)}</div>
            </div>
            <span class="tag">${escapeHtml(cert.year)}</span>
          </li>
        `
        )
        .join("");
    }
  }

  function initNavigation() {
    const toggle = document.getElementById("menuToggle");
    const links = document.getElementById("navLinks");
    if (!toggle || !links) return;
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initCopyButtons() {
    document.querySelectorAll("[data-copy-email]").forEach((btn) => {
      btn.addEventListener("click", () => copyText(data.person.email, "Email"));
    });
    document.querySelectorAll("[data-copy-phone]").forEach((btn) => {
      btn.addEventListener("click", () => copyText(data.person.rawPhone, "Phone"));
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initNavigation();
    mountAvatar(document.getElementById("heroAvatar"), data.person);
    renderMetrics();
    renderPillars();
    renderExperience();
    initProjectFilters();
    renderProjects(activeFilter);
    renderSkills();
    renderCreds();
    initCopyButtons();
  });
})();
