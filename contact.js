// =======================
// CONTACT FORM VALIDATION
// =======================

const form = document.getElementById("contactForm");

if(form){

form.addEventListener("submit", function(event){

event.preventDefault();

let name = document.getElementById("name").value.trim();

let email = document.getElementById("email").value.trim();

let phone = document.getElementById("phone").value.trim();

let message = document.getElementById("message").value.trim();

let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let phonePattern = /^[0-9]+$/;

if(name === "" || email === "" || phone === "" || message === ""){

alert("Please fill in all fields.");

return;

}

if(!emailPattern.test(email)){

alert("Please enter a valid email address.");

return;

}

if(!phonePattern.test(phone)){

alert("Phone number should contain only digits.");

return;

}

alert("Message sent successfully!");

form.reset();

});

}