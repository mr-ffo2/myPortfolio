import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = process.cwd();

const requiredFiles = [
  "index.html",
  "resume.html",
  "card.html",
  "assets/avatar.jpg",
  "assets/css/styles.css",
  "assets/js/profile-data.js",
  "assets/js/common.js",
  "assets/js/portfolio.js",
  "assets/js/resume.js",
  "assets/js/card.js",
  "assets/js/qrcode.js"
];

for (const rel of requiredFiles) {
  const full = path.join(root, rel);
  assert.ok(fs.existsSync(full), `Missing required file: ${rel}`);
}

// 1. Validate profile-data.js loads cleanly and holds required recruiter/business info
const windowCtx = { window: {} };
windowCtx.window = windowCtx;
vm.runInNewContext(fs.readFileSync(path.join(root, "assets/js/profile-data.js"), "utf8"), windowCtx);

const data = windowCtx.PORTFOLIO_DATA;
assert.ok(data, "PORTFOLIO_DATA should be defined");
assert.equal(data.person.name, "Folarin Favour Olaoluwapo");
assert.equal(data.person.email, "folarin.aws@gmail.com");
assert.equal(data.projects.length, 7, "Should include all 7 Medium projects");
assert.ok(
  data.certifications.some(
    (c) => c.name.includes("Introduction to Kubernetes (LFS158)") && c.issuer.includes("LF-b50jk1po1h")
  ),
  "Certifications should include Linux Foundation LFS158"
);
assert.ok(
  data.summary.includes("60%") && data.experience[0].bullets.some((b) => b.includes("60%")),
  "Summary and eFarming experience should highlight 60% AWS cost reduction"
);

// 2. Validate qrcode.js works and produces a valid matrix
const qrCtx = {};
vm.runInNewContext(fs.readFileSync(path.join(root, "assets/js/qrcode.js"), "utf8"), qrCtx);
const qr = qrCtx.qrcode(0, "M");
qr.addData("https://folarin-cloud.example.com/");
qr.make();
assert.ok(qr.getModuleCount() >= 21, "QR code module count must be at least 21x21");

// 3. Validate local asset links inside HTML files
for (const htmlFile of ["index.html", "resume.html", "card.html"]) {
  const html = fs.readFileSync(path.join(root, htmlFile), "utf8");
  const refs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (
      ref.startsWith("http://") ||
      ref.startsWith("https://") ||
      ref.startsWith("mailto:") ||
      ref.startsWith("#")
    ) {
      continue;
    }
    const cleanRef = ref.split("#")[0].split("?")[0];
    assert.ok(
      fs.existsSync(path.join(root, cleanRef)),
      `${htmlFile} references missing local path: ${ref}`
    );
  }
}

console.log("All portfolio, ATS resume, and QR ID card checks passed.");
