document.addEventListener('DOMContentLoaded', function () {
    const slides = document.querySelectorAll('.ad-slide');
    const dots = document.querySelectorAll('.dot');
    let currentIndex = 0;
    let slideInterval;

    slides.forEach(slide => {
        slide.style.display = 'none';
    });

    function showSlide(index) {
        slides.forEach(slide => {
            slide.style.display = 'none';
        });

        dots.forEach(dot => {
            dot.classList.remove('active');
        });

        slides[index].style.display = 'block';
        dots[index].classList.add('active');
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        showSlide(currentIndex);
    }

    function startAutoSlide() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 3000);
    }

    function stopAutoSlide() {
        clearInterval(slideInterval);
    }

    dots.forEach(dot => {
        dot.addEventListener('click', function () {
            stopAutoSlide();
            currentIndex = Number(this.dataset.index);
            showSlide(currentIndex);
            startAutoSlide();
        });
    });

    const slider = document.querySelector('.ad-slider');
    slider.addEventListener('mouseenter', stopAutoSlide);
    slider.addEventListener('mouseleave', startAutoSlide);

    showSlide(currentIndex);
    startAutoSlide();
});