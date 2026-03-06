document.getElementById("signupForm")?.addEventListener("submit", (e) => {
  e.preventDefault();

  const user = {
    email: email.value,
    password: password.value,
  };

  localStorage.setItem("user", JSON.stringify(user));
  alert("Signup successful");
  window.location.href = "login.html";
});

document.getElementById("loginForm")?.addEventListener("submit", (e) => {
  e.preventDefault();

  const savedUser = JSON.parse(localStorage.getItem("user"));

  if (
    savedUser &&
    savedUser.email === email.value &&
    savedUser.password === password.value
  ) {
    localStorage.setItem("isLoggedIn", "true");
    window.location.href = "index.html";
  } else {
    alert("Invalid credentials");
  }
});
