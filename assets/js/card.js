(function () {
  const data = window.PORTFOLIO_DATA;
  const { escapeHtml, showToast, mountAvatar } = window.PortfolioUtils;

  const URL_STORAGE_KEY = "ffo_card_portfolio_url";

  function isLiveDeployment() {
    const { protocol, hostname } = window.location;
    return (
      (protocol === "https:" || protocol === "http:") &&
      hostname !== "localhost" &&
      hostname !== "127.0.0.1"
    );
  }

  function getDefaultBaseUrl() {
    if (isLiveDeployment()) {
      const liveRoot = `${window.location.origin}/`;
      const saved = localStorage.getItem(URL_STORAGE_KEY);
      if (saved && saved.startsWith(window.location.origin)) {
        return saved;
      }
      return liveRoot;
    }
    return localStorage.getItem(URL_STORAGE_KEY) || "https://folarin-portfolio.vercel.app/";
  }

  function buildTargetUrl(baseUrl, targetMode) {
    const clean = (baseUrl || "").trim() || "https://folarin-portfolio.vercel.app/";
    if (targetMode === "resume") {
      if (clean.endsWith(".html")) {
        return clean.replace(/[^/]+\.html$/i, "resume.html");
      }
      return clean.endsWith("/") ? `${clean}resume.html` : `${clean}/resume.html`;
    }
    return clean;
  }

  function createQrSvg(text) {
    const qr = window.qrcode(0, "M");
    qr.addData(text);
    qr.make();

    const count = qr.getModuleCount();
    const margin = 2;
    const size = count + margin * 2;
    let rects = "";

    for (let r = 0; r < count; r += 1) {
      for (let c = 0; c < count; c += 1) {
        if (qr.isDark(r, c)) {
          rects += `<rect x="${c + margin}" y="${r + margin}" width="1" height="1" fill="#0f172a"/>`;
        }
      }
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges" role="img" aria-label="QR Code linking to ${escapeHtml(text)}">
      <rect width="${size}" height="${size}" fill="#ffffff"/>
      ${rects}
    </svg>`;
  }

  function buildBadgeHtml(qrSvg, targetUrl, cardTheme) {
    const p = data.person;
    return `
      <div class="id-card id-badge ${cardTheme === "navy" ? "theme-navy" : "theme-light"}">
        <div class="badge-top">
          <div class="badge-header">
            <div class="badge-avatar avatar-slot">${escapeHtml(p.initials)}</div>
            <div class="badge-identity">
              <div class="badge-kicker">CLOUD ENGINEER · AWS</div>
              <h2>${escapeHtml(p.name)}</h2>
              <p class="badge-role">${escapeHtml(p.cardTitle)}</p>
            </div>
          </div>

          <ul class="badge-pitch">
            <li><strong>60% AWS Bill Reduction</strong> @ eFarming (FinOps &amp; Serverless)</li>
            <li>Architecture Trade-offs · IaC (Terraform &amp; Pulumi) · CI/CD</li>
            <li>Least-Privilege IAM Security · 7+ AWS Builds on Medium</li>
          </ul>
        </div>

        <div class="badge-qr-zone">
          <div class="qr-frame qr-frame-huge">
            ${qrSvg}
          </div>
          <div class="qr-caption">
            <strong>SCAN FOR PORTFOLIO &amp; RESUME</strong>
            <span class="qr-url-preview">${escapeHtml(targetUrl)}</span>
          </div>
        </div>

        <div class="badge-footer">
          <span>${escapeHtml(p.email)}</span>
          <span>${escapeHtml(p.rawPhone)}</span>
          <span>Medium: ${escapeHtml(p.profiles.medium.handle)}</span>
        </div>
      </div>
    `;
  }

  function buildWalletCardHtml(qrSvg, targetUrl, cardTheme) {
    const p = data.person;
    const themeClass = cardTheme === "navy" ? "theme-navy" : "theme-light";
    return `
      <div class="wallet-pair">
        <div class="id-card wallet-card wallet-front ${themeClass}">
          <div class="wallet-head">
            <div class="wallet-avatar avatar-slot">${escapeHtml(p.initials)}</div>
            <div>
              <div class="badge-kicker">AWS · DEVOPS · FINOPS</div>
              <h2>${escapeHtml(p.name)}</h2>
              <p class="badge-role">${escapeHtml(p.cardTitle)}</p>
            </div>
          </div>
          <p class="wallet-pitch">
            Cut AWS bills by <strong>60%</strong> in production. Designing secure, cost-aligned
            serverless, IaC &amp; CI/CD cloud architectures.
          </p>
          <div class="wallet-contact">
            <span>${escapeHtml(p.email)}</span>
            <span>${escapeHtml(p.rawPhone)} · Remote</span>
            <span>Medium: ${escapeHtml(p.profiles.medium.handle)} · GitHub: ${escapeHtml(p.profiles.github.handle)}</span>
          </div>
        </div>

        <div class="id-card wallet-card wallet-back ${themeClass}">
          <div class="wallet-qr-box">
            <div class="qr-frame qr-frame-wallet">
              ${qrSvg}
            </div>
            <div class="wallet-back-copy">
              <div class="badge-kicker">SCAN TO VIEW</div>
              <h3>Cloud Portfolio &amp; Resume</h3>
              <p>AWS Case Studies, 60% Cost-Savings Breakdown &amp; Contact</p>
              <div class="qr-url-preview">${escapeHtml(targetUrl)}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderCards() {
    const stage = document.getElementById("cardStage");
    const urlInput = document.getElementById("portfolioUrlInput");
    const formatSelect = document.getElementById("cardFormatSelect");
    const themeSelect = document.getElementById("cardThemeSelect");
    const targetSelect = document.getElementById("qrTargetSelect");
    const copiesSelect = document.getElementById("copiesSelect");

    if (!stage || !urlInput) return;

    const baseUrl = urlInput.value.trim();
    const targetMode = targetSelect.value;
    const format = formatSelect.value;
    const cardTheme = themeSelect.value;
    const copies = Number(copiesSelect.value) || 1;

    const targetUrl = buildTargetUrl(baseUrl, targetMode);
    const qrSvg = createQrSvg(targetUrl);

    const singleCard =
      format === "wallet"
        ? buildWalletCardHtml(qrSvg, targetUrl, cardTheme)
        : buildBadgeHtml(qrSvg, targetUrl, cardTheme);

    stage.className = `card-stage format-${format} copies-${copies}`;
    stage.innerHTML = Array.from({ length: copies }, () => singleCard).join("");

    stage.querySelectorAll(".avatar-slot").forEach((slot) => {
      mountAvatar(slot, data.person);
    });

    stage.dataset.currentQrSvg = qrSvg;
    stage.dataset.currentTargetUrl = targetUrl;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const urlInput = document.getElementById("portfolioUrlInput");
    const formatSelect = document.getElementById("cardFormatSelect");
    const themeSelect = document.getElementById("cardThemeSelect");
    const targetSelect = document.getElementById("qrTargetSelect");
    const copiesSelect = document.getElementById("copiesSelect");
    const downloadQrBtn = document.getElementById("downloadQrBtn");
    const stage = document.getElementById("cardStage");

    urlInput.value = getDefaultBaseUrl();

    urlInput.addEventListener("input", () => {
      localStorage.setItem(URL_STORAGE_KEY, urlInput.value.trim());
      renderCards();
    });

    [formatSelect, themeSelect, targetSelect, copiesSelect].forEach((el) => {
      el.addEventListener("change", renderCards);
    });

    if (downloadQrBtn) {
      downloadQrBtn.addEventListener("click", () => {
        const svg = stage.dataset.currentQrSvg;
        if (!svg) return;
        const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "folarin-portfolio-qr.svg";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast("Downloaded QR code (.svg)");
      });
    }

    renderCards();
  });
})();
