// Particle System for Background organic movement
class ParticleSystem {
    constructor() {
        this.canvas = document.getElementById('particles-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 80;

        this.resize();
        this.init();

        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    init() {
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                radius: Math.random() * 2 + 1,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.forEach(particle => {
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(244, 114, 182, ${particle.opacity})`;
            this.ctx.fill();

            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;

            // Wrap around screen
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            if (particle.y > this.canvas.height) particle.y = 0;
        });

        // Draw connections
        this.particles.forEach((p1, i) => {
            this.particles.slice(i + 1).forEach(p2 => {
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 150) {
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = `rgba(147, 51, 234, ${0.2 * (1 - distance / 150)})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.stroke();
                }
            });
        });

        requestAnimationFrame(() => this.draw());
    }
}

// Heart Bomb Explosion Effect
function createHeartBomb(x, y) {
    const heartBomb = document.createElement('div');
    heartBomb.className = 'heart-bomb';
    heartBomb.textContent = '💖';
    heartBomb.style.left = x + 'px';
    heartBomb.style.top = y + 'px';
    document.body.appendChild(heartBomb);

    // Create explosion particles
    const particleCount = 12;
    for (let i = 0; i < particleCount; i++) {
        setTimeout(() => {
            createHeartParticle(x, y, i, particleCount);
        }, 100);
    }

    // Create sparkles
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createSparkle(x, y);
        }, 150 + i * 100);
    }

    setTimeout(() => {
        heartBomb.remove();
    }, 300);
}

function createHeartParticle(x, y, index, total) {
    const particle = document.createElement('div');
    particle.className = 'heart-particle';
    particle.textContent = ['❤️', '💕', '💖', '💗', '💓', '💝'][Math.floor(Math.random() * 6)];

    const angle = (Math.PI * 2 * index) / total;
    const distance = 150 + Math.random() * 100;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;

    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.setProperty('--tx', tx + 'px');
    particle.style.setProperty('--ty', ty + 'px');

    document.body.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 1500);
}

// Confetti Burst
function createConfettiBurst(x, y, count = 50) {
    const colors = ['#F472B6', '#EC4899', '#9333EA', '#6B46C1', '#F59E0B', '#FCD34D'];

    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = x + (Math.random() - 0.5) * 100 + 'px';
            confetti.style.top = y + 'px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = (Math.random() * 0.5) + 's';
            confetti.style.animationDuration = (2 + Math.random() * 2) + 's';

            document.body.appendChild(confetti);

            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }, i * 20);
    }
}

// Firework Effect
function createFirework(x, y) {
    const colors = ['#F472B6', '#EC4899', '#9333EA', '#F59E0B', '#FCD34D'];
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const firework = document.createElement('div');
        firework.className = 'firework';

        const angle = (Math.PI * 2 * i) / particleCount;
        const distance = 100 + Math.random() * 150;
        const fx = Math.cos(angle) * distance;
        const fy = Math.sin(angle) * distance;

        firework.style.left = x + 'px';
        firework.style.top = y + 'px';
        firework.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        firework.style.setProperty('--fx', fx + 'px');
        firework.style.setProperty('--fy', fy + 'px');

        document.body.appendChild(firework);

        setTimeout(() => {
            firework.remove();
        }, 1000);
    }
}

// Sparkle Effect
function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.textContent = '✨';
    sparkle.style.left = (x + (Math.random() - 0.5) * 80) + 'px';
    sparkle.style.top = (y + (Math.random() - 0.5) * 80) + 'px';

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 2000);
}

// Surprise Pop Effect
function createSurprisePop(x, y, emoji = '🎉') {
    const pop = document.createElement('div');
    pop.className = 'surprise-pop';
    pop.textContent = emoji;
    pop.style.left = x + 'px';
    pop.style.top = y + 'px';

    document.body.appendChild(pop);

    setTimeout(() => {
        pop.remove();
    }, 1500);
}

// Click Ripple Effect
function createClickRipple(x, y) {
    const ripple = document.createElement('div');
    ripple.className = 'click-ripple';
    ripple.style.left = (x - 100) + 'px';
    ripple.style.top = (y - 100) + 'px';

    document.body.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 800);
}

// Click handler for heart bombs
document.addEventListener('click', (e) => {
    // Don't trigger on button clicks
    if (e.target.tagName === 'BUTTON') return;

    createHeartBomb(e.clientX, e.clientY);
    createClickRipple(e.clientX, e.clientY);

    // Random chance for extra effects
    if (Math.random() > 0.7) {
        createFirework(e.clientX, e.clientY);
    }
});

// Automatic celebration effects
function triggerCelebration() {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    // Multiple heart bombs
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const randomX = centerX + (Math.random() - 0.5) * 400;
            const randomY = centerY + (Math.random() - 0.5) * 400;
            createHeartBomb(randomX, randomY);
        }, i * 200);
    }

    // Confetti from top
    setTimeout(() => {
        createConfettiBurst(centerX, 0, 100);
    }, 500);

    // Surprise pops
    const emojis = ['🎉', '🎊', '💝', '🎈', '🌟'];
    emojis.forEach((emoji, i) => {
        setTimeout(() => {
            const x = (window.innerWidth / (emojis.length + 1)) * (i + 1);
            createSurprisePop(x, centerY, emoji);
        }, 300 + i * 200);
    });
}

// Floating Hearts
function createFloatingHeart() {
    const heartsContainer = document.getElementById('hearts-container');
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = '❤️';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
    heart.style.fontSize = (Math.random() * 10 + 15) + 'px';

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

// Create hearts periodically
setInterval(createFloatingHeart, 1500);

// Section Navigation
let currentSectionIndex = 0;
const sections = document.querySelectorAll('.section');

function showSection(index) {
    sections.forEach((section, i) => {
        if (i === index) {
            section.classList.add('active');
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            section.classList.remove('active');
        }
    });
    currentSectionIndex = index;

    // Trigger celebration on certain sections
    if (index === 1 || index === 3) {
        setTimeout(triggerCelebration, 800);
    }
}

// Start button
document.getElementById('start-btn').addEventListener('click', () => {
    showSection(1);
});

// Next buttons
document.querySelectorAll('.next-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const nextSection = e.target.getAttribute('data-next');
        const nextIndex = Array.from(sections).findIndex(s => s.id === nextSection);
        if (nextIndex !== -1) {
            showSection(nextIndex);

            // If entering poem section, trigger verse animations
            if (nextSection === 'poem') {
                setTimeout(() => {
                    animateVerses();
                }, 500);
            }

            // Celebration on final section
            if (nextSection === 'closing') {
                setTimeout(triggerCelebration, 1000);
            }
        }
    });
});

// Animate poem verses on scroll
function animateVerses() {
    const verses = document.querySelectorAll('.verse');
    const signature = document.querySelector('.poem-signature');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 200);
            }
        });
    }, {
        threshold: 0.3
    });

    verses.forEach(verse => {
        observer.observe(verse);
    });

    if (signature) {
        observer.observe(signature);
    }
}

// Scroll-based reveal for poem section
window.addEventListener('scroll', () => {
    const poemSection = document.getElementById('poem');
    if (poemSection && poemSection.classList.contains('active')) {
        const verses = document.querySelectorAll('.verse');
        const signature = document.querySelector('.poem-signature');

        verses.forEach(verse => {
            const rect = verse.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            if (rect.top < windowHeight * 0.8) {
                verse.classList.add('visible');
            }
        });

        if (signature) {
            const rect = signature.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            if (rect.top < windowHeight * 0.8) {
                signature.classList.add('visible');
            }
        }
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        if (currentSectionIndex < sections.length - 1) {
            showSection(currentSectionIndex + 1);

            if (sections[currentSectionIndex].id === 'poem') {
                setTimeout(() => {
                    animateVerses();
                }, 500);
            }
        }
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        if (currentSectionIndex > 0) {
            showSection(currentSectionIndex - 1);
        }
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    const particleSystem = new ParticleSystem();
    particleSystem.draw();

    // Show first section
    showSection(0);

    // Add some initial hearts
    for (let i = 0; i < 5; i++) {
        setTimeout(createFloatingHeart, i * 300);
    }
});

// Add parallax effect to sections
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.content-wrapper');

    parallaxElements.forEach((el, index) => {
        const speed = 0.05;
        el.style.transform = `translateY(${scrolled * speed * (index % 2 === 0 ? 1 : -1)}px)`;
    });
});

// Touch support for mobile
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', (e) => {
    touchStartY = e.changedTouches[0].screenY;
}, false);

document.addEventListener('touchend', (e) => {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
}, false);

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swiped up
            if (currentSectionIndex < sections.length - 1) {
                showSection(currentSectionIndex + 1);

                if (sections[currentSectionIndex].id === 'poem') {
                    setTimeout(() => {
                        animateVerses();
                    }, 500);
                }
            }
        } else {
            // Swiped down
            if (currentSectionIndex > 0) {
                showSection(currentSectionIndex - 1);
            }
        }
    }
}
