// best practice in declataion of variable

// use descriptive variable name 
let age = 18;  // can be redeclare
const e = 2.17; // cannot be redeclare

// use strict equality ===
// new practice is to use querySelector
let idName = document.querySelector("#idName");
let className = document.querySelectorAll(".className");
let tagName = document.querySelectorAll("p")

// event object passing
function alertName(e){
    let value = e.target.value;
    alert(value);
}

// arrow function for short liner function
let add = (x,y) => x+y;
console.log(add(4,5))

// arrow function shorter comparison

//normal timeout
/*
function changeBg(){
    let bg =document.querySelector("body");
    bg.style.backgroundColor = "gold";
    bg.style.transition = "3s";
}
setTimeout(changeBg,2000);
*/

// arrow time out

setTimeout(()=>{
      let bg =document.querySelector("body");
    bg.style.backgroundColor = "gold";
    bg.style.transition = "3s";
},2000); 

// set interval 
// normal function
/*
function darkMode(){
    let body = document.querySelector("body");
    body.style.transition = "1s";
    if(body.style.backgroundColor === "black") body.style.backgroundColor = "white";
    else body.style.backgroundColor = "black";
}
setInterval(darkMode,1000);
*/

// using arrow
setInterval(()=>{
    let bg =document.querySelector("body");
    bg.style.transition = "1s";
    if (bg.style.backgroundColor === "black"){
        bg.style.backgroundColor = "white";
        bg.style.color = "black"
     } else {
        bg.style.backgroundColor = "black";
        bg.style.color = "white";
         }
},1000); 

// spread operator ...
const breakfast = ["Egg", 'Rice'];
const lunch = ["Adobo", 'Rice', "Banana"];
const dinner = ["Fish", 'Rice', "Apple"];
// connect them all or spread the element inside the array
const todayFood = [...breakfast, ...lunch, ...dinner];
alert(todayFood);

//rest operator
//average finder using array
function average(...number){ //can also put new argument in front like: function name(firstname, ...names)  
    let sum = 0;
    for(const g in number){ // if for of use: 
        sum+=number[g]  // sum+=g since of treat the array as an object  while in uses index
    }
    return sum/number.length;
}
alert(average(2,2,2,4));
//destructuring JSON

const user = {
    id: 113506,
    name: "florenz",
    surname: "llanes"
}
// old way
let ids = user.id;
let names = user.name + " " + user.surname;
console.log(ids);
console.log(names);

// new way 
let {id, name, surname} = user;
alert(name)
