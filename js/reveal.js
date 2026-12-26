const revealItems = document.querySelectorAll('.card, .gallery-item, .contact-list, .timeline-card');

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

revealItems.forEach(function (item) {
    item.classList.add('reveal');
    observer.observe(item);
});