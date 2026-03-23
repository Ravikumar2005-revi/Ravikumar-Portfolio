document.addEventListener("DOMContentLoaded", () => {
  const animated = document.querySelectorAll(".animate");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2,
  });

  animated.forEach((el) => observer.observe(el));

  const navLinks = document.querySelectorAll("nav .menu a");
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      navLinks.forEach((s) => s.classList.remove("active"));
      e.currentTarget.classList.add("active");
      const menu = document.getElementById("mainMenu");
      if (menu.classList.contains("open")) {
        menu.classList.remove("open");
      }
    });
  });

  const navToggle = document.getElementById("navToggle");
  const mainMenu = document.getElementById("mainMenu");
  navToggle?.addEventListener("click", () => {
    mainMenu?.classList.toggle("open");
  });

  const themeToggle = document.getElementById("themeToggle");
  const body = document.body;
  const savedTheme = localStorage.getItem("portfolioTheme") || "light";

  const setTheme = (theme) => {
    if (theme === "dark") {
      body.classList.add("dark");
      body.classList.add("glow");
      themeToggle.textContent = "☀️";
    } else {
      body.classList.remove("dark");
      body.classList.remove("glow");
      themeToggle.textContent = "🌙";
    }
    localStorage.setItem("portfolioTheme", theme);
  };

  setTheme(savedTheme);

  const themeStatus = document.getElementById("themeStatus");

  const updateAria = (theme) => {
    if (themeStatus) {
      themeStatus.textContent = `Theme changed to ${theme} mode`;
    }
  };

  themeToggle?.addEventListener("click", () => {
    const nextTheme = body.classList.contains("dark") ? "light" : "dark";
    setTheme(nextTheme);
    updateAria(nextTheme);
  });

  setTheme(savedTheme);
  updateAria(savedTheme);

  document.documentElement.style.scrollBehavior = "smooth";
});

const scrollToTopBtn = document.getElementById("scrollToTop");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollToTopBtn.classList.add("visible");
  } else {
    scrollToTopBtn.classList.remove("visible");
  }
});
scrollToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});