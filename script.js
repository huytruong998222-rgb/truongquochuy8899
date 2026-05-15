const themeToggle = document.getElementById('themeToggle');
const rootElement = document.documentElement;
const pageLoader = document.getElementById('pageLoader');
const savedTheme = localStorage.getItem('theme');

const applyTheme = (theme) => {
  if (theme === 'dark') {
    rootElement.classList.add('dark-theme');
    themeToggle.setAttribute('aria-label', 'Chế độ tối');
  } else {
    rootElement.classList.remove('dark-theme');
    themeToggle.setAttribute('aria-label', 'Chế độ sáng');
  }
};

const toggleTheme = () => {
  const nextTheme = rootElement.classList.contains('dark-theme') ? 'light' : 'dark';
  applyTheme(nextTheme);
  localStorage.setItem('theme', nextTheme);
};

themeToggle.addEventListener('click', toggleTheme);

if (savedTheme) {
  applyTheme(savedTheme);
} else {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(prefersDark ? 'dark' : 'light');
}

window.addEventListener('load', () => {
  setTimeout(() => {
    pageLoader.classList.add('hide');
  }, 250);
});

const revealElements = document.querySelectorAll('section, .hero-content, .info-card, .skill-card, .vision-card, .contact-card');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealElements.forEach((el) => observer.observe(el));

const scrollLinks = document.querySelectorAll('.nav-menu a, .hero-actions a');
scrollLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    if (targetId.startsWith('#')) {
      const target = document.querySelector(targetId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});
