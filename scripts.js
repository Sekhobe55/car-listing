document.addEventListener("DOMContentLoaded", () => {
  // Use new car list as default
  let cars = JSON.parse(localStorage.getItem("cars"));
  if (!cars) {
    cars = [
      {
        id: 1,
        make: "Toyota",
        model: "Corolla Quest",
        year: 2021,
        price: "R 270,000",
        location: "Durban",
        description: "Toyota Corolla Quest — a dependable and fuel-efficient sedan, known for its durability and low maintenance. Ideal for everyday driving with a comfortable interior.",
        image: "assets/car2.jpg"
      },
      {
        id: 2,
        make: "Volkswagen",
        model: "Tiguan",
        year: 2023,
        price: "R 950,000",
        location: "Durban",
        description: "Volkswagen Tiguan — a reliable and stylish compact SUV with a comfortable interior, efficient performance, and modern features. Perfect for both city driving and family trips.",
        image: "assets/vw tiguan.jpg"
      },
      {
        id: 3,
        make: "BMW",
        model: "X5",
        year: 2022,
        price: "R 1,150,000",
        location: "Johannesburg",
        description: "BMW X5 — a luxury SUV with powerful performance, spacious comfort, and advanced technology.",
        image: "assets/bmw x5.jpg"
      },
      {
        id: 4,
        make: "Ford",
        model: "Ranger",
        year: 2018,
        price: "R 720,000",
        location: "Johannesburg",
        description: "Ford Ranger — a tough and reliable pickup truck built for work and adventure, with strong performance and great off-road capability.",
        image: "assets/ford ranger.jpg"
      },
      {
        id: 5,
        make: "Mercedes-Benz",
        model: "G-Wagon",
        year: 2023,
        price: "R 2,500,000",
        location: "Bloemfontein",
        description: "Mercedes G-Wagon — a rugged luxury SUV combining iconic design, powerful performance, and top-tier comfort.",
        image: "assets/mercedes g wagon.jpg"
      },
      {
        id: 6,
        make: "Dodge",
        model: "Charger",
        year: 2022,
        price: "R 1,150,000",
        location: "Pretoria",
        description: "Dodge Charger – A bold American muscle sedan delivering exhilarating performance and aggressive styling.",
        image: "assets/dodge charger.jpg"
      },
      {
        id: 7,
        make: "Volkswagen",
        model: "Polo",
        year: 1996,
        price: "R 25,000",
        location: "Johannesburg",
        description: "VW Polo (1996) — a compact and reliable classic hatchback with simple mechanics, great fuel efficiency, and easy maintenance.",
        image: "assets/polo 1993.jpg"
      },
      {
        id: 8,
        make: "Mercedes-Benz",
        model: "Sprinter",
        year: 2024,
        price: "R 1,150,000",
        location: "Pretoria",
        description: "Mercedes Sprinter (Passenger) — a comfortable and reliable people mover with spacious seating, smooth performance, and top safety features.",
        image: "assets/mercedes spinter.jpg"
      },
      {
        id: 9,
        make: "Chery",
        model: "Tiggo 7 Pro",
        year: 2023,
        price: "R 500,000",
        location: "Polokwane",
        description: "Chery Tiggo 7 Pro — a stylish and modern SUV with advanced features, spacious comfort, and efficient performance.",
        image: "assets/cherry tiggo.jpg"
      },
      {
        id: 10,
        make: "Volkswagen",
        model: "Polo Vivo Sedan",
        year: 2018,
        price: "R 380,000",
        location: "Kimberly",
        description: "VW Polo Vivo Sedan — a reliable and fuel-efficient sedan with a spacious interior, smooth ride, and low running costs.",
        image: "assets/car1.jpg"
      },
      {
        id: 11,
        make: "Toyota",
        model: "Starlet",
        year: 2021,
        price: "R 170,000",
        location: "Polokwane",
        description: "Toyota Starlet — a compact, fuel-efficient hatchback with modern features, easy handling, and Toyota’s trusted reliability.",
        image: "assets/toyota quest.jpg"
      },
      {
        id: 12,
        make: "Ford",
        model: "Ranger",
        year: 2019,
        price: "R 950,000",
        location: "Upington",
        description: "Strong bakkie with massive interior.",
        image: "assets/ford ranger.jpg"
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
