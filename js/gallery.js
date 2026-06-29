
export function initGallery(){
  const lightbox = document.querySelector("[data-lightbox]");
  const lightboxImg = document.querySelector("[data-lightbox-img]");
  document.querySelectorAll("[data-lightbox-src]").forEach(item=>{
    item.addEventListener("click", ()=>{
      if(!lightbox || !lightboxImg) return;
      lightboxImg.src = item.dataset.lightboxSrc;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden","false");
    });
  });
  document.querySelectorAll("[data-lightbox-close]").forEach(btn=>btn.addEventListener("click", ()=>{
    lightbox?.classList.remove("open");
    lightbox?.setAttribute("aria-hidden","true");
  }));
}
