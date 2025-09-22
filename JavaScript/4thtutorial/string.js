console.log("String Length Syntax");
let word1 = "Hello Wolrd";// space included
console.log(word1.length); // output: 11, python print(len("string"))

console.log("Indices");
// element: t a l b o s
// indices: 0 1 2 3 4 5 
// read only
let word2 = "Florenz"; // case sensitive
console.log(word2[5]);
console.log(word2[word2.length-1]); // output: z, can put equation inside accessing index
console.log(word2[word2.length-2]); // output: n

console.log("String methods");
let word3 = "    JavaScript       ";

console.log(word3.toUpperCase()); // output: JAVASCRIPT
console.log(word3.toLowerCase()); // output: javascript
console.log(word3.trim() + word2); // output: JavaScriptFlorenz
console.log(word3.trimEnd() + word2); // output: ______JavaScriptFlorenz
console.log(word3.trimStart() + word2); // output: JavaScript______Florenz


let word4 = "it is raining cat and dog but it is not really cat and dog";
console.log(word4.replace("it", "what the hellllll")); // replace only the first
console.log(word4.replaceAll("it", "what the hellllll")); // replace only the first

let word5 = "Im studying";
console.log(word5.slice(3, 8)); // end index is not included
console.log(word5.slice(3, word5.length - 3)); // (start, end)

console.log("String Literals");

let word6 = `Stringy Stuff said, "Burat"
but then the merchant replied, "i don't know "
and so both of them hug
fin.`;  // back ticks copy it like a paragrph
console.log(word6);
let name = "Florenz";
let lastname = "Llanes";
let word7 = "I'm very pleased to meet you";
console.log(`Hello '${name + " " + lastname}', ${word7}.`); // back ticks also like f"{}" format in pyhton, can also perform mathematical equation inside

let real = 5;
let imagi = 5;

console.log(`${real} + ${imagi} = ${real + imagi}`);

console.log("Tutorial Challenge");
let name1 = "Budoy";
let name2 = "inchong";
let pronoun = "he";
let drink = "milktea";

console.log(`${name1}, the friendly neighbor, waved at ${name2} 
as ${pronoun} walked by ${name2}'s house. ${name2} smiled back
and invited ${name1} in for a cup of ${drink}.`);
