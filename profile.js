const user = JSON.parse(
  localStorage.getItem("user")
);

if (!user) {
  window.location.href =
    "login.html";
}

document.querySelector(
  "#username"
).textContent = user.name;

document.querySelector(
  "#email"
).textContent = user.email;

document.querySelector(
  "#backBtn"
).addEventListener(
  "click",
  () => {
    window.location.href =
      "index.html";
  }
);