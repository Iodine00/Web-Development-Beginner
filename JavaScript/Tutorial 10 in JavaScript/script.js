// for(initialization, condition, update)

for(let i=0;i<5;i++){
    console.log(i);
}

let names = ["Florenz", "Daryll", "kian", "Kevin", "Alvin"];
// for
for(let j = names.length-1; j >= 0; j--){
    console.log(names[j]);
}
for(let j = 0; j < names.length; j++){
    console.log(names[j]);
    if(names[j]==="kian") break;
}
//shorter method for for looping
// for in
for(let j in names){
    console.log(`At index ${j} in array the name is ${names[j]}`);
    // no update or condition
}
// for of, for arrays only
for(let j of names){
    console.log(j); // no index needed
}
console.log("Tutorial Challenge");

let people = ["llanes", "lim", "retarino", "andaya", "bustamante" ];
let search = prompt("Search name");
search = search.toLowerCase();
/* first answer
for(let i = 0;; i++){

    if(people[i]==search){
        console.log(`Found: ${search} at index ${i}`);
        break;
    }
    if(i==people.length-1){
        console.log(`Not Found: ${search}`);
        break;
    }
    
}*/
// second answer
for(let i in people){

    if(people[i]==search){
        console.log(`Found: ${search} at index ${i}`);
        break;
    }
    if(people[i]==people[people.length-1]){
        console.log(`Not Found: ${search}`);
        break;
    }
    
}
