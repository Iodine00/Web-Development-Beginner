let name = ["Florenz", "Llanes", "Collantes"]; // element is string
let number = [23, 3, 4, 5, 65, 78]; // element is int and float


console.log("Printing warrays");
console.log(name.length);


console.log("Accessing Arrays");
console.log(name[name.length-1]);   // syntax: variable[]


console.log("Updating arrays");
console.log(name[name.length-1]="Daryll");
console.log(name);

name[6] = "Milim"; // not advisable since it leave some element as undefined
console.log(name);



console.log("Other way of updating"); //push, unshift, and length
let birthmonth = ["May", "June", "July", "August"];

birthmonth[birthmonth.length] = "September"; // add to the end
birthmonth.push("November"); // add to the end, easier

birthmonth.unshift("April"); // add to the front

console.log(birthmonth);


console.log("Deleting array / elemeent");

let nums= [1, 2, 3, 4, 5, 6, 7];


nums.pop(); // delete the last, deletes the 7
nums.shift(); // delete the front, deletes the 1

console.log(nums); // [2, 3, 4, 5, 6]

nums.length = 3; // set arrays with length 3

console.log(nums); // output: [2, 3, 4]

nums = nums.slice(0,1); // slice the array removing index 1 until index 2 ps: ending point isn't included

console.log(nums); // output: [2]
 
console.log("");
console.log("Tutorial Challenge");

let firstname = ["Florenz", "Daryll", "Kevin", "Kian"];
let lastname = ["Llanes", "Retarino", "Lim", "Bustamante"];
let age = [22, 18, 19 , 19];

let id = 3;
console.log(`
             Index: ${id}
             First Name: ${firstname[id]}
             Last Name: ${lastname[id]}
             Age: ${age[id]}`);








