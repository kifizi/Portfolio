/* The page and full-size image links also work with JavaScript disabled. */
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const viewer = document.querySelector('#image-viewer');
const viewerImage = document.querySelector('#viewer-image');
const viewerCaption = document.querySelector('#viewer-caption');
const closeButton = document.querySelector('.viewer-close');
let lastImageLink;

if (viewer && typeof viewer.showModal === 'function') {
  document.querySelectorAll('a[data-viewer]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      lastImageLink = link;
      viewerImage.src = link.href;
      viewerImage.alt = link.querySelector('img').alt;
      viewerCaption.textContent = link.dataset.caption;
      viewer.showModal();
      document.body.classList.add('viewer-open');
      closeButton.focus();
    });
  });
  closeButton.addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) {
      const bounds = viewer.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
    }
  });
  viewer.addEventListener('close', () => {
    document.body.classList.remove('viewer-open');
    lastImageLink?.focus({ preventScroll: true });
  });
}
