
/* ==========================================================================
   CHEZMAD — Script principal
   ========================================================================== */
 
const WHATSAPP_NUMBER = "22943786323";
function waLink(message){
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
 
/* ---------- Thème clair / sombre (clair par défaut) ---------- */
(function initTheme(){
  const saved = localStorage.getItem("chezmad-theme");
  if (saved === "dark") document.documentElement.setAttribute("data-theme", "dark");
})();
 
function toggleTheme(){
  const root = document.documentElement;
  const isDark = root.getAttribute("data-theme") === "dark";
  if (isDark){
    root.removeAttribute("data-theme");
    localStorage.setItem("chezmad-theme", "light");
  } else {
    root.setAttribute("data-theme", "dark");
    localStorage.setItem("chezmad-theme", "dark");
  }
}
 
/* ---------- Navigation mobile ---------- */
function initMobileNav(){
  const burger = document.querySelector(".burger");
  const nav = document.querySelector(".mobile-nav");
  if (!burger || !nav) return;
  burger.addEventListener("click", () => {
    nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", nav.classList.contains("open"));
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
}
 
/* ---------- Liens WhatsApp dynamiques ---------- */
function initWhatsappLinks(){
  document.querySelectorAll("[data-wa]").forEach(el => {
    const msg = el.getAttribute("data-wa") || "";
    el.setAttribute("href", waLink(msg));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });
}
 
/* ---------- Révélation au scroll ---------- */
function initReveal(){
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || items.length === 0){
    items.forEach(el => el.classList.add("in"));
    return;
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add("in");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach(el => obs.observe(el));
}
 
/* ---------- Rendu des catégories (accueil + boutique) ---------- */
function renderCategoryGrid(targetSelector, opts = {}){
  const target = document.querySelector(targetSelector);
  if (!target) return;
  const linkBase = opts.linkBase || "boutique.html?cat=";
  target.innerHTML = CATEGORIES.map((c, i) => `
    <div class="cat-card reveal" style="--cat-color:${c.color}; transition-delay:${(i % 4) * 60}ms">
      <div class="cat-icon">${ICONS[c.icon]}</div>
      <div>
        <h3>${c.label}</h3>
        <span class="cat-count">${PRODUCTS.filter(p => p.cat === c.id).length} articles</span>
      </div>
      <a class="cat-link" href="${linkBase}${c.id}" aria-label="Voir ${c.label}"></a>
    </div>
  `).join("");
}
 
/* ---------- Rendu produit (carte réutilisable) ---------- */
function productCardHTML(p){
  const cat = catById(p.cat);
  const msg = `Bonjour CHEZMAD ! Je suis intéressé(e) par : ${p.name} (${fmtFCFA(p.price)}). Est-ce disponible ?`;
  // Si une image est fournie, on l'affiche. Si le fichier est introuvable (onerror),
  // on bascule automatiquement sur l'icône de secours de la catégorie.
  const media = p.image
    ? `<img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{innerHTML:ICONS['${cat.icon}'],className:'media-fallback'}).firstChild)">`
    : ICONS[cat.icon];
  return `
    <div class="product-card reveal" style="--p-color:${cat.color}" data-cat="${p.cat}">
      <div class="product-media">
        <span class="product-tag">${cat.label}</span>
        ${media}
      </div>
      <div class="product-info">
        <span class="product-price">${fmtFCFA(p.price)}</span>
        <a class="btn btn-primary btn-sm btn-block" data-wa="${msg}" href="#">
          ${ICONS.whatsapp}
          Commander
        </a>
      </div>
    </div>
  `;
}
 
/* ---------- Boutique : grille filtrable ---------- */
function initBoutique(){
  const grid = document.querySelector("#product-grid");
  const filterBar = document.querySelector("#filter-bar");
  const empty = document.querySelector("#empty-state");
  if (!grid || !filterBar) return;
 
  const params = new URLSearchParams(window.location.search);
  let activeCat = params.get("cat") || "all";
 
  filterBar.innerHTML = [`<button class="filter-chip" data-cat="all"><span class="dot" style="--chip-color:var(--accent)"></span>Tout</button>`]
    .concat(CATEGORIES.map(c => `<button class="filter-chip" data-cat="${c.id}"><span class="dot" style="--chip-color:${c.color}"></span>${c.label}</button>`))
    .join("");
 
  function paint(){
    filterBar.querySelectorAll(".filter-chip").forEach(chip => {
      chip.classList.toggle("active", chip.dataset.cat === activeCat);
    });
    const list = activeCat === "all" ? PRODUCTS : PRODUCTS.filter(p => p.cat === activeCat);
    grid.innerHTML = list.map(productCardHTML).join("");
    empty.classList.toggle("show", list.length === 0);
    initWhatsappLinks();
    initReveal();
  }
 
  filterBar.addEventListener("click", (e) => {
    const chip = e.target.closest(".filter-chip");
    if (!chip) return;
    activeCat = chip.dataset.cat;
    const url = new URL(window.location);
    if (activeCat === "all") url.searchParams.delete("cat"); else url.searchParams.set("cat", activeCat);
    window.history.replaceState({}, "", url);
    paint();
  });
 
  paint();
}
 
/* ---------- Init global ---------- */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".theme-toggle").forEach(btn => btn.addEventListener("click", toggleTheme));
  initMobileNav();
  initWhatsappLinks();
  initReveal();
  const yearEl = document.querySelector("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
 
