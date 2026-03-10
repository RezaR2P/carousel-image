// get element HTML
const carouselSlide = document.querySelector('.carousel-slide');
const carouselImages = document.querySelectorAll('.carousel-slide img');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

const indicators = document.querySelectorAll('.indicator');

let currentIndex = 0;
const totalImages = carouselImages.length;
let autoSlideInterval;

if (!carouselSlide || !prevBtn || !nextBtn || totalImages === 0) {
  throw new Error('Carousel elements are missing. Check HTML class names.');
}

const updateCarousel = () => {
  carouselSlide.style.transform = `translateX(${-currentIndex * 100}%)`;

  // Update indicators
  indicators.forEach((indicator, i) => {
    if (i === currentIndex) {
      indicator.classList.add('active');
    } else {
      indicator.classList.remove('active');
    }
  });
};

const nextSlide = () => {
  currentIndex = (currentIndex + 1) % totalImages;
  updateCarousel();
  resetAutoSlide();
};

const prevSlide = () => {
  currentIndex = (currentIndex - 1 + totalImages) % totalImages;
  updateCarousel();
  resetAutoSlide();
};

const resetAutoSlide = () => {
  clearInterval(autoSlideInterval);
  autoSlideInterval = setInterval(nextSlide, 5000);
};

// Event listeners
nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

// Start auto sliding
autoSlideInterval = setInterval(nextSlide, 5000);

// Ensure initial indicator state is synced with current slide.
updateCarousel();

// Optional: Add click event to indicators
indicators.forEach((indicator, index) => {
  indicator.addEventListener('click', () => {
    currentIndex = index;
    updateCarousel();
    resetAutoSlide();
  });
});
