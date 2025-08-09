const images = Array.from(document.querySelectorAll('.card img'));
let currentIndex = 0;

function filterGallery(category) {
  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    if (category === 'all' || card.classList.contains(category)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

function openLightbox(img) {
  currentIndex = images.indexOf(img);
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  lightboxImg.src = img.src;
  lightbox.style.display = 'flex';
}

function closeLightbox(event) {
  // prevent closing when clicking the image or buttons
  if (event.target.tagName !== 'IMG' && !event.target.classList.contains('nav')) {
    document.getElementById('lightbox').style.display = 'none';
  }
}

function showNext(event) {
  event.stopPropagation();
  currentIndex = (currentIndex + 1) % images.length;
  document.getElementById('lightbox-img').src = images[currentIndex].src;
}

function showPrev(event) {
  event.stopPropagation();
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  document.getElementById('lightbox-img').src = images[currentIndex].src;
}

