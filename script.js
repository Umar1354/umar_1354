// CHEVROLET SHOWROOM — script.js
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const toTop = document.getElementById("toTop");
  const filters = document.querySelectorAll(".filter");
  const carCards = document.querySelectorAll(".car-card");
  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();

  // Mobile navigation
  menuToggle.addEventListener("click", () => {
    const opened = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(opened));
    menuToggle.setAttribute("aria-label", opened ? "Menyuni yopish" : "Menyuni ochish");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Filter vehicle cards by category
  filters.forEach((filterButton) => {
    filterButton.addEventListener("click", () => {
      const selectedCategory = filterButton.dataset.filter;

      filters.forEach((button) => button.classList.remove("active"));
      filterButton.classList.add("active");

      carCards.forEach((card) => {
        const matches = selectedCategory === "all" ||
          card.dataset.category === selectedCategory;
        card.classList.toggle("hidden", !matches);
      });
    });
  });

  // Show the back-to-top control after scrolling
  const updateToTopVisibility = () => {
    toTop.classList.toggle("visible", window.scrollY > 350);
  };
  window.addEventListener("scroll", updateToTopVisibility, { passive: true });
  updateToTopVisibility();

  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Demo form behavior. Connect a backend to actually receive enquiries.
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    formMessage.textContent = "Rahmat! So‘rovingiz demo rejimida qabul qilindi.";
    formMessage.style.color = "#f4c400";
    contactForm.reset();
  });
});