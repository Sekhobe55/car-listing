document.addEventListener("DOMContentLoaded", () => {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const navList = document.querySelector(".nav-list");

  if (!navList) return;

  if (loggedInUser) {
    const loginLi = navList.querySelector('a[href="login.html"]').parentElement;
    loginLi.innerHTML = `
      <span style="color: white; font-weight: 600; margin-right: 10px;">Welcome, ${loggedInUser.name}</span>
      <a href="#" id="logoutBtn" style="color:#ff6666; cursor:pointer; font-weight: 600;">Logout</a>
    `;

    document.getElementById("logoutBtn").addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.removeItem("loggedInUser");
      window.location.reload();
    });
  }
});
