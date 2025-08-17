// Simple page transition / interaction hooks
document.addEventListener('DOMContentLoaded', () => {
  // Animate nav on scroll
  const nav = document.querySelector('.nav');
  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > lastY) nav.style.transform = 'translateY(-6px)';
    else nav.style.transform = 'translateY(0)';
    lastY = y;
  });

  // Auto-hide flashes
  document.querySelectorAll('.flash').forEach(el => {
    setTimeout(() => el.style.display = 'none', 3500);
  });
});
