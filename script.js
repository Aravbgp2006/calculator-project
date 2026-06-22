let display = document.getElementById("display");

function append(value){
display.value += value;
}

function clearDisplay(){
display.value = "";
}

function calculate(){
try{
display.value = eval(display.value);
}
catch{
display.value = "Error";
}
}

function square(){
display.value = display.value * display.value;
}

function sqrt(){
display.value = Math.sqrt(display.value);
}