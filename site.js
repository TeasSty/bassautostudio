const lightbox = document.querySelector('#lightbox');
const preview = lightbox.querySelector('img');

for (const button of document.querySelectorAll('.zoom')) {
  button.addEventListener('click', () => {
    const photo = button.querySelector('img');
    preview.src = photo.currentSrc;
    preview.alt = photo.alt;
    lightbox.showModal();
  });
}

lightbox.querySelector('.close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});

