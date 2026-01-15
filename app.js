
//events and DOM Manipulation
let count = 0;
let num = document.getElementById("num");
let sound = new Audio("click.mp3");
let buttons = document.querySelectorAll("img");

for(i=0; i<buttons.length; i++){
    buttons[i].addEventListener("click", function(){
        sound.currentTime = 0;
        sound.play();
    });
}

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