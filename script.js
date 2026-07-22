const display = document.getElementById("display");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    const btn = document.getElementById("themeBtn");

    if (document.body.classList.contains("dark-mode")) {
        btn.innerHTML = "☀️ Light Mode";
    } else {
        btn.innerHTML = "🌙 Dark Mode";
    }
}

    document.addEventListener("keydown", function(event) {

    const key = event.key;

    if (!isNaN(key) || ["+", "-", "*", "/", "."].includes(key)) {
        appendValue(key);
    }

    if (key === "Enter") {
        event.preventDefault();
        calculate();
    }

    if (key === "Backspace") {
        event.preventDefault();
        deleteLast();
    }

    if (key === "Delete") {
        clearDisplay();
    }

});
function changeMode() {
    const mode = document.getElementById("mode").value;
    const programmerButtons = document.getElementById("programmerButtons");

    if (mode === "programmer") {
        programmerButtons.style.display = "block";
    } else {
        programmerButtons.style.display = "none";
    }
}
function convertToBinary() {
    if (display.value !== "") {
        display.value = parseInt(display.value).toString(2);
    }
}

function convertToDecimal() {
    if (display.value !== "") {
        display.value = parseInt(display.value, 2);
    }
}

function convertToHex() {
    if (display.value !== "") {
        display.value = parseInt(display.value).toString(16).toUpperCase();
    }
}