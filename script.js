// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Navigation Active Link
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
    let current = '';
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Hamburger Menu
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
    });
}

// Navbar Background on Scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(5, 6, 16, 0.95)';
    } else {
        navbar.style.background = 'rgba(5, 6, 16, 0.85)';
    }
});

// Back to Top Button
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Counter Animation
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const increment = target / 50;
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };
    updateCounter();
}

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (entry.target.classList.contains('stat-number')) {
                animateCounter(entry.target);
            }
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.stat-number, .env-card, .failure-card, .material-card, .equipment-card').forEach(el => {
    observer.observe(el);
});

// Hero Image Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.slider-image');
if (slides.length > 0) {
    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 5000);
}

// Parameter Search and Filter
const parameterSearch = document.getElementById('parameterSearch');
const filterButtons = document.querySelectorAll('.filter-btn');
const paramRows = document.querySelectorAll('.param-row');

if (parameterSearch) {
    parameterSearch.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        paramRows.forEach(row => {
            const text = row.textContent.toLowerCase();
            if (text.includes(searchTerm)) {
                row.classList.remove('hidden');
            } else {
                row.classList.add('hidden');
            }
        });
    });
}

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        
        paramRows.forEach(row => {
            if (filter === 'all' || row.getAttribute('data-filter') === filter) {
                row.classList.remove('hidden');
            } else {
                row.classList.add('hidden');
            }
        });
    });
});

// Failure Modal
function openFailureModal(card) {
    const modal = document.getElementById('failureModal');
    const modalBody = document.getElementById('modalBody');
    const details = card.querySelector('.failure-details');
    
    modalBody.innerHTML = details.innerHTML;
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeFailureModal() {
    const modal = document.getElementById('failureModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

const modal = document.getElementById('failureModal');
if (modal) {
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeFailureModal();
        }
    });
}

// Contact Form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        if (name && email && message) {
            alert('문의가 접수되었습니다.\n감사합니다, ' + name + '님!');
            contactForm.reset();
        } else {
            alert('모든 필수 항목을 입력해주세요.');
        }
    });
}

// Smooth Section Reveal
const revealElements = document.querySelectorAll('section, .env-card, .failure-card, .material-card');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
});

// Parallax Effect on Scroll
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const hero = document.querySelector('.hero-background');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Mobile Menu Close on Link Click
const navLinks_mobile = document.querySelectorAll('.nav-link');
navLinks_mobile.forEach(link => {
    link.addEventListener('click', () => {
        if (hamburger) {
            hamburger.classList.remove('active');
        }
    });
});

// Responsive Mobile Navigation
if (window.innerWidth <= 768) {
    const navMenuMobile = document.querySelector('.nav-menu');
    if (navMenuMobile && hamburger) {
        hamburger.addEventListener('click', () => {
            navMenuMobile.style.display = navMenuMobile.style.display === 'flex' ? 'none' : 'flex';
            navMenuMobile.style.position = 'absolute';
            navMenuMobile.style.flexDirection = 'column';
            navMenuMobile.style.top = '60px';
            navMenuMobile.style.left = '0';
            navMenuMobile.style.right = '0';
            navMenuMobile.style.background = 'rgba(5, 6, 16, 0.95)';
            navMenuMobile.style.gap = '0';
        });
    }
}

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
    // Add animation delay to cards
    const cards = document.querySelectorAll('.env-card, .failure-card, .material-card, .equipment-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
});

// Prevent body scroll when modal is open
function preventBodyScroll() {
    document.body.style.overflow = 'hidden';
}

function allowBodyScroll() {
    document.body.style.overflow = 'auto';
}
