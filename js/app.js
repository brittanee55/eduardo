
import { initNavbar } from "./navbar.js";
import { initAnimations } from "./animations.js";
import { initGallery } from "./gallery.js";
import { initCookies } from "./cookies.js";
import { initFaq } from "./faq.js";

document.addEventListener("DOMContentLoaded", ()=>{
  initNavbar();
  initAnimations();
  initGallery();
  initCookies();
  initFaq();

  document.querySelectorAll("[data-filter]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const filter = btn.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach(b=>b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll("[data-category]").forEach(card=>{
        const cats = card.dataset.category || "";
        card.style.display = filter === "all" || cats.includes(filter) ? "" : "none";
      });
    });
  });

  document.querySelectorAll("[data-search-input]").forEach(input=>{
    input.addEventListener("input", ()=>{
      const q = input.value.toLowerCase();
      const target = input.dataset.searchInput;
      document.querySelectorAll(`[data-search-group="${target}"]`).forEach(card=>{
        card.style.display = card.textContent.toLowerCase().includes(q) ? "" : "none";
      });
    });
  });

  document.querySelectorAll("form[data-demo-form]").forEach(form=>{
    form.addEventListener("submit", e=>{
      e.preventDefault();
      const email = form.querySelector('input[type="email"]');
      if(email && !email.checkValidity()){
        email.reportValidity();
        return;
      }
      const msg = form.querySelector(".form-message") || document.querySelector(`[data-form-message="${form.dataset.demoForm}"]`);
      msg?.classList.add("show");
      form.reset();
    });
  });

  document.querySelectorAll("[data-quick-view]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const product = btn.closest(".product-card");
      const modal = document.querySelector("[data-product-modal]");
      if(!product || !modal) return;
      modal.querySelector("[data-modal-title]").textContent = product.dataset.name;
      modal.querySelector("[data-modal-price]").textContent = product.dataset.price;
      modal.querySelector("[data-modal-img]").src = product.dataset.img;
      modal.querySelector("[data-modal-details]").textContent = product.dataset.details;
      modal.classList.add("open");
    });
  });
  document.querySelectorAll("[data-modal-close]").forEach(btn=>btn.addEventListener("click",()=>btn.closest(".modal")?.classList.remove("open")));
});
