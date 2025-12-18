const num = document.querySelectorAll(".num");
const sign = document.querySelectorAll(".sign");
const output = document.querySelector(".output");
const equal = document.querySelector(".equal");
const clear = document.querySelector(".clear");

let numStr = "";
let signVal = "";
let firstNum;
let secondNum;

num.forEach((num) => {
    num.addEventListener("click", () => {
        numStr += num.innerText;
        firstNum = Number(numStr);

        // To show values in textbox
        output.innerText = firstNum;
        output.value = firstNum;

        if (!isNaN(firstNum) && !isNaN(secondNum) && signVal !== "") {
            Operations(firstNum, secondNum, signVal);
        }
    })
})

sign.forEach((sign) => {
    sign.addEventListener("click", () => {
        signVal = sign.innerText;
        secondNum = firstNum;
        numStr = "";

        // To show values in textbox
        output.innerText = signVal;
        output.value = signVal;
    })
})

const Operations = () => {
    if (signVal === "+") {
        firstNum = firstNum + secondNum;
    } else if (signVal === "-") {
        firstNum = secondNum - firstNum;
    } else if (signVal === "*") {
        firstNum = firstNum * secondNum;
    } else {
        firstNum = secondNum / firstNum;
    }
}

equal.addEventListener("click", () => {
    signVal = "";

    output.innerText = firstNum;
    output.value = firstNum;
})

clear.addEventListener("click", () => {
    firstNum = undefined;
    secondNum = undefined;

    numStr = "";
    signVal = "";

    output.value = "";
})