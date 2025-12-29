document.addEventListener('DOMContentLoaded', () => {
    
    // Elements
    const searchInput = document.getElementById('course-search');
    const courseCards = document.querySelectorAll('.course-card');
    const homeLink = document.getElementById('home-link');
    const contactLink = document.getElementById('contact-link');
    const footer = document.getElementById('contact-footer');

    // 1. Smooth Scroll: Home
    homeLink.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 2. Smooth Scroll: Contact (Footer)
    contactLink.addEventListener('click', (e) => {
        e.preventDefault();
        footer.scrollIntoView({ behavior: 'smooth' });
    });

    // 3. Real-time Search Filter
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase().trim();

        courseCards.forEach(card => {
            const title = card.querySelector('.course-title').textContent.toLowerCase();
            
            if (title.includes(term)) {
                card.style.display = "flex";
            } else {
                card.style.display = "none";
            }
        });

        // Hide empty categories
        const categories = document.querySelectorAll('.category-section');
        categories.forEach(cat => {
            const visibleCards = cat.querySelectorAll('.course-card[style="display: flex;"]');
            const allCardsInCat = cat.querySelectorAll('.course-card');
            
            // Logic to handle categories where some or all cards are hidden
            let hasVisible = false;
            allCardsInCat.forEach(c => {
                if (c.style.display !== "none") hasVisible = true;
            });
            
            cat.style.display = hasVisible ? "block" : "none";
        });
    });
});