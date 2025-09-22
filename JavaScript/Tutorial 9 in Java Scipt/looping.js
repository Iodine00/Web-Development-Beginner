let i = 0;

while(i < 5){
    console.log("Hello");
    if(i % 2 == 0){
        console.log("Even Number");
    }else{
        console.log("Odd Number");
    }
    i++;
}

let name = ["Florenz", "kevin", "Daryll", "Kian", "Alvin"];
let j = name.length-1;
let search = "Florenz";

while(name[j]){
    if(name[j]===search){
         console.log(name[j]);
         break;
    }
 
    j--;
}


// even or odd

console.log("Number Searcher");

let numarray = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
let l = "yes";
let found = false;
do{
    let numsearch = prompt("Enter a number: ");
    numsearch = parseInt(numsearch);
    let k = 0;
    while(k < numarray.length){
        if(numsearch===numarray[k]){
            console.log(`The number ${numsearch} is at index ${k} at numarray`);
            found = true;
            break;
        }
        k++;
       
    } 
    if(found === false){
            console.log("No number found");
        }
    l = prompt("Do you want to try again?(yes/no): ")
}while(l=="yes");


let numberarray = [2, 3, 4, 5, 65, 89, 100];
let z = 0;
let sum = 0;

while(numberarray[z]){
     sum = sum + numberarray[z];
     console.log(` ${numberarray[z]} + ${numberarray[z-1] ||0} = ${sum}`);
     z++;
}