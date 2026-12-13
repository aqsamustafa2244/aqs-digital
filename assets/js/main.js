const nested = /\/(services|projects|blog)\//.test(location.pathname);
const base = nested ? "../" : "";
const currentFile = location.pathname.split("/").pop() || "index.html";
const serviceLinks = [
  ["SEO Audit", "seo-audit.html"],
  ["Keyword Research", "keyword-research.html"],
  ["On-Page SEO", "on-page-seo.html"],
  ["Technical SEO", "technical-seo.html"],
  ["SEO Content Strategy", "seo-content.html"]
];
const projectLinks = [["Beezle Store", "beezle.html"], ["Hostastic", "hostastic.html"]];
const nav = (label, href, children, folder) => `<div class="navdrop"><div class="navdrophead"><a href="${base}${href}" class="${currentFile === href ? "active" : ""}">${label}</a><button class="drop-toggle" aria-label="Show ${label} links" aria-expanded="false">⌄</button></div><div class="dropmenu">${children.map(([name,file])=>`<a href="${base}${folder}/${file}">${name}</a>`).join("")}</div></div>`;
const header = `
<div class="topline">SEO strategy built around how people search today</div>
<header class="nav wrap">
  <a class="brand" href="${base}index.html">
  <img src="${base}assets/aqs-logo-cropped.png" alt="Aqs Digital" style="height:48px;width:auto;display:block;">
</a>
  <button class="menu" aria-label="Open navigation" aria-expanded="false">☰</button>
  <nav class="navlinks" aria-label="Main navigation">
    <a class="${currentFile === "index.html" ? "active" : ""}" href="${base}index.html">Home</a>
    <a class="${currentFile === "about.html" ? "active" : ""}" href="${base}about.html">About</a>
    ${nav("Services", "services.html", serviceLinks, "services")}
    ${nav("Projects", "projects.html", projectLinks, "projects")}
    <a class="${currentFile === "insights.html" ? "active" : ""}" href="${base}insights.html">Insights</a>
    <a class="${currentFile === "contact.html" ? "active" : ""}" href="${base}contact.html">Contact</a>
  </nav>
  <a class="navcta" href="${base}contact.html">Let's talk ↗</a>
</header>`;
const footer = `<footer class="footer"><div class="wrap"><div class="footgrid"><div><a class="brand" href="${base}index.html">
  <img src="${base}assets/aqs-logo-cropped.png" alt="Aqs Digital" style="height:48px;width:auto;display:block;">
</a><p>Clear, thoughtful SEO for websites that want to be found by the right people.</p></div><div><div class="eyebrow">Explore</div><div class="footlinks"><a href="${base}about.html">About</a><a href="${base}services.html">Services</a><a href="${base}projects.html">Projects</a><a href="${base}insights.html">Insights</a></div></div><div><div class="eyebrow">Get in touch</div><div class="footlinks"><a href="${base}contact.html">Start a conversation ↗</a><span>Pakistan · Working remotely</span></div></div></div><div class="copyright"><span>© <span id="year"></span> Aqs Digital</span><span>Built with clarity, not clutter.</span></div></div></footer>`;
document.getElementById("site-header").innerHTML = header;
document.getElementById("site-footer").innerHTML = footer;
const menuButton = document.querySelector(".menu");
menuButton.addEventListener("click", () => {
  const links = document.querySelector(".navlinks");
  links.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", links.classList.contains("open"));
});
document.querySelectorAll(".drop-toggle").forEach(button => button.addEventListener("click", () => {
  const parent = button.closest(".navdrop");
  parent.classList.toggle("open");
  button.setAttribute("aria-expanded", parent.classList.contains("open"));
}));
document.getElementById("year").textContent = new Date().getFullYear();
