/* ---------- Smooth scroll ---------- */
document.addEventListener('click', (e) => {
  const el = e.target.closest('a[href^="#"]');
  if (!el) return;
  const href = el.getAttribute('href');
  if (href === '#' || href === '#!') return;
  const target = document.querySelector(href);
  if (target) {
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    setTimeout(() => target.removeAttribute('tabindex'), 1000);
  }
});

/* ---------- Scripture rotation ---------- */
const scriptures = [
  '"I can do all things through Christ who strengthens me." — Philippians 4:13',
  '"For God so loved the world that He gave His only Son." — John 3:16',
  '"The Lord is my shepherd; I shall not want." — Psalm 23:1',
  '"Trust in the Lord with all your heart." — Proverbs 3:5',
  '"Be strong and courageous." — Joshua 1:9',
  '"Delight yourself in the Lord and He will give you the desires of your heart." — Psalm 37:4'
];
const scriptureEl = document.getElementById('scripture');
function rotateScripture() {
  if (!scriptureEl) return;
  const idx = Math.floor(Math.random() * scriptures.length);
  scriptureEl.textContent = scriptures[idx];
  scriptureEl.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
}
setInterval(rotateScripture, 7000);
rotateScripture();

/* ---------- Footer year auto-update ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});







// Simple fade-in animation on scroll
const mapSection = document.querySelector('.map-container');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      mapSection.style.opacity = '1';
      mapSection.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.3 });

mapSection.style.opacity = '0';
mapSection.style.transform = 'translateY(40px)';
mapSection.style.transition = 'all 0.8s ease';

observer.observe(mapSection);
