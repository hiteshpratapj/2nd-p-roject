// DOM Elements
const modal = document.getElementById('signupModal');
const openModalBtns = document.querySelectorAll('.open-modal');
const closeModalBtn = document.querySelector('.close-btn');
const leadForm = document.getElementById('leadForm');

// Open Modal when any trigger button is clicked
openModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        modal.style.display = 'flex';
    });
});

// Close Modal when clicking the 'X'
closeModalBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Close Modal when clicking anywhere outside of the modal window box
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Handle Form Submission
leadForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Stop page from refreshing
    
    // Simple alert behavior to show it works
    alert('Thank you for signing up! Your 14-day trial is on its way.');
    
    // Reset form and close modal
    leadForm.reset();
    modal.style.display = 'none';
});