(function () {
  const data = window.PORTFOLIO_DATA;
  const { escapeHtml, showToast } = window.PortfolioUtils;

  function renderResume() {
    const root = document.getElementById("resumePaper");
    if (!root) return;

    const p = data.person;
    root.innerHTML = `
      <header class="ats-header">
        <h1>${escapeHtml(p.name)}</h1>
        <div class="ats-role">${escapeHtml(p.title)}</div>
        <div class="ats-contact">
          <a href="mailto:${escapeHtml(p.email)}">${escapeHtml(p.email)}</a> ·
          <span>${escapeHtml(p.phone)}</span> ·
          <span>${escapeHtml(p.location)}</span>
        </div>
        <div class="ats-links">
          <span>Medium: <a href="${escapeHtml(p.profiles.medium.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.profiles.medium.url)}</a></span> ·
          <span>GitHub: <a href="${escapeHtml(p.profiles.github.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.profiles.github.url)}</a></span> ·
          <span>LinkedIn: <a href="${escapeHtml(p.profiles.linkedin.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.profiles.linkedin.handle)}</a></span>
        </div>
      </header>

      <section class="ats-section">
        <h2>PROFESSIONAL SUMMARY</h2>
        <p>${escapeHtml(data.summary)}</p>
      </section>

      <section class="ats-section">
        <h2>TECHNICAL SKILLS</h2>
        <ul class="ats-skills-list">
          ${data.skills
            .map(
              (group) => `
            <li>
              <strong>${escapeHtml(group.category)}:</strong> ${escapeHtml(group.items.join(", "))}
            </li>
          `
            )
            .join("")}
        </ul>
      </section>

      <section class="ats-section">
        <h2>WORK EXPERIENCE</h2>
        ${data.experience
          .map(
            (exp) => `
          <div class="ats-entry">
            <div class="ats-entry-head">
              <div>
                <strong>${escapeHtml(exp.role)}</strong> — ${escapeHtml(exp.company)}
                ${exp.url ? `<span class="ats-url">(${escapeHtml(exp.url)})</span>` : ""}
              </div>
              <div class="ats-entry-meta">${escapeHtml(exp.period)} | ${escapeHtml(exp.location)}</div>
            </div>
            <ul class="ats-bullets">
              ${exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>
          </div>
        `
          )
          .join("")}
      </section>

      <section class="ats-section">
        <h2>CLOUD &amp; DEVOPS PROJECTS</h2>
        ${data.projects
          .map(
            (proj) => `
          <div class="ats-entry">
            <div class="ats-entry-head">
              <div><strong>${escapeHtml(proj.title)}</strong></div>
              <div class="ats-entry-meta">${escapeHtml(proj.year)}</div>
            </div>
            <p class="ats-proj-desc">
              ${escapeHtml(proj.businessProblem)} ${escapeHtml(proj.engineeringDecision)} ${escapeHtml(proj.outcome)}
              Technologies: ${escapeHtml(proj.stack.join(", "))}.
            </p>
            <div class="ats-proj-link">
              <a href="${escapeHtml(proj.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(proj.url)}</a>
            </div>
          </div>
        `
          )
          .join("")}
      </section>

      <section class="ats-section">
        <h2>EDUCATION</h2>
        ${data.education
          .map(
            (edu) => `
          <div class="ats-entry-head" style="margin-bottom: 6px;">
            <div><strong>${escapeHtml(edu.school)}</strong> — ${escapeHtml(edu.degree)}</div>
            <div class="ats-entry-meta">${escapeHtml(edu.location)} | ${escapeHtml(edu.period)}</div>
          </div>
        `
          )
          .join("")}
      </section>

      <section class="ats-section">
        <h2>CERTIFICATIONS</h2>
        <ul class="ats-bullets">
          ${data.certifications
            .map((c) => `<li><strong>${escapeHtml(c.name)}</strong> — ${escapeHtml(c.issuer)} (${escapeHtml(c.year)})</li>`)
            .join("")}
        </ul>
      </section>

      <section class="ats-section">
        <h2>LANGUAGES</h2>
        <p>${escapeHtml(data.languages.map((l) => `${l.name} (${l.level})`).join(" · "))}</p>
      </section>
    `;
  }

  function buildPlainTextResume() {
    const p = data.person;
    const lines = [];
    lines.push(p.name.toUpperCase());
    lines.push(p.title);
    lines.push(`${p.email} | ${p.phone} | ${p.location}`);
    lines.push(`Medium: ${p.profiles.medium.url}`);
    lines.push(`GitHub: ${p.profiles.github.url}`);
    lines.push(`LinkedIn: ${p.profiles.linkedin.handle}`);
    lines.push("");
    lines.push("PROFESSIONAL SUMMARY");
    lines.push(data.summary);
    lines.push("");
    lines.push("TECHNICAL SKILLS");
    data.skills.forEach((s) => {
      lines.push(`- ${s.category}: ${s.items.join(", ")}`);
    });
    lines.push("");
    lines.push("WORK EXPERIENCE");
    data.experience.forEach((exp) => {
      lines.push(`${exp.role} | ${exp.company} | ${exp.period} | ${exp.location}`);
      exp.bullets.forEach((b) => lines.push(`  * ${b}`));
      lines.push("");
    });
    lines.push("CLOUD & DEVOPS PROJECTS");
    data.projects.forEach((proj) => {
      lines.push(`${proj.title} (${proj.year})`);
      lines.push(`  ${proj.businessProblem} ${proj.engineeringDecision} ${proj.outcome}`);
      lines.push(`  Technologies: ${proj.stack.join(", ")}`);
      lines.push(`  Article: ${proj.url}`);
      lines.push("");
    });
    lines.push("EDUCATION");
    data.education.forEach((edu) => {
      lines.push(`- ${edu.school}: ${edu.degree} (${edu.location}, ${edu.period})`);
    });
    lines.push("");
    lines.push("CERTIFICATIONS");
    data.certifications.forEach((c) => {
      lines.push(`- ${c.name} — ${c.issuer} (${c.year})`);
    });
    lines.push("");
    lines.push("LANGUAGES");
    lines.push(data.languages.map((l) => `${l.name} (${l.level})`).join(", "));
    return lines.join("\n");
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderResume();

    const printBtn = document.getElementById("printResumeBtn");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    const txtBtn = document.getElementById("downloadTxtBtn");
    if (txtBtn) {
      txtBtn.addEventListener("click", () => {
        const blob = new Blob([buildPlainTextResume()], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "Folarin_Favour_Olaoluwapo_Resume.txt";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast("Downloaded resume (.txt)");
      });
    }
  });
})();
