let num = "10";    // if str + int thus it will be str + str
let dec = "3.14";  // changes the data type of later variable 

alert(num + dec);
console.log("changing data types")
let string = "1skhkjhkkhk1";
alert(parseInt(num) + parseInt(string)); 
// NaN is the output when letter converted into a number
// but if the string has the number first like '15shghjhgjh' therefore it will take the first int or float that it sees to that variable and ignore the proceedig letter


let whole = parseInt(num);
let deci = parseFloat(dec);

alert(whole + deci);

let rounddown = parseInt(deci);
alert(rounddown); // converting float into int is always ruond down

// operators or precedence

// pemdas, +, -, *, /, **, %, like python
console.log("operators")
let num1 = 4;
let num2 = 2;

// add
console.log(num1 + num2);
// subtract
console.log(num1 - num2);
// multiply
console.log(num1 * num2);
// divde
console.log(num1 / num2);
//exponent
console.log(num1 ** num2);
//modulus
console.log(num1 % num2);

console.log("short hand operator")
//short hand operators
// +=, -+, *=, /=, **=, %=

let x = 10;

// add shortcut
console.log(x += 5)
// subract shortcut
console.log(x -= 5)
// multiply shortcut
console.log(x *= 5)
// division shortcut
console.log(x /= 5)
// exponent shortcut
console.log(x **= 5)
// modulus shortcut
console.log(x %= 5)

// increment and decrement
console.log("increment and decrement")


// ++x, x++, --x, x--
let y = 0;
//increment
console.log(++y) // prefix output: 1
console.log(y++) // postfix output: 1 print first before adding but inside is 2

console.log(--y) // prefix output: 2-1 is 1
console.log(y--) // postfix output: 1 print first before subracting thus inside it is 0


console.log("Tutorial Challenge")
let math = 95;
let science = 96;
let english = 89;
let ap = 78;
let esp = 100;

console.log((math + science + english + ap + esp)/ 5)