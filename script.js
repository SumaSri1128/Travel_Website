// Mobile Menu

function toggleMenu(){

document.querySelector(".nav-links").classList.toggle("active");

}

// Form Validation

function validateForm(){

let name=document.getElementById("name").value;

let email=document.getElementById("email").value;

let phone=document.getElementById("phone").value;

if(name==""||email==""||phone==""){

alert("Please fill all fields.");

return false;

}

alert("Booking Submitted Successfully!");

return true;

}

// Hero Slider

let slides=document.querySelectorAll(".slide");

let current=0;

function changeSlide(){

slides[current].classList.remove("active");

current=(current+1)%slides.length;

slides[current].classList.add("active");

}

setInterval(changeSlide,3000);