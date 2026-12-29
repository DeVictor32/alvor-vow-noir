/* ============================================================
   CONFIG — Edit your site here.
   Change only the words inside the quotes. Keep every comma.
   Photos: replace the files in the images folder with yours,
   keeping the same names — or write the new name here.
   A photo whose name is misspelled simply does not appear.
   ============================================================ */
const CONFIG = {
  photographerName: "Sofia Almeida",

  photos: [
    { file: "gallery-1.jpg", category: "couples", caption: "Ines & Robbe — Antwerp, November" },
    { file: "gallery-2.jpg", category: "couples", caption: "Clara & Tomás — Ghent, after dark" },
    { file: "gallery-3.jpg", category: "details", caption: "The bouquet — deep reds and black foliage" },
    { file: "gallery-4.jpg", category: "night", caption: "First dance — Maren & Jules" },
    { file: "gallery-5.jpg", category: "night", caption: "By candlelight — the wedding table" },
    { file: "gallery-6.jpg", category: "details", caption: "The room before the guests arrive" },
    { file: "gallery-7.jpg", category: "couples", caption: "The violet room — Ines & Robbe" },
    { file: "gallery-8.jpg", category: "couples", caption: "Golden hour, gone — portrait at dusk" },
    { file: "gallery-9.jpg", category: "details", caption: "Rings and dark roses" },
    { file: "gallery-10.jpg", category: "couples", caption: "The vow — Clara & Tomás" },
    { file: "gallery-11.jpg", category: "night", caption: "After midnight — the party" },
    { file: "gallery-12.jpg", category: "couples", caption: "Her, waiting — bridal portrait" },
    { file: "gallery-13.jpg", category: "details", caption: "Table Nº 4 — styling detail" },
    { file: "gallery-14.jpg", category: "couples", caption: "The dress — portrait study" },
    { file: "gallery-15.jpg", category: "night", caption: "City lights — Brussels at night" },
    { file: "gallery-16.jpg", category: "details", caption: "Dark florals — arrangement study" },
    { file: "gallery-17.jpg", category: "couples", caption: "Getting ready — Maren" },
    { file: "gallery-18.jpg", category: "night", caption: "Last frame of the night" }
  ]
};


/* Build the gallery from CONFIG. */
const gallery = document.getElementById('gallery');

CONFIG.photos.forEach((photo, index) => {
  const figure = document.createElement('figure');
  figure.className = 'photo';
  figure.dataset.category = photo.category;

  const img = document.createElement('img');
  img.src = 'images/' + photo.file;
  img.alt = photo.caption;
  img.loading = index < 2 ? 'eager' : 'lazy';
  img.onerror = () => figure.remove();

  const caption = document.createElement('figcaption');
  caption.textContent = photo.caption;

  figure.appendChild(img);
  figure.appendChild(caption);
  gallery.appendChild(figure);
});

/* The photographer's name comes from CONFIG. */
document.querySelector('.logo').textContent = CONFIG.photographerName;
document.querySelector('.hero-name').textContent = CONFIG.photographerName;
document.title = CONFIG.photographerName + ' — Wedding Photography';









const header = document.getElementById('siteHeader');
let lastY = window.scrollY;
window.addEventListener('scroll', () => { const y = window.scrollY; header.classList.toggle('scrolled', y > 40); header.classList.toggle('hidden', y > 180 && y > lastY); lastY = y; }, { passive: true });

const revealObserver = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); } }); }, { rootMargin: '0px 0px 500px 0px', threshold: 0 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const filterBtns = document.querySelectorAll('.filter-btn');
const photos = document.querySelectorAll('.photo');
filterBtns.forEach(btn => btn.addEventListener('click', () => { filterBtns.forEach(b => b.classList.remove('active')); btn.classList.add('active'); const f = btn.dataset.filter; photos.forEach(p => p.classList.toggle('hide', f !== 'all' && p.dataset.category !== f)); }));

const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('img');
function closeLightbox() { lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lightbox-open'); }
photos.forEach(p => p.addEventListener('click', () => { const img = p.querySelector('img'); lightboxImg.src = img.src; lightboxImg.alt = img.alt; lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden', 'false'); document.body.classList.add('lightbox-open'); }));
lightbox.addEventListener('click', e => { if (e.target === lightbox || e.target.classList.contains('lightbox-close')) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

document.querySelectorAll('.faq-item').forEach(item => { const q = item.querySelector('.faq-question'); const a = item.querySelector('.faq-answer'); q.addEventListener('click', () => { const open = item.classList.contains('open'); document.querySelectorAll('.faq-item').forEach(i => { i.classList.remove('open'); i.querySelector('.faq-answer').style.maxHeight = null; i.querySelector('.faq-question').setAttribute('aria-expanded', 'false'); }); if (!open) { item.classList.add('open'); a.style.maxHeight = a.scrollHeight + 'px'; q.setAttribute('aria-expanded', 'true'); } }); });

const form = document.getElementById('bookingForm');
const note = document.getElementById('formNote');
form.addEventListener('submit', e => { e.preventDefault(); if (!form.checkValidity()) { note.textContent = 'Please complete your names, email, date and venue so ' + CONFIG.photographerName.split(' ')[0] + ' can reply.'; form.reportValidity(); return; } note.textContent = 'Merci. Your enquiry is ready — connect this form to your email service to receive it.'; form.reset(); });

if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.fromTo('.hero-name',{scale:1,opacity:1,y:0},{scale:4.2,opacity:0,y:-40,ease:'power1.in',immediateRender:false,scrollTrigger:{trigger:'.hero',start:'top top',end:'70% top',scrub:true,invalidateOnRefresh:true}});
    gsap.fromTo('.hero-photo img', { y: -26 }, { y: 26, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-script', { y: -34, opacity: .25, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    window.addEventListener('load',()=>ScrollTrigger.refresh());
    document.querySelectorAll('.photo img').forEach(img => { gsap.fromTo(img, { y: -12 }, { y: 12, ease: 'none', scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true } }); });
}

/* Back to top button. */
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 600);
}, { passive: true });
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));