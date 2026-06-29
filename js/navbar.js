
export function initNavbar(){
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector("[data-mobile-toggle]");
  const menu = document.querySelector("[data-mobile-menu]");
  const closeBtns = document.querySelectorAll("[data-close-menu]");

  const onScroll = () => header?.classList.toggle("scrolled", window.scrollY > 24);
  window.addEventListener("scroll", onScroll, {passive:true});
  onScroll();

  function openMenu(){
    menu?.classList.add("open");
    document.body.classList.add("no-scroll");
    toggle?.setAttribute("aria-expanded","true");
  }
  function closeMenu(){
    menu?.classList.remove("open");
    document.body.classList.remove("no-scroll");
    toggle?.setAttribute("aria-expanded","false");
  }

  toggle?.addEventListener("click", openMenu);
  closeBtns.forEach(btn => btn.addEventListener("click", closeMenu));
  document.addEventListener("keydown", e => {
    if(e.key === "Escape") closeMenu();
  });
}
