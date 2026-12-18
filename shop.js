import "./shared.js";
import { PRODUCTS, CATEGORY_LABELS, money, addToCart, isComingSoon } from "./shared.js";

const grid = document.getElementById("product-grid");
const filterBar = document.getElementById("filter-bar");
const searchInput = document.getElementById("shop-search");
const sortSelect = document.getElementById("shop-sort");
const resultsCount = document.getElementById("results-count");
const breadcrumbCurrent = document.getElementById("breadcrumb-current");

let activeFilter = "all";
let searchTerm = "";
let sortMode = "featured";

// Deep link: shop.html?category=dog
const params = new URLSearchParams(location.search);
const urlCategory = params.get("category");
if (urlCategory && CATEGORY_LABELS[urlCategory]) {
  activeFilter = urlCategory;
}

function buildFilterChips() {
  for (const key of Object.keys(CATEGORY_LABELS)) {
    const btn = document.createElement("button");
    btn.className = `filter-btn${key === activeFilter ? " active" : ""}`;
    btn.dataset.filter = key;
    btn.textContent = CATEGORY_LABELS[key];
    btn.addEventListener("click", () => {
      activeFilter = key;
      filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      breadcrumbCurrent.textContent = CATEGORY_LABELS[key];
      render();
    });
    filterBar.appendChild(btn);
  }
  if (CATEGORY_LABELS[activeFilter]) {
    breadcrumbCurrent.textContent = CATEGORY_LABELS[activeFilter];
  }
}

function starString(rating) {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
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

  const stars = document.createElement("span");
  stars.className = "product-rating";
  stars.textContent = `${starString(p.rating)} (${p.reviews})`;

  const row = document.createElement("div");
  row.className = "product-row";

  const priceWrap = document.createElement("span");
  priceWrap.className = "product-price";
  
  if (isComingSoon(p)) {
    priceWrap.textContent = "Coming Soon";
    priceWrap.style.fontSize = "0.9rem";
    priceWrap.style.color = "var(--primary)";
    priceWrap.style.fontWeight = "600";
  } else {
    priceWrap.textContent = money(p.price);
    if (p.oldPrice) {
      const old = document.createElement("s");
      old.textContent = money(p.oldPrice);
      priceWrap.appendChild(old);
    }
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

  row.append(priceWrap, btn);
  info.append(cat, name, stars, row);
  card.append(media, info);

  const link = document.createElement("a");
  link.href = `product.html?id=${p.id}`;
  link.className = "product-link";
  link.append(card);
  return link;
}

function render() {
  let list = [...PRODUCTS];

  if (activeFilter !== "all") {
    list = list.filter((p) => p.category === activeFilter);
  }
  if (searchTerm) {
    const term = searchTerm.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.categoryLabel.toLowerCase().includes(term)
    );
  }

  if (sortMode === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (sortMode === "price-desc") list.sort((a, b) => b.price - a.price);
  else if (sortMode === "rating") list.sort((a, b) => b.rating - a.rating);

  resultsCount.textContent = `${list.length} product${list.length === 1 ? "" : "s"} found`;
  grid.innerHTML = "";
  if (!list.length) {
    const empty = document.createElement("p");
    empty.className = "no-results";
    empty.textContent = "No products match your search. Try a different word or category.";
    grid.appendChild(empty);
    return;
  }
  list.forEach((p) => grid.appendChild(productCard(p)));
}

searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value.trim();
  render();
});

sortSelect.addEventListener("change", () => {
  sortMode = sortSelect.value;
  render();
});

// Header shadow + back to top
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

buildFilterChips();
render();
