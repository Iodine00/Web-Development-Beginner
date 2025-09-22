console.log(5 == "5"); // output: true, == equal, data type not included
console.log(5 === "5"); // output: false, === strict equal, including data type
console.log(5 != "5"); // output: false, !=  not equal, data type not included
console.log(5 !== "5"); // output: true, !== strict not equal, including data type


let x = .8;
if (x % 2 === 0){
    
    console.log(`The Number ${x} is an Even Number`);
}else{
    console.log(`The Number ${x} is an Odd Number`);
}


let temp = prompt("Enter the current temperature");

if(temp > 30){
    let result = prompt("It is hot isn't it? (yes/no)");
    if(result == "yes"){
        console.log("Then drink plenty water brotha");
    }else{
        console.log("Ain't no way it isn't hot");
    }

}else if(temp < 30){
    let result = prompt("Is it raining or at night?");
    if (result == "raining"){
        console.log("Then there is increase of melatonin");
    }else{
        console.log("Then sleep now you night owl")
    }
}else{
    console.log("It is currently 30 degree celcius")
}

let grade = prompt("Enter you grade: ");
grade = parseFloat(grade);

if(grade > 100){
    console.log("Invalid Grade");
}else if(grade >= 98){
    console.log("With Highest Honor");
}else if(grade >= 95){
    console.log("With High Honor");
}else if(grade >= 90){
    console.log("With Honor");
}else if(grade >= 75){
    console.log("Passed");
}else{
    console.log("Failed");
}

