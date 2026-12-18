import "./shared.js";
import { PRODUCTS, CATEGORY_LABELS, money, addToCart, isComingSoon } from "./shared.js";

const grid = document.getElementById("product-grid");
const filterBar = document.getElementById("filter-bar");
const categoryRow = document.getElementById("category-row");
const brandTrack = document.getElementById("brand-track");

const CATEGORY_EMOJI = {
  all: "🐾",
  dog: "🐕",
  cat: "🐈",
  bird: "🦜",
  exotic: "🐢",
};

// Category circles linking to the shop page
if (categoryRow) {
  for (const key of ["dog", "cat", "bird", "exotic"]) {
    const link = document.createElement("a");
    link.className = "category-circle";
    link.href = `shop.html?category=${key}`;
    link.innerHTML = `<span class="circle-emoji">${CATEGORY_EMOJI[key]}</span><span>${CATEGORY_LABELS[key]}</span>`;
    categoryRow.appendChild(link);
  }
}

// Filter chips
if (filterBar) {
  for (const key of Object.keys(CATEGORY_LABELS)) {
    const btn = document.createElement("button");
    btn.className = `filter-btn${key === "all" ? " active" : ""}`;
    btn.dataset.filter = key;
    btn.textContent = key === "all" ? "All" : CATEGORY_LABELS[key];
    filterBar.appendChild(btn);
  }

  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.filter);
  });
}

function renderProducts(filter = "all") {
  grid.innerHTML = "";
  const list = filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);
  if (!list.length) {
    const empty = document.createElement("p");
    empty.className = "no-results";
    empty.textContent = "No products found in this category yet.";
    grid.appendChild(empty);
    return;
  }
  list.forEach((p) => grid.appendChild(productCard(p)));
}

function productCard(p) {
  const card = document.createElement("article");
  card.className = "product-card";

  const media = document.createElement("div");
  media.className = "product-media";

  const img = document.createElement("img");
  img.src = p.image;
  img.alt = p.name;
  img.loading = "lazy";
  media.appendChild(img);

  if (p.tag) {
    const tag = document.createElement("span");
    tag.className = "product-tag";
    tag.textContent = p.tag;
    media.appendChild(tag);
  }

  const info = document.createElement("div");
  info.className = "product-info";

  const cat = document.createElement("span");
  cat.className = "product-category";
  cat.textContent = p.categoryLabel;

  const name = document.createElement("h3");
  name.className = "product-name";
  name.textContent = p.name;

  const row = document.createElement("div");
  row.className = "product-row";

  const price = document.createElement("span");
  price.className = "product-price";
  
  if (isComingSoon(p)) {
    price.textContent = "Coming Soon";
    price.style.fontSize = "0.9rem";
    price.style.color = "var(--primary)";
    price.style.fontWeight = "600";
  } else {
    price.textContent = money(p.price);
  }

  const btn = document.createElement("button");
  btn.className = "add-to-cart";
  if (isComingSoon(p)) {
    btn.style.display = "none";
  }
  btn.setAttribute("aria-label", `Add ${p.name} to cart`);
  btn.innerHTML = "+";
  btn.addEventListener("click", () => {
    addToCart(p.id);
    btn.classList.add("added");
    btn.textContent = "✓";
    setTimeout(() => {
      btn.classList.remove("added");
      btn.textContent = "+";
    }, 900);
  });

  row.append(price, btn);
  info.append(cat, name, row);
  card.append(media, info);

  const link = document.createElement("a");
  link.href = `product.html?id=${p.id}`;
  link.className = "product-link";
  link.append(card);
  return link;
}

renderProducts();

// Marquee: duplicate brand list so the loop is seamless
if (brandTrack) brandTrack.innerHTML += brandTrack.innerHTML;

/* Header shadow + back to top */
const header = document.getElementById("site-header");
const backToTop = document.getElementById("back-to-top");

window.addEventListener(
  "scroll",
  () => {
    header.classList.toggle("scrolled", window.scrollY > 10);
    backToTop.classList.toggle("show", window.scrollY > 500);
  },
  { passive: true }
);

backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* Newsletter */
const newsletterForm = document.getElementById("newsletter-form");
const newsletterMsg = document.getElementById("newsletter-msg");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("newsletter-email").value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    newsletterMsg.textContent = valid
      ? "You're on the list! Watch your inbox for pet care tips and offers."
      : "Please enter a valid email address.";
    newsletterMsg.style.color = valid ? "#d7f8e4" : "#ffd9dc";
    if (valid) newsletterForm.reset();
  });
}
