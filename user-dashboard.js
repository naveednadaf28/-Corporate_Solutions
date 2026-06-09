// function scrollToSection(sectionId){

//     document
//     .getElementById(sectionId)
//     .scrollIntoView({
//         behavior:"smooth"
//     });

// }



function scrollToSection(sectionId){

const section = document.getElementById(sectionId);

if(section){

document.querySelector(".sidebar")
.classList.remove("active");

setTimeout(() => {

section.scrollIntoView({
behavior:"smooth",
block:"start"
});

}, 100);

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
function toggleMenu(){

document
.querySelector(".sidebar")
.classList.toggle("active");

}

const navItems = document.querySelectorAll(".nav-item");

navItems.forEach(item => {

item.addEventListener("click", function(){

navItems.forEach(nav =>
nav.classList.remove("active")
);

this.classList.add("active");

});

});





