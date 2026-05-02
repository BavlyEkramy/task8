// ============================
// DOM & Events Practice - index.js
// ============================

// 1. GET ELEMENTS
const mainTitle     = document.getElementById("main-title");
const nameInput     = document.getElementById("name-input");
const changeTitleBtn = document.getElementById("change-title-btn");
const colorBtns     = document.querySelectorAll(".color-btn");
const minusBtn      = document.getElementById("minus-btn");
const plusBtn       = document.getElementById("plus-btn");
const counterDisplay = document.getElementById("counter-display");
const toggleBtn     = document.getElementById("toggle-btn");
const box           = document.getElementById("box");

// ============================
// 2. CHANGE TITLE (click event + innerText)
// ============================
changeTitleBtn.addEventListener("click", function () {
  const name = nameInput.value;
  if (name !== "") {
    mainTitle.innerText = "Hello, " + name + "!";
  }
});

// ============================
// 3. CHANGE BACKGROUND COLOR (querySelectorAll + loop + dataset)
// ============================
colorBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const color = btn.dataset.color;        // قراءة data-color من الـ HTML
    document.body.style.backgroundColor = color;
    btn.style.backgroundColor = color;
  });
});

// ============================
// 4. COUNTER (click + variable)
// ============================
let count = 0;

plusBtn.addEventListener("click", function () {
  count = count + 1;
  counterDisplay.innerText = count;
});

minusBtn.addEventListener("click", function () {
  count = count - 1;
  counterDisplay.innerText = count;
});

// ============================
// 5. TOGGLE BOX (classList.toggle)
// ============================
toggleBtn.addEventListener("click", function () {
  box.classList.toggle("hidden");

  if (box.classList.contains("hidden")) {
    toggleBtn.innerText = "Show Box";
  } else {
    toggleBtn.innerText = "Hide Box";
  }
});

// ============================
// 6. KEYDOWN - Press Enter to change title
// ============================
nameInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    changeTitleBtn.click();
  }
});
