// Function to validate the contact form
function validateContactForm() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === '') {
        alert('Please enter your name.');
        return false;
    }

    if (email === '') {
        alert('Please enter your email.');
        return false;
    }

    if (!emailPattern.test(email)) {
        alert('Please enter a valid email address.');
        return false;
    }

    if (message === '') {
        alert('Please enter your message.');
        return false;
    }

    return true;
}

// Add event listener to the contact form
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('#contact-form form');
    contactForm.addEventListener('submit', function(event) {
        if (!validateContactForm()) {
            event.preventDefault();
        }
    });
});