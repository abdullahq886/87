import "./shared.js";

// Header shadow + back to top (shared by about / contact)
const header = document.getElementById("site-header");
const backToTop = document.getElementById("back-to-top");

if (backToTop) {
  window.addEventListener(
    "scroll",
    () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 10);
      backToTop.classList.toggle("show", window.scrollY > 500);
    },
    { passive: true }
  );
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ---------------- Appointment / contact form ---------------- */
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  const status = document.getElementById("contact-status");
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cf-name").value.trim();
    const phone = document.getElementById("cf-phone").value.trim();
    const pet = document.getElementById("cf-pet").value.trim();
    const phoneOk = /^[+\d][\d\s-]{7,}$/.test(phone);

    if (!name || !phoneOk || !pet) {
      status.textContent = "Please add your name, a valid phone/WhatsApp number, and a note about your pet.";
      status.style.color = "#c81e26";
      return;
    }
    status.textContent = `Thanks ${name}! We've received your request and will confirm shortly on ${phone}. For urgent cases, please call 0304 3515333.`;
    status.style.color = "#0f8f45";
    contactForm.reset();
  });
}

/* ---------------- FAQ accordion ---------------- */
const FAQS = [
  {
    q: "Do I need an appointment, or can I walk in?",
    a: "Walk-ins are welcome during hospital hours. For surgery, ultrasound, or if you want to avoid waiting, call or WhatsApp 0304 3515333 and we'll book a time for you.",
  },
  {
    q: "When should my puppy or kitten start vaccinations?",
    a: "Vaccinations usually start at 6–8 weeks of age, with boosters every 3–4 weeks until about 16 weeks old. Early vaccination protects against dangerous viruses like parvovirus and distemper — message us and we'll set up the right schedule.",
  },
  {
    q: "Do you have in-house lab tests, X-ray and ultrasound?",
    a: "Yes. Our laboratory, digital X-ray and ultrasound are all on-site, which means faster answers and treatment without sending you elsewhere.",
  },
  {
    q: "Which animals do you treat?",
    a: "Dogs, cats, birds, rabbits and other small pets — our team has experience with both companion animals and exotics. If you're unsure, just ask.",
  },
  {
    q: "Can I check if a product is in stock before visiting?",
    a: "Of course. Call or WhatsApp us with the food, medicine or accessory you need and we'll confirm availability and reserve it for you.",
  },
  {
    q: "Where exactly are you located?",
    a: "We're at 258A, near Khokhar Chowk, Block G4 Phase 2, Johar Town, Lahore. Tap 'Get Directions' anywhere on this site to open Google Maps.",
  },
];

const faqList = document.getElementById("faq-list");
if (faqList) {
  FAQS.forEach(({ q, a }) => {
    const item = document.createElement("div");
    item.className = "faq-item";
    item.innerHTML = `
      <button class="faq-question" aria-expanded="false">
        <span>${q}</span>
        <span class="faq-chevron">+</span>
      </button>
      <div class="faq-answer"><p>${a}</p></div>`;
    faqList.appendChild(item);
  });

  faqList.addEventListener("click", (e) => {
    const btn = e.target.closest(".faq-question");
    if (!btn) return;
    const item = btn.parentElement;
    const isOpen = item.classList.contains("open");
    faqList.querySelectorAll(".faq-item.open").forEach((i) => {
      i.classList.remove("open");
      i.querySelector(".faq-question").setAttribute("aria-expanded", "false");
    });
    if (!isOpen) {
      item.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
    }
  });
}
