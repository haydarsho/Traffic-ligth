let red = document.querySelector(".red")
let yellow = document.querySelector(".yellow")
let green = document.querySelector(".green")
let h1Red = document.querySelector(".h1Red")
let h1Yellow = document.querySelector(".h1Yellow")
let h1Green = document.querySelector(".h1Green")


let counter = 23;
let contRed = 10;
let contYellow = 3;
let contGreen = 10;

setInterval(()=>{

counter--;
if(counter > 13){
    red.style.background = "red";
   contRed--;
   h1Red.innerHTML = contRed;
}

if(counter < 13){
   h1Red.innerHTML=""
   contYellow--;
   h1Yellow.innerHTML = contYellow;
     red.style.background = "grey";
    yellow.style.background ="yellow"
}

if(counter < 10){
  h1Yellow.innerHTML = "";
  contGreen--;
  h1Green.innerHTML = contGreen
  red.style.background = "grey";
    yellow.style.background ="grey";
    green.style.background ="green";

}


if(counter == 0){

counter = 23
green.style.background = "grey";
h1Green.innerHTML=""
contRed=10;
contYellow=3;
contGreen=10;

}

},1000)









