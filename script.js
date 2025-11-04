// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize the starfield background
    initStarfield();
    
    // Initialize smooth scrolling for navigation links
    initSmoothScrolling();
    
    // Initialize scroll-based animations
    initScrollAnimations();
    
    // Initialize mobile menu toggle
    initMobileMenu();
    
    // Initialize back to top button
    initBackToTop();
    
    // Initialize preloader
    initPreloader();
    
    // Initialize custom cursor
    initCustomCursor();
    
    // Initialize form submission
    initFormSubmission();
    
    // Initialize count up animations
    initCountUp();
    
    // Add scroll event listener for navbar effects
    window.addEventListener('scroll', handleScroll);
    
    // Add animation classes on page load
    addAnimationClasses();
    
    // Initialize particle.js if available
    if (typeof particlesJS !== 'undefined') {
        particlesJS.load('particles-js', 'particlesjs-config.json');
    }
});

// Starfield Background Animation
function initStarfield() {
    const canvas = document.getElementById('stars');
    const ctx = canvas.getContext('2d');
    
    // Set canvas to full window size
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    // Initial resize
    resizeCanvas();
    
    // Handle window resize
    window.addEventListener('resize', resizeCanvas);
    
    // Star properties
    const stars = [];
    const starCount = Math.floor(window.innerWidth * window.innerHeight / 1000);
    const maxDistance = Math.max(window.innerWidth, window.innerHeight) * 0.5;
    
    // Create stars
    for (let i = 0; i < starCount; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 1.5 + 0.5,
            speed: Math.random() * 0.5 + 0.1,
            distance: Math.random() * maxDistance * 0.5 + maxDistance * 0.5
        });
    }
    
    // Animation loop
    function animate() {
        ctx.fillStyle = '#0a0a1a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        
        // Draw stars
        stars.forEach(star => {
            // Move star away from center
            const dx = star.x - centerX;
            const dy = star.y - centerY;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            // Only move if not too far
            if (distance < maxDistance) {
                star.x += dx * 0.0005 * star.speed;
                star.y += dy * 0.0005 * star.speed;
            } else {
                // Reset star to random position near center if it goes too far
                star.x = centerX + (Math.random() - 0.5) * 100;
                star.y = centerY + (Math.random() - 0.5) * 100;
            }
            
            // Draw star
            const alpha = 1 - (distance / maxDistance);
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.8})`;
            ctx.fill();
            
            // Add glow
            if (Math.random() > 0.9) {
                const gradient = ctx.createRadialGradient(
                    star.x, star.y, 0,
                    star.x, star.y, star.size * 3
                );
                gradient.addColorStop(0, `rgba(138, 43, 226, ${alpha * 0.5})`);
                gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
                
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.size * 3, 0, Math.PI * 2);
                ctx.fillStyle = gradient;
                ctx.fill();
            }
        });
        
        requestAnimationFrame(animate);
    }
    
    // Start animation
    animate();
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                const navbar = document.querySelector('.navbar');
                const navLinks = document.querySelector('.nav-links');
                const hamburger = document.querySelector('.hamburger');
                
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    hamburger.classList.remove('active');
                    document.body.style.overflow = '';
                }
                
                // Scroll to target
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all sections with fade-in class
    document.querySelectorAll('.fade-in').forEach(element => {
        observer.observe(element);
    });
    
    // Add scroll reveal to about section
    const aboutContent = document.querySelector('.about-content');
    if (aboutContent) {
        aboutContent.classList.add('fade-in');
    }
}

// Mobile Menu Toggle
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
            
            // Prevent scrolling when menu is open
            if (navLinks.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    }
}

// Handle scroll events for navbar and animations
function handleScroll() {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Active section highlighting
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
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

// Populate Events Section
function populateEvents() {
    const events = [
        {
            title: 'Hackathon',
            icon: 'fa-laptop-code',
            description: 'A 24-hour coding marathon where participants build innovative solutions to real-world problems.'
        },
        {
            title: 'Panel Discussion',
            icon: 'fa-users',
            description: 'Engaging discussions with industry leaders and entrepreneurs about the future of technology and business.'
        },
        {
            title: 'Startup Expo',
            icon: 'fa-rocket',
            description: 'Showcase your startup to investors, mentors, and fellow entrepreneurs.'
        },
        {
            title: 'B-Plan Competition',
            icon: 'fa-lightbulb',
            description: 'Pitch your business idea to a panel of judges and win exciting prizes and mentorship opportunities.'
        },
        {
            title: 'Guest Talks',
            icon: 'fa-microphone',
            description: 'Inspirational talks by successful entrepreneurs and industry experts.'
        },
        {
            title: 'Workshops',
            icon: 'fa-chalkboard-teacher',
            description: 'Hands-on workshops to learn new skills and technologies from industry professionals.'
        }
    ];
    
    const eventsGrid = document.querySelector('.events-grid');
    
    if (eventsGrid) {
        eventsGrid.innerHTML = events.map(event => `
            <div class="event-card fade-in">
                <div class="event-card-inner">
                    <div class="event-card-front">
                        <i class="fas ${event.icon}"></i>
                        <h3>${event.title}</h3>
                    </div>
                    <div class="event-card-back">
                        <p>${event.description}</p>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Populate Speakers Section
function populateSpeakers() {
    const speakers = [
        {
            name: 'Dr. Jane Smith',
            title: 'CEO, Tech Innovations',
            image: 'https://randomuser.me/api/portraits/women/32.jpg',
            linkedin: '#'
        },
        {
            name: 'Alex Johnson',
            title: 'Founder, StartUp X',
            image: 'https://randomuser.me/api/portraits/men/32.jpg',
            linkedin: '#'
        },
        {
            name: 'Sarah Williams',
            title: 'CTO, Future Tech',
            image: 'https://randomuser.me/api/portraits/women/44.jpg',
            linkedin: '#'
        },
        {
            name: 'Michael Chen',
            title: 'Investor, Venture Capital',
            image: 'https://randomuser.me/api/portraits/men/44.jpg',
            linkedin: '#'
        },
        {
            name: 'Priya Patel',
            title: 'Product Lead, DesignHub',
            image: 'https://randomuser.me/api/portraits/women/25.jpg',
            linkedin: '#'
        },
        {
            name: 'David Kim',
            title: 'AI Researcher, Neural Labs',
            image: 'https://randomuser.me/api/portraits/men/25.jpg',
            linkedin: '#'
        }
    ];
    
    const speakersGrid = document.querySelector('.speakers-grid');
    
    if (speakersGrid) {
        speakersGrid.innerHTML = speakers.map(speaker => `
            <div class="speaker-card fade-in">
                <div class="speaker-image">
                    <img src="${speaker.image}" alt="${speaker.name}">
                </div>
                <div class="speaker-info">
                    <h3>${speaker.name}</h3>
                    <p>${speaker.title}</p>
                    <div class="social-links">
                        <a href="${speaker.linkedin}" target="_blank" rel="noopener noreferrer">
                            <i class="fab fa-linkedin-in"></i>
                        </a>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Populate Sponsors Section
function populateSponsors() {
    const sponsors = [
        { name: 'Tech Giant', logo: 'https://via.placeholder.com/180x80?text=Tech+Giant' },
        { name: 'InnovateX', logo: 'https://via.placeholder.com/180x80?text=InnovateX' },
        { name: 'Future Labs', logo: 'https://via.placeholder.com/180x80?text=Future+Labs' },
        { name: 'Cloud Nine', logo: 'https://via.placeholder.com/180x80?text=Cloud+Nine' },
        { name: 'DataSphere', logo: 'https://via.placeholder.com/180x80?text=DataSphere' },
        { name: 'Quantum', logo: 'https://via.placeholder.com/180x80?text=Quantum' }
    ];
    
    const sponsorsGrid = document.querySelector('.sponsors-grid');
    
    if (sponsorsGrid) {
        sponsorsGrid.innerHTML = sponsors.map(sponsor => `
            <div class="sponsor-item fade-in">
                <img src="${sponsor.logo}" alt="${sponsor.name}" class="sponsor-logo">
            </div>
        `).join('');
    }
}

// Populate Team Section
function populateTeam() {
    const team = [
        {
            name: 'Riya Sharma',
            role: 'President',
            image: 'https://randomuser.me/api/portraits/women/1.jpg'
        },
        {
            name: 'Amit Patel',
            role: 'Vice President',
            image: 'https://randomuser.me/api/portraits/men/1.jpg'
        },
        {
            name: 'Priya Verma',
            role: 'Technical Head',
            image: 'https://randomuser.me/api/portraits/women/2.jpg'
        },
        {
            name: 'Rahul Kumar',
            role: 'Marketing Head',
            image: 'https://randomuser.me/api/portraits/men/2.jpg'
        },
        {
            name: 'Neha Gupta',
            role: 'Events Head',
            image: 'https://randomuser.me/api/portraits/women/3.jpg'
        },
        {
            name: 'Vikram Singh',
            role: 'Sponsorship Head',
            image: 'https://randomuser.me/api/portraits/men/3.jpg'
        }
    ];
    
    const teamGrid = document.querySelector('.team-grid');
    
    if (teamGrid) {
        teamGrid.innerHTML = team.map(member => `
            <div class="team-member fade-in">
                <img src="${member.image}" alt="${member.name}">
                <h3>${member.name}</h3>
                <p>${member.role}</p>
            </div>
        `).join('');
    }
}

// Add fade-in class to all sections for scroll animations
function addFadeInToSections() {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('fade-in');
    });
}

// Call the function to add fade-in to sections
addFadeInToSections();

// Initialize Back to Top Button
function initBackToTop() {
    const backToTopBtn = document.createElement('div');
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(backToTopBtn);

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Show/hide based on scroll position
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    });
}

// Initialize Preloader
function initPreloader() {
    const preloader = document.createElement('div');
    preloader.className = 'preloader';
    preloader.innerHTML = '<div class="loader"></div>';
    document.body.prepend(preloader);

    // Hide preloader when page is fully loaded
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
            // Remove preloader from DOM after animation completes
            setTimeout(() => {
                preloader.remove();
            }, 500);
        }, 1000);
    });
}

// Initialize Custom Cursor
function initCustomCursor() {
    const cursor = document.createElement('div');
    cursor.className = 'cursor';
    document.body.appendChild(cursor);

    const cursorFollower = document.createElement('div');
    cursorFollower.className = 'cursor-follower';
    document.body.appendChild(cursorFollower);

    // Update cursor position
    document.addEventListener('mousemove', (e) => {
        cursor.style.transform = `translate3d(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%), 0)`;
        cursorFollower.style.transform = `translate3d(calc(${e.clientX}px - 10px), calc(${e.clientY}px - 10px), 0)`;
    });

    // Add hover effect on interactive elements
    const interactiveElements = ['a', 'button', '.btn', '.cta-button', 'input', 'textarea', 'select', '[role="button"]'];
    interactiveElements.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            element.addEventListener('mouseenter', () => {
                cursor.classList.add('hovered');
            });
            element.addEventListener('mouseleave', () => {
                cursor.classList.remove('hovered');
            });
        });
    });
}

// Initialize Form Submission
function initFormSubmission() {
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const formValues = Object.fromEntries(formData.entries());
            
            // Here you would typically send the form data to a server
            console.log('Form submitted:', formValues);
            
            // Show success message
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            submitButton.disabled = true;
            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            
            // Simulate form submission
            setTimeout(() => {
                submitButton.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
                contactForm.reset();
                
                // Reset button after 3 seconds
                setTimeout(() => {
                    submitButton.disabled = false;
                    submitButton.innerHTML = originalText;
                }, 3000);
            }, 1500);
        });
    }
    
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (email) {
                // Here you would typically send the email to your newsletter service
                console.log('Newsletter subscription:', email);
                
                // Show success message
                const submitButton = newsletterForm.querySelector('button[type="submit"]');
                const originalText = submitButton.innerHTML;
                
                submitButton.disabled = true;
                submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
                
                setTimeout(() => {
                    submitButton.innerHTML = '<i class="fas fa-check"></i>';
                    emailInput.value = '';
                    
                    // Show success message
                    const successMessage = document.createElement('p');
                    successMessage.className = 'success-message';
                    successMessage.textContent = 'Thank you for subscribing!';
                    successMessage.style.color = '#4CAF50';
                    successMessage.style.marginTop = '10px';
                    successMessage.style.opacity = '0';
                    successMessage.style.transform = 'translateY(10px)';
                    successMessage.style.transition = 'all 0.3s ease';
                    
                    newsletterForm.appendChild(successMessage);
                    
                    // Trigger reflow
                    void successMessage.offsetWidth;
                    
                    // Animate in
                    successMessage.style.opacity = '1';
                    successMessage.style.transform = 'translateY(0)';
                    
                    // Reset after 5 seconds
                    setTimeout(() => {
                        successMessage.style.opacity = '0';
                        successMessage.style.transform = 'translateY(-10px)';
                        
                        setTimeout(() => {
                            successMessage.remove();
                            submitButton.disabled = false;
                            submitButton.innerHTML = originalText;
                        }, 300);
                    }, 5000);
                }, 1000);
            }
        });
    }
}

// Initialize Count Up Animation
function initCountUp() {
    const stats = document.querySelectorAll('.stat-number');
    const speed = 200; // The lower the slower
    
    const animateValue = (element, start, end, duration) => {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value.toLocaleString();
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    };
    
    const startCountUp = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const end = parseInt(target.getAttribute('data-count') || '0', 10);
                const duration = 2000; // 2 seconds
                
                animateValue(target, 0, end, duration);
                observer.unobserve(target);
            }
        });
    };
    
    // Create intersection observer
    const observer = new IntersectionObserver(startCountUp, {
        threshold: 0.5
    });
    
    // Observe each stat element
    stats.forEach(stat => {
        observer.observe(stat);
    });
}

// Add animation classes on page load
function addAnimationClasses() {
    // Add fade-in class to all sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = `opacity 0.6s ease ${index * 0.2}s, transform 0.6s ease ${index * 0.2}s`;
        
        // Trigger reflow
        void section.offsetWidth;
        
        // Add visible class
        section.style.opacity = '1';
        section.style.transform = 'translateY(0)';
    });
    
    // Add animation to hero content
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(30px)';
        heroContent.style.transition = 'opacity 1s ease 0.3s, transform 1s ease 0.3s';
        
        // Trigger reflow
        void heroContent.offsetWidth;
        
        // Add visible class
        heroContent.style.opacity = '1';
        heroContent.style.transform = 'translateY(0)';
    }
}

// Initialize particle.js configuration
const particlesConfig = {
    "particles": {
        "number": {
            "value": 80,
            "density": {
                "enable": true,
                "value_area": 800
            }
        },
        "color": {
            "value": "#9d4edd"
        },
        "shape": {
            "type": "circle"
        },
        "opacity": {
            "value": 0.5,
            "random": true
        },
        "size": {
            "value": 3,
            "random": true
        },
        "line_linked": {
            "enable": true,
            "distance": 150,
            "color": "#9d4edd",
            "opacity": 0.3,
            "width": 1
        },
        "move": {
            "enable": true,
            "speed": 2,
            "direction": "none",
            "random": true,
            "straight": false,
            "out_mode": "out",
            "bounce": false
        }
    },
    "interactivity": {
        "detect_on": "canvas",
        "events": {
            "onhover": {
                "enable": true,
                "mode": "grab"
            },
            "onclick": {
                "enable": true,
                "mode": "push"
            },
            "resize": true
        },
        "modes": {
            "grab": {
                "distance": 140,
                "line_linked": {
                    "opacity": 0.5
                }
            },
            "push": {
                "particles_nb": 4
            }
        }
    },
    "retina_detect": true
};

// Save particles config to a file
if (typeof document !== 'undefined') {
    const script = document.createElement('script');
    script.textContent = `window.particlesConfig = ${JSON.stringify(particlesConfig, null, 2)}`;
    document.head.appendChild(script);
}

// Export for CommonJS/Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = particlesConfig;
}
