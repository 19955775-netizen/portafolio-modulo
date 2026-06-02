const cards = document.querySelectorAll(".card");
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar a");
const counters = document.querySelectorAll("[data-count]");
const cursorGlow = document.querySelector(".cursor-glow");

const progressBar = document.createElement("div");
progressBar.className = "progress-bar";
document.body.appendChild(progressBar);

const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

cards.forEach((card, index) => {
  card.style.transitionDelay = `${Math.min(index * 45, 360)}ms`;
  cardObserver.observe(card);

  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * -8;
    const rotateY = ((x / rect.width) - 0.5) * 8;

    card.style.transform = `translateY(-10px) scale(1.015) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

function animateCounters() {
  counters.forEach((counter) => {
    const target = Number(counter.dataset.count);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 45));

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = current;
    }, 28);
  });
}

let countersStarted = false;
const heroObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !countersStarted) {
    countersStarted = true;
    animateCounters();
  }
}, { threshold: 0.5 });

heroObserver.observe(document.querySelector(".hero"));

const topButton = document.createElement("button");
topButton.textContent = "↑";
topButton.className = "top-btn";
topButton.setAttribute("aria-label", "Volver arriba");
document.body.appendChild(topButton);

topButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function updateScrollEffects() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

  progressBar.style.width = `${progress}%`;
  topButton.classList.toggle("visible", scrollTop > 420);

  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 160;
    if (scrollTop >= sectionTop) current = section.getAttribute("id");
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}

window.addEventListener("scroll", updateScrollEffects);
updateScrollEffects();

window.addEventListener("mousemove", (event) => {
  if (!cursorGlow) return;
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});
