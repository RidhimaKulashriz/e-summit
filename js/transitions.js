// Page Transition Handler
class PageTransition {
    constructor() {
        this.init();
    }

    init() {
        this.createTransitionOverlay();
        this.setupEventListeners();
        this.setupBackToTop();
        this.setupNavbarScroll();
        this.setupMobileMenu();
        this.animateOnScroll();
        this.setupSmoothScroll();
        this.setupActiveNav();
        
        // Initial page load animation
        document.addEventListener('DOMContentLoaded', () => {
            this.animatePageIn();
            this.handleAnchorLinks();
        });
    }

    createTransitionOverlay() {
        this.overlay = document.createElement('div');
        this.overlay.className = 'page-transition';
        // Add style to prevent text blinking
        this.overlay.style.willChange = 'opacity, visibility';
        this.overlay.style.backfaceVisibility = 'hidden';
        document.body.appendChild(this.overlay);
    }

    setupEventListeners() {
        // Handle all internal links with smooth transitions
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a');
            
            // Only handle internal links
            if (!link || !link.href || link.target === '_blank' || link.getAttribute('download')) {
                return;
            }

            const href = link.getAttribute('href');
            
            // Skip transition for login/register pages
            if (href.endsWith('login.html') || href.endsWith('register.html')) {
                // Don't prevent default, let the link work normally
                return;
            }
            
            // Handle anchor links with smooth scroll
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    this.scrollToElement(targetElement);
                    // Update URL without page reload
                    window.history.pushState(null, null, href);
                }
                return;
            }
            
            // Skip mailto: and tel: links
            if (href.startsWith('mailto:') || href.startsWith('tel:')) {
                return;
            }

            // Check if it's an internal link
            const isInternal = href.startsWith(window.location.origin) || 
                              href.startsWith('/') || 
                              !href.includes('http');

            if (isInternal) {
                e.preventDefault();
                this.navigateTo(href);
            }
        });

        // Handle browser back/forward buttons
        window.addEventListener('popstate', () => {
            this.handleAnchorLinks();
            this.animatePageIn();
        });
    }

    async navigateTo(url) {
        // Skip transition for the same page
        if (window.location.href === url) return;
        
        // Show transition overlay without animation
        this.overlay.style.transition = 'none';
        this.overlay.classList.add('active');
        
        // Force reflow
        void this.overlay.offsetWidth;
        
        // Re-enable transition
        this.overlay.style.transition = '';
        
        // Add a small delay to allow the overlay to be visible
        await new Promise(resolve => setTimeout(resolve, 100));
        
        try {
            // Fetch the new page
            const response = await fetch(url);
            const html = await response.text();
            
            // Parse the HTML
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            
            // Update the content
            document.documentElement.innerHTML = doc.documentElement.innerHTML;
            
            // Push to history
            window.history.pushState({}, '', url);
            
            // Re-initialize
            this.init();
            
            // Scroll to top
            window.scrollTo(0, 0);
            
            // Animate in the new page
            this.animatePageIn();
            
        } catch (error) {
            console.error('Page transition error:', error);
            window.location.href = url;
        }
    }

    animatePageIn() {
        // Hide the overlay
        this.overlay.classList.remove('active');
        
        // Animate in the content
        document.body.style.opacity = 0;
        document.body.style.visibility = 'visible';
        
        setTimeout(() => {
            this.overlay.style.transition = 'opacity 0.3s ease, visibility 0.3s ease';
            this.overlay.classList.remove('active');
            
            // Reset transition after animation completes
            setTimeout(() => {
                this.overlay.style.transition = '';
            }, 300);
        }, 100);
    }
    
    // Smooth scroll to element
    scrollToElement(element, offset = 100) {
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - offset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
    
    // Setup smooth scroll for all anchor links
    setupSmoothScroll() {
        // Add smooth scroll behavior to all anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href === '#') return;
                
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    e.preventDefault();
                    this.scrollToElement(targetElement);
                    
                    // Update URL without page reload
                    window.history.pushState(null, null, href);
                    
                    // Update active nav item
                    this.updateActiveNav();
                }
            });
        });
    }
    
    // Handle anchor links on page load
    handleAnchorLinks() {
        const hash = window.location.hash;
        if (hash) {
            // Small delay to ensure the page is fully rendered
            setTimeout(() => {
                const target = document.querySelector(hash);
                if (target) {
                    this.scrollToElement(target);
                }
            }, 50);
        }
    }
    
    // Update active navigation item based on scroll position
    updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Remove active class from all nav links
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                
                // Add active class to corresponding nav link
                const activeLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
                
                // Also check for nav links with data-section attribute
                const sectionLink = document.querySelector(`.nav-link[data-section="${sectionId}"]`);
                if (sectionLink) {
                    sectionLink.classList.add('active');
                }
            }
        });
    }
    
    // Setup active navigation on scroll
    setupActiveNav() {
        // Initial update
        this.updateActiveNav();
        
        // Update on scroll
        let isScrolling;
        window.addEventListener('scroll', () => {
            // Clear the timeout
            window.clearTimeout(isScrolling);
            
            // Set a timeout to run after scrolling ends
            isScrolling = setTimeout(() => {
                this.updateActiveNav();
            }, 100);
        }, { passive: true });
    }

    setupBackToTop() {
        const backToTop = document.querySelector('.back-to-top');
        if (!backToTop) return;

        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });

        backToTop.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    setupNavbarScroll() {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;

        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            // Update active nav link based on scroll position
            this.updateActiveNavLink();
        });
        
        // Initial check
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        }
    }
    
    updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-links a');
        
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    setupMobileMenu() {
        const hamburger = document.querySelector('.hamburger');
        const navLinks = document.querySelector('.nav-links');
        
        if (hamburger && navLinks) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                navLinks.classList.toggle('active');
                document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
            });
            
            // Close menu when clicking on a link
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.addEventListener('click', () => {
                    hamburger.classList.remove('active');
                    navLinks.classList.remove('active');
                    document.body.style.overflow = '';
                });
            });
        }
    }

    animateOnScroll() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });
        
        elements.forEach(element => {
            observer.observe(element);
        });
    }
}

// Initialize Speakers Section
function initSpeakersSection() {
    const speakerCards = document.querySelectorAll('.speaker-card');
    
    // Add hover effect for speaker cards
    speakerCards.forEach(card => {
        const image = card.querySelector('.speaker-image');
        const socialLinks = card.querySelector('.speaker-social');
        
        card.addEventListener('mouseenter', () => {
            image.style.transform = 'scale(1.05)';
            socialLinks.style.transform = 'translateY(0)';
        });
        
        card.addEventListener('mouseleave', () => {
            image.style.transform = 'scale(1)';
            socialLinks.style.transform = 'translateY(100%)';
        });
    });
    
    // Initialize particle effect for speakers section
    if (document.getElementById('speakers-particles') && typeof particlesJS !== 'undefined') {
        particlesJS('speakers-particles', {
            particles: {
                number: {
                    value: 40,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: '#FFD700'
                },
                shape: {
                    type: 'circle'
                },
                opacity: {
                    value: 0.3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#DAA520',
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1,
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out',
                    bounce: false
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'grab'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                }
            },
            retina_detect: true
        });
    }
    
    // Animate stats on scroll
    const stats = document.querySelectorAll('.stat-number');
    if (stats.length > 0) {
        const animateStats = () => {
            stats.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-count'));
                const count = parseInt(stat.innerText);
                const increment = target / 50;
                
                if (count < target) {
                    stat.innerText = Math.ceil(count + increment);
                    setTimeout(animateStats, 30);
                } else {
                    stat.innerText = target;
                }
            });
        };
        
        // Trigger animation when section is in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        stats.forEach(stat => observer.observe(stat));
    }
}

// Initialize Events Section
function initEventsSection() {
    // Tab functionality
    const tabButtons = document.querySelectorAll('.tab-btn');
    const eventCards = document.querySelectorAll('.event-card');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active tab
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filter = button.getAttribute('data-tab');
            
            // Filter events
            eventCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'flex';
                    // Trigger reflow for animation
                    void card.offsetWidth;
                    card.style.animation = 'fadeIn 0.5s ease forwards';
                } else {
                    card.style.animation = 'fadeOut 0.3s ease forwards';
                    // Hide after animation completes
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeOut {
            from { opacity: 1; transform: translateY(0); }
            to { opacity: 0; transform: translateY(20px); }
        }
    `;
    document.head.appendChild(style);
    
    // Initialize particle effect for events section
    if (document.getElementById('events-particles') && typeof particlesJS !== 'undefined') {
        particlesJS('events-particles', {
            particles: {
                number: {
                    value: 30,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: '#FFD700'
                },
                shape: {
                    type: 'circle'
                },
                opacity: {
                    value: 0.2,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#DAA520',
                    opacity: 0.1,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1,
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out',
                    bounce: false
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'grab'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                }
            },
            retina_detect: true
        });
    }
}

// Initialize Contact Section
function initContactSection() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        // Initialize form fields
        const formInputs = contactForm.querySelectorAll('input, textarea');
        
        formInputs.forEach(input => {
            // Add focus/blur event listeners for label animation
            input.addEventListener('focus', function() {
                this.parentNode.classList.add('focused');
            });
            
            input.addEventListener('blur', function() {
                if (this.value === '') {
                    this.parentNode.classList.remove('focused');
                }
            });
            
            // Check for pre-filled values on page load
            if (input.value !== '') {
                input.parentNode.classList.add('focused');
            }
        });
        
        // Form submission
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const formObject = {};
            
            // Convert FormData to object
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Here you would typically send the form data to a server
            // For now, we'll just log it and show a success message
            console.log('Form submitted:', formObject);
            
            // Show success message
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalButtonText = submitButton.innerHTML;
            
            submitButton.disabled = true;
            submitButton.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
            
            // Reset form
            contactForm.reset();
            
            // Remove focused class from all inputs
            formInputs.forEach(input => {
                input.parentNode.classList.remove('focused');
            });
            
            // Reset button after 3 seconds
            setTimeout(() => {
                submitButton.disabled = false;
                submitButton.innerHTML = originalButtonText;
            }, 3000);
        });
    }
    
    // Initialize particle effect for contact section
    if (document.getElementById('contact-particles') && typeof particlesJS !== 'undefined') {
        particlesJS('contact-particles', {
            particles: {
                number: {
                    value: 25,
                    density: {
                        enable: true,
                        value_area: 1000
                    }
                },
                color: {
                    value: '#FFD700'
                },
                shape: {
                    type: 'circle'
                },
                opacity: {
                    value: 0.15,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.05,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 0.5,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 200,
                    color: '#DAA520',
                    opacity: 0.1,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1,
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out',
                    bounce: false
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'grab'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                }
            },
            retina_detect: true
        });
    }
    
    // Add click handler for social links to prevent default
    const socialLinks = document.querySelectorAll('.social-links a');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            // In a real implementation, this would track the click
            console.log('Social link clicked:', this.getAttribute('aria-label'));
        });
    });
}

// Initialize Sponsors Section
function initSponsorsSection() {
    const tabs = document.querySelectorAll('.sponsors-tabs .tab-btn');
    const carousels = document.querySelectorAll('.sponsors-carousel');
    
    // Tab switching functionality
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.getAttribute('data-tab');
            
            // Update active tab
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Show corresponding carousel
            carousels.forEach(carousel => {
                if (carousel.getAttribute('data-category') === tabName) {
                    carousel.classList.add('active');
                    // Initialize or update carousel for this tab
                    initCarousel(carousel);
                } else {
                    carousel.classList.remove('active');
                }
            });
        });
    });
    
    // Initialize first carousel
    if (carousels.length > 0) {
        initCarousel(carousels[0]);
    }
    
    // Initialize particle effect for sponsors section
    if (document.getElementById('sponsors-particles') && typeof particlesJS !== 'undefined') {
        particlesJS('sponsors-particles', {
            particles: {
                number: {
                    value: 30,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: '#FFD700'
                },
                shape: {
                    type: 'circle'
                },
                opacity: {
                    value: 0.2,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#DAA520',
                    opacity: 0.1,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1,
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out',
                    bounce: false
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'grab'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                }
            },
            retina_detect: true
        });
    }
}

// Initialize carousel for a specific container
function initCarousel(container) {
    // Skip if already initialized
    if (container.hasAttribute('data-initialized')) return;
    
    const slides = container.querySelectorAll('.sponsor-slide');
    if (slides.length <= 1) return; // No need for carousel if only one slide
    
    // Create dots container if it doesn't exist
    let dotsContainer = container.closest('.sponsors-tabs').querySelector('.carousel-dots');
    if (!dotsContainer) return;
    
    // Clear existing dots
    dotsContainer.innerHTML = '';
    
    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = 'carousel-dot' + (index === 0 ? ' active' : '');
        dot.addEventListener('click', () => goToSlide(container, index));
        dotsContainer.appendChild(dot);
    });
    
    // Set initial state
    let currentIndex = 0;
    updateSlides(container, currentIndex);
    
    // Add event listeners to arrows
    const prevBtn = container.closest('.sponsors-tabs').querySelector('.carousel-arrow.prev');
    const nextBtn = container.closest('.sponsors-tabs').querySelector('.carousel-arrow.next');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateSlides(container, currentIndex);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % slides.length;
            updateSlides(container, currentIndex);
        });
    }
    
    // Add touch support
    let touchStartX = 0;
    let touchEndX = 0;
    
    container.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    container.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const diff = touchStartX - touchEndX;
        const threshold = 50; // Minimum distance for a swipe
        
        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                // Swipe left - next slide
                currentIndex = (currentIndex + 1) % slides.length;
            } else {
                // Swipe right - previous slide
                currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            }
            updateSlides(container, currentIndex);
        }
    }
    
    // Mark as initialized
    container.setAttribute('data-initialized', 'true');
}

// Update slides visibility and active dot
function updateSlides(container, activeIndex) {
    const slides = container.querySelectorAll('.sponsor-slide');
    const dots = container.closest('.sponsors-tabs').querySelectorAll('.carousel-dot');
    
    // Update slides
    slides.forEach((slide, index) => {
        if (index === activeIndex) {
            slide.style.display = 'flex';
            slide.style.animation = 'fadeIn 0.5s ease forwards';
        } else {
            slide.style.animation = 'fadeOut 0.3s ease forwards';
            setTimeout(() => {
                if (index !== activeIndex) {
                    slide.style.display = 'none';
                }
            }, 300);
        }
    });
    
    // Update dots
    if (dots.length > 0) {
        dots.forEach((dot, index) => {
            if (index === activeIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
}

// Initialize the page transition and sections
document.addEventListener('DOMContentLoaded', () => {
    // Initialize page transition for all pages
    const pageTransition = new PageTransition();
    
    // Initialize AOS
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            mirror: false
        });
    }
    
    // Close mobile menu when clicking on a nav link
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.querySelector('.hamburger');
    const navLinksContainer = document.querySelector('.nav-links');
    
    if (navLinks && hamburger && navLinksContainer) {
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinksContainer.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
    
    // Handle back to top button
    const backToTopBtn = document.querySelector('.back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });
        
        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Initialize sections if they exist on the page
    if (document.querySelector('.speakers-section')) {
        initSpeakersSection();
    }
    
    if (document.querySelector('.events-section')) {
        initEventsSection();
    }
    
    if (document.querySelector('.sponsors-section')) {
        initSponsorsSection();
    }
    
    if (document.querySelector('.contact-section')) {
        initContactSection();
    }
});

// Add button shine effect
document.addEventListener('mouseover', (e) => {
    const button = e.target.closest('.btn');
    if (button && !button.querySelector('.btn-shine')) {
        const shine = document.createElement('span');
        shine.className = 'btn-shine';
        button.appendChild(shine);
        
        // Remove after animation
        setTimeout(() => {
            if (button.contains(shine)) {
                button.removeChild(shine);
            }
        }, 1000);
    }
});

// Add cursor glow effect
document.addEventListener('mousemove', (e) => {
    const cursorGlow = document.querySelector('.cursor-glow') || (() => {
        const glow = document.createElement('div');
        glow.className = 'cursor-glow';
        document.body.appendChild(glow);
        return glow;
    })();
    
    cursorGlow.style.left = `${e.pageX}px`;
    cursorGlow.style.top = `${e.pageY}px`;
});

// Add cursor glow styles
const cursorStyle = document.createElement('style');
cursorStyle.textContent = `
    .cursor-glow {
        position: fixed;
        width: 40px;
        height: 40px;
        background: radial-gradient(circle, rgba(255, 215, 0, 0.3) 0%, rgba(255, 215, 0, 0) 70%);
        border-radius: 50%;
        pointer-events: none;
        transform: translate(-50%, -50%);
        z-index: 9999;
        transition: width 0.2s ease, height 0.2s ease, opacity 0.2s ease;
        opacity: 0;
    }
    
    a:hover ~ .cursor-glow,
    button:hover ~ .cursor-glow,
    .btn:hover ~ .cursor-glow {
        width: 60px;
        height: 60px;
        opacity: 1;
    }
`;
document.head.appendChild(cursorStyle);
