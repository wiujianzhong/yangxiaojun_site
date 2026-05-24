const topbar = document.querySelector(".topbar");

window.addEventListener(
  "scroll",
  () => {
    topbar.classList.toggle("is-scrolled", window.scrollY > 24);
  },
  { passive: true }
);

const revealItems = document.querySelectorAll(
  ".section-head, .family-card, .timeline-item, .hobby-card, .gallery-item, .message-card"
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => observer.observe(item));
