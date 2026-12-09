/* =========================
   SECTION NAVIGATION
   ========================= */

const scrollRoot = document.querySelector("main");
const navLinks = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("main section");

let observer;

const setupObserver = () => {
  // Remove the previous observer when the viewport changes size.
  observer?.disconnect();

  // Create a narrow observation area at the centre of <main>.
  const offset = Math.max(0, Math.floor(scrollRoot.clientHeight / 2) - 2);

  const options = {
    root: scrollRoot,
    rootMargin: `-${offset}px 0px -${offset}px 0px`,
    threshold: 0,
  };

  const callback = (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("active", isMatch);
        });
      }
    });
  };

  observer = new IntersectionObserver(callback, options);

  sections.forEach((section) => {
    observer.observe(section);
  });
};

setupObserver();
window.addEventListener("resize", setupObserver);

/* =========================
   TYPEWRITER ANIMATION
   ========================= */

const typewriterText = document.querySelector(".typewriter-text");
typewriterText.textContent = "";

const texts = [
  "Building Digital Experiences",
  "Turning Ideas Into Code",
  "Creating Practical Solutions",
  "Learning. Building. Improving.",
  "From Concept To Creation",
];

let index = 0;
let textIndex = 0;
let isDeleting = false;
let pauseTicks = 0;

setInterval(() => {
  // Skip interval executions during pauses without stopping the animation.
  if (pauseTicks > 0) {
    pauseTicks--;
    return;
  }

  // Add or remove one character depending on the current animation state.
  if (!isDeleting) {
    typewriterText.textContent += texts[textIndex][index];
    index++;
  } else {
    typewriterText.textContent = typewriterText.textContent.slice(0, -1);
    index--;
  }

  // Switch direction at the end of typing or deleting.
  if (!isDeleting && index === texts[textIndex].length) {
    isDeleting = true;
    pauseTicks = 15;
  } else if (isDeleting && index === 0) {
    isDeleting = false;
    pauseTicks = 5;

    // Advance to the next sentence, looping back after the last one.
    textIndex++;

    if (textIndex === texts.length) {
      textIndex = 0;
    }
  }
}, 120);

/* =========================
   SCROLL INDICATOR
   ========================= */

const main = document.querySelector("main");
const scrollIndicators = document.querySelectorAll(".scroll-indicator");

let scrollTimeout;

main.addEventListener("scroll", () => {
  scrollIndicators.forEach((indicator) => {
    indicator.classList.add("is-hidden");
  });

  clearTimeout(scrollTimeout);

  scrollTimeout = setTimeout(() => {
    scrollIndicators.forEach((indicator) => {
      indicator.classList.remove("is-hidden");
    });
  }, 1000);
});
