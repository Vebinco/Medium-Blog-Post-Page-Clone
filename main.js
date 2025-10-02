document.addEventListener('DOMContentLoaded', () => {
    const scrollProgressBar = document.getElementById('scroll-progress-bar');
    const clapBtn = document.getElementById('clap-btn');
    const articleSections = document.querySelectorAll('.fade-in-section');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    // 1. Mobile Menu Toggle
    mobileMenuBtn.addEventListener('click', () => {
        const isMenuOpen = mobileMenu.classList.contains('is-open');
        
        if (isMenuOpen) {
            mobileMenu.classList.remove('is-open');
            // Allow animation to finish before hiding
            setTimeout(() => {
                mobileMenu.classList.add('hidden');
            }, 500); 
        } else {
            mobileMenu.classList.remove('hidden');
            // Use a small timeout to allow the element to be rendered before adding the class that triggers the transition
            setTimeout(() => {
                mobileMenu.classList.add('is-open');
            }, 10);
        }
    });

    // 2. Scroll Progress Bar
    const updateScrollProgress = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        scrollProgressBar.style.width = `${scrollPercent}%`;
    };

    window.addEventListener('scroll', updateScrollProgress);

    // 2. Animated Clap Button
    clapBtn.addEventListener('click', () => {
        clapBtn.classList.add('is-clapping');
        // Create and animate particles
        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.classList.add('clap-particle');
            document.body.appendChild(particle);

            const size = Math.floor(Math.random() * 15 + 5);
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            
            const destinationX = (Math.random() - 0.5) * 2 * 100;
            const destinationY = (Math.random() - 0.5) * 2 * 100;

            const animation = particle.animate([
                { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
                { transform: `translate(calc(-50% + ${destinationX}px), calc(-50% + ${destinationY}px)) scale(0)`, opacity: 0 }
            ], {
                duration: 600 + Math.random() * 400,
                easing: 'cubic-bezier(0.17, 0.88, 0.32, 1.275)',
                delay: Math.random() * 100
            });
            
            animation.onfinish = () => particle.remove();
        }
    });

    clapBtn.addEventListener('animationend', () => {
        clapBtn.classList.remove('is-clapping');
    });

    // 3. Fade-in on Scroll for Sections
    const fadeInObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    articleSections.forEach(section => {
        fadeInObserver.observe(section);
    });
});