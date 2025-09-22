function submitForms(){
    let agree = document.querySelector("#conditions").checked;
    let firstname = document.querySelector("#first-name").value;
    let lastname = document.querySelector("#last-name").value;
    let sex = document.querySelector("input[name=sex]:checked").value;
    let bday = document.querySelector("#birthday").value;
    let country = document.querySelector("#select-country").value;
   if(!agree){
    alert("You must agree");
   }else{
    chfirstname.innerHTML = `Firstname: ${firstname}`;
    chlastname.innerHTML = `Lasttname: ${lastname}`;
    chbday.innerHTML = `Birthdate: ${bday}`;
    chsex.innerHTML = `Sex: ${sex}`;
    chcountry.innerHTML = `Country: ${country}`;

   }
}