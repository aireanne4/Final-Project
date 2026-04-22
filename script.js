class AireannePortfolio {
    constructor() {
        this.init();
    }

    init() {
        this.bindEvents();
        this.initTyping();
        this.initProgressBar();
        this.initSmoothScroll();
        this.initMobileMenu();
        this.initIntersectionObserver();
    }

    bindEvents() {
        window.addEventListener('load', () => {
            document.body.classList.add('loaded');
        });

        const form = document.querySelector('.contact-form');
        if (form) {
            form.addEventListener('submit', this.handleFormSubmit);
        }
    }

    initTyping() {
        const typingElement = document.getElementById('typing');
        if (!typingElement) return;

        const phrases = [
            "Hello, I'm Aireanne",
            "UI/UX Designer", 
            "BSIT Student",
            "Creating digital magic"
        ];
        let index = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentPhrase = phrases[index];
            
            if (isDeleting) {
                typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
            }

            const typeSpeed = isDeleting ? 50 : 150;
            
            if (!isDeleting && charIndex === currentPhrase.length) {
                setTimeout(() => isDeleting = true, 2000);
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                index = (index + 1) % phrases.length;
                setTimeout(type, 500);
            } else {
                setTimeout(type, typeSpeed);
            }
        }

        type();
    }

    initProgressBar() {
        const progressBar = document.getElementById('progressBar');
        if (!progressBar) return;

        function updateProgress() {
            const scrollTop = window.pageYOffset;
            const docHeight = document.body.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            progressBar.style.width = `${scrollPercent}%`;
            progressBar.setAttribute('aria-valuenow', Math.round(scrollPercent));
        }

        window.addEventListener('scroll', updateProgress);
    }

    initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    initMobileMenu() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (!hamburger || !navMenu) return;

        function toggleMenu() {
            const isExpanded = navMenu.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', isExpanded);
            document.body.style.overflow = isExpanded ? 'hidden' : '';
        }

        hamburger.addEventListener('click', toggleMenu);
        hamburger.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleMenu();
            }
        });

        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            }
        });
    }

    initIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.hero, .about, .projects, .project-card, .contact').forEach(el => {
            observer.observe(el);
        });
    }

    handleFormSubmit(e) {
        e.preventDefault();
        
        const form = e.target;
        const button = form.querySelector('button[type="submit"]');
        const originalText = button.textContent;
        
        button.textContent = 'Sending...';
        button.disabled = true;

        const formData = new FormData(form);
        
        fetch(form.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => response.json())
        .then(data => {
            if (data.ok) {
                form.reset();
                alert('Thank you! Your message has been sent. I\'ll get back to you soon! 🎉');
            } else {
                throw new Error('Form submission failed');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Oops! Something went wrong. Please try again or email me directly.');
        })
        .finally(() => {
            button.textContent = originalText;
            button.disabled = false;
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new AireannePortfolio();
});