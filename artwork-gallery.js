const slides = Array.from(document.querySelectorAll('[data-slide]'));
const lightbox = document.querySelector('[data-art-dialog]');
const image = lightbox.querySelector('img');
const caption = lightbox.querySelector('[data-caption]');
const count = lightbox.querySelector('[data-count]');

let activeIndex = 0;

function showSlide(index) {
  activeIndex = (index + slides.length) % slides.length;
  const slide = slides[activeIndex];

  image.src = slide.href;
  image.alt = slide.querySelector('img').alt;
  caption.textContent = slide.querySelector('span').textContent;
  count.textContent = `${activeIndex + 1} / ${slides.length}`;
}

slides.forEach((slide, index) => {
  slide.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    showSlide(index);
    lightbox.showModal();
  });
});

for (const button of lightbox.querySelectorAll('[data-step]')) {
  button.addEventListener('click', () => showSlide(activeIndex + Number(button.dataset.step)));
}

lightbox.addEventListener('keydown', event => {
  const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (step) {
    event.preventDefault();
    showSlide(activeIndex + step);
  }
});

lightbox.querySelector('[data-close]').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});
