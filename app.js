/* Exelyn — portofolio pribadi, tanpa dependensi */

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- topbar ---------- */
const topbar = document.getElementById('topbar');
const onScrollBar = () => topbar.classList.toggle('is-stuck', window.scrollY > 24);
onScrollBar();
window.addEventListener('scroll', onScrollBar, { passive: true });

/* ---------- menu mobile ---------- */
const menuBtn = document.querySelector('.menu-btn');
const menu = document.getElementById('mobile-menu');

if (menuBtn && menu) {
  const setMenu = (open) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    menu.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  };

  menuBtn.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 860 && !menu.hidden) setMenu(false); });
}

/* ---------- reveal saat digulir ---------- */
const reveals = document.querySelectorAll('.reveal');

if (reduce || !('IntersectionObserver' in window)) {
  reveals.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
  reveals.forEach((el) => io.observe(el));
}

/* ---------- tahun di footer ---------- */
const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());
