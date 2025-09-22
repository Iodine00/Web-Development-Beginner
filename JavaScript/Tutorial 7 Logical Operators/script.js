let a = 0;
let b =3;
let c = 1;

if(a === b && a === c){
    console.log("This is an Equilateral Triangle");
}else if(a===b || a ===c){
    console.log("This is an Isoceles Triangle");
}else{
    console.log("This is an Scalene Triangle");
}

let age = 17;
let registered = false;


if(age >=18 && registered === true){
    console.log("Valid Voter")
}else if(age >= 18 && registered === false){
    console.log("Register First")
}else if(age < 18 && registered === true ){
    console.log("Invalid Voter");
}else{
    console.log("Non Voter");
}

if(registered){
    if(age >= 18){
        console.log("Valid Voter");
    }else{
        console.log("Invalid Voter");
    }
}else{
    if(age >= 18){
        console.log("Register First");
    }else{
        console.log("Non Voter");
    }
}
