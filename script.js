const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const successMessage = document.getElementById('successMessage');
const charCount = document.getElementById('charCount');

// Error message elements
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Character counter for message
messageInput.addEventListener('input', function () {
    const length = this.value.length;
    charCount.textContent = length;

    if (length > 500) {
        this.value = this.value.substring(0, 500);
        charCount.textContent = 500;
    }
});

// Real-time validation on blur
nameInput.addEventListener('blur', function () {
    validateName();
});

emailInput.addEventListener('blur', function () {
    validateEmail();
});

messageInput.addEventListener('blur', function () {
    validateMessage();
});

// Clear error on focus
nameInput.addEventListener('focus', function () {
    clearError(this, nameError);
});

emailInput.addEventListener('focus', function () {
    clearError(this, emailError);
});

messageInput.addEventListener('focus', function () {
    clearError(this, messageError);
});

// Validation functions
function validateName() {
    const name = nameInput.value.trim();

    if (name === '') {
        showError(nameInput, nameError, 'Please enter your name');
        return false;
    } else if (name.length < 2) {
        showError(nameInput, nameError, 'Name must be at least 2 characters');
        return false;
    } else if (!/^[a-zA-Z\s'-]+$/.test(name)) {
        showError(nameInput, nameError, 'Name can only contain letters, spaces, hyphens, and apostrophes');
        return false;
    } else {
        showSuccess(nameInput, nameError);
        return true;
    }
}

function validateEmail() {
    const email = emailInput.value.trim();

    if (email === '') {
        showError(emailInput, emailError, 'Please enter your email address');
        return false;
    } else if (!emailRegex.test(email)) {
        showError(emailInput, emailError, 'Please enter a valid email address (e.g., user@example.com)');
        return false;
    } else {
        showSuccess(emailInput, emailError);
        return true;
    }
}

function validateMessage() {
    const message = messageInput.value.trim();

    if (message === '') {
        showError(messageInput, messageError, 'Please enter your message');
        return false;
    } else if (message.length < 10) {
        showError(messageInput, messageError, 'Message must be at least 10 characters long');
        return false;
    } else {
        showSuccess(messageInput, messageError);
        return true;
    }
}

function showError(input, errorElement, message) {
    input.classList.add('error');
    input.classList.remove('success');
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

function showSuccess(input, errorElement) {
    input.classList.remove('error');
    input.classList.add('success');
    errorElement.classList.remove('show');
}

function clearError(input, errorElement) {
    input.classList.remove('error');
    errorElement.classList.remove('show');
}

// Form submission
form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Hide success message if visible
    successMessage.classList.remove('show');

    // Validate all fields
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    // If all validations pass
    if (isNameValid && isEmailValid && isMessageValid) {
        // Show success message
        successMessage.classList.add('show');

        // Log form data (simulating submission)
        console.log('Form submitted successfully!');
        console.log({
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            message: messageInput.value.trim()
        });

        // Reset form after 2 seconds
        setTimeout(function () {
            form.reset();
            charCount.textContent = '0';
            nameInput.classList.remove('success');
            emailInput.classList.remove('success');
            messageInput.classList.remove('success');
        }, 2000);
    } else {
        // Scroll to first error
        const firstError = document.querySelector('.error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstError.focus();
        }
    }
});