let x = 10;
let y = 10;
//switch case
switch(x + y){
    case 20:
        console.group("Hello World");
        break;
    case 30:
        console.log("shesh");
        break;
}

// default case
let days = 8;

switch(days){
    case 1:
        console.log("It's Monday");
        break;
    case 2:
        console.log("It's Tuesday");
    case 3:
        console.log("It's Wednesday");
    default:
        console.log("The other day");
        break;
}


let letter = "a";

//common cases
switch(letter){
    case "a":
    case "A":
        console.log("It is letter a");
        break;
    case "b":
    case "B":
        console.log("It is letter a");
        break;
    default:
        console.log("It is other letter");
        break;

}
//tutorial challenge
let day =prompt("Enter number 1-7: ");
day = parseInt(day);
switch(day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid Number");
        break;
}

