// Particle Effect for Gold Dust
document.addEventListener('DOMContentLoaded', function() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 30;
    
    // Create particles
    for (let i = 0; i < particleCount; i++) {
        createParticle();
    }
    
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random position
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        
        // Random size between 1px and 3px
        const size = Math.random() * 2 + 1;
        
        // Random animation duration between 10s and 20s
        const duration = Math.random() * 10 + 10;
        
        // Random delay up to 5s
        const delay = Math.random() * 5;
        
        // Random opacity between 0.3 and 0.8
        const opacity = Math.random() * 0.5 + 0.3;
        
        // Apply styles
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: linear-gradient(45deg, #FFD700, #DAA520);
            border-radius: 50%;
            left: ${posX}%;
            top: ${posY}%;
            pointer-events: none;
            opacity: ${opacity};
            filter: blur(0.5px);
            animation: float ${duration}s ease-in-out ${delay}s infinite;
        `;
        
        // Add to container
        if (particlesContainer) {
            particlesContainer.appendChild(particle);
        }
    }
});

// Add animation for text shine effect
const heroText = document.querySelector('.hero h1');
if (heroText) {
    setInterval(() => {
        heroText.style.animation = 'none';
        void heroText.offsetWidth; // Trigger reflow
        heroText.style.animation = 'textShine 8s linear infinite';
    }, 8000);
}
