// single selector in js

// document.getElementById()
let fHeading = document.getElementById("first-heading");
console.log(fHeading);


// document.querySelector() # for id, . for class, if none its for tag
// only takes the first element, id, or class
let sHeading = document.querySelector(".second-heading");
let Heading = document.querySelector("#first-heading");
console.log(sHeading);
console.log(Heading);


// multiple selector in js
// return as array

let multipleClass = document.getElementsByClassName("second-heading");
console.log(multipleClass); // get all second heading class
 
let multipleTag = document.getElementsByTagName("p"); 
console.log(multipleTag);// get all p tag

let queryAll = document.querySelectorAll("h1");
let queryClass = document.querySelectorAll(".second-heading");
console.log(queryAll); // output:   [h1, h1]
console.log(queryClass); // output: [.second-heading, .second-heading] 

// get all type depending on first char, if . its class, else tag. note: no id since it is multiple


// accessing the nodelist/like an array. 
// like an array when accessing variable[i]
let firsth1 = queryAll[0];
console.log(firsth1); // prints in console the firsth1


//changing value
queryAll[1].innerHTML = "This is a new h1"; // usage or importance
queryAll[2].innerHTML = "FCL Paradox";


let txtid =  document.querySelector("#txt");
txtid.placeholder = "Enter Username";

let images = document.querySelector("#image");
images.src = "https://www.shutterstock.com/image-photo/pokemon-character-charizard-600nw-2542131979.jpg";

let link = document.querySelector("#link-example");
link.target = "_blank";
link.href = "TutorialCH.html";
link.innerHTML = "Index of Tutorial Challenge";

let link2 = document.querySelector("#link-example2");
link2.target = "_blank";
link2.href = "TutorialCH.js";
link2.innerHTML = "Script of Tutorial Challenge";