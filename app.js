
//events and DOM Manipulation
let count = 0;
let num = document.getElementById("num");
function plus(){
    num.textContent = count++;
}
function minus(){
    num.textContent = count--;
}

function reset(){
    count = 0;
    num.textContent = count;
}

function greetUser(){
    let name = prompt("Enter your name");
    alert("Hello👋, " + name + " ! 😍");
}