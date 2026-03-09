const dropdown = document.querySelector("#dropdown");
const options = document.querySelector("#options");
const label = document.querySelector(".dropdown__label");

function toggleDropdown() {
  label.textContent = "Menu Label";
  options.classList.toggle("open");
  dropdown.classList.toggle("active");
}

function chooseLabel(event) {
  event.stopPropagation();

  if (event.target.id.includes("label")) {
    options.classList.remove("open");
    dropdown.classList.remove("active");
    label.textContent = event.target.textContent;
  }
}

dropdown.addEventListener("click", toggleDropdown);
options.addEventListener("click", chooseLabel);

document.addEventListener("click", (event) => {
  if (event.target !== dropdown) {
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" || event.key === "Tab") {
    options.classList.remove("open");
    dropdown.classList.remove("active");
  }
});
