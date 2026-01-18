const display = document.getElementById('display');
document.addEventListener('keydown', function (e) {
    const key = e.key;


    if (!isNaN(key)) {
        appendToDisplay(key);
    }

    else if (['+', '-', '*', '/', '.'].includes(key)) {
        appendToDisplay(key);
    }

    
    else if (key === 'Enter') {
        e.preventDefault(); 
        calculate();
    }

    else if (key === 'Backspace') {
        if (display.value === "Error") return;
        display.value = display.value.slice(0, -1);
    }

    else if (key === 'Escape') {
        clearDisplay();
    }
});

function appendToDisplay(input) {
    if (display.value === "Error") return; 
    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    if (display.value === "Error") return;

    try {
        display.value = eval(display.value);
    } catch (e) {
        display.value = "Error";
    }
}
