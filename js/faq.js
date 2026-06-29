
export function initFaq(){
  document.querySelectorAll("[data-faq-question]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const item = btn.closest(".faq-item");
      const open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
  const search = document.querySelector("[data-faq-search]");
  search?.addEventListener("input", ()=>{
    const q = search.value.toLowerCase();
    document.querySelectorAll(".faq-item").forEach(item=>{
      item.style.display = item.textContent.toLowerCase().includes(q) ? "" : "none";
    });
  });
}
