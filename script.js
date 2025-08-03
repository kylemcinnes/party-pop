// Global variables
let bookingRequests = [];

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const modal = document.getElementById('successModal');
const closeModal = document.querySelector('.close');
const bookingForm = document.getElementById('bookingForm');

// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling function
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Modal functions
function showModal() {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Close modal when clicking outside of it
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

// Close modal with X button
closeModal.addEventListener('click', closeModal);

// Close modal with Escape key
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.style.display === 'block') {
        closeModal();
    }
});

// Form validation and submission
bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(bookingForm);
    const bookingData = {
        id: Date.now(), // Simple unique ID
        timestamp: new Date().toISOString(),
        product: formData.get('product'),
        date: formData.get('date'),
        time: formData.get('time'),
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        guests: formData.get('guests'),
        address: formData.get('address'),
        notes: formData.get('notes')
    };

    // Validate required fields
    if (!bookingData.product || !bookingData.date || !bookingData.time || 
        !bookingData.name || !bookingData.email || !bookingData.phone || !bookingData.address) {
        showError('Please fill in all required fields.');
        return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(bookingData.email)) {
        showError('Please enter a valid email address.');
        return;
    }

    // Validate phone format (basic validation)
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    const cleanPhone = bookingData.phone.replace(/[\s\-\(\)]/g, '');
    if (!phoneRegex.test(cleanPhone)) {
        showError('Please enter a valid phone number.');
        return;
    }

    // Validate date (must be future date)
    const selectedDate = new Date(bookingData.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        showError('Please select a future date for your event.');
        return;
    }

    // Store booking data
    bookingRequests.push(bookingData);
    
    // Log booking data (simulate backend storage)
    console.log('New booking request:', bookingData);
    console.log('Total bookings:', bookingRequests.length);

    // Show success modal
    showModal();
    
    // Reset form
    bookingForm.reset();
    
    // Optional: Send data to server (simulated)
    simulateServerSubmission(bookingData);
});

// Error display function
function showError(message) {
    // Create error banner
    const errorBanner = document.createElement('div');
    errorBanner.className = 'error-banner';
    errorBanner.innerHTML = `
        <div class="error-content">
            <i class="fas fa-exclamation-triangle"></i>
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;
    
    // Add styles
    errorBanner.style.cssText = `
        position: fixed;
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        background: #ff6b6b;
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(255, 107, 107, 0.3);
        z-index: 1001;
        animation: slideDown 0.3s ease;
    `;
    
    errorBanner.querySelector('.error-content').style.cssText = `
        display: flex;
        align-items: center;
        gap: 0.5rem;
    `;
    
    errorBanner.querySelector('button').style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        margin-left: 1rem;
    `;
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideDown {
            from { transform: translateX(-50%) translateY(-100%); opacity: 0; }
            to { transform: translateX(-50%) translateY(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(errorBanner);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (errorBanner.parentElement) {
            errorBanner.remove();
        }
    }, 5000);
}

// Simulate server submission
function simulateServerSubmission(bookingData) {
    // Simulate API call delay
    setTimeout(() => {
        console.log('Booking submitted to server:', bookingData);
        // In a real application, this would be an actual API call
        // fetch('/api/bookings', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(bookingData)
        // });
    }, 1000);
}

// Date input restrictions
document.addEventListener('DOMContentLoaded', function() {
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    
    // Set minimum date to today
    dateInput.setAttribute('min', today);
    
    // Set maximum date to 1 year from today
    const maxDate = new Date();
    maxDate.setFullYear(maxDate.getFullYear() + 1);
    dateInput.setAttribute('max', maxDate.toISOString().split('T')[0]);
});

// Phone number formatting
document.getElementById('phone').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, ''); // Remove non-digits
    
    // Format as (XXX) XXX-XXXX
    if (value.length >= 6) {
        value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
    } else if (value.length >= 3) {
        value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
    }
    
    e.target.value = value;
});

// Guest number validation
document.getElementById('guests').addEventListener('input', function(e) {
    let value = parseInt(e.target.value);
    if (value > 50) {
        e.target.value = 50;
    } else if (value < 1 && value !== '') {
        e.target.value = 1;
    }
});

// Product selection change handler
document.getElementById('product').addEventListener('change', function(e) {
    const selectedProduct = e.target.value;
    const submitButton = document.querySelector('.submit-button');
    
    // Update button text based on selection
    if (selectedProduct) {
        submitButton.innerHTML = `
            <i class="fas fa-check-circle"></i>
            Check Availability & Book ${selectedProduct === 'package' ? 'Package' : ''}
        `;
    } else {
        submitButton.innerHTML = `
            <i class="fas fa-check-circle"></i>
            Check Availability & Book
        `;
    }
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.product-card, .policy-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Loading animation for images
function handleImageLoad(img) {
    img.style.opacity = '1';
    const placeholder = img.parentElement.querySelector('::after');
    if (placeholder) {
        placeholder.style.display = 'none';
    }
}

// Add loading handlers to product images
document.addEventListener('DOMContentLoaded', function() {
    const productImages = document.querySelectorAll('.product-image img');
    productImages.forEach(img => {
        if (img.complete) {
            handleImageLoad(img);
        } else {
            img.addEventListener('load', () => handleImageLoad(img));
        }
    });
});

// Utility function to format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-CA', {
        style: 'currency',
        currency: 'CAD'
    }).format(amount);
}

// Export booking data (for development/testing)
window.getBookingRequests = function() {
    return bookingRequests;
};

// Clear booking data (for development/testing)
window.clearBookingRequests = function() {
    bookingRequests = [];
    console.log('Booking requests cleared');
}; 