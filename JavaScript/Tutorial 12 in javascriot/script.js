let person = {
    name: "Florenz",
    age: 22,
    sex: "Male"
}


// keys
for(let keys in person){
    console.log(`${keys}: ${person[keys]}`);
}

// Object.key() method
let key = Object.keys(person); // convert json keys into array
console.log(key); // output: ["name", "age", "sex"]

// Object.values() method
let value = Object.values(person); // convert json values in array
console.log(value); // output: ["Florenz", 22, "Male"]

for(let i = 0; i < key.length; i++){
    console.log(`${key[i]}: ${value[i]}`);
}

console.log("Tutorial Challenge");

let grades = {
    Math: 99,
    Physic: 98,
    English: 75,
    Programming: 90,
    Algebra: 96,
    Pe: 100
}

let sum = 0;
let sizegrade = Object.keys(grades).length;
let keygrade = Object.keys(grades);
let valuegrade = Object.values(grades);

// using for in
for(let k in grades){
    sum += grades[k];
    console.log(`${k}: ${grades[k]} `)
    console.log(`${grades[k]} += ${sum}`)
}
let ave = sum/sizegrade;
console.log(`The total average of ${keygrade} is ${ave}`);


let average = 0;
for(let i in grades){
    console.log(`${i}: ${grades[i]}`);
    average+= grades[i];
}
console.log(`Average: ${average/=Object.keys(grades).length}`)

