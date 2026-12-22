const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultBox = document.getElementById("result");

function showResult(message, isError = false) {
  resultBox.textContent = message;
  resultBox.classList.toggle("error", isError);
}

function calculate(operation) {
  const num1 = parseFloat(num1Input.value);
  const num2 = parseFloat(num2Input.value);

  if (Number.isNaN(num1) || Number.isNaN(num2)) {
    showResult("Please enter valid numbers in both boxes.", true);
    return;
  }

  let output;
  let symbol;

  switch (operation) {
    case "add":
      output = num1 + num2;
      symbol = "+";
      break;
    case "subtract":
      output = num1 - num2;
      symbol = "−";
      break;
    case "multiply":
      output = num1 * num2;
      symbol = "×";
      break;
    case "divide":
      if (num2 === 0) {
        showResult("Error: Cannot divide by zero.", true);
        return;
      }
      output = num1 / num2;
      symbol = "÷";
      break;
    default:
      return;
  }

  const formattedOutput = Number(output.toPrecision(10));
  showResult(`Result: ${num1} ${symbol} ${num2} = ${formattedOutput}`);
}

function clearCalculator() {
  num1Input.value = "";
  num2Input.value = "";
  showResult("Result: —");
  num1Input.focus();
}

document.getElementById("addBtn").addEventListener("click", () => calculate("add"));
document.getElementById("subBtn").addEventListener("click", () => calculate("subtract"));
document.getElementById("mulBtn").addEventListener("click", () => calculate("multiply"));
document.getElementById("divBtn").addEventListener("click", () => calculate("divide"));
document.getElementById("clearBtn").addEventListener("click", clearCalculator);