document.addEventListener("DOMContentLoaded", () => {
  const featuredContainer = document.getElementById("featuredCarsContainer");
  const cars = JSON.parse(localStorage.getItem("cars")) || [];

  // helper: turn messy price into formatted ZAR string or fallback
  function formatPrice(raw) {
    if (raw === undefined || raw === null || raw === "") return "Price on request";

    const s = String(raw).trim();

    // Remove all characters except digits and dot (keeps decimals)
    const cleaned = s.replace(/[^\d.]/g, "");

    if (cleaned === "") {
      // no digits at all — show original string (e.g. "Contact")
      return s;
    }

    const num = parseFloat(cleaned);
    if (isNaN(num)) return s;

    // Format as ZAR without cents (e.g. "R 350,000")
    return num.toLocaleString("en-ZA", { style: "currency", currency: "ZAR", minimumFractionDigits: 0 });
  }

  // Populate featured cars (first 6)
  const featuredCars = cars.slice(0, 6);

  if (featuredCars.length > 0) {
    featuredContainer.innerHTML = ""; // clear
    featuredCars.forEach(car => {
      const carCard = document.createElement("div");
      carCard.classList.add("featured-car-card");
      carCard.innerHTML = `
        <img src="${car.image || 'assets/default-car.jpg'}" alt="${car.make || ''} ${car.model || ''}">
        <h3>${car.make || ""} ${car.model || ""}</h3>
        <p>${car.year || ""} • ${car.location || ""}</p>
        <p><strong>${formatPrice(car.price)}</strong></p>
        <a href="car-details.html?id=${car.id}">View Details</a>
      `;
      featuredContainer.appendChild(carCard);
    });
  } else {
    featuredContainer.innerHTML = `<p>No featured cars available yet.</p>`;
  }

  // Quick search
  const quickSearchForm = document.getElementById("quickSearchForm");
  if (quickSearchForm) {
    quickSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const query = document.getElementById("quickSearchInput").value.trim();
      if (query) {
        localStorage.setItem("searchQuery", query);
        window.location.href = "listings.html";
      }
    });
  }
});
