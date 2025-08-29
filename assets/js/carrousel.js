const carousel = document.querySelector('.bg-header');

const images = carousel.querySelectorAll('img');
let currentIndex = 0;

function showImage(index) {
  images.forEach((img, i) => {
    img.style.display = i === index ? 'block' : 'none';
  });
}

showImage(currentIndex);