// Generates floating circles for background
document.addEventListener('DOMContentLoaded', function() {
    const bgAnimation = document.getElementById('bgAnimation');
    
	// --- Read configurable parameters from CSS variables ---
    const rootStyles = getComputedStyle(document.documentElement);

    const MIN_SIZE = parseFloat(rootStyles.getPropertyValue('--circle-min-size')) || 50;
    const MAX_SIZE = parseFloat(rootStyles.getPropertyValue('--circle-max-size')) || 200;
    const MIN_DURATION = parseFloat(rootStyles.getPropertyValue('--circle-min-duration')) || 10;
    const MAX_DURATION = parseFloat(rootStyles.getPropertyValue('--circle-max-duration')) || 30;
    const NUM_CIRCLES = parseInt(rootStyles.getPropertyValue('--circle-count')) || 15;
	
    for (let i = 0; i < NUM_CIRCLES; i++) {
        const circle = document.createElement('div');
        circle.classList.add('circle');
        
        // Random size between 50px and 200px
        const size = Math.random() * (MAX_SIZE - MIN_SIZE) + MIN_SIZE;
        circle.style.width = `${size}px`;
        circle.style.height = `${size}px`;
        
        // Random position
        circle.style.left = `${Math.random() * 100}%`;
        circle.style.top = `${Math.random() * 100}%`;
        
        // Random animation duration		
		const duration = Math.random() * (MAX_DURATION - MIN_DURATION) + MIN_DURATION;
        circle.style.animationDuration = `${duration}s`;
		circle.style.animationDelay = `0s`;
        
        bgAnimation.appendChild(circle);
    }

    function updateColors() {
        document.documentElement.style.setProperty('--text-color', 'rgba(255, 255, 255, 0.85)');
        document.documentElement.style.setProperty('--icon-color', 'rgba(255, 255, 255, 0.7)');
    }
    updateColors();
});