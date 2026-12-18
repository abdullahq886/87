import "./shared.js";
import { productById, money, cart, cartTotals, renderCart } from "./shared.js";

const itemsEl = document.getElementById("summary-items");
const totalEl = document.getElementById("sum-total");
const placeOrderBtn = document.getElementById("place-order");
const continueLink = document.querySelector(".continue-link");

function renderSummary() {
  const { count, total } = cartTotals();
  itemsEl.innerHTML = "";

  if (!cart.size) {
    const empty = document.createElement("div");
    empty.className = "summary-empty";
    empty.innerHTML = `
      <p>Your list is empty.</p>
      <p>Add some pet supplies first!</p>`;
    itemsEl.appendChild(empty);
    placeOrderBtn.disabled = true;
    placeOrderBtn.textContent = "Nothing to Reserve Yet";
    continueLink.textContent = "Browse the store";
    totalEl.textContent = money(0);
    return;
  }

  placeOrderBtn.disabled = false;
  placeOrderBtn.textContent = "Send Reservation Request";

  for (const [id, qty] of cart) {
    const product = productById(id);
    if (!product) continue;

    const row = document.createElement("div");
    row.className = "summary-item";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;

    const info = document.createElement("div");
    info.className = "summary-item-info";

    const name = document.createElement("span");
    name.className = "summary-item-name";
    name.textContent = product.name;

    const qtyEl = document.createElement("span");
    qtyEl.className = "summary-item-qty";
    qtyEl.textContent = `Qty: ${qty}`;

    info.append(name, qtyEl);

    const price = document.createElement("span");
    price.className = "summary-item-price";
    price.textContent = money(product.price * qty);

    row.append(img, info, price);
    itemsEl.appendChild(row);
  }

  totalEl.textContent = money(total);
}

placeOrderBtn.addEventListener("click", () => {
  const fields = ["co-first", "co-last", "co-phone"];
  let valid = true;

  for (const id of fields) {
    const input = document.getElementById(id);
    const empty = !input.value.trim();
    input.classList.toggle("invalid", empty);
    if (empty) valid = false;
  }

  const phone = document.getElementById("co-phone").value.trim();
  const phoneOk = /^[+\d][\d\s-]{7,}$/.test(phone);
  document.getElementById("co-phone").classList.toggle("invalid", !phoneOk);
  if (!phoneOk) valid = false;

  if (!valid) return;

  const { total } = cartTotals();
  const refNumber = `PPH-${Date.now().toString().slice(-6)}`;

  cart.clear();
  localStorage.removeItem("pakpets-cart");
  renderCart();
  renderSummary();

  const section = document.querySelector(".checkout-section");
  section.innerHTML = `
    <div class="container">
      <div class="order-confirmation">
        <span class="confirm-icon">🐾</span>
        <h2>Request received!</h2>
        <p>Reference <strong>${refNumber}</strong> · Estimated total <strong>${money(total)}</strong></p>
        <p class="confirm-note">We'll call or WhatsApp you shortly to confirm availability, final total, and your collection or delivery time. Any questions? Call 0304 3515333.</p>
        <div class="confirm-actions">
          <a href="shop.html" class="btn btn-primary">Keep Browsing</a>
          <a href="index.html" class="btn btn-ghost">Back to Home</a>
        </div>
      </div>
    </div>`;
});

renderSummary();
