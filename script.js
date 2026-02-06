// ====== DARK MODE TOGGLE ======
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
document.body.classList.toggle('dark-mode', currentTheme === 'dark');
updateThemeIcon();

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const theme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
    updateThemeIcon();
});

function updateThemeIcon() {
    const icon = themeToggle.querySelector('i');
    if (document.body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// ====== SMOOTH SCROLLING FOR NAVIGATION ======
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ====== FORM VALIDATION & SUBMISSION ======
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const successMessage = document.getElementById('successMessage');

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showError(input, errorElement, message) {
    input.classList.add('error');
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

function clearError(input, errorElement) {
    input.classList.remove('error');
    errorElement.textContent = '';
    errorElement.classList.remove('show');
}

// Real-time validation
nameInput.addEventListener('blur', () => {
    if (nameInput.value.trim().length < 2) {
        showError(nameInput, document.getElementById('nameError'), 'Name must be at least 2 characters');
    } else {
        clearError(nameInput, document.getElementById('nameError'));
    }
});

emailInput.addEventListener('blur', () => {
    if (!emailRegex.test(emailInput.value.trim())) {
        showError(emailInput, document.getElementById('emailError'), 'Please enter a valid email address');
    } else {
        clearError(emailInput, document.getElementById('emailError'));
    }
});

messageInput.addEventListener('blur', () => {
    if (messageInput.value.trim().length < 10) {
        showError(messageInput, document.getElementById('messageError'), 'Message must be at least 10 characters');
    } else {
        clearError(messageInput, document.getElementById('messageError'));
    }
});

contactForm.addEventListener('submit', function (e) {
    // Validate all fields before submission
    let isValid = true;

    if (nameInput.value.trim().length < 2) {
        showError(nameInput, document.getElementById('nameError'), 'Name must be at least 2 characters');
        isValid = false;
    } else {
        clearError(nameInput, document.getElementById('nameError'));
    }

    if (!emailRegex.test(emailInput.value.trim())) {
        showError(emailInput, document.getElementById('emailError'), 'Please enter a valid email address');
        isValid = false;
    } else {
        clearError(emailInput, document.getElementById('emailError'));
    }

    if (messageInput.value.trim().length < 10) {
        showError(messageInput, document.getElementById('messageError'), 'Message must be at least 10 characters');
        isValid = false;
    } else {
        clearError(messageInput, document.getElementById('messageError'));
    }

    if (isValid) {
        // Form is valid, allow submission via Formspree
        // The form will submit automatically to the action URL
        console.log('Form submitted successfully');
    } else {
        // Prevent submission if validation fails
        e.preventDefault();
    }
});

// ====== INTERSECTION OBSERVER FOR ANIMATIONS ======
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = getComputedStyle(entry.target).animation;
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('[style*="animation"]').forEach(el => {
    observer.observe(el);
});

// ====== ACTIVE NAVIGATION LINK ======
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ====== SCROLL TO TOP BUTTON ======
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.className = 'scroll-to-top';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #00c3ff, #ff006e);
    color: white;
    border: none;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    z-index: 998;
    transition: 0.3s;
    box-shadow: 0 10px 25px rgba(0, 195, 255, 0.3);
`;

document.body.appendChild(scrollTopBtn);

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.style.display = 'flex';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

scrollTopBtn.addEventListener('mouseenter', () => {
    scrollTopBtn.style.transform = 'translateY(-5px)';
});

scrollTopBtn.addEventListener('mouseleave', () => {
    scrollTopBtn.style.transform = 'translateY(0)';
});

// ====== PAGE LOAD ANIMATION ======
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.animation = 'none';
    setTimeout(() => {
        document.body.style.animation = 'fadeInUp 0.8s ease forwards';
        document.body.style.opacity = '1';
    }, 100);
});

console.log('%c Welcome to Rajan\'s Portfolio!', 'color: #00c3ff; font-size: 16px; font-weight: bold;');
