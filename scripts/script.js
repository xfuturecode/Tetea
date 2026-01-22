// Init Animations
AOS.init({
  duration: 800,
  once: true,
  offset: 100
});

// Typed.js Animation
var typed = new Typed('#typing-text', {
  strings: ['un avenir meilleur', 'la protection de l\'enfance', 'l\'autonomisation des femmes', 'le développement durable'],
  typeSpeed: 50,
  backSpeed: 30,
  backDelay: 2000,
  loop: true,
  showCursor: true,
  cursorChar: '|',
});

// Background Carousel Logic
const slides = document.querySelectorAll('.hero-slide');
let currentSlide = 0;
const slideInterval = 5000; // 5 seconds

function nextSlide() {
  if (slides.length === 0) return;

  slides[currentSlide].classList.remove('opacity-100');
  slides[currentSlide].classList.add('opacity-0');

  currentSlide = (currentSlide + 1) % slides.length;

  slides[currentSlide].classList.remove('opacity-0');
  slides[currentSlide].classList.add('opacity-100');
}

setInterval(nextSlide, slideInterval);

// Mobile Menu Toggle
const btn = document.getElementById('mobile-menu-btn');
const menu = document.getElementById('mobile-menu');
const closeBtn = document.getElementById('close-menu-btn');
const links = document.querySelectorAll('.mobile-link');

function toggleMenu() {
  menu.classList.toggle('translate-x-full');
  document.body.classList.toggle('overflow-hidden');
}

btn.addEventListener('click', toggleMenu);
closeBtn.addEventListener('click', toggleMenu);

links.forEach(link => {
  link.addEventListener('click', toggleMenu);
});

// Counter Animation
const counters = document.querySelectorAll('.counter');
const speed = 200;

const animateCounters = () => {
  counters.forEach(counter => {
    const updateCount = () => {
      const target = +counter.getAttribute('data-target');
      const count = +counter.innerText;
      const inc = target / speed;

      if (count < target) {
        counter.innerText = Math.ceil(count + inc);
        setTimeout(updateCount, 20);
      } else {
        counter.innerText = target;
        if (target > 100) counter.innerText += '+';
      }
    };
    updateCount();
  });
}

// Trigger counter when Stats section is in view
let counted = false;
window.addEventListener('scroll', () => {
  const counterEl = document.querySelector('.counter');
  if (!counterEl) return;

  const statsSection = counterEl.closest('section');
  if (statsSection && statsSection.getBoundingClientRect().top < window.innerHeight && !counted) {
    animateCounters();
    counted = true;
  }
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (window.scrollY > 20) {
    nav.classList.add('shadow-md');
    nav.classList.add('bg-white/95'); // Ensure background opacity on scroll
  } else {
    nav.classList.remove('shadow-md');
    nav.classList.remove('bg-white/95');
  }
});

// Form Handling (Netlify AJAX)
document.querySelectorAll('form[data-netlify="true"]').forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // UI Feedback - Show loading state (optional)
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.innerText;
    btn.innerText = 'Envoi en cours...';
    btn.disabled = true;

    const formData = new FormData(form);

    fetch('/', {
      method: 'POST',
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(formData).toString()
    })
      .then(() => {
        // Success interaction
        alert('Merci ! Votre message a bien été envoyé. Nous vous répondrons très bientôt.');
        form.reset();
      })
      .catch((error) => {
        alert('Oups ! Une erreur est survenue. Veuillez réessayer.');
        console.error(error);
      })
      .finally(() => {
        btn.innerText = originalText;
        btn.disabled = false;
      });
  });
});