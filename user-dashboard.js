function scrollToSection(sectionId){

    document
    .getElementById(sectionId)
    .scrollIntoView({
        behavior:"smooth"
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