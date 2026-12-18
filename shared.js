// Shared catalog, cart, and layout for every page.

const PLACEHOLDER_IMG =
  "https://images.pexels.com/photos/34658892/pexels-photo-34658892.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";

const PRODUCTS = [
  {
    id: 1,
    name: "Royal Canin Adult Dog Food",
    category: "dog",
    categoryLabel: "Dog Food",
    price: 14500,
    oldPrice: 17500,
    tag: "Best Seller",
    rating: 4.8,
    reviews: 214,
    image:
      "images (5).jpg",
    description:
      "Complete and balanced nutrition for adult dogs, with high-quality proteins for strong muscles and essential nutrients for healthy skin and a shiny coat.",
  },
  {
    id: 2,
    name: "Adjustable Cat Collar with Bell",
    category: "cat",
    categoryLabel: "Cat Accessory",
    price: 180,
    oldPrice: 250,
    tag: "Essential",
    rating: 4.8,
    reviews: 156,
    image:
      "Reflective-Cat-Collar-with-Bell-Adjustable-For-Cat-0_14a51cff-a0cb-4f57-b3cc-fe933e192d6f.avif",
    description:
      "A soft, adjustable nylon collar with a safety buckle and a cute bell to help you track your feline friend's movements.",
  },
  {
    id: 3,
    name: "Comfy Calming Pet Bed",
    category: "dog",
    categoryLabel: "Dog Bed",
    price: 11500,
    oldPrice: 15000,
    tag: "Sale",
    rating: 4.9,
    reviews: 342,
    image:
      "Navy_Blue_81404e29-12d7-4216-9b63-7f336c80bda3.webp",
    description:
      "A soft, donut-style bed that hugs your pet for a sense of security. Machine-washable cover with a non-slip, water-resistant bottom.",
  },
  {
    id: 4,
    name: "Royal Gold Clumping Cat Litter 25L",
    category: "cat",
    categoryLabel: "Cat Litter",
    price: 1500,
    oldPrice: 1800,
    tag: "Best Value",
    rating: 4.9,
    reviews: 245,
    image:
      "Royal-Gold-clumpy-Litter-25L.webp",
    description:
      "Highly absorbent, 100% natural bentonite clay litter with superior odor control and instant clumping action for easy cleanup.",
  },
  {
    id: 5,
    name: "Premium Bird Seed Mix",
    category: "bird",
    categoryLabel: "Bird Food",
    price: 3400,
    oldPrice: null,
    tag: null,
    rating: 4.5,
    reviews: 64,
    image:
      "images (6).jpg",
    description:
      "A fortified blend of seeds, grains, and dried fruit that gives parrots and parakeets the varied nutrition they instinctively crave.",
  },
  {
    id: 6,
    name: "Puppy Training Treats",
    category: "dog",
    categoryLabel: "Dog Treats",
    price: 1850,
    oldPrice: 2450,
    tag: "Sale",
    rating: 4.8,
    reviews: 198,
    image:
      "images (7).jpg",
    description:
      "Small, soft, and irresistibly tasty — perfect bite-sized rewards for training sessions. No artificial colors or flavors.",
  },
  {
    id: 7,
    name: "Anti-Splash Large Litter Box",
    category: "cat",
    categoryLabel: "Cat Litter Box",
    price: 1300,
    oldPrice: 1650,
    tag: "Top Rated",
    rating: 4.7,
    reviews: 189,
    image:
      "34.webp",
    description:
      "An ergonomically designed open litter box with high walls to prevent litter scattering and splashes, keeping your floors clean.",
  },
  {
    id: 9,
    name: "Rainbow Lorikeet Activity Toy",
    category: "bird",
    categoryLabel: "Bird",
    price: 2950,
    oldPrice: null,
    tag: "New",
    rating: 4.4,
    reviews: 38,
    image:
      "images (10).jpg",
    description:
      "Colorful chewing and foraging toy that keeps intelligent birds like lorikeets and parrots mentally stimulated and entertained.",
  },
  {
    id: 13,
    name: "Reflective Dog Collar & Leash Set",
    category: "dog",
    categoryLabel: "Dog Accessory",
    price: 4200,
    oldPrice: null,
    tag: null,
    rating: 4.8,
    reviews: 156,
    image:
      "images (9).jpg",
    description:
      "A padded, adjustable collar with a matching leash and reflective stitching for safe evening walks.",
  },
  {
    id: 14,
    name: "Fluffy Premium Cat Food 1.2kg",
    category: "cat",
    categoryLabel: "Cat Food",
    price: 850,
    oldPrice: 1100,
    tag: "Featured",
    rating: 4.6,
    reviews: 312,
    image:
      "images (4).jpg",
    description:
      "Premium nutrition for cats of all life stages, enriched with vitamins, minerals, and Omega-3 for a healthy immune system and shiny coat.",
  },
  {
    id: 19,
    name: "Bearded Dragon Desert Habitat",
    category: "exotic",
    categoryLabel: "Exotic",
    price: 32500,
    oldPrice: null,
    tag: "Coming Soon",
    rating: 4.9,
    reviews: 0,
    image:
      "images (2).jpg",
    description:
      "A complete desert setup for bearded dragons — spacious glass enclosure, basking lamp, UVB lighting and natural substrate. Arriving soon at Pak Pets Hospital.",
  },
  {
    id: 20,
    name: "Eastern Box Turtle ",
    category: "exotic",
    categoryLabel: "Exotic",
    price: 28500,
    oldPrice: null,
    tag: "Coming Soon",
    rating: 4.8,
    reviews: 0,
    image:
      "eastern-box-turtle-tn-e1777573045360.webp",
    description:
      "Everything a growing Sulcata needs — an open enclosure, heat basking zone, calcium supplement and species-appropriate feed. Coming soon.",
  },
  {
    id: 21,
    name: " Snake Late Cretaceous ",
    category: "exotic",
    categoryLabel: "Exotic",
    price: 18900,
    oldPrice: null,
    tag: "Coming Soon",
    rating: 4.7,
    reviews: 0,
    image:
      "Eastern_Milksnake_(Lampropeltis_triangulum)1.jpg",
    description:
      "A spacious powder-coated aviary for parrots and exotic birds, with perches, feeding bowls and easy-clean trays. Coming soon.",
  },
];

const CATEGORY_LABELS = {
  all: "All",
  dog: "Dogs",
  cat: "Cats",
  bird: "Birds",
  exotic: "Exotic",
};

// Categories that are not available for purchase yet
const COMING_SOON_CATEGORIES = new Set(["exotic"]);

function isComingSoon(product) {
  return Boolean(product) && COMING_SOON_CATEGORIES.has(product.category);
}

function productById(id) {
  return PRODUCTS.find((p) => p.id === Number(id));
}

function money(n) {
  return `PKR ${Number(n).toLocaleString("en-US")}`;
}

/* ---------------- Cart (persists in this browser) ---------------- */
const CART_KEY = "pakpets-cart";
let cart = new Map();
try {
  cart = new Map(JSON.parse(localStorage.getItem(CART_KEY) || "[]"));
} catch {
  cart = new Map();
}

function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify([...cart]));
  } catch {
    /* storage unavailable — ignore */
  }
}

function cartTotals() {
  let count = 0;
  let total = 0;
  for (const [id, qty] of cart) {
    const product = productById(id);
    if (!product) continue;
    count += qty;
    total += product.price * qty;
  }
  return { count, total };
}

function addToCart(id, qty = 1) {
  const product = productById(id);
  if (isComingSoon(product)) {
    showToast(`Sorry, ${product.name} is coming soon!`, "error");
    return;
  }
  cart.set(id, (cart.get(id) || 0) + qty);
  saveCart();
  renderCart();
  if (product) showToast(`${product.name} added to cart`);
}

function removeFromCart(id) {
  cart.delete(id);
  saveCart();
  renderCart();
}

function renderCart() {
  const itemsEl = document.getElementById("cart-items");
  const emptyEl = document.getElementById("cart-empty");
  const footEl = document.getElementById("cart-foot");
  const countEl = document.getElementById("cart-count");
  const totalEl = document.getElementById("cart-total");
  if (!itemsEl || !emptyEl || !footEl || !countEl || !totalEl) return;

  const { count, total } = cartTotals();
  countEl.textContent = count;
  emptyEl.style.display = cart.size ? "none" : "block";
  footEl.style.display = cart.size ? "block" : "none";
  itemsEl.innerHTML = "";

  for (const [id, qty] of cart) {
    const product = productById(id);
    if (!product) continue;

    const li = document.createElement("li");
    li.className = "cart-item";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;

    const info = document.createElement("div");
    info.className = "cart-item-info";

    const name = document.createElement("div");
    name.className = "cart-item-name";
    name.textContent = product.name;

    const price = document.createElement("div");
    price.className = "cart-item-price";
    if (isComingSoon(product)) {
      price.textContent = "Coming Soon";
      price.style.color = "var(--primary)";
      price.style.fontWeight = "600";
    } else {
      price.textContent = `${money(product.price)} × ${qty}`;
    }

    info.append(name, price);

    const remove = document.createElement("button");
    remove.className = "cart-item-remove";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => removeFromCart(id));

    li.append(img, info, remove);
    itemsEl.appendChild(li);
  }

  totalEl.textContent = money(total);
}

/* ---------------- Shared header + footer ---------------- */
const BRAND_ICON = `<img class="brand-logo" src="/emblem.png" alt="" width="52" height="52" />`;

const brandLink = (extraClass = "") =>
  `<a class="brand ${extraClass}" href="index.html">${BRAND_ICON}<span class="brand-text"><span class="brand-name">Pak Pets Hospital</span></span></a>`;

const CART_SVG = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1.6"/><circle cx="19" cy="21" r="1.6"/><path d="M2.5 3h2l2.6 12.5a2 2 0 0 0 2 1.5h8.9a2 2 0 0 0 2-1.6L21.5 7H6"/></svg>`;

const NAV_LINKS = [
  { href: "index.html", text: "Home" },
  { href: "shop.html", text: "Shop" },
  { href: "about.html", text: "About" },
  { href: "team.html", text: "Our Team" },
  { href: "contact.html", text: "Contact" },
];

function currentPage() {
  const file = location.pathname.split("/").pop() || "index.html";
  return file.replace(".html", "");
}

function buildHeader() {
  const header = document.getElementById("site-header");
  if (!header) return;
  const current = currentPage();

  header.innerHTML = `
    <div class="container header-inner">
      ${brandLink()}
      <nav class="main-nav" id="main-nav">
        <button class="close-nav" id="close-nav" aria-label="Close menu">&times;</button>
        ${NAV_LINKS.map(
          (l) =>
            `<a href="${l.href}" class="${l.href.replace(".html", "") === current ? "active" : ""}">${l.text}</a>`
        ).join("")}
      </nav>
      <div class="header-actions">
        <button class="cart-btn" id="cart-btn" aria-label="Open cart">${CART_SVG}<span class="cart-count" id="cart-count">0</span></button>
        <button class="hamburger" id="hamburger" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span><span></span></button>
      </div>
    </div>`;

  const cartBtn = document.getElementById("cart-btn");
  if (cartBtn) cartBtn.addEventListener("click", openCart);

  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("main-nav");
  const closeNav = document.getElementById("close-nav");

  const overlay = document.createElement("div");
  overlay.className = "nav-overlay";
  document.body.appendChild(overlay);

  const toggleMenu = (show) => {
    nav.classList.toggle("open", show);
    hamburger.classList.toggle("open", show);
    overlay.classList.toggle("open", show);
    hamburger.setAttribute("aria-expanded", String(show));
    document.body.style.overflow = show ? "hidden" : "";
  };

  hamburger.addEventListener("click", () => toggleMenu(!nav.classList.contains("open")));
  if (closeNav) closeNav.addEventListener("click", () => toggleMenu(false));
  overlay.addEventListener("click", () => toggleMenu(false));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) toggleMenu(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && nav.classList.contains("open")) toggleMenu(false);
  });

  nav.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => toggleMenu(false))
  );
}

function buildFooter() {
  const footer = document.querySelector(".footer");
  if (!footer) return;
  footer.className = "footer";
  footer.innerHTML = `
    <div class="container footer-grid">
      <div class="footer-col">
        ${brandLink("brand-light")}
        <p class="footer-about">Where your pet's paws and feathers are in good hands. Expert veterinary care, on-site diagnostics and quality pet supplies — all services under one roof in Johar Town, Lahore.</p>
        <div class="footer-social">
          <a href="https://www.facebook.com/Pakistanpethospital" target="_blank" rel="noopener" aria-label="Facebook">FB</a>
          <a href="https://www.instagram.com/pakistan_pets_hospital" target="_blank" rel="noopener" aria-label="Instagram">IG</a>
          <a href="https://wa.me/923043515333" target="_blank" rel="noopener" aria-label="WhatsApp">WA</a>
        </div>
      </div>
      <div class="footer-col">
        <h5>Explore</h5>
        <a href="index.html">Home</a>
        <a href="shop.html">Shop</a>
        <a href="about.html">About Us</a>
        <a href="team.html">Our Team</a>
        <a href="contact.html">Contact</a>
        <a href="contact.html#faq">FAQs</a>
      </div>
      <div class="footer-col">
        <h5>Our Services</h5>
        <a href="about.html#services">Vaccination</a>
        <a href="about.html#services">Medicine &amp; Surgery</a>
        <a href="about.html#services">Laboratory &amp; Diagnostics</a>
        <a href="about.html#services">X-Ray &amp; Ultrasound</a>
        <a href="shop.html">Pet Supplies</a>
      </div>
      <div class="footer-col">
        <h5>Get in Touch</h5>
        <a href="tel:+923043515333">+92 304 3515333</a>
        <a href="https://wa.me/923043515333" target="_blank" rel="noopener">WhatsApp Us</a>
        <a href="mailto:pakistanpethospital@gmail.com">pakistanpethospital@gmail.com</a>
        <p class="footer-hours">258A, near Khokhar Chowk,<br />Block G4 Phase 2, Johar Town, Lahore<br />Call to confirm today&rsquo;s hours</p>
        <a class="footer-directions" href="https://maps.app.goo.gl/RiwxehxpGhETZvas5?g_st=ic" target="_blank" rel="noopener">
          <span class="footer-pin" aria-hidden="true">📍</span> Get Directions
        </a>
      </div>
    </div>
    <div class="container footer-bottom">
      <p>&copy; ${new Date().getFullYear()} Pak Pets Hospital. All rights reserved. &nbsp;&bull;&nbsp; Johar Town, Lahore.</p>
      <div class="footer-links">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
      </div>
    </div>`;
}

function openCart() {
  document.body.classList.add("cart-open");
  document.getElementById("cart-drawer").setAttribute("aria-hidden", "false");
}

function closeCart() {
  document.body.classList.remove("cart-open");
  document.getElementById("cart-drawer").setAttribute("aria-hidden", "true");
}

function setupCartDrawer() {
  const overlay = document.getElementById("cart-overlay");
  const closeBtn = document.getElementById("close-cart");
  if (!overlay || !closeBtn) return;
  closeBtn.addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCart();
  });
}

/* ---------------- Toast + reveal ---------------- */
let toastTimer;
function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  requestAnimationFrame(() => toast.classList.add("show"));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function setupReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function buildWhatsAppFloating() {
  const btn = document.createElement("a");
  btn.className = "whatsapp-float";
  btn.href = "https://wa.me/923043515333";
  btn.target = "_blank";
  btn.rel = "noopener";
  btn.setAttribute("aria-label", "Contact us on WhatsApp");
  btn.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.031 6.172c-2.32 0-4.519.903-6.16 2.544a8.653 8.653 0 0 0-2.544 6.16c0 1.258.271 2.477.804 3.593L3 21l2.757-1.103c1.077.514 2.254.786 3.474.786a8.653 8.653 0 0 0 6.16-2.544 8.653 8.653 0 0 0 2.544-6.16c0-4.787-3.893-8.68-8.68-8.68zM17.07 15.541c-.227.636-1.137 1.182-1.637 1.25-.455.068-1.046.114-1.682-.136-.409-.159-.955-.364-2.182-.886-2.114-.909-3.477-3.045-3.591-3.205-.114-.159-.886-1.182-.886-2.25 0-1.068.545-1.591.75-1.818.205-.227.455-.273.591-.273.136 0 .273 0 .386.023.114.023.273-.045.432.341.159.386.545 1.341.591 1.432.045.091.068.205 0 .341-.068.136-.114.227-.227.364-.114.136-.25.318-.364.432-.136.136-.273.273-.114.545.159.273.705 1.159 1.5 1.864.795.705 1.477.932 1.773 1.068.295.136.455.114.614-.045.159-.159.682-.795.864-1.068.182-.273.364-.227.614-.136.25.091 1.591.75 1.864.886.273.136.455.205.523.318.068.114.068.659-.159 1.295z"></path></svg><span>Chat on WhatsApp</span>`;
  document.body.appendChild(btn);
}

/* ---------------- Boot ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  buildHeader();
  buildFooter();
  setupCartDrawer();
  setupReveal();
  renderCart();
  buildWhatsAppFloating();
});

export { PLACEHOLDER_IMG, PRODUCTS, CATEGORY_LABELS, productById, isComingSoon, money, cart, addToCart, removeFromCart, renderCart, cartTotals, openCart, closeCart, showToast, money as formatPrice };
