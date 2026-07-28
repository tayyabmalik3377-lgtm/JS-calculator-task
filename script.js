// 

const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
const equals = document.getElementById("equals")
const clear = document.getElementById("clear")


let currentInput = "";


// Handle numbers & operators click
// event handler

buttons.forEach(button=> {
    button.addEventListener("click", ()=>{
        const value = button.innerText;
        if(value === "=" || value === "C") return;
        // currentInput = currentInput + value
        // currentInput = 0 + 1 = 1
        // cuurentInput = 1 + 10 = 11
        // ............
        currentInput += value;
        display.value = currentInput;
    })
})

// handle equaL
equals.addEventListener("click", ()=>{
    try{
        currentInput = eval(currentInput.toString())
        display.value = currentInput;
    }catch(error){
        display.value = "Error"
        currentInput = ""
    }
})

// Handle clear(c)
clear.addEventListener("click", ()=>{
    currentInput = "";
    display.value = ""
})