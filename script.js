document.addEventListener('DOMContentLoaded', () => {

    // --- 1. TYPING EFFECT FOR HERO SECTION ---
    const typingElement = document.querySelector('.typing-effect');
    const titles = ["AI Prompt Engineer", "Creative Technologist", "Data Analyst"];
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentTitle = titles[titleIndex];
        let displayText = '';

        if (isDeleting) {
            displayText = currentTitle.substring(0, charIndex - 1);
            charIndex--;
        } else {
            displayText = currentTitle.substring(0, charIndex + 1);
            charIndex++;
        }

        typingElement.textContent = displayText;

        let typeSpeed = isDeleting ? 100 : 200;

        if (!isDeleting && charIndex === currentTitle.length) {
            typeSpeed = 2000; // Pause at the end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
            typeSpeed = 500; // Pause before starting new word
        }

        setTimeout(type, typeSpeed);
    }
    type();


    // --- 2. PARTICLE.JS BACKGROUND ---
    particlesJS('particles-js', {
      "particles": {
        "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
        "color": { "value": "#00ffff" },
        "shape": { "type": "circle" },
        "opacity": { "value": 0.5, "random": false },
        "size": { "value": 3, "random": true },
        "line_linked": { "enable": true, "distance": 150, "color": "#00ffff", "opacity": 0.4, "width": 1 },
        "move": { "enable": true, "speed": 2, "direction": "none", "random": false, "straight": false, "out_mode": "out", "bounce": false }
      },
      "interactivity": { "detect_on": "canvas", "events": { "onhover": { "enable": true, "mode": "repulse" }, "onclick": { "enable": true, "mode": "push" }, "resize": true } },
      "retina_detect": true
    });


    // --- 3. SCROLL-BASED ANIMATIONS & ACTIVE NAV LINK ---
    const sections = document.querySelectorAll('.content-section');
    const navLinks = document.querySelectorAll('.nav-link');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.4 // 40% of the section must be visible
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add 'visible' class for fade-in animation
                entry.target.classList.add('visible');

                // Update active navigation link
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });


    // --- 4. INTERACTIVE EXPERIENCE TIMELINE ---
    const timelineHeaders = document.querySelectorAll('.timeline-header');
    
    // Auto-expand the first timeline item by default
    const firstDetail = document.querySelector('.timeline-details');
    if(firstDetail) {
        firstDetail.classList.add('active');
    }

    timelineHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const detail = header.nextElementSibling;
            detail.classList.toggle('active');

            // Optional: Close others when one is opened
            timelineHeaders.forEach(otherHeader => {
                if (otherHeader !== header) {
                    otherHeader.nextElementSibling.classList.remove('active');
                }
            });
        });
    });

    
    // --- 5. PROJECT FILTERING ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            // Show/hide cards
            projectCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.classList.remove('hide');
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });


    // --- 6. COPY EMAIL TO CLIPBOARD ---
    const copyBtn = document.getElementById('copy-email-btn');
    const emailAddress = document.getElementById('email-address').textContent;

    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(emailAddress).then(() => {
            const originalIcon = copyBtn.innerHTML;
            copyBtn.innerHTML = '<i class="fas fa-check"></i>';
            setTimeout(() => {
                copyBtn.innerHTML = originalIcon;
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy email: ', err);
            alert('Failed to copy email.');
        });
    });

});