document.addEventListener("DOMContentLoaded", () => {
  const cars = JSON.parse(localStorage.getItem("cars")) || [];
  const listingsContainer = document.getElementById("listingsContainer");

  // detect if we're on my-listings.html
  const isMyListingsPage = window.location.pathname.includes("my-listings.html");

  if (cars.length > 0) {
    cars.forEach(car => {
      const carCard = document.createElement("div");
      carCard.classList.add("car-card");

      carCard.innerHTML = `
        <img src="${car.image || 'assets/default-car.jpg'}" alt="${car.make} ${car.model}">
        <h3>${car.make} ${car.model}</h3>
        <p>${car.year} • ${car.location}</p>
        <p><strong>R${car.price}</strong></p>
        <div class="car-actions">
          <a href="car-details.html?id=${car.id}" class="view-btn">View</a>
          ${isMyListingsPage ? `
            <button class="edit-btn" data-id="${car.id}">Edit</button>
            <button class="delete-btn" data-id="${car.id}">Delete</button>
          ` : ""}
        </div>
      `;

      listingsContainer.appendChild(carCard);
    });
  } else {
    listingsContainer.innerHTML = `<p>No cars available.</p>`;
  }

  // Delete action (only works if delete button exists)
  listingsContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) {
      const carId = parseInt(e.target.dataset.id);
      const updatedCars = cars.filter(c => c.id !== carId);
      localStorage.setItem("cars", JSON.stringify(updatedCars));
      location.reload();
    }
  });
});
