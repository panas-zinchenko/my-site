const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox.querySelector('img');
const closeButton = lightbox.querySelector('.lightbox-close');
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(function (item) {
    item.addEventListener('click', function () {
        const image = item.querySelector('img');
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightbox.showModal();
    });
});

closeButton.addEventListener('click', function () {
    lightbox.close();
});

lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) {
        lightbox.close();
    }
});