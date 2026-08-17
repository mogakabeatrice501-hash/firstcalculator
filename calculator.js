
function calculate(...sequence){
let total=sequence[0];

for(let i=1; i<sequence.length; i+=2){
    let operation=sequence[i];
    let nextNum=sequence[i+1];

    if(operation==="add"){
        total=total+nextNum;}
    else
    if(operation==="subtract"){
        total=total-nextNum;}
    else
    if(operation==="multiply"){
        total=total*nextNum;}
    else
    if(operation==="divide"){
        if (nextNum === 0) {
            alert("Cannot divide by zero");
            return; }
        else{
        total=total/nextNum;}}
}
return total;}

function adjustFontSize() {
    let length = displayText.length;
    
    if (length > 15) {
        display.style.fontSize = "16px";
    } else if (length > 10) {
        display.style.fontSize = "24px";
    }
}

let currentInput="";
let displayText="";

let display=document.getElementById("display");
let buttons=document.querySelectorAll(".btn");

buttons.forEach(function (button) {
    button.addEventListener ("click" , function(){
        handleButtonClick(button.id);
    });
});

function handleButtonClick(id){
    if (id === "add"){
        currentInput+= ",add,";
        displayText+= "+" ;
    }
    else if (id === "subtract"){
        currentInput += ",subtract,";
        displayText += "-";
    }
    else if (id === "multiply"){
        if (currentInput === "" || currentInput.endsWith(",")) {
        return; }
        currentInput += ",multiply,";
        displayText += "x";
    }
    else if (id === "divide"){
        currentInput += ",divide,";
        displayText += "/";
    }
    else if (id === "erase") {
        if (currentInput.endsWith(",")) {   // last thing typed was an operator 
            let currentTokens = currentInput.split(",").filter(Boolean);
            currentTokens.pop();
            currentInput = currentTokens.length ? "," + currentTokens.join(",") + "," : "";
        } 
        else {
            currentInput = currentInput.slice(0, -1); }
            displayText = displayText.slice(0, -1);
        }

    else if (id === "clear"){
        currentInput = " ";
        displayText = "0";
    }
    else if (id === "decimal") {
    let lastCommaIndex = currentInput.lastIndexOf(","); // seraches string for the last occurence of a comma
    //here we get the last number being typed
    let currentNumber = currentInput.slice(lastCommaIndex + 1);

    if (currentNumber.includes(".")) {
        return; // already has a decimal point, ignore this click
    }
    if (currentNumber === "") {
        currentInput += "0.";
        displayText += "0.";
    } else {
        currentInput += ".";
        displayText += ".";
    }
    }

    else if (id === "equals"){
        let tokens = currentInput.split(",").filter(Boolean).map(function(part){
            let ops =["add" , "subtract" , "multiply" , "divide"];
            return ops.includes(part)? part : Number(part);
        });

        let result =calculate(...tokens);
        currentInput = result.toString();
        displayText = result.toString(); 
    }
    else { // for the buttons that arent the operators like the digits
        let digit = id.replace("btnno", "");
        currentInput += digit;
        displayText += digit;
    }

    display.value = displayText || "0";
    adjustFontSize();
    
}