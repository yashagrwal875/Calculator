const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const clearButton = document.getElementById("clear");
const equalButton = document.getElementById("equal");

let input = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.getAttribute("data-value");
    if (value) {
      input += value;
      display.value = input;
    }
  });
});

clearButton.addEventListener("click", () => {
  input = "";
  display.value = "";
});

equalButton.addEventListener("click", () => {
  try {
    const result = eval(input);
    display.value = result;
    input = result.toString();
  } catch (error) {
    display.value = "Error";
    input = "";
  }
});
