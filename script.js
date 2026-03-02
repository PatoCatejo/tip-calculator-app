// element selectors

const billInput = document.getElementById("bill-input");
const peopleInput = document.getElementById("people-input");
const customTip = document.getElementById("custom-tip");
const tipButtons = document.querySelectorAll(".tip-btn");

// output selectors

const tipAmountDisplay = document.getElementById("tip-amount");
const totalAmountDisplay = document.getElementById("total-amount");
const resetBtn = document.getElementById("reset-btn");
const errorMsg = document.getElementById("error-msg");

// state variables

let billValue = 0.0;
let tipValue = 0.15; // default tip percentage
let peopleValue = 1;

// --------------------- //

function calculateTip() {
  if (peopleValue >= 1) {
    errorMsg.style.display = "none";
    peopleInput.style.border = "2px solid transparent";

    let tipAmount = (billValue * tipValue) / peopleValue;
    let total = (billValue + billValue * tipValue) / peopleValue;

    tipAmountDisplay.innerText = tipAmount.toFixed(2);
    totalAmountDisplay.innerText = total.toFixed(2);

    resetBtn.disabled = false;
  } else {
    if (peopleInput.value !== "") {
      errorMsg.style.display = "block";
      peopleInput.style.border = "2px solid #d18c7a";
    }
    tipAmountDisplay.innerText = "0.00";
    totalAmountDisplay.innerText = "0.00";
  }
}

billInput.addEventListener("input", () => {
  billValue = parseFloat(billInput.value);
  if (isNaN(billValue)) billValue = 0;
  calculateTip();
});

peopleInput.addEventListener("input", () => {
  peopleValue = parseInt(peopleInput.value);
  if (isNaN(peopleValue)) peopleValue = 0;
  calculateTip();
});

customTip.addEventListener("input", () => {
  tipValue = parseFloat(customTip.value) / 100;
  if (isNaN(tipValue)) tipValue = 0;

  tipButtons.forEach((btn) => btn.classList.remove("active"));
  calculateTip();
});

if (isNaN(tipValue)) tipValue = 0;
calculateTip();

tipButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    tipButtons.forEach((b) => b.classList.remove("active"));
    e.target.classList.add("active");
    customTip.value = "";

    tipValue = parseFloat(e.target.dataset.percentage) / 100;
    calculateTip();
  });
});

resetBtn.addEventListener("click", () => {
  //   e.preventDefault();

  billValue = 0.0;
  tipValue = 0.0;
  peopleValue = 0;

  billInput.value = "";
  customTip.value = "";
  peopleInput.value = "";

  tipAmountDisplay.innerText = "0.00";
  totalAmountDisplay.innerText = "0.00";

  resetBtn.disabled = true;
  errorMsg.style.display = "none";
  peopleInput.style.border = "2px solid transparent";

  tipButtons.forEach((btn) => btn.classList.remove("active"));
});
