document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.querySelector(".toggle");

  function updateButton() {
    if (document.body.classList.contains("dark")) {
      toggle.textContent = "Light Mode";
    } else {
      toggle.textContent = "Dark Mode";
    }
  }

  if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark");
  }

  updateButton();

  toggle.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      localStorage.setItem("darkMode", "enabled");
    } else {
      localStorage.setItem("darkMode", "disabled");
    }

    updateButton();
  });
});
