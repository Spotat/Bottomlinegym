(() => {
  const slider = document.querySelector("[data-media-slider]");
  if (!slider) return;

  const slides = Array.from(slider.querySelectorAll("[data-media-slide]"));
  const counter = slider.querySelector("[data-slide-count]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeIndex = 0;

  const showSlide = (nextIndex) => {
    activeIndex = (nextIndex + slides.length) % slides.length;
    slides.forEach((slide, index) => {
      const active = index === activeIndex;
      const video = slide.querySelector("video");
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
      slide.toggleAttribute("inert", !active);
      if (!video) return;
      if (active && !reducedMotion.matches) {
        video.play().then(undefined, () => video.setAttribute("controls", ""));
      } else {
        video.pause();
      }
    });
    if (counter) counter.innerHTML = `${String(activeIndex + 1).padStart(2, "0")} <span>/ ${String(slides.length).padStart(2, "0")}</span>`;
  };

  slider.querySelector("[data-slide-prev]")?.addEventListener("click", () => showSlide(activeIndex - 1));
  slider.querySelector("[data-slide-next]")?.addEventListener("click", () => showSlide(activeIndex + 1));
  reducedMotion.addEventListener("change", () => showSlide(activeIndex));
  showSlide(0);
})();
