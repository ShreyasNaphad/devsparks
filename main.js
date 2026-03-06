/* 
  DevSparks Agency Landing Page - JS
*/

document.addEventListener('DOMContentLoaded', () => {

    // 1. Scroll animations using Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing once faded in
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in-up');
    fadeElements.forEach(el => observer.observe(el));

    // 2. Header background styling on scroll
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(10, 10, 15, 0.85)';
            header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
        } else {
            header.style.backgroundColor = 'rgba(10, 10, 15, 0.6)';
            header.style.boxShadow = 'none';
        }
    });

    // 3. Dynamic Typing Effect 
    // The CSS animation handles the cursor and width, JS handles text rotation
    const typingText = document.getElementById('typing-text');
    const strings = [
        "AI Products / ML Models / RAG Systems",
        "Predictive Analytics / Data Pipelines",
        "Computer Vision / NLP Workflows"
    ];
    let currentIndex = 0;

    // Change the text right when the CSS animation cycle is at 0 width
    // The CSS animation takes 8s total. Width is 0 at ~60-75% and 0-15% of the keyframe.
    // It's easier to just swap the text on a set interval synced with the animation length.
    setInterval(() => {
        currentIndex = (currentIndex + 1) % strings.length;
        if(typingText) {
            // Need to briefly restart animation to ensure sync if we manipulate dom
            typingText.style.animation = 'none';
            typingText.textContent = strings[currentIndex];
            // Trigger reflow
            void typingText.offsetWidth;
            typingText.style.animation = 'typing 8s steps(40, end) infinite, blink-caret .75s step-end infinite';
        }
    }, 8000);

    // 4. Mobile Menu Toggle Placeholder
    const menuBtn = document.querySelector('.menu-btn');
    if(menuBtn) {
        menuBtn.addEventListener('click', () => {
            alert("Mobile menu opened! (Placeholder functionality)");
        });
    }

});
