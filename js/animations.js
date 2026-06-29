
export function initAnimations(){
  const loader = document.querySelector(".loader");
  setTimeout(()=>loader?.classList.add("hide"), 450);

  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:.14});
  document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

  document.querySelectorAll(".btn").forEach(btn=>{
    btn.addEventListener("click", function(e){
      const span = document.createElement("span");
      span.className = "ripple";
      const rect = this.getBoundingClientRect();
      span.style.left = (e.clientX - rect.left) + "px";
      span.style.top = (e.clientY - rect.top) + "px";
      this.appendChild(span);
      setTimeout(()=>span.remove(), 650);
    });
  });

  document.querySelectorAll(".counter").forEach(counter=>{
    const target = Number(counter.dataset.target || 0);
    let current = 0;
    const step = Math.max(1, Math.round(target / 65));
    const tick = () => {
      current += step;
      if(current >= target){ counter.textContent = target.toLocaleString(); return; }
      counter.textContent = current.toLocaleString();
      requestAnimationFrame(tick);
    };
    tick();
  });

  window.addEventListener("scroll", ()=>{
    document.querySelectorAll(".parallax").forEach(el=>{
      const speed = Number(el.dataset.speed || .12);
      el.style.transform = `translateY(${window.scrollY * speed}px)`;
    });
  }, {passive:true});
}
