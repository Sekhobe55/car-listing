document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("addListingForm");

  // Get logged-in user from localStorage
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  // If no user logged in, redirect to login page
  if (!loggedInUser) {
    alert("You must be logged in to add a listing.");
    window.location.href = "login.html";
    return;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const make = document.getElementById("make").value;
    const model = document.getElementById("model").value;
    const year = document.getElementById("year").value;
    const price = document.getElementById("price").value;
    const location = document.getElementById("location").value;
    const imageUrl = document.getElementById("imageUrl").value;
    const description = document.getElementById("description").value;

    const cars = JSON.parse(localStorage.getItem("cars")) || [];

    const newCar = {
      id: Date.now(),
      make,
      model,
      year,
      price,
      location,
      image: imageUrl || "assets/default-car.jpg",
      description,
      ownerEmail: loggedInUser.email // save the logged-in user's email
    };

    cars.push(newCar);
    localStorage.setItem("cars", JSON.stringify(cars));

    alert("Car listing added successfully!");
    form.reset();
    window.location.href = "listings.html"; // Redirect to all listings
  });
});
