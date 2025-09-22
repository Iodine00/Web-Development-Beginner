// DOM event listener

// onload event

function initializePage(){
    alert("Welcome");
    let firstHead = document.querySelector(".fh1");
    firstHead.innerHTML = "I told you not to reload the page";
}

// onclick event

function clicking(){
    alert("I miss you")
}
function changeWord(){
    let changingWord = document.querySelector(".fp");
    changingWord.innerHTML = "Why did you click it?";
}

// onmouseover event
function hoverMe(){
    let hoverWord = document.querySelector(".fp");
    hoverWord.innerHTML = "Don't Touch ME!";
}

// onmouseout event

function unhoverMe(){
    let unHover = document.querySelector(".fp");
    unHover.innerHTML = "Now you unhover me!";
}

// onclick
function colorChange(){
    let colorCh = document.querySelector(".fp");
    colorCh.style.color = "pink";
}

// onfocus event
function triggerFocus(){
    let inp = document.querySelector(".input-value");
    inp.style.border = "black solid 3px";
    inp.style.backgroundColor = "pink";
    inp.style.color = "black";
    inp.style.borderRadius = "5px";
    
}
// onblur event 
function triggerBlur(){
    let inp = document.querySelector(".input-value");
    inp.style.border = "pink solid 3px";
    inp.style.backgroundColor = "yellowGreen";
    inp.style.borderRadius = "5px";
    inp.style.color = "white";

}

// oninput event
function triggerInput(){
    let inp = document.querySelector(".input-value");
    let ptag = document.querySelector(".value");
    ptag.innerHTML = inp.value;
}
// onchange event
function triggerOnchange(){
    let inp = document.querySelector(".new-input");
    let pTag = document.querySelector(".onchange");
    pTag.innerHTML = inp.value;
}


//DOM forms 
function loginSystem(){
    let username = document.querySelector("#login-username").value;
    let password = document.querySelector("#login-pass").value;
    alert(`Welcome ${username} your password is ${password}`);
}
// select froms
function choicesForms(){
    let country = document.querySelector("#select-country").value;
    alert(country);
}
// checkbox forms
function checkForms(){
    let checkForms = document.querySelector("#checkbox").checked;
    if(checkForms){
        alert("great you accept the terms and condition");

    }else{
        alert("You must accept the terms and condition");
    }
}
// radio button
function radioForms(){
    let radioForms = document.querySelector("input[name=chooseSex]:checked").value;
    alert(radioForms);
}   