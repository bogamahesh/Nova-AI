/* =====================================================
   NOVA AI - JavaScript
   ===================================================== */

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function () {
    initTypingAnimation();
    initFAQAccordion();
    initFeatureTabs();
    initMobileMenu();
    initSmoothScroll();
    initPWA();
    initGenerateButton();
    initCursorTrail();
});

/* =====================================================
   Typing Animation
   ===================================================== */
function initTypingAnimation() {
    const typingElement = document.getElementById('typing-text');
    if (!typingElement) return;

    const phrases = [
        'mobile apps',
        'web applications',
        'SaaS platforms',
        'landing pages',
        'dashboards',
        'e-commerce stores',
        'internal tools',
        'portfolios'
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            // Remove character
            typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            // Add character
            typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        // Check if word is complete
        if (!isDeleting && charIndex === currentPhrase.length) {
            // Pause at end of word
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Move to next word
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500;
        }

        setTimeout(type, typingSpeed);
    }

    // Start typing after a short delay
    setTimeout(type, 1000);
}

/* =====================================================
   FAQ Accordion
   ===================================================== */
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle current item
            item.classList.toggle('active');
        });
    });
}

/* =====================================================
   Feature Tabs
   ===================================================== */
function initFeatureTabs() {
    const tabs = document.querySelectorAll('.feature-tab');
    const panels = document.querySelectorAll('.feature-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetId = tab.dataset.tab;

            // Update active tab
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Update active panel
            panels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === `panel-${targetId}`) {
                    panel.classList.add('active');
                }
            });
        });
    });
}

/* =====================================================
   Mobile Menu
   ===================================================== */
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (!menuBtn || !mobileMenu) return;

    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        menuBtn.classList.toggle('active');
    });

    // Close menu when clicking a link
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            menuBtn.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
            mobileMenu.classList.remove('active');
            menuBtn.classList.remove('active');
        }
    });
}

/* =====================================================
   Smooth Scroll
   ===================================================== */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* =====================================================
   PWA Installation
   ===================================================== */
let deferredPrompt;

function initPWA() {
    const installPrompt = document.getElementById('installPrompt');
    const installBtn = document.getElementById('installBtn');
    const installClose = document.getElementById('installClose');

    if (!installPrompt) return;

    // Listen for the beforeinstallprompt event
    window.addEventListener('beforeinstallprompt', (e) => {
        // Prevent the mini-infobar from appearing on mobile
        e.preventDefault();
        // Stash the event so it can be triggered later
        deferredPrompt = e;
        // Show the install prompt
        setTimeout(() => {
            installPrompt.classList.add('show');
        }, 3000);
    });

    // Install button click
    if (installBtn) {
        installBtn.addEventListener('click', async () => {
            if (!deferredPrompt) return;

            // Show the install prompt
            deferredPrompt.prompt();

            // Wait for the user to respond to the prompt
            const { outcome } = await deferredPrompt.userChoice;
            console.log(`User response to the install prompt: ${outcome}`);

            // Clear the deferred prompt
            deferredPrompt = null;

            // Hide the install button
            installPrompt.classList.remove('show');
        });
    }

    // Close button click
    if (installClose) {
        installClose.addEventListener('click', () => {
            installPrompt.classList.remove('show');
        });
    }

    // Listen for app installed event
    window.addEventListener('appinstalled', () => {
        console.log('Nova AI was installed.');
        installPrompt.classList.remove('show');
        deferredPrompt = null;
    });

    // Register service worker
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('ServiceWorker registered:', registration.scope);
                })
                .catch(error => {
                    console.log('ServiceWorker registration failed:', error);
                });
        });
    }
}

/* =====================================================
   Framework Chip Selection
   ===================================================== */
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('chip') && !e.target.classList.contains('chip-active')) {
        // Get parent container
        const container = e.target.closest('.framework-chips');
        if (container) {
            // Remove active from all chips in this container
            container.querySelectorAll('.chip').forEach(chip => {
                chip.classList.remove('chip-active');
            });
            // Add active to clicked chip
            e.target.classList.add('chip-active');
        }
    }
});

/* =====================================================
   Header Scroll Effect
   ===================================================== */
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        header.style.background = 'rgba(10, 10, 15, 0.95)';
    } else {
        header.style.background = 'rgba(10, 10, 15, 0.8)';
    }

    lastScroll = currentScroll;
});

/* =====================================================
   Intersection Observer for Animations
   ===================================================== */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.section-header, .feature-panel, .testimonial-card, .faq-item').forEach(el => {
    el.classList.add('animate-target');
    observer.observe(el);
});

// Add CSS for animation targets
const style = document.createElement('style');
style.textContent = `
    .animate-target {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    .animate-target.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

/* =====================================================
   Generate App Button - Interactive Demo
   ===================================================== */
function initGenerateButton() {
    const submitButtons = document.querySelectorAll('.prompt-submit');
    const promptInputs = document.querySelectorAll('.prompt-input');

    // Create modal for demo response
    const modal = document.createElement('div');
    modal.className = 'generate-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <span class="modal-icon">✦</span>
                <h3>Building Your App...</h3>
            </div>
            <div class="modal-body">
                <div class="progress-container">
                    <div class="progress-bar"></div>
                </div>
                <div class="progress-steps">
                    <div class="step active" data-step="1">
                        <span class="step-icon">🔍</span>
                        <span class="step-text">Analyzing your idea...</span>
                    </div>
                    <div class="step" data-step="2">
                        <span class="step-icon">🎨</span>
                        <span class="step-text">Designing UI/UX...</span>
                    </div>
                    <div class="step" data-step="3">
                        <span class="step-icon">⚙️</span>
                        <span class="step-text">Generating code...</span>
                    </div>
                    <div class="step" data-step="4">
                        <span class="step-icon">🚀</span>
                        <span class="step-text">Preparing deployment...</span>
                    </div>
                </div>
                <div class="success-message" style="display: none;">
                    <span class="success-icon">✅</span>
                    <h4>Your app is ready!</h4>
                    <p class="app-description"></p>
                    <button class="btn btn-primary close-modal">View Your App</button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    // Add modal styles
    const modalStyle = document.createElement('style');
    modalStyle.textContent = `
        .generate-modal {
            display: none;
            position: fixed;
            inset: 0;
            z-index: 2000;
            align-items: center;
            justify-content: center;
        }
        .generate-modal.show {
            display: flex;
        }
        .modal-overlay {
            position: absolute;
            inset: 0;
            background: rgba(0, 0, 0, 0.8);
            backdrop-filter: blur(10px);
        }
        .modal-content {
            position: relative;
            background: rgba(20, 20, 35, 0.95);
            backdrop-filter: blur(40px);
            border: 1px solid rgba(255, 255, 255, 0.15);
            border-radius: 1.5rem;
            padding: 2rem;
            max-width: 500px;
            width: 90%;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        }
        .modal-header {
            display: flex;
            align-items: center;
            gap: 1rem;
            margin-bottom: 1.5rem;
        }
        .modal-icon {
            font-size: 2rem;
            background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            animation: pulse 2s ease-in-out infinite;
        }
        .modal-header h3 {
            font-size: 1.5rem;
            font-weight: 700;
            color: white;
            margin: 0;
        }
        .progress-container {
            height: 6px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 3px;
            margin-bottom: 1.5rem;
            overflow: hidden;
        }
        .progress-bar {
            height: 100%;
            width: 0%;
            background: linear-gradient(90deg, #7c3aed 0%, #06b6d4 100%);
            border-radius: 3px;
            transition: width 0.5s ease;
        }
        .progress-steps {
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
        }
        .step {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            padding: 0.75rem;
            background: rgba(255, 255, 255, 0.03);
            border-radius: 0.5rem;
            opacity: 0.4;
            transition: all 0.3s ease;
        }
        .step.active {
            opacity: 1;
            background: rgba(124, 58, 237, 0.15);
            border: 1px solid rgba(124, 58, 237, 0.3);
        }
        .step.completed {
            opacity: 0.7;
        }
        .step.completed .step-icon::after {
            content: '✓';
            position: absolute;
            right: -5px;
            bottom: -2px;
            font-size: 0.6rem;
            background: #22c55e;
            border-radius: 50%;
            width: 12px;
            height: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .step-icon {
            position: relative;
            font-size: 1.25rem;
        }
        .step-text {
            color: rgba(255, 255, 255, 0.8);
            font-size: 0.9rem;
        }
        .success-message {
            text-align: center;
            padding: 1.5rem;
        }
        .success-icon {
            font-size: 3rem;
            display: block;
            margin-bottom: 1rem;
        }
        .success-message h4 {
            font-size: 1.5rem;
            color: white;
            margin: 0 0 0.5rem 0;
        }
        .app-description {
            color: rgba(255, 255, 255, 0.6);
            margin-bottom: 1.5rem;
        }
        .close-modal {
            width: 100%;
        }
        @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
        }
    `;
    document.head.appendChild(modalStyle);

    // Handle submit button clicks
    submitButtons.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            const input = promptInputs[index];
            const prompt = input ? input.value.trim() : '';

            if (!prompt) {
                // Show error feedback
                if (input) {
                    input.style.borderColor = '#ef4444';
                    input.placeholder = 'Please describe your app idea first...';
                    setTimeout(() => {
                        input.style.borderColor = '';
                        input.placeholder = "Describe your dream app... e.g., 'A fitness tracking app with workout plans and progress charts'";
                    }, 2000);
                }
                return;
            }

            // Show modal and start animation
            showGenerateAnimation(modal, prompt);
        });
    });

    // Redirect to signup
    const closeBtn = modal.querySelector('.close-modal');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            window.location.assign('signup.html');
        });
    }

    modal.querySelector('.modal-overlay').addEventListener('click', () => {
        modal.classList.remove('show');
        resetModal(modal);
    });
}

function showGenerateAnimation(modal, prompt) {
    modal.classList.add('show');

    const progressBar = modal.querySelector('.progress-bar');
    const steps = modal.querySelectorAll('.step');
    const progressSteps = modal.querySelector('.progress-steps');
    const successMessage = modal.querySelector('.success-message');
    const appDescription = modal.querySelector('.app-description');

    // Reset
    progressBar.style.width = '0%';
    steps.forEach(s => s.classList.remove('active', 'completed'));
    steps[0].classList.add('active');
    progressSteps.style.display = 'flex';
    successMessage.style.display = 'none';

    // Animate through steps
    let currentStep = 0;
    const stepDuration = 1000;

    const interval = setInterval(() => {
        currentStep++;
        const progress = (currentStep / 4) * 100;
        progressBar.style.width = `${progress}%`;

        // Update steps
        steps.forEach((step, i) => {
            if (i < currentStep) {
                step.classList.remove('active');
                step.classList.add('completed');
            } else if (i === currentStep) {
                step.classList.add('active');
            }
        });

        if (currentStep >= 4) {
            clearInterval(interval);

            // Show success after a brief delay
            setTimeout(() => {
                progressSteps.style.display = 'none';
                successMessage.style.display = 'block';
                appDescription.textContent = `We've created a ${getAppType(prompt)} based on your prompt: "${prompt.substring(0, 50)}${prompt.length > 50 ? '...' : ''}"`;
            }, 500);
        }
    }, stepDuration);
}

function resetModal(modal) {
    const progressBar = modal.querySelector('.progress-bar');
    const steps = modal.querySelectorAll('.step');
    const progressSteps = modal.querySelector('.progress-steps');
    const successMessage = modal.querySelector('.success-message');

    progressBar.style.width = '0%';
    steps.forEach(s => s.classList.remove('active', 'completed'));
    progressSteps.style.display = 'flex';
    successMessage.style.display = 'none';
}

function getAppType(prompt) {
    const lowerPrompt = prompt.toLowerCase();
    if (lowerPrompt.includes('fitness') || lowerPrompt.includes('workout')) return 'fitness app';
    if (lowerPrompt.includes('shop') || lowerPrompt.includes('store') || lowerPrompt.includes('ecommerce')) return 'e-commerce store';
    if (lowerPrompt.includes('dashboard')) return 'dashboard';
    if (lowerPrompt.includes('portfolio')) return 'portfolio website';
    if (lowerPrompt.includes('blog')) return 'blog platform';
    if (lowerPrompt.includes('social')) return 'social app';
    if (lowerPrompt.includes('landing')) return 'landing page';
    if (lowerPrompt.includes('saas')) return 'SaaS platform';
    return 'custom application';
}

/* =====================================================
   Cursor Trail Animation
   ===================================================== */
function initCursorTrail() {
    // Skip on touch devices for performance
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

    // Create canvas for cursor trail
    const canvas = document.createElement('canvas');
    canvas.id = 'cursor-trail-canvas';
    canvas.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 9999;
    `;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouseX = 0;
    let mouseY = 0;
    let animationId;

    // Resize canvas to window
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle class
    class Particle {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.size = Math.random() * 12 + 6;
            this.speedX = (Math.random() - 0.5) * 1;
            this.speedY = (Math.random() - 0.5) * 1;
            this.life = 1;
            this.decay = 0.015 + Math.random() * 0.01;
            // Use purple/cyan gradient colors
            this.hue = Math.random() > 0.5 ? 270 : 185; // Purple or cyan
            this.saturation = 80 + Math.random() * 20;
            this.lightness = 50 + Math.random() * 20;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.life -= this.decay;
            this.size *= 0.97;
        }

        draw() {
            if (this.life <= 0) return;

            ctx.save();
            ctx.globalAlpha = this.life * 0.6;

            // Draw glow
            const gradient = ctx.createRadialGradient(
                this.x, this.y, 0,
                this.x, this.y, this.size
            );
            gradient.addColorStop(0, `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, 0.8)`);
            gradient.addColorStop(0.5, `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, 0.3)`);
            gradient.addColorStop(1, `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, 0)`);

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        }
    }

    // Track mouse movement
    let lastMouseUpdate = 0;
    const throttleMs = 16; // ~60fps

    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastMouseUpdate < throttleMs) return;
        lastMouseUpdate = now;

        mouseX = e.clientX;
        mouseY = e.clientY;

        // Add new particles at mouse position
        for (let i = 0; i < 2; i++) {
            particles.push(new Particle(mouseX, mouseY));
        }

        // Limit particles for performance
        if (particles.length > 60) {
            particles = particles.slice(-60);
        }
    });

    // Animation loop
    function animate() {
        // Clear canvas with slight fade for trail effect
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Update and draw particles
        particles = particles.filter(p => p.life > 0);
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        animationId = requestAnimationFrame(animate);
    }

    animate();

    // Cleanup on page unload
    window.addEventListener('beforeunload', () => {
        cancelAnimationFrame(animationId);
    });
}
