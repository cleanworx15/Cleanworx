document.addEventListener("DOMContentLoaded", function () {

document.body.classList.add("page-enter");

const links = document.querySelectorAll("a");

links.forEach(link => {
link.addEventListener("click", function (e) {

if(link.hostname === window.location.hostname){

e.preventDefault();
let href = link.href;

document.body.classList.add("page-exit");

setTimeout(() => {
window.location = href;
}, 500);

}

});
});

});

window.addEventListener("scroll", reveal);

function reveal() {
let reveals = document.querySelectorAll(".reveal");

for (let i = 0; i < reveals.length; i++) {
let windowHeight = window.innerHeight;
let elementTop = reveals[i].getBoundingClientRect().top;
let elementVisible = 100;

if (elementTop < windowHeight - elementVisible) {
reveals[i].classList.add("active");
}
}
}

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
});