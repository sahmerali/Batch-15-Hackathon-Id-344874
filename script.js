function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const message = document.getElementById("message");

  if (username === "admin" && password === "smit") {
    document.getElementById("login-container").classList.add("hidden");
    document.getElementById("hello-container").classList.remove("hidden");
  } else {
    message.textContent = "Invalid User ID or Password.";
    message.className = "message error";
  }
}

function logout() {
  document.getElementById("hello-container").classList.add("hidden");
  document.getElementById("login-container").classList.remove("hidden");
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
  document.getElementById("message").textContent = "";
}
