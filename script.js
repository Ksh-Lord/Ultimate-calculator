const expression = document.getElementById("expression");
const result = document.getElementById("result");
const historyList = document.getElementById("historyList");

let angleMode = "DEG";
let lastAnswer = 0;

// Custom mathematical functions
function getScope() {
    const factor = angleMode === "DEG"
        ? Math.PI / 180
        : 1;

    return {
        pi: Math.PI,
        e: Math.E,
        Ans: lastAnswer,

        sin: x => Math.sin(x * factor),
        cos: x => Math.cos(x * factor),
        tan: x => Math.tan(x * factor),

        asin: x => angleMode === "DEG"
            ? Math.asin(x) * 180 / Math.PI
            : Math.asin(x),

        acos: x => angleMode === "DEG"
            ? Math.acos(x) * 180 / Math.PI
            : Math.acos(x),

        atan: x => angleMode === "DEG"
            ? Math.atan(x) * 180 / Math.PI
            : Math.atan(x)
    };
}

// Calculate expression
function calculate() {
    try {
        const input = expression.value.trim();

        if (!input) return;

        const answer = math.evaluate(input, getScope());

        if (typeof answer !== "number" ||
            !Number.isFinite(answer)) {
            throw new Error("Invalid result");
        }

        lastAnswer = answer;
        result.textContent = math.format(answer, {
            precision: 12
        });

        const item = document.createElement("li");
        item.textContent = input + "=" + result.textContent;

        historyList.prepend(item);

    } catch (error) {
        result.textContent = "Invalid expression";
    }
}

// Add buttons to display
document.querySelectorAll("[data-value]").forEach(button => {
    button.addEventListener("click", () => {
        expression.value += button.dataset.value;
        expression.focus();
    });
});

// Calculate button
document.getElementById("calculate")
    .addEventListener("click", calculate);

// Clear all
document.getElementById("clear")
    .addEventListener("click", () => {
        expression.value = "";
        result.textContent = "0";
        expression.focus();
    });

// Delete last character
document.getElementById("backspace")
    .addEventListener("click", () => {
        expression.value = expression.value.slice(0, -1);
        expression.focus();
    });

// Change DEG / RAD
document.getElementById("angleMode")
    .addEventListener("click", event => {
        angleMode = angleMode === "DEG" ? "RAD" : "DEG";
        event.target.textContent = angleMode;
    });

// Clear history
document.getElementById("clearHistory")
    .addEventListener("click", () => {
        historyList.replaceChildren();
    });

// Keyboard support
expression.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        calculate();
    }

    if (event.key === "Escape") {
        expression.value = "";
        result.textContent = "0";
    }
});    