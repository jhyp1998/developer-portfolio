const options = {
  root: document.querySelector("main"),
  rootMargin: "0px",
  threshold: 0.6,
};

const navLinks = document.querySelectorAll("nav a");

const callback = (entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
      navLinks.forEach((link) => {
        const isMatch = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("active", isMatch);
      });
    }
  });
};

const observer = new IntersectionObserver(callback, options);

const sections = document.querySelectorAll("main section");

sections.forEach((section) => {
  observer.observe(section);
});
