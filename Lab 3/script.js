// =======================
// DOM SELECTION
// =======================

const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

// =======================
// LOGIC FUNCTIONS
// =======================

function appendValue(value) {
    if (display.textContent === "0") {
        display.textContent = value;
    } else {
        display.textContent += value;
    }
}

function clearDisplay() {
    display.textContent = "0";
}

function calculateResult() {
    try {
        let expression = display.textContent
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/−/g, "-")
            .replace(/(\d+)%/g, "($1/100)");

        display.textContent = eval(expression);
    } catch {
        display.textContent = "Error";
    }
}

// =======================
// EVENTS (addEventListener)
// =======================

buttons.forEach(function(button) {
    button.addEventListener("click", function(e) {

        const value = e.target.textContent;

        if (value === "AC") {
            clearDisplay();
        }
        else if (value === "=") {
            calculateResult();
        }
        else {
            appendValue(value);
        }

    });
});