document.addEventListener('DOMContentLoaded', () => {
    
    /* =========================================
       Custom Cursor Logic
       ========================================= */
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    // Check if device supports touch (disable custom cursor for mobile)
    const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    
    if (!isTouchDevice) {
        let mouseX = 0, mouseY = 0;
        let followerX = 0, followerY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Instantly move primary cursor
            cursor.style.left = `${mouseX}px`;
            cursor.style.top = `${mouseY}px`;
        });
        
        // Smoothly animate follower using requestAnimationFrame
        const animateCursor = () => {
            // Easing factor
            const dx = mouseX - followerX;
            const dy = mouseY - followerY;
            followerX += dx * 0.15;
            followerY += dy * 0.15;
            
            cursorFollower.style.left = `${followerX}px`;
            cursorFollower.style.top = `${followerY}px`;
            
            requestAnimationFrame(animateCursor);
        };
        
        animateCursor();
        
        // Add hover effect for interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .cursor-hover');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('hovering-link'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('hovering-link'));
        });
    } else {
        // Hide cursors on touch devices
        cursor.style.display = 'none';
        cursorFollower.style.display = 'none';
        document.body.style.cursor = 'auto';
    }

    /* =========================================
       Navbar Scroll Effect
       ========================================= */
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* =========================================
       Intersection Observer for Scroll Animations
       ========================================= */
    const revealElements = document.querySelectorAll('.reveal-text, .reveal-fade, .reveal-up');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                // Optional: Stop observing after reveal for one-time animation
                // observer.unobserve(entry.target); 
            }
        });
    }, revealOptions);
    
    revealElements.forEach(el => revealObserver.observe(el));
    
    // Trigger initial animations on load
    setTimeout(() => {
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle && heroTitle.parentElement) {
            heroTitle.parentElement.classList.add('is-revealed');
        }
        document.querySelectorAll('.hero-bottom .reveal-fade').forEach(el => el.classList.add('is-revealed'));
    }, 100);

    /* =========================================
       Card Hover Effect (Spotlight)
       ========================================= */
    const cards = document.querySelectorAll('.service-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    /* =========================================
       Simple Parallax Effect for Images
       ========================================= */
    const parallaxImages = document.querySelectorAll('.parallax-img');
    
    window.addEventListener('scroll', () => {
        if (isTouchDevice || window.innerWidth < 768) return; // Disable on small screens
        
        parallaxImages.forEach(img => {
            const wrapper = img.parentElement;
            const rect = wrapper.getBoundingClientRect();
            const viewHeight = window.innerHeight;
            
            // Only calc if element is in viewport
            if (rect.top <= viewHeight && rect.bottom >= 0) {
                // Percentage of scroll relative to viewport
                const scrollProgress = 1 - (rect.top / viewHeight); 
                // Move from -10% to +10%
                const translateY = -10 + (scrollProgress * 20);
                
                // Add transform, preserving the initial shift defined in CSS
                img.style.transform = `translateY(${translateY}%) scale(1.05)`;
            }
        });
    });
});
