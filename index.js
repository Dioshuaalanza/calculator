const display = document.querySelector('.display');


const numbers = document.querySelectorAll('.numbers');
numbers.forEach(button => button.addEventListener('click', ()=>{
        if(button.value == "1" || button.value == "2" || button.value == "3" || button.value == "4" || button.value == "5" || button.value == "6" || button.value == "7" || button.value == "8" || button.value == "9" || button.value == "0" | button.value == "+" | button.value == "-" | button.value == "*" | button.value == "/" || button.value == "."){
            display.value+=button.value;
        }
}));

const displaybtn = document.querySelector('.equals');
displaybtn.addEventListener('click', ()=>{
    const Result = Function(`return ${display.value}`)();
    display.value = Result;
});
const clear = document.querySelector('.clear');
clear.addEventListener('click', ()=>{
    display.value = "";
});
const undo = document.querySelector('.undo');
undo.addEventListener('click', ()=>{
    const lastElem = display.value.slice(0, -1)
    display.value = lastElem
    
});
