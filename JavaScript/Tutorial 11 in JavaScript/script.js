//JSON is like dictionary in python 
// key:value typa thing

let me = {
    firstname:"Florenz",
    lastname:"llanes",
    age: 20,
    favFood: ["Adobo", "Honey", "Vegieballs"],
    pets: {
        dog: {
            firstGen: "Winter",
            thirdGen: "Black Jack",
            fourthGen: "Kobe",
            Random: "Gemini"
        },
        cats: {
            firstGen: "Cookie",
            secondGen: "Hotdog",
            thirdGen: "Jumbo",
            fourthGen: ["Tofu", "Kwek Kwek"]

        }
    }
}
console.log(me["favFood"][0]);



// read json
console.log("Reading Json");
console.log(me["lastname"]); // square method 
// works both for key that is string or int

console.log(me.firstname); // dot notation
// only works for a key that is string

console.log(me["pets"]["dog"]["firstGen"]);
console.log(me.pets.cats.fourthGen[0]);


// write and update in json
// updating a non existence key will result into adding it
console.log("Updating Json");
me.middlename = "Collantes"; // dot notation
me["program"] = "BS Accountancy"; // square notation


me["favFood"][0] = "Sinigang"; //updating normal values
console.log(me["favFood"][0]);

me["pets"]["dog"]["Random"] = "Pulot"; // updating nested Json
console.log(me["pets"]["dog"]["Random"]);

me.pets.cats.newGen = ["White", "Gilgamesh", "Dracule"]; // adding array


for(let i in me){
    console.log(i, me[i]);
}

// JSON Stringify method
// to change key:values into string 
// you can use string method
console.log(me);
let strme = JSON.stringify(me);
console.log(strme);

// JSON Parsing method
// string into Json or key:values 
// reverse method of stringify method
let parsingme = JSON.parse(strme); // will result in error if wrong format of string ( like commas, brackets and other more)
console.log(parsingme);


let newme = `{"firsname":"Alvin", "age":"22", "sibling":["Eyang","Badong","Silent Killer"],"hobbies":{"coding":["JavaScipt", "Python"], "playing":["Mobile Legends","Codm"]}, "favFood":{"main":{"breakfast":"Sinangag at itlog", "Lunch":"Kare-Kare", "Dinner":"Tortang Talong"}, "Dessert":"Cupcake"}}`;
let newmeparse = JSON.parse(newme);
console.log(newmeparse);

console.log("Arrays of JSON"); // set of key:values as an array
let arrayjson = [
    {
        Firstname: "Florenz",
        Lastname: "Llanes",
        Favcolor: ["Black", "Pink", "Green"],
        Favfood: {
            main:{
                carbs:"Rice",
                dish:"itlog",
                drinks: ["Water","Coffee"]
                
            },
            lunch:{
                carbs: "Rice",
                dish:"Adobo",
                drinks: ["Water", "Juice"]
            },
            Dinner:{
                carbs:"Potatoes",
                dish:"Meat",
                drinks:["Water", "Tea"]
            }
        }
    },
        {
        Firstname: "Alvin",
        Lastname: "Andaya",
        Favcolor: ["Blue", "Yellow", "White"],
        Favfood: {
            main:{
                carbs:"Sinangag",
                dish:"itlog",
                drinks: ["Softdrinks","Coffee"]
                
            },
            lunch:{
                carbs: "Rice",
                dish:"Sinigang",
                drinks: ["Milk", "Water"]
            },
            Dinner:{
                carbs:"Rice",
                dish:"Shanghai",
                drinks:["Water", "Coffee"]
            }
        }
    },
        {
        Firstname: "Kian",
        Lastname: "Bustamante",
        Favcolor: ["Black", "Pink", "Green"],
        Favfood: {
            main:{
                carbs:"Rice",
                dish:"itlog",
                drinks: ["Water","Coffee"]
                
            },
            lunch:{
                carbs: "Rice",
                dish:"Adobo",
                drinks: ["Water", "Juice"]
            },
            Dinner:{
                carbs:"Potatoes",
                dish:"Meat",
                drinks:["Water", "Tea"]
            }
        }
    }
]
console.log(arrayjson);

console.log("Tutorial Challenge");
let newarray = [
    {
        name:"Florenz",
        age: 20
    },
    {
        name:"Kian",
        age: 21
    },
    {
        name:"Daryll",
        age: 22
    }
]
for(let i in newarray){
    console.log(`Name: ${newarray[i].name}
Age: ${newarray[i].age}`);
}