// Event Filter Functionality
document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const eventCards = document.querySelectorAll('.event-card');

    // Add click event to each filter button
    filterButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            // Filter event cards
            eventCards.forEach(card => {
                const cardType = card.getAttribute('data-type');
                
                if (filterValue === 'all' || cardType === filterValue) {
                    // Show card with animation
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.5s ease forwards';
                    card.classList.remove('hidden');
                } else {
                    // Hide card with animation
                    card.style.animation = 'fadeOut 0.3s ease forwards';
                    setTimeout(() => {
                        card.style.display = 'none';
                        card.classList.add('hidden');
                    }, 300);
                }
            });
        });
    });

    // Initialize with 'All Events' selected
    const allEventsBtn = document.querySelector('.filter-btn[data-filter="all"]');
    if (allEventsBtn) {
        allEventsBtn.click();
    }
});

// Add keyframe animations for fade effects
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { 
            opacity: 0;
            transform: translateY(20px);
        }
        to { 
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes fadeOut {
        from { 
            opacity: 1;
            transform: scale(1);
        }
        to { 
            opacity: 0;
            transform: scale(0.95);
        }
    }`;

document.head.appendChild(style);
