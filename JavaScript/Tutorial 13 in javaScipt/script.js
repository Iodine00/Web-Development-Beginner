function hello(name){
    console.log(`Hello ${name}`);
}
hello("Florenz");
hello("Daryll");

function add(x =0, y=0){
    return x + y;
    
}
function subtract(x =0, y=0){
    return x - y;
  
}
function multiply(x =0, y=0){
   return x * y;
}
function divide(x =0, y=1){
    return x / y;
}


let mul = multiply(4,5) + add(4,10);
console.log(mul)


// average finder easy
function average(num1, num2, num3){
    return (num1 + num2 + num3)/3;
}
let value = average(3,4,5);
console.log(value);

// average finder adjustable

function newAve(){
    let sum = 0;
    for(let i =0; i < arguments.length; i++){
        sum += arguments[i];
    }
    return sum / arguments.length;
}
let result = newAve(3,4,5,8,8,9,8);
console.log(result);



// array looping using function

let people = ["Daryll", "Alvin", "Kevin", "Kian"];


function combine(firstName, lastName){
    let result = [];
    for(let i in firstName){
      result.push(`${firstName[i]} ${lastName}`);
    }
    return result;
}
printNames = combine(people, "Llanes");
console.log(printNames);



let x =0; // global variable

function local(){
    let x =0; // local variable
}
console.log("Tutorial Challenge");

let arrayNum = [2, 44, 5, 6, 66, 86, 100];

function summation(array){
    let sum = 0;
    for(let i in array){
        console.log(`${sum} + ${array[i]} = ${[sum + array[i]]}`)
        sum += array[i];
        
    }
    return sum;
}

let store = summation(arrayNum);
console.log(`Final summation: ${store}`);