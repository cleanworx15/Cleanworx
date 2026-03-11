function calculateTotal(){

let rate = parseFloat(document.getElementById("service").value);
let sqm = parseFloat(document.getElementById("sqm").value) || 0;

let mainCleaning = rate * sqm;

// Cleaner Assignment Logic
let cleanerText = "";
if(sqm >= 10 && sqm <= 30){
cleanerText = "Assigned: 1 Cleaner";
}
else if(sqm >= 31 && sqm <= 50){
cleanerText = "Assigned: 2 Cleaners";
}
else if(sqm > 50){
cleanerText = "Assigned: 2+ Cleaners (Subject to Assessment)";
}
animateValue("q_total", 0, total, 800);

// Optional Top Ups
let folding = 250 * (parseInt(document.getElementById("folding").value) || 0);
let steam = 300 * (parseInt(document.getElementById("steam").value) || 0);
let mold = 600 * (parseInt(document.getElementById("mold").value) || 0);

// Upholstery
let gamingChair = 1000 * (parseInt(document.getElementById("gamingChair").value) || 0);
let diningChair = 1000 * (parseInt(document.getElementById("diningChair").value) || 0);
let soloSofa = 1750 * (parseInt(document.getElementById("soloSofa").value) || 0);
let twoSofa = 2250 * (parseInt(document.getElementById("twoSofa").value) || 0);
let threeSofa = 3050 * (parseInt(document.getElementById("threeSofa").value) || 0);
let fourSofa = 3750 * (parseInt(document.getElementById("fourSofa").value) || 0);
let cribMattress = 1500 * (parseInt(document.getElementById("cribMattress").value) || 0);
let singleMattress = 1950 * (parseInt(document.getElementById("singleMattress").value) || 0);
let doubleMattress = 2250 * (parseInt(document.getElementById("doubleMattress").value) || 0);
let queenMattress = 2750 * (parseInt(document.getElementById("queenMattress").value) || 0);
let kingMattress = 3350 * (parseInt(document.getElementById("kingMattress").value) || 0);
let carpet = 300 * (parseInt(document.getElementById("carpet").value) || 0);
let stroller = 1000 * (parseInt(document.getElementById("stroller").value) || 0);
let carSeat = 800 * (parseInt(document.getElementById("carSeat").value) || 0);

let total = mainCleaning + folding + steam + mold +
gamingChair + diningChair + soloSofa + twoSofa + threeSofa + fourSofa +
cribMattress + singleMattress + doubleMattress + queenMattress +
kingMattress + carpet + stroller + carSeat;

document.getElementById("total").innerHTML =
"Estimated Total: ₱" + total.toLocaleString();

}

document.addEventListener("DOMContentLoaded", function(){
let form = document.getElementById("bookingForm");
if(form){
form.addEventListener("submit", function(e){
e.preventDefault();
alert("Booking submitted successfully! Our team will contact you shortly.");
});
}
});

function animateValue(element, start, end, duration) {
let range = end - start;
let current = start;
let increment = end > start ? 1 : -1;
let stepTime = Math.abs(Math.floor(duration / range));
let obj = document.getElementById(element);

let timer = setInterval(function() {
current += increment;
obj.innerHTML = "₱" + current.toLocaleString();
if (current == end) {
clearInterval(timer);
}
}, stepTime);
}

const cards = document.querySelectorAll(".service-card");

function revealCards() {
    cards.forEach(card => {
        const windowHeight = window.innerHeight;
        const cardTop = card.getBoundingClientRect().top;

        if (cardTop < windowHeight - 100) {
            card.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealCards);
revealCards();

