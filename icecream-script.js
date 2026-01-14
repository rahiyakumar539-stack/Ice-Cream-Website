// DOM Elements
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-link');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');
const heroButtons = document.querySelectorAll('.hero-buttons .btn');
const menuItems = document.querySelectorAll('.menu-item');
const contactForm = document.querySelector('.contact-form form');
const sections = document.querySelectorAll('section');

// Smooth Scrolling for Navigation Links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Hero Button Interactions
heroButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        if (button.textContent.includes('Menu')) {
            e.preventDefault();
            document.querySelector('#menu').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        } else if (button.textContent.includes('Visit')) {
            e.preventDefault();
            document.querySelector('#contact').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
        
        // Add click animation
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = '';
        }, 150);
    });
});

// Mobile Menu Toggle
mobileMenuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
    
    // Animate hamburger menu
    const spans = mobileMenuBtn.querySelectorAll('span');
    spans.forEach((span, index) => {
        span.style.transform = mobileMenuBtn.classList.contains('active') ? 
            `rotate(${index === 0 ? '45deg' : index === 1 ? '0deg' : '-45deg'}) translateY(${index === 0 ? '7px' : index === 1 ? '0px' : '-7px'})` : 
            '';
        span.style.opacity = index === 1 && mobileMenuBtn.classList.contains('active') ? '0' : '1';
    });
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    if (scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Menu Item Hover Effects
menuItems.forEach(item => {
    const icon = item.querySelector('.menu-icon');
    
    item.addEventListener('mouseenter', () => {
        icon.style.animation = 'none';
        setTimeout(() => {
            icon.style.animation = 'bounce 0.6s ease-in-out';
        }, 10);
    });
    
    item.addEventListener('mouseleave', () => {
        setTimeout(() => {
            icon.style.animation = 'bounce 2s infinite';
        }, 600);
    });
});

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroHeight = hero.offsetHeight;
    
    if (scrolled < heroHeight) {
        const parallaxSpeed = scrolled * 0.5;
        hero.style.transform = `translateY(${parallaxSpeed}px)`;
        
        // Fade out hero content on scroll
        const heroContent = document.querySelector('.hero-content');
        const heroImage = document.querySelector('.hero-image');
        const opacity = Math.max(0, 1 - scrolled / (heroHeight * 0.8));
        
        heroContent.style.opacity = opacity;
        heroImage.style.opacity = opacity;
    }
});

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Add fade-in class to elements that should animate
const animateElements = document.querySelectorAll('.section-title, .menu-item, .info-item, .about-text, .about-image, .contact-form');
animateElements.forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// Contact Form Handling
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const message = contactForm.querySelector('textarea').value;
    
    // Basic validation
    if (!name || !email || !message) {
        showNotification('Please fill in all fields!', 'error');
        return;
    }
    
    // Simulate form submission
    const submitBtn = contactForm.querySelector('.btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        submitBtn.textContent = 'Message Sent! 🎉';
        submitBtn.style.background = 'linear-gradient(45deg, #22c55e, #16a34a)';
        
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            submitBtn.style.background = '';
            contactForm.reset();
            showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
        }, 2000);
    }, 1500);
});

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Notification styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 2rem',
        borderRadius: '10px',
        color: 'white',
        fontWeight: '600',
        zIndex: '10000',
        transform: 'translateX(100%)',
        transition: 'all 0.3s ease',
        maxWidth: '300px',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)'
    });
    
    // Type-specific styles
    if (type === 'success') {
        notification.style.background = 'linear-gradient(45deg, #22c55e, #16a34a)';
    } else if (type === 'error') {
        notification.style.background = 'linear-gradient(45deg, #ef4444, #dc2626)';
    } else {
        notification.style.background = 'linear-gradient(45deg, #3b82f6, #2563eb)';
    }
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 4000);
}

// Floating Elements Animation Enhancement
const floatingElements = document.querySelectorAll('.float-element');
floatingElements.forEach((element, index) => {
    const randomDelay = Math.random() * 2;
    const randomDuration = 3 + Math.random() * 2;
    
    element.style.animationDelay = `${randomDelay}s`;
    element.style.animationDuration = `${randomDuration}s`;
    
    // Add random movement
    setInterval(() => {
        const randomX = (Math.random() - 0.5) * 20;
        const randomY = (Math.random() - 0.5) * 20;
        element.style.transform = `translate(${randomX}px, ${randomY}px)`;
    }, 5000 + Math.random() * 3000);
});

// Ice Cream Stack Interactive Animation
const iceCreamStack = document.querySelector('.ice-cream-stack');
if (iceCreamStack) {
    iceCreamStack.addEventListener('click', () => {
        const scoops = iceCreamStack.querySelectorAll('.scoop');
        scoops.forEach((scoop, index) => {
            setTimeout(() => {
                scoop.style.animation = 'bounce 0.6s ease-in-out';
                setTimeout(() => {
                    scoop.style.animation = 'pulse 2s ease-in-out infinite';
                    scoop.style.animationDelay = `${index * 0.5}s`;
                }, 600);
            }, index * 100);
        });
    });
}

// Active Navigation Link Highlighting
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add active link styles
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: #FF6B9D !important;
    }
    .nav-link.active::after {
        width: 100% !important;
    }
    
    @media (max-width: 768px) {
        .nav-menu {
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(10px);
            flex-direction: column;
            padding: 2rem;
            transform: translateY(-20px);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            border-radius: 0 0 20px 20px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }
        
        .nav-menu.active {
            transform: translateY(0);
            opacity: 1;
            visibility: visible;
        }
        
        .nav-menu li {
            margin: 0.5rem 0;
        }
        
        .nav-link {
            font-size: 1.2rem;
            padding: 0.5rem 0;
            display: block;
        }
    }
`;
document.head.appendChild(style);

// Add loading animation
window.addEventListener('load', () => {
    // Remove any loading states
    document.body.classList.add('loaded');
    
    // Start entrance animations
    setTimeout(() => {
        const elementsToAnimate = document.querySelectorAll('.hero-content, .hero-image');
        elementsToAnimate.forEach((el, index) => {
            el.style.animationDelay = `${index * 0.2}s`;
        });
    }, 100);
});

console.log('🍦 Sweet Dreams Ice Cream Shop - Welcome to sweetness!');