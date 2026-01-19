// JavaScript Document
console.log("hoi");


//leren
/* bron: w3schools & chat */
const hamburger = document.getElementById("hamburgermenu");
const closeBtn = document.getElementById("closemenu");
const menu = document.getElementById("menu");
const body = document.body;

// Functie om menu te openen of sluiten
function toggleMenu(open) {
    menu.classList.toggle("open", open);
    closeBtn.style.display = open ? "block" : "none";
    hamburger.style.display = open ? "none" : "block";
    body.classList.toggle("noscroll", open);
}

// Klik op hamburger -> open menu
hamburger.addEventListener("click", () => toggleMenu(true));

// Klik op close -> sluit menu
closeBtn.addEventListener("click", () => toggleMenu(false));

// Klik op link -> sluit menu
document.querySelectorAll("#menu a").forEach(link => {
    link.addEventListener("click", () => toggleMenu(false));
});



// leren 

const knop = document.getElementById("letter-groot");

if (knop) {
    knop.addEventListener("click", () => {
        const currentSize = parseFloat(
            window.getComputedStyle(document.body).fontSize
        );
        document.body.style.fontSize = (currentSize + 1) + "px";
    });
}





/*bron:chat*/


let slides = document.querySelectorAll(".slide");
let current = 0;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
}

showSlide(current);

document.querySelector(".slider-next").addEventListener("click", function () {
    current++;
    if (current >= slides.length) {
        current = 0;
    }
    showSlide(current);
});

document.querySelector(".slider-prev").addEventListener("click", function () {
    current--;
    if (current < 0) {
        current = slides.length - 1;
    }
    showSlide(current);
});



/* heel klein beetje hulp met chat */

const tabKomend = document.getElementById("tab-komend");
const tabUitslagen = document.getElementById("tab-uitslagen");
const komend = document.getElementById("komend");
const uitslagen = document.getElementById("uitslagen");

tabKomend.onclick = function () {
    komend.style.display = "block";
    uitslagen.style.display = "none";
    tabKomend.classList.add("active");
    tabUitslagen.classList.remove("active");
};

tabUitslagen.onclick = function () {
    uitslagen.style.display = "block";
    komend.style.display = "none";
    tabUitslagen.classList.add("active");
    tabKomend.classList.remove("active");
};
