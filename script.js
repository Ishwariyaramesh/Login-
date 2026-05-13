function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const error = document.getElementById("error");

  // Get stored data (from signup)
  const storedEmail = localStorage.getItem("userEmail");
  const storedPassword = localStorage.getItem("userPassword");
  const storedName = localStorage.getItem("userName");

  // Check login
  if (email === storedEmail && password === storedPassword) {

    // ⭐ THIS IS THE IMPORTANT LINE
    localStorage.setItem("loggedInUser", storedName);

    // Go to dashboard
    window.location.href = "dashboard.html";

  } else {
    error.innerText = "Invalid credentials";
  }
}
window.onload = function () {
  const name = localStorage.getItem("loggedInUser");

  if (name) {
    document.getElementById("welcome").innerText = "Welcome, " + name + " 👋";
  }
};
function logout() {
  localStorage.removeItem("loggedInUser"); // optional
  window.location.href = "index.html";
}