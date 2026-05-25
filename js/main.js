// logo já aponta pro arquivo certo, mas deixa fallback caso renomeie
const logoImg = document.querySelector('.logo__img');

if (logoImg) {
  const logoFiles = ['icone barber.jpg', 'logo.png', 'logo.jpg', 'icone.png'];

  const loadLogo = (index) => {
    if (index >= logoFiles.length) return;

    const test = new Image();
    test.onload = () => {
      logoImg.src = `images/${logoFiles[index]}`;
    };
    test.onerror = () => loadLogo(index + 1);
    test.src = `images/${logoFiles[index]}`;
  };

  loadLogo(0);
}

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
const header = document.querySelector('.header');

// menu mobile
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('is-active');
    mainNav.classList.toggle('is-open');
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('is-active');
      mainNav.classList.remove('is-open');
    });
  });
}

// header muda quando rola
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    header.classList.add('is-scrolled');
  } else {
    header.classList.remove('is-scrolled');
  }
});

// anima seções quando entram na tela
const revealTargets = document.querySelectorAll(
  '.service-card, .booking, .insta-strip__inner, .social-card, .section-head'
);

revealTargets.forEach((el) => el.classList.add('reveal'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
);

revealTargets.forEach((el) => observer.observe(el));
