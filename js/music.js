document.addEventListener('DOMContentLoaded', function() {
    const musicToggle = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');
    const musicIcon = musicToggle.querySelector('i');
    const musicText = musicToggle.querySelector('.music-text');
    
    // Set volume to 50%
    bgMusic.volume = 0.5;
    
    // Create a new audio context (required for autoplay in some browsers)
    let audioContext;
    
    // Function to initialize audio context on user interaction
    function initAudioContext() {
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
            // Resume the audio context
            audioContext.resume().then(() => {
                console.log('AudioContext is ready');
            });
        }
    }
    
    // Music Player Toggle
    let isPlaying = false;

    // Initialize audio context
    let audioSource;
    let audioAnalyser;

    // Create audio context on user interaction
    function initAudioContext() {
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
            audioSource = audioContext.createMediaElementSource(bgMusic);
            audioAnalyser = audioContext.createAnalyser();
            audioSource.connect(audioAnalyser);
            audioAnalyser.connect(audioContext.destination);
        }
        
        if (audioContext.state === 'suspended') {
            audioContext.resume();
        }
    }

    // Set up audio with user interaction
    function setupAudio() {
        // Set volume to 30% by default
        bgMusic.volume = 0.3;
        
        // Enable audio context on first interaction
        const enableAudio = () => {
            initAudioContext();
            
            // Try to play the music
            const playPromise = bgMusic.play();
            
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    isPlaying = true;
                    updateButton();
                }).catch(error => {
                    console.log('Autoplay prevented, waiting for user interaction');
                });
            }
            
            // Remove this event listener after first interaction
            document.removeEventListener('click', enableAudio);
            document.removeEventListener('keydown', enableAudio);
            document.removeEventListener('touchstart', enableAudio);
        };
        
        // Add multiple event listeners for first interaction
        document.addEventListener('click', enableAudio, { once: true });
        document.addEventListener('keydown', enableAudio, { once: true });
        document.addEventListener('touchstart', enableAudio, { once: true });
    }

    // Update button state
    function updateButton() {
        if (isPlaying) {
            musicToggle.innerHTML = '<i class="fas fa-pause"></i> <span class="music-text">Pause Music</span>';
            musicToggle.classList.add('playing');
        } else {
            musicToggle.innerHTML = '<i class="fas fa-music"></i> <span class="music-text">Play Music</span>';
            musicToggle.classList.remove('playing');
        }
    }

    // Toggle music play/pause when button is clicked
    musicToggle.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent triggering the document click
        
        if (!audioContext) {
            initAudioContext();
        }
        
        if (isPlaying) {
            bgMusic.pause();
            isPlaying = false;
        } else {
            const playPromise = bgMusic.play();
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    isPlaying = true;
                }).catch(error => {
                    console.log('Playback failed:', error);
                    // Show a tooltip or visual feedback
                    musicToggle.setAttribute('data-tooltip', 'Click to enable audio');
                    setTimeout(() => musicToggle.removeAttribute('data-tooltip'), 2000);
                });
            }
        }
        updateButton();
    });

    // Update button when music ends
    bgMusic.addEventListener('ended', () => {
        isPlaying = false;
        updateButton();
    });

    // Handle page visibility changes
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            // Pause when tab is hidden
            if (isPlaying) {
                bgMusic.pause();
                isPlaying = false;
                updateButton();
            }
        } else if (!isPlaying && audioContext) {
            // Resume when tab is visible again
            bgMusic.play().then(() => {
                isPlaying = true;
                updateButton();
            });
        }
    });

    // Initialize audio when DOM is loaded
    setupAudio();

    // Try to play music on user interaction
    const enableAudio = () => {
        // Initialize audio context on first interaction
        initAudioContext();
        
        // Set the current time to 0 to ensure it plays from the start
        bgMusic.currentTime = 0;
        
        // Play the audio
        const playPromise = bgMusic.play();
        
        if (playPromise !== undefined) {
            playPromise
                .then(() => {
                    // Audio is playing
                    musicToggle.classList.add('playing');
                    musicText.textContent = 'Mute Music';
                    localStorage.setItem('musicPreference', 'playing');
                    console.log('Audio playback started successfully');
                })
                .catch(error => {
                    console.log('Playback failed:', error);
                    showTooltip('Click to enable audio');
                    // Add a one-time click handler to the document
                    const clickHandler = () => {
                        document.removeEventListener('click', clickHandler);
                        enableAudio();
                    };
                    document.addEventListener('click', clickHandler, { once: true });
                });
        }
    };
    
    // Show tooltip function
    function showTooltip(message) {
        let tooltip = document.querySelector('.music-tooltip');
        if (!tooltip) {
            tooltip = document.createElement('div');
            tooltip.className = 'music-tooltip';
            document.body.appendChild(tooltip);
        }
        tooltip.textContent = message;
        tooltip.style.display = 'block';
        tooltip.style.opacity = '1';
        
        setTimeout(() => {
            tooltip.style.opacity = '0';
            setTimeout(() => {
                tooltip.style.display = 'none';
            }, 300);
        }, 3000);
    }
    
    // Check user preference and try to play
    const musicPreference = localStorage.getItem('musicPreference');
    if (musicPreference === 'playing') {
        // Small delay to ensure DOM is fully loaded
        setTimeout(() => {
            enableAudio();
        }, 1000);
    } else {
        musicText.textContent = 'Play Music';
    }
    
    // Toggle music on button click
    musicToggle.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        if (bgMusic.paused) {
            enableAudio();
        } else {
            bgMusic.pause();
            musicToggle.classList.remove('playing');
            musicText.textContent = 'Play Music';
            localStorage.setItem('musicPreference', 'paused');
        }
    });
    
    // Add initial animation
    function initAnimation() {
        if (!musicToggle) return;
        
        musicToggle.style.transition = 'all 0.3s ease';
        musicToggle.style.width = '50px';
        
        setTimeout(() => {
            musicToggle.style.width = '160px';
            musicToggle.style.borderRadius = '25px';
            musicToggle.style.paddingRight = '20px';
            musicToggle.style.justifyContent = 'flex-start';
            
            setTimeout(() => {
                musicToggle.style.width = '50px';
                musicToggle.style.borderRadius = '50%';
                musicToggle.style.paddingRight = '0';
                musicToggle.style.justifyContent = 'center';
            }, 2000);
        }, 500);
    }
    
    // Start initial animation after a short delay
    if (musicToggle) {
        setTimeout(initAnimation, 1000);
    }
    
    // Add event listeners for user interaction to unlock audio
    const unlockAudio = () => {
        // This function will be called on user interaction
        if (musicPreference === 'playing' && bgMusic.paused) {
            enableAudio();
        }
        // Remove these event listeners after first interaction
        ['click', 'keydown', 'touchstart', 'mousedown'].forEach(event => {
            document.removeEventListener(event, unlockAudio);
        });
    };
    
    // Add event listeners for user interaction
    ['click', 'keydown', 'touchstart', 'mousedown'].forEach(event => {
        document.addEventListener(event, unlockAudio, { once: true });
    });
    
    // Handle page visibility changes
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && !bgMusic.paused) {
            // If the page becomes visible and music was playing, resume it
            bgMusic.play().catch(e => console.log('Resume failed:', e));
        }
    });
});
