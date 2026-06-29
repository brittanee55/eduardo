
export function initCookies(){
  const banner = document.querySelector("[data-cookie-banner]");
  const modal = document.querySelector("[data-cookie-modal]");
  const consent = localStorage.getItem("lalo_cookie_consent");
  if(!consent) banner?.classList.add("show");

  function setConsent(value){
    localStorage.setItem("lalo_cookie_consent", value);
    banner?.classList.remove("show");
    modal?.classList.remove("open");
  }

  document.querySelector("[data-cookie-accept]")?.addEventListener("click",()=>setConsent("accepted"));
  document.querySelector("[data-cookie-reject]")?.addEventListener("click",()=>setConsent("rejected"));
  document.querySelector("[data-cookie-manage]")?.addEventListener("click",()=>modal?.classList.add("open"));
  document.querySelector("[data-cookie-save]")?.addEventListener("click",()=>setConsent("custom"));
  document.querySelector("[data-cookie-close]")?.addEventListener("click",()=>modal?.classList.remove("open"));
}
