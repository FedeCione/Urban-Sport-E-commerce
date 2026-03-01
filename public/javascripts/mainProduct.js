// Product detail page: image gallery and interactions
document.addEventListener('DOMContentLoaded', () => {
  const showcase = document.getElementById('img-showcase');
  if (!showcase) return;

  document.querySelectorAll('.img-select .img-item a').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const idx = parseInt(link.dataset.id) - 1;
      showcase.style.transform = `translateX(-${idx * 100}%)`;

      // Active thumbnail
      document.querySelectorAll('.img-item a').forEach(a => a.classList.remove('active'));
      link.classList.add('active');
    });
  });
});
