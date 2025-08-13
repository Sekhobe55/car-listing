document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("editListingForm");

  // Get car ID from URL
  const params = new URLSearchParams(window.location.search);
  const carId = parseInt(params.get("id"));

  let cars = JSON.parse(localStorage.getItem("cars")) || [];
  let car = cars.find(c => c.id === carId);

  if (!car) {
    alert("Car not found");
    window.location.href = "my-listings.html";
    return;
  }

  // Pre-fill form fields
  form.make.value = car.make;
  form.model.value = car.model;
  form.year.value = car.year;
  form.price.value = car.price;
  form.location.value = car.location;
  form.imageUrl.value = car.image;
  form.description.value = car.description;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Update car object
    car.make = form.make.value;
    car.model = form.model.value;
    car.year = form.year.value;
    car.price = form.price.value;
    car.location = form.location.value;
    car.image = form.imageUrl.value;
    car.description = form.description.value;

    // Save back to localStorage
    localStorage.setItem("cars", JSON.stringify(cars));

    alert("Listing updated successfully!");
    window.location.href = "my-listings.html";
  });
});
