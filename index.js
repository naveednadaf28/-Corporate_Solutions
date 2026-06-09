const signInTab = document.getElementById("signInTab");
const signUpTab = document.getElementById("signUpTab");

const signInForm = document.getElementById("signInForm");
const signUpForm = document.getElementById("signUpForm");

signInTab.addEventListener("click", () => {

    signInForm.style.display = "block";
    signUpForm.style.display = "none";

    signInTab.style.background = "#2563eb";
    signInTab.style.color = "#fff";

    signUpTab.style.background = "#e5e7eb";
    signUpTab.style.color = "#000";
});

signUpTab.addEventListener("click", () => {

    signInForm.style.display = "none";
    signUpForm.style.display = "block";

    signUpTab.style.background = "#2563eb";
    signUpTab.style.color = "#fff";

    signInTab.style.background = "#e5e7eb";
    signInTab.style.color = "#000";
});
const goToSignup = document.getElementById("goToSignup");

goToSignup.addEventListener("click", (e) => {

    e.preventDefault();

    signInForm.style.display = "none";
    signUpForm.style.display = "block";

    signUpTab.style.background = "#2563eb";
    signUpTab.style.color = "#fff";

    signInTab.style.background = "#e5e7eb";
    signInTab.style.color = "#000";

});
const cards = document.querySelectorAll(".feature-card");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach((entry)=>{

        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }

    });

},{
    threshold:0.2
});

cards.forEach((card)=>{
    observer.observe(card);
});
const goToSignin = document.getElementById("goToSignin");

goToSignin.addEventListener("click", (e) => {

    e.preventDefault();

    signUpForm.style.display = "none";
    signInForm.style.display = "block";

    signInTab.style.background = "#2563eb";
    signInTab.style.color = "#fff";

    signUpTab.style.background = "#e5e7eb";
    signUpTab.style.color = "#000";

});
const signinBtn = document.getElementById("signinBtn");

signinBtn.addEventListener("click", (e) => {

    e.preventDefault();

    const role =
    document.getElementById("signinRole").value;

    const email =
    document.getElementById("signinEmail").value;

    const password =
    document.getElementById("signinPassword").value;

    if(role === ""){
        alert("Please select role");
        return;
    }

    if(email === ""){
        alert("Please enter email");
        return;
    }

    if(password === ""){
        alert("Please enter password");
        return;
    }

    if(role === "administrator"){
        window.location.href =
        "admin-dashboard.html";
    }

    if(role === "user"){
        window.location.href =
        "user-dashboard.html";
    }

});