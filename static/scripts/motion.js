(() => {
  const pageVideos = Array.from(document.querySelectorAll("[data-page-video]"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if ("IntersectionObserver" in window) {
    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting && !reducedMotion.matches) {
          video.play().then(undefined, () => video.setAttribute("controls", ""));
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.2 });
    pageVideos.forEach((video) => videoObserver.observe(video));
    reducedMotion.addEventListener("change", () => {
      if (reducedMotion.matches) pageVideos.forEach((video) => video.pause());
    });
  } else if (reducedMotion.matches) {
    pageVideos.forEach((video) => video.pause());
  }

  const form = document.querySelector("[data-contact-form]");
  if (form) {
    const confirmation = document.querySelector("[data-form-confirmation]");
    const handoff = confirmation.querySelector("[data-whatsapp-handoff]");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const message = [
        `Hi Bottom Line Gym, I'm ${data.get("name")}.`,
        data.get("phone") ? `My phone number is ${data.get("phone")}.` : "",
        `I'm asking about: ${data.get("topic")}.`,
        `Message: ${data.get("message")}`,
      ].filter(Boolean).join("\n");
      handoff.href = `https://wa.me/254702702848?text=${encodeURIComponent(message)}`;
      confirmation.hidden = false;
      handoff.focus();
    });
  }
})();
