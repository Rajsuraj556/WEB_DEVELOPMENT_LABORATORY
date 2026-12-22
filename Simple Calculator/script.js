
// Addition Function
function addition() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    document.getElementById("result").innerHTML =
        "Result: " + (a + b);
}

// Subtraction Function
function subtraction() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    document.getElementById("result").innerHTML =
        "Result: " + (a - b);
}

// Multiplication Function
function multiplication() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    document.getElementById("result").innerHTML =
        "Result: " + (a * b);
}

// Division Function
function division() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    if (b == 0) {
        document.getElementById("result").innerHTML =
            "Cannot divide by zero!";
    }
    else {
        document.getElementById("result").innerHTML =
            "Result: " + (a / b);
    }
}

// Button Click Events
document.getElementById("add").addEventListener("click", addition);

document.getElementById("sub").addEventListener("click", subtraction);

document.getElementById("mul").addEventListener("click", multiplication);

document.getElementById("div").addEventListener("click", division);
