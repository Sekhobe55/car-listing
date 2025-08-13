document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");

  if (!loginForm) return; // only run on login page

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = loginForm.email.value.trim();
    const password = loginForm.password.value;

    // Dummy user data for testing
    const dummyUsers = [
      { email: "user@example.com", password: "password123", name: "Skay55", id: "user123" },
      { email: "admin@example.com", password: "adminpass", name: "Admin", id: "admin001" }
    ];

    const user = dummyUsers.find(u => u.email === email && u.password === password);

    if (user) {
      // Save logged in user info
      localStorage.setItem("loggedInUser", JSON.stringify(user));
      alert(`Welcome back, ${user.name}!`);
      window.location.href = "index.html";  // redirect after login
    } else {
      alert("Invalid email or password. Please try again.");
    }
  });
});
