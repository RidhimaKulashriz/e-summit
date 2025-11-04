document.addEventListener('DOMContentLoaded', function() {
    // Set the target numbers
    const stats = [
        { element: document.querySelector('.counter-attendees'), target: 1500, current: 0 },
        { element: document.querySelector('.counter-speakers'), target: 50, current: 0 },
        { element: document.querySelector('.counter-workshops'), target: 20, current: 0 }
    ];

    // Animate the counters
    function animateCounters() {
        let allDone = true;
        
        stats.forEach(stat => {
            if (!stat.element) return;
            
            if (stat.current < stat.target) {
                allDone = false;
                // Calculate increment based on target (faster for larger numbers)
                const increment = Math.ceil(stat.target / 50);
                stat.current += increment;
                if (stat.current > stat.target) stat.current = stat.target;
                stat.element.textContent = stat.current.toLocaleString();
            }
        });

        if (!allDone) {
            requestAnimationFrame(animateCounters);
        }
    }

    // Start animation when counters are in view
    function checkIfInView() {
        stats.forEach(stat => {
            if (!stat.element) return;
            
            const rect = stat.element.getBoundingClientRect();
            const isInView = (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );

            if (isInView && stat.current === 0) {
                stat.current = 1; // Mark as started
                animateCounters();
            }
        });
    }

    // Check on scroll and on load
    window.addEventListener('scroll', checkIfInView);
    checkIfInView(); // Initial check
});
