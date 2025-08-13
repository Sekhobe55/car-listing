document.addEventListener("DOMContentLoaded", () => {
  // Get cars from localStorage or default list
  let cars = JSON.parse(localStorage.getItem("cars"));
  if (!cars) {
    cars = [
      {
        id: 1,
        make: "Toyota",
        model: "Hilux",
        year: 2021,
        price: "R450,000",
        location: "Cape Town",
        image: "assets/car1.jpg",
        description: "Strong pickup truck, perfect for off-road."
      },
      {
        id: 2,
        make: "VW",
        model: "Golf GTI",
        year: 2019,
        price: "R380,000",
        location: "Johannesburg",
        image: "assets/car2.jpg",
        description: "Sporty hatchback with excellent handling."
      },
      {
        id: 3,
        make: "Ford",
        model: "Ranger",
        year: 2020,
        price: "R500,000",
        location: "Durban",
        image: "assets/placeholder.jpg",
        description: "Reliable and powerful pickup."
      }
    ];
    localStorage.setItem("cars", JSON.stringify(cars));
  }

  const listingsContainer = document.getElementById("listings");
  const searchInput = document.getElementById("searchInput");

  function renderListings(carsToRender) {
    listingsContainer.innerHTML = "";
    if (carsToRender.length === 0) {
      listingsContainer.innerHTML = "<p>No cars found.</p>";
      return;
    }
    carsToRender.forEach(car => {
      const card = document.createElement("div");
      card.className = "car-card";
      card.innerHTML = `
        <img src="${car.image}" alt="${car.make} ${car.model} ${car.year}" />
        <h3>${car.make} ${car.model}</h3>
        <p>Year: ${car.year}</p>
        <p>Price: ${car.price}</p>
        <p>Location: ${car.location}</p>
        <a href="car-details.html?id=${car.id}" class="btn-details">View Details</a>

      `;
      listingsContainer.appendChild(card);
    });
  }

  searchInput.addEventListener("input", () => {
    const term = searchInput.value.toLowerCase();
    const filtered = cars.filter(car =>
      car.make.toLowerCase().includes(term) ||
      car.model.toLowerCase().includes(term) ||
      car.year.toString().includes(term)
    );
    renderListings(filtered);
  });

  window.viewDetails = function (id) {
    const car = cars.find(c => c.id === id);
    if (!car) return alert("Car not found!");
    alert(
      `${car.make} ${car.model} (${car.year})\nPrice: ${car.price}\nLocation: ${car.location}\n\n${car.description}`
    );
  };

  renderListings(cars);
});
