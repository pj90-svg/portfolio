// Highlight the active section in the nav while scrolling
const links = document.querySelectorAll('.nav a');
const sections = [...links].map(a =>
  document.querySelector(a.getAttribute('href'))
);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(a => a.style.borderBottomColor = '');
      const idx = sections.indexOf(entry.target);
      if (idx !== -1) links[idx].style.borderBottomColor = '#1e3a5f';
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => s && observer.observe(s));

// Fade-in animation as sections enter view
document.querySelectorAll('.section').forEach(el => {
  el.classList.add('reveal');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealObserver.observe(el);
});

// Copy email to clipboard
const copyBtn = document.getElementById('copy-email');
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('prinz5252005jhane@gmail.com');
    copyBtn.textContent = 'Copied!';
  } catch {
    copyBtn.textContent = 'prinz5252005jhane@gmail.com';
  }
  setTimeout(() => { copyBtn.textContent = 'Copy email'; }, 2000);
});

// Floating back-to-top button
const toTop = document.getElementById('to-top');
window.addEventListener('scroll', () => {
  toTop.classList.toggle('show', window.scrollY > 400);
});
toTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
