function scrollToSection(sectionId){

document
.getElementById(sectionId)
.scrollIntoView({
behavior:"smooth"
});

const mobileOverlay =
document.getElementById("mobileOverlay");

if(mobileOverlay){

mobileOverlay.style.display="none";

document.body.style.overflow="auto";

}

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

const menuBtn =
document.getElementById("menuBtn");

const closeBtn =
document.getElementById("closeBtn");

const mobileOverlay =
document.getElementById("mobileOverlay");

menuBtn.addEventListener("click",()=>{

mobileOverlay.style.display="block";

document.body.style.overflow="hidden";

});

closeBtn.addEventListener("click",()=>{

mobileOverlay.style.display="none";

document.body.style.overflow="auto";

});

const navItems = document.querySelectorAll(".nav-item");

navItems.forEach(item => {

item.addEventListener("click", function(){

navItems.forEach(nav =>
nav.classList.remove("active")
);

this.classList.add("active");

});

});





