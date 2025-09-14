/*login*/
document.addEventListener('DOMContentLoaded', () => {
    const donorProfileBtn = document.getElementById('donorProfileBtn');
    const popupOverlay = document.getElementById('popup-overlay');
    const closeBtn = document.querySelector('.close-btn');

    // Function to show the pop-up
    function showPopup() {
        popupOverlay.style.display = 'flex';
    }

    // Function to hide the pop-up
    function hidePopup() {
        popupOverlay.style.display = 'none';
    }

    // Event listener for the "Create a Donor Profile" button
    donorProfileBtn.addEventListener('click', showPopup);

    // Event listener for the close button
    closeBtn.addEventListener('click', hidePopup);

    // Event listener to close the pop-up when clicking outside the box
    popupOverlay.addEventListener('click', (e) => {
        if (e.target === popupOverlay) {
            hidePopup();
        }
    });
});
/*register*/
document.addEventListener('DOMContentLoaded', () => {
    const generateOtpBtn = document.getElementById('generate-otp-btn');
    const mobileInput = document.getElementById('mobile-number');

    generateOtpBtn.addEventListener('click', () => {
        const mobileNumber = mobileInput.value;
        if (mobileNumber && mobileNumber.length === 10) {
            alert(`OTP generated for mobile number: ${mobileNumber}.`);
            // Here you would typically send an API request to generate and send the OTP.
        } else {
            alert('Please enter a valid 10-digit mobile number.');
        }
    });
});
/*donorsignup*/
document.addEventListener('DOMContentLoaded', () => {
    const registrationForm = document.getElementById('registrationForm');
    const captchaText = document.getElementById('captchaText');
    const refreshCaptchaBtn = document.getElementById('refreshCaptcha');
    const captchaInput = document.getElementById('captchaInput');
    const successPopup = document.getElementById('success-popup');
    const closePopupBtn = document.querySelector('.close-btn');

    let captchaCode = '';

    // Function to generate a new CAPTCHA code
    function generateCaptcha() {
        const chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
        captchaCode = '';
        for (let i = 0; i < 6; i++) {
            captchaCode += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        captchaText.textContent = captchaCode;
    }

    // Initial CAPTCHA generation
    generateCaptcha();

    // Event listener for refreshing CAPTCHA
    refreshCaptchaBtn.addEventListener('click', generateCaptcha);

    // Event listener for form submission
    registrationForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent default form submission

        // Basic form validation
        const name = document.getElementById('name').value;
        const age = document.getElementById('age').value;
        const email = document.getElementById('email').value;
        const mobile = document.getElementById('mobile').value;
        const enteredCaptcha = captchaInput.value;

        let isValid = true;
        let errorMessage = '';

        if (name.trim() === '') {
            isValid = false;
            errorMessage += 'Name is required.\n';
        }
        if (age < 1 || age > 120) {
            isValid = false;
            errorMessage += 'Please enter a valid age.\n';
        }
        if (!/^\S+@\S+\.\S+$/.test(email)) {
            isValid = false;
            errorMessage += 'Please enter a valid email address.\n';
        }
        if (!/^[0-9]{10}$/.test(mobile)) {
            isValid = false;
            errorMessage += 'Please enter a valid 10-digit mobile number.\n';
        }

        // Validate CAPTCHA
        if (enteredCaptcha !== captchaCode) {
            isValid = false;
            errorMessage += 'Invalid CAPTCHA. Please try again.\n';
            generateCaptcha(); // Refresh CAPTCHA on failure
            captchaInput.value = ''; // Clear the input field
        }
        
        if (isValid) {
            // If validation passes, show success popup
            successPopup.style.display = 'flex';
            registrationForm.reset(); // Reset the form fields
            generateCaptcha(); // Generate new CAPTCHA for next use
        } else {
            // If validation fails, show an alert with error messages
            alert('Form submission failed:\n\n' + errorMessage);
        }
    });

    // Close popup button functionality
    closePopupBtn.addEventListener('click', () => {
        successPopup.style.display = 'none';
    });
});
/*donorprofile*/
document.addEventListener('DOMContentLoaded', () => {
    const profileForm = document.getElementById('profile-form');
    const sendCodeBtn = document.getElementById('send-code-btn');
    const createProfileBtn = document.getElementById('create-profile-btn');
    const successModal = document.getElementById('success-modal');
    const closeModalBtn = document.querySelector('#success-modal .close-btn');

    // Simulate sending a verification code
    sendCodeBtn.addEventListener('click', () => {
        const emailInput = document.getElementById('email');
        if (emailInput.checkValidity()) {
            alert(`Verification code sent to ${emailInput.value}.`);
        } else {
            emailInput.reportValidity();
        }
    });

    // Handle form submission
    profileForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const newPassword = document.getElementById('new-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        
        // Basic password validation
        if (newPassword !== confirmPassword) {
            alert('New password and confirm password do not match.');
            return;
        }

        // Simulate a successful profile creation
        setTimeout(() => {
            showSuccessModal();
            profileForm.reset();
        }, 500);
    });

    // Show the success modal
    function showSuccessModal() {
        successModal.style.display = 'flex';
    }

    // Hide the success modal when the close button is clicked
    closeModalBtn.addEventListener('click', () => {
        successModal.style.display = 'none';
    });

    // Hide the success modal if the user clicks outside of it
    window.addEventListener('click', (event) => {
        if (event.target === successModal) {
            successModal.style.display = 'none';
        }
    });
});
// Example JavaScript code
var modal = document.getElementById("myModal");
var img = document.getElementById("myThumbnail");
// ... code to show the modal on thumbnail click
var span = document.getElementsByClassName("close")[0];
// ... code to hide the modal on close button or overlay click