/* ===== Product data ===== */
const products = [
  { id: 1, name: "Radiance Serum", cat: "skincare", price: 48, rating: 4.9, reviews: 2103, tag: "Bestseller", media: "pm--1", bottle: "bottle--serum" },
  { id: 2, name: "Silk Cushion Foundation", cat: "makeup", price: 39, rating: 4.8, reviews: 1487, tag: "New", media: "pm--2", bottle: "" },
  { id: 3, name: "Golden Hour Eau de Parfum", cat: "fragrance", price: 82, rating: 4.9, reviews: 964, tag: "", media: "pm--3", bottle: "bottle--serum" },
  { id: 4, name: "Dewy Glow Moisturizer", cat: "skincare", price: 44, rating: 4.7, reviews: 1820, tag: "", media: "pm--1", bottle: "" },
  { id: 5, name: "Velvet Matte Lipstick", cat: "makeup", price: 26, rating: 4.9, reviews: 3251, tag: "Bestseller", media: "pm--6", bottle: "" },
  { id: 6, name: "Rose Petal Mist", cat: "fragrance", price: 34, rating: 4.6, reviews: 742, tag: "", media: "pm--2", bottle: "bottle--serum" },
  { id: 7, name: "Vitamin C Brightening Drops", cat: "skincare", price: 52, rating: 4.8, reviews: 1109, tag: "New", media: "pm--5", bottle: "bottle--serum" },
  { id: 8, name: "Luminous Blush Trio", cat: "makeup", price: 32, rating: 4.7, reviews: 588, tag: "", media: "pm--4", bottle: "" },
];

const fmt = (n) => "$" + n.toFixed(0);

function productCard(p) {
  const bottleClass = ["bottle", "bottle--sm", p.bottle].filter(Boolean).join(" ");
  return `
  <article class="product" data-cat="${p.cat}" data-reveal>
    <div class="product__media">
      ${p.tag ? `<span class="product__tag">${p.tag}</span>` : ""}
      <button class="icon-btn product__fav" aria-label="Add to wishlist" data-fav>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 20s-7-4.6-9.2-9C1.3 8 2.6 5 5.5 5 7.5 5 9 6.3 12 9c3-2.7 4.5-4 6.5-4 2.9 0 4.2 3 2.7 6-2.2 4.4-9.2 9-9.2 9Z"/></svg>
      </button>
      <div class="pm ${p.media}"><span class="${bottleClass}"></span></div>
    </div>
    <div class="product__body">
      <span class="product__cat">${p.cat}</span>
      <h3 class="product__name">${p.name}</h3>
      <div class="product__rating">★ ${p.rating.toFixed(1)} <span>(${p.reviews.toLocaleString()})</span></div>
      <div class="product__foot">
        <span class="product__price">${fmt(p.price)}</span>
        <button class="add-btn" data-add="${p.id}">Add +</button>
      </div>
    </div>
  </article>`;
}

const grid = document.getElementById("productGrid");
function renderProducts(filter = "all") {
  const list = filter === "all" ? products : products.filter((p) => p.cat === filter);
  grid.innerHTML = list.map(productCard).join("");
  observeReveals();
}

/* ===== Filters ===== */
document.getElementById("filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll(".chip").forEach((c) => c.classList.remove("is-active"));
  btn.classList.add("is-active");
  renderProducts(btn.dataset.filter);
});

/* ===== Cart ===== */
let cartCount = 0;
const cartCountEl = document.getElementById("cartCount");
const toast = document.getElementById("toast");
let toastTimer;

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

document.body.addEventListener("click", (e) => {
  const add = e.target.closest("[data-add]");
  if (add) {
    const p = products.find((x) => x.id === Number(add.dataset.add));
    cartCount += 1;
    cartCountEl.textContent = cartCount;
    cartCountEl.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.5)" }, { transform: "scale(1)" }],
      { duration: 300 }
    );
    showToast(`${p.name} added to bag`);
  }
  const fav = e.target.closest("[data-fav]");
  if (fav) fav.classList.toggle("is-active");
});

document.getElementById("cartBtn").addEventListener("click", () => {
  showToast(cartCount ? `You have ${cartCount} item${cartCount > 1 ? "s" : ""} in your bag` : "Your bag is empty");
});

/* ===== Mobile nav ===== */
const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");
navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  navToggle.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", (e) => {
  if (e.target.matches("a")) {
    nav.classList.remove("is-open");
    navToggle.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

/* ===== Header shadow on scroll ===== */
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 10);
}, { passive: true });

/* ===== Newsletter ===== */
const form = document.getElementById("newsletterForm");
const formMsg = document.getElementById("formMsg");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email");
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
  if (!valid) {
    formMsg.textContent = "Please enter a valid email address.";
    return;
  }
  formMsg.style.color = "var(--plum)";
  formMsg.textContent = "Welcome to the glow list! Check your inbox for 15% off. ✦";
  email.value = "";
});

/* ===== Reveal on scroll ===== */
let revealObserver;
function observeReveals() {
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
  }
  document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((el) => revealObserver.observe(el));
}

/* ===== Count-up stats ===== */
function animateStats() {
  document.querySelectorAll(".stat__num").forEach((el) => {
    const target = Number(el.dataset.count);
    if (target === 0) { el.textContent = "0"; return; }
    let cur = 0;
    const step = Math.max(1, Math.round(target / 40));
    const tick = () => {
      cur = Math.min(target, cur + step);
      el.textContent = cur;
      if (cur < target) requestAnimationFrame(tick);
    };
    tick();
  });
}
const statsSection = document.querySelector(".stats");
if (statsSection) {
  const statObs = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { animateStats(); obs.disconnect(); }
    });
  }, { threshold: 0.4 });
  statObs.observe(statsSection);
}

/* ===== Init: mark reveal targets, render products, footer year ===== */
document.querySelectorAll(".section__head, .cat-card, .review, .step, .newsletter__inner, .ritual__visual").forEach((el) => el.setAttribute("data-reveal", ""));
renderProducts();
observeReveals();
document.getElementById("year").textContent = new Date().getFullYear();
