console.log("Hello World");
alert("Secutiry none");


let x = 25; //let is to redeclaration once
const y = 2; // const is final or a constant
// $ for importance and _ for privacy
console.log(x);

let $name = "Florenz";
let $surname = "Llanes";
let $fullname = $name + " " + $surname;
document.getElementById("names").innerHTML = $fullname;



// Tutorial challenge
let $firstname = "Florenz";
let $lastname = "Llanes";
let $pronoun = "she";
let $drink = "coffee";

console.log( $lastname + " the friendly neighbor, waved at " +$firstname + " as "+ $pronoun+ " walked by "+ $firstname+ "'s house. " + $firstname+ " smiled back and invited "+ $lastname+" in for a cup of "+$drink+".");

document.getElementsByClassName("lastname")[1].innerHTML = $lastname;
document.getElementsByClassName("firstname")[1].innerHTML = $firstname;
document.getElementById("pronoun").innerHTML = $pronoun;
document.getElementById("beverage").innerHTML = $drink;
