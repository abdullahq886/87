import "./shared.js";
import { PRODUCTS, productById, money, addToCart, showToast, isComingSoon } from "./shared.js";

const detailEl = document.getElementById("pd-detail");
const relatedGrid = document.getElementById("related-grid");
const breadcrumbCurrent = document.getElementById("breadcrumb-current");
const titleTop = document.getElementById("pd-title-top");

const params = new URLSearchParams(location.search);
const id = Number(params.get("id"));
const product = productById(id);

function starString(rating) {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

function relatedCard(p) {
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
  btn.addEventListener("click", () => addToCart(p.id));
  row.append(price, btn);
  info.append(cat, name, row);
  card.append(media, info);

  const link = document.createElement("a");
  link.href = `product.html?id=${p.id}`;
  link.className = "product-link";
  link.append(card);
  return link;
}

if (!product) {
  detailEl.innerHTML = `
    <div class="pd-missing">
      <h2>We couldn't find that product</h2>
      <p>It may have been moved or is no longer available.</p>
      <a href="shop.html" class="btn btn-primary">Back to Shop</a>
    </div>`;
  titleTop.textContent = "Product Not Found";
} else {
  document.title = `${product.name} | Pak Pets Hospital`;
  titleTop.textContent = product.name;
  breadcrumbCurrent.textContent = product.name;

  const comingSoon = isComingSoon(product);
   const oldPriceHtml = product.oldPrice
     ? `<s class="pd-old-price">${money(product.oldPrice)}</s>`
     : "";
   const priceDisplay = comingSoon ? `<span style="color:var(--primary); font-weight:600;">Coming Soon</span>` : `${money(product.price)} ${oldPriceHtml}`;

  detailEl.innerHTML = `
    <div class="pd-layout">
      <div class="pd-media reveal">
        <img src="${product.image}" alt="${product.name}" />
        ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
      </div>
      <div class="pd-info reveal">
        <span class="product-category">${product.categoryLabel}</span>
        <h2 class="pd-name">${product.name}</h2>
        <p class="pd-rating"><span class="stars">${starString(product.rating)}</span> ${product.rating} · ${product.reviews} reviews</p>
        <p class="pd-price">${priceDisplay}</p>
        <p class="pd-desc">${product.description}</p>
        ${comingSoon ? "" : `
        <div class="pd-actions">
          <div class="qty-stepper">
            <button id="qty-minus" aria-label="Decrease quantity">−</button>
            <span id="qty-value">1</span>
            <button id="qty-plus" aria-label="Increase quantity">+</button>
          </div>
          <button class="btn btn-primary" id="pd-add">Add to Cart</button>
        </div>
        `}
        <ul class="pd-perks">
          <li>🩺 Ask our vets about this product before you buy</li>
          <li>🛒 Reserve online, collect in store at Johar Town</li>
          <li>✅ 100% genuine, brand-sealed stock</li>
        </ul>
      </div>
    </div>`;

  let qty = 1;
  const qtyValue = detailEl.querySelector("#qty-value");
  detailEl.querySelector("#qty-minus").addEventListener("click", () => {
    qty = Math.max(1, qty - 1);
    qtyValue.textContent = qty;
  });
  detailEl.querySelector("#qty-plus").addEventListener("click", () => {
    qty = Math.min(99, qty + 1);
    qtyValue.textContent = qty;
  });
  detailEl.querySelector("#pd-add").addEventListener("click", () => {
    addToCart(product.id, qty);
    showToast(`${qty} × ${product.name} added to cart`);
  });

  // Related products from the same category (fallback: other best sellers)
  const related = PRODUCTS.filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const aSame = a.category === product.category ? 0 : 1;
      const bSame = b.category === product.category ? 0 : 1;
      return aSame - bSame;
    })
    .slice(0, 4);
  related.forEach((p) => relatedGrid.appendChild(relatedCard(p)));
}
