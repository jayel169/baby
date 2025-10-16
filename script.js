const counterDisplay = document.querySelector('.counter-display');
const addBtn = document.querySelector('.increase');
const removeBtn = document.querySelector('.reset');
const subtractBtn = document.querySelector('.decrease'); 
console.log(counterDisplay);
console.log(addBtn);
console.log(subtractBtn);

let counter= 5;
updateDisplay();
function updateDisplay(){
    if (counter >= 0){
        counterDisplay.textContent= counter;

    }
}

// adding the buttons functions
function addFunction(){
counter ++;
updateDisplay()
}

function subtractFunction(){
    if(counter<=0){
        alert( 'count cant go below zero')
    }else{
        counter--;
        updateDisplay()
    }
    
    
}
addBtn.addEventListener('click',addFunction);
subtractBtn.addEventListener('click',subtractFunction);
removeBtn.addEventListener('click',removeFunction);
function removeFunction(){
    counter=0;
    updateDisplay()
}