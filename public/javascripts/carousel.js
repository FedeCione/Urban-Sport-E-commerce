function showSlides(number) {
  let i;
  const slides = document.getElementsByClassName('slides');
  const dots = document.getElementsByClassName('dot');

  if (!slides.length) return; // no banner slides in the DOM — bail out

  if (number > slides.length) slideIndex = 1;
  if (number < 1) slideIndex = slides.length;

  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = 'none';
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(' dot-active', '');
  }

  slides[slideIndex - 1].style.display = 'block';
  if (dots[slideIndex - 1]) dots[slideIndex - 1].className += ' dot-active';
}

let slideIndex = 1; // Establece el slide inicial
showSlides(slideIndex);

// Controles de anterior y siguiente
function plusSlides(number) {
  showSlides(slideIndex += number);
}

// Controles de imagen en miniatura
function currentSlide(number) {
  showSlides(slideIndex = number);
}

/* EXTRAAAA */

setInterval(() => {
  currentSlide(slideIndex + 1);
}, 5000);
