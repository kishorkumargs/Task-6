const form = document.getElementById('contact-form');
const formMsg = document.getElementById('form-msg');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

form.addEventListener('submit', function(event) {
    event.preventDefault();
    let isValid = true;
    let errors = [];

    
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    // Validate Name
    if (name === '') {
        errors.push('Name is required.');
        isValid = false;
    }

    // Validate Email
    if (email === '') {
        errors.push('Email is required.');
        isValid = false;
    } else if (!isValidEmail(email)) {
        errors.push('Enter a valid email address.');
        isValid = false;
    }

    // Validate Message
    if (messageInput.value.trim() === '') {
        errors.push('Message cannot be empty.');
        isValid = false;
    }

    if (!isValid) {
        formMsg.innerHTML = errors.join(' <br> ');
        formMsg.style.color = 'red';
    } else {
        formMsg.textContent = 'Form submitted successfully!';
        formMsg.style.color = 'green';
        form.reset();
    }
});