document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                navLinks.classList.remove('active');
            }
        });
    });

    // Form submit
    const form = document.querySelector('.contact-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Mesajın alındı! Çaycan seni selamlıyor ☕🚀');
        form.reset();
    });

    // Fun random fact
    const facts = [
        "Çaycan'ın en sevdiği şey çay ve Muzlu Oralet!",
        "Çenetuğ aslında bir lama... ya da öyle mi?",
        "Okulda her gün yeni bir absürt olay yaşanır.",
        "Göktuğ Arslan neredeyse tüm karakterleri seslendiriyor!"
    ];
    console.log("Günün Çaycan Gerçeği: " + facts[Math.floor(Math.random() * facts.length)]);
});