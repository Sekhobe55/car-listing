document.addEventListener("DOMContentLoaded", () => {
  const detailsContainer = document.getElementById("car-details");

  // Get the car ID from URL query parameter
  const params = new URLSearchParams(window.location.search);
  const carId = parseInt(params.get("id"));

  if (!carId) {
    detailsContainer.innerHTML = "<p>No car selected.</p>";
    return;
  }

  // Get cars from localStorage
  const cars = JSON.parse(localStorage.getItem("cars")) || [];
  const car = cars.find(c => c.id === carId);

  if (!car) {
    detailsContainer.innerHTML = "<p>Car not found.</p>";
    return;
  }

  // Format price as South African Rand
  function formatPrice(raw) {
    if (!raw) return "Price on request";
    const s = String(raw).trim();
    const cleaned = s.replace(/[^\d.]/g, "");
    if (cleaned === "") return s;
    const num = parseFloat(cleaned);
    if (isNaN(num)) return s;
    return num.toLocaleString("en-ZA", {
      style: "currency",
      currency: "ZAR",
      minimumFractionDigits: 0,
    });
  }

  // Display car details + Contact Seller button + popup container
  detailsContainer.innerHTML = `
    <h2>${car.make} ${car.model} (${car.year})</h2>
    <img src="${car.image}" alt="${car.make} ${car.model}" />
    <p><strong>Price:</strong> ${formatPrice(car.price)}</p>
    <p><strong>Location:</strong> ${car.location}</p>
    <p><strong>Description:</strong><br />${car.description}</p>
    <button id="contactSellerBtn">Contact Seller</button>
    <button onclick="window.history.back()">Back to Listings</button>

    <div id="contactPopup">
      <div>
        <h3>Contact Seller</h3>
        <form id="contactForm">
          <label for="name">Your Name:</label>
          <input type="text" id="name" name="name" required />
          <label for="email">Your Email:</label>
          <input type="email" id="email" name="email" required />
          <label for="message">Message:</label>
          <textarea id="message" name="message" rows="4" required></textarea>
          <button type="submit">Send</button>
          <button type="button" id="closePopup">Cancel</button>
        </form>
      </div>
    </div>
  `;

  // Popup show/hide
  const contactBtn = document.getElementById("contactSellerBtn");
  const popup = document.getElementById("contactPopup");
  const closeBtn = document.getElementById("closePopup");
  const contactForm = document.getElementById("contactForm");

  contactBtn.addEventListener("click", () => {
    popup.classList.add("active");
  });

  closeBtn.addEventListener("click", () => {
    popup.classList.remove("active");
  });

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Message sent! (This is just a demo.)");
    contactForm.reset();
    popup.classList.remove("active");
  });
});
