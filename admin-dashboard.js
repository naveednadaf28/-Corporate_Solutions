function scrollToSection(sectionId){

    document
        .getElementById(sectionId)
        .scrollIntoView({
            behavior: "smooth"
        });

}

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

let start = 0;

const target = +counter.getAttribute("data-target");

const updateCounter = () => {

const increment = target / 50;

if(start < target){

start += increment;

counter.innerText = Math.ceil(start);

setTimeout(updateCounter,20);

}
else{

counter.innerText = target;

}

};

updateCounter();

});

window.addEventListener("load",()=>{

document.querySelector(".progress80").style.width="80%";

document.querySelector(".progress90").style.width="90%";

document.querySelector(".progress70").style.width="70%";

});