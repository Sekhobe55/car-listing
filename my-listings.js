document.addEventListener("DOMContentLoaded", () => {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  if (!loggedInUser) {
    window.location.href = "login.html";
    return;
  }

  const cars = JSON.parse(localStorage.getItem("cars")) || [];
  const listingsContainer = document.getElementById("myListingsContainer");

  // Filter cars to only those posted by the logged-in user
  const myCars = cars.filter(car => car.ownerEmail === loggedInUser.email);

  if (myCars.length === 0) {
    listingsContainer.innerHTML = `<p>You have no listings yet.</p>`;
    return;
  }

  myCars.forEach(car => {
    const carCard = document.createElement("div");
    carCard.classList.add("car-card");

    carCard.innerHTML = `
      <img src="${car.image || 'assets/default-car.jpg'}" alt="${car.make} ${car.model}">
      <h3>${car.make} ${car.model}</h3>
      <p>${car.year} • ${car.location}</p>
      <p><strong>R${car.price}</strong></p>
      <div class="button-group">
        <a href="car-details.html?id=${car.id}" class="view-btn">View</a>
        <a href="edit-listing.html?id=${car.id}" class="edit-btn">Edit</a>
        <button class="delete-btn" data-id="${car.id}">Delete</button>
      </div>
    `;

    listingsContainer.appendChild(carCard);
  });

  // Handle delete button click
  listingsContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) {
      const carId = parseInt(e.target.getAttribute("data-id"));
      const confirmDelete = confirm("Are you sure you want to delete this listing?");
      if (confirmDelete) {
        const updatedCars = cars.filter(car => car.id !== carId);
        localStorage.setItem("cars", JSON.stringify(updatedCars));
        location.reload();
      }
    }
  });
});
