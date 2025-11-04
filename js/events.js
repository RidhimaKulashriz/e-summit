document.addEventListener('DOMContentLoaded', function() {
    // Initialize event cards with flip functionality
    const eventCards = document.querySelectorAll('.event-card');
    
    // Handle card flip on click
    eventCards.forEach(card => {
        const front = card.querySelector('.event-front');
        const back = card.querySelector('.event-back');
        const learnMoreBtn = card.querySelector('.learn-more-btn');
        const backBtn = card.querySelector('.back-btn');
        
        // Flip card when clicking on the card (except on buttons)
        card.addEventListener('click', function(e) {
            // Don't flip if clicking on a link or button
            if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('a, button')) {
                return;
            }
            
            // Toggle flip class
            this.classList.toggle('flipped');
            
            // Toggle aria-expanded for accessibility
            const isExpanded = this.classList.contains('flipped');
            this.setAttribute('aria-expanded', isExpanded);
            
            // Update the back button to return to front
            if (backBtn) {
                backBtn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    card.classList.remove('flipped');
                    card.setAttribute('aria-expanded', 'false');
                });
            }
        });
        
        // Handle learn more button click
        if (learnMoreBtn) {
            learnMoreBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                card.classList.add('flipped');
                card.setAttribute('aria-expanded', 'true');
            });
        }
        
        // Add hover effect for desktop
        if (window.innerWidth > 768) {
            card.addEventListener('mouseenter', function() {
                if (!this.classList.contains('flipped')) {
                    this.style.transform = 'translateY(-10px) scale(1.02)';
                    this.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
                }
            });
            
            card.addEventListener('mouseleave', function() {
                if (!this.classList.contains('flipped')) {
                    this.style.transform = '';
                    this.style.boxShadow = '';
                }
            });
        }
    });
    
    // Handle view all events button
    const viewAllBtn = document.querySelector('.view-all-events');
    if (viewAllBtn) {
        viewAllBtn.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector('#events').scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
    }
    
    // Handle event category filter buttons
    const filterButtons = document.querySelectorAll('.event-filter-btn');
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Filter events
                const events = document.querySelectorAll('.event-card');
                events.forEach(event => {
                    if (filter === 'all' || event.getAttribute('data-category') === filter) {
                        event.style.display = '';
                    } else {
                        event.style.display = 'none';
                    }
                });
                
                // Re-initialize AOS for any newly shown elements
                if (typeof AOS !== 'undefined') {
                    AOS.refresh();
                }
            });
        });
    }
    
    // Handle registration buttons
    document.querySelectorAll('.event-actions .btn-gold, .event-footer .btn-gold, .register-now-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            // Get the event details from the card
            const card = this.closest('.event-card') || this.closest('.event-item');
            let eventName = '';
            let eventDate = '';
            let eventTime = '';
            
            if (card) {
                // Get event details from the card
                const titleElement = card.querySelector('.event-title, .event-name');
                const dateElement = card.querySelector('.event-date, .event-date-info');
                const timeElement = card.querySelector('.event-time, .event-meta');
                
                eventName = titleElement ? titleElement.textContent.trim() : 'Selected Event';
                
                if (dateElement) {
                    eventDate = dateElement.textContent.trim();
                    // Clean up the date string
                    eventDate = eventDate.replace(/\s+/g, ' ').trim();
                }
                
                if (timeElement) {
                    eventTime = timeElement.textContent.trim();
                    // Extract time if it contains time information
                    const timeMatch = eventTime.match(/\d{1,2}:\d{2}\s*(?:AM|PM)?/i);
                    if (timeMatch) {
                        eventTime = timeMatch[0].trim();
                    }
                }
                
                // Store event details in session storage
                sessionStorage.setItem('selectedEvent', JSON.stringify({
                    name: eventName,
                    date: eventDate,
                    time: eventTime
                }));
            }
            
            // Check if user is logged in (you can implement your own auth check)
            const isLoggedIn = checkIfUserIsLoggedIn(); // Implement this function based on your auth system
            
            if (isLoggedIn) {
                // If logged in, redirect to registration page with event details
                window.location.href = 'register.html';
            } else {
                // If not logged in, redirect to login page with a redirect back to events
                const redirectUrl = window.location.pathname + '#events';
                window.location.href = `login.html?redirect=${encodeURIComponent(redirectUrl)}`;
            }
        });
    });
    
    // Function to check if user is logged in (replace with your actual auth check)
    function checkIfUserIsLoggedIn() {
        // Implement your authentication check here
        // For example, check for a token in localStorage or a user object
        return localStorage.getItem('authToken') !== null || 
               localStorage.getItem('user') !== null;
    }
    
    // Handle window resize for hover effects
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            eventCards.forEach(card => {
                if (window.innerWidth <= 768) {
                    card.style.transform = '';
                    card.style.boxShadow = '';
                }
            });
        }, 250);
    });
});
