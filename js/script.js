const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle?.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

mainNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    if (menuToggle) menuToggle.textContent = "☰";
  });
});

// Temporary sample directory. We'll replace these with your college's real locations.
const locations = [
  { name: "Central Library", type: "Study space", detail: "Building and floor details will be added next." },
  { name: "Computer Lab", type: "Laboratory", detail: "Building and floor details will be added next." },
  { name: "Administration Office", type: "Office", detail: "Building and floor details will be added next." },
  { name: "Room 204", type: "Classroom", detail: "Building and floor details will be added next." },
  { name: "Physics Laboratory", type: "Laboratory", detail: "Building and floor details will be added next." }
];

const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#campus-search");
const searchResults = document.querySelector("#search-results");

function searchLocations(query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    searchResults.textContent = "Type a room, building or facility to get started.";
    return;
  }

  const matches = locations.filter((place) =>
    `${place.name} ${place.type}`.toLowerCase().includes(normalized)
  );

  if (!matches.length) {
    searchResults.textContent = `No sample locations found for “${query}”. We'll add your college directory soon.`;
    return;
  }

  searchResults.innerHTML = matches
    .map((place) => `<div class="result-item"><strong>${place.name}</strong> · ${place.type}<br><small>${place.detail}</small></div>`)
    .join("");
}

searchForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  searchLocations(searchInput.value);
});

document.querySelectorAll("[data-search]").forEach((button) => {
  button.addEventListener("click", () => {
    searchInput.value = button.dataset.search;
    searchLocations(button.dataset.search);
    searchInput.focus();
  });
});

// Gentle reveal on scroll. Content remains visible if reduced motion is enabled.
const revealTargets = document.querySelectorAll(".section-heading, .place-card, .map-copy, .map-preview, .directory-top, .search-box, .about-strip");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  revealTargets.forEach((element) => {
    element.classList.add("reveal");
  });

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((element) => observer.observe(element));
}
