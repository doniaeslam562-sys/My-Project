/* effect */
window.onload = function() {
    const texts = ["Welcome To My Portfolio" , "I'm Donia Eslam" , "I'm Frontend Developer"];
let index = 0;
let charIndex = 0;
let isDeleting = false ;

function typeEffect(){
    let currentText = texts[index]
    if (!isDeleting){
         document.getElementById("text").textContent = currentText.substring(0, charIndex++);;
    }
    else {
    document.getElementById("text").textContent = currentText.substring(0, charIndex--);
  }

  let speed = isDeleting ? 40 :80;

  if (!isDeleting && charIndex === currentText.length) {
    speed = 1500; 
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    index = (index + 1) % texts.length;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();
}
/*animation*/
let elements = document.querySelectorAll(".Projects .col-lg");

let observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if(entry.isIntersecting){
            setTimeout(() => {
                entry.target.classList.add("show");
            }, index * 200);

        }
    });
}, {
    threshold: 0.1
});

elements.forEach(el => {
    observer.observe(el);
});
/* validation */
const form = document.getElementById('contact-form');

form.addEventListener('submit', function(e) {
    e.preventDefault(); 

    let valid = true;

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const message = document.getElementById('message');

   
    const errorMessages = form.querySelectorAll('.error-message');
    errorMessages.forEach(sm => sm.textContent = '');
    [name, email, phone, message].forEach(el => el.style.borderColor = '#ccc');

   
    if(name.value.trim() === '') {
        setError(name, 'Name is required');
        valid = false;
    } else if(name.value.trim().length < 3) {
        setError(name, 'Name must be at least 3 characters');
        valid = false;
    }

   
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(email.value.trim() === '') {
        setError(email, 'Email is required');
        valid = false;
    } else if(!emailPattern.test(email.value.trim())) {
        setError(email, 'Enter a valid email');
        valid = false;
    }

   
    if(phone.value.trim() === '') {
        setError(phone, 'Phone number is required');
        valid = false;
    }

    if(message.value.trim() === '') {
        setError(message, 'Message cannot be empty');
        valid = false;
    } else if(message.value.trim().length < 5) {
        setError(message, 'Message must be at least 5 characters');
        valid = false;
    }

   
    if(valid) {
        alert('Form submitted successfully!');
        form.reset();
    }
});


function setError(element, message) {
    const parent = element.parentElement;
    const error = parent.querySelector('.error-message');
    error.textContent = message;
    element.style.borderColor = 'red';
}

const toggleButton = document.getElementById('modeToggle');
if(localStorage.getItem('dark-mode') === 'enabled') {
    document.body.classList.add('dark-mode');
    toggleButton.textContent = " Light Mode";
}

toggleButton.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    if(document.body.classList.contains('dark-mode')){
        toggleButton.textContent = " Light Mode";
        localStorage.setItem('dark-mode', 'enabled');
    } else {
        toggleButton.textContent = " Dark Mode";
        localStorage.setItem('dark-mode', 'disabled');
    }
});