// ─── js/main.js ───
// Entry point – orchestrates all component scripts

// 1. Scroll reveal (IntersectionObserver)
(function initReveal() {
  const observer = new IntersectionObserver(
    entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

// 2. Active nav link on scroll
(function initNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 80) current = s.id; });
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.style.color = a.getAttribute('href') === '#' + current ? 'var(--cyan)' : '';
    });
  });
})();

// 3. Mobile hamburger menu
function toggleMenu() {
  const links = document.querySelector('.nav-links');
  const cta   = document.querySelector('.nav-cta');
  if (links.style.display === 'flex') {
    links.style.cssText = '';
    cta.style.cssText   = '';
  } else {
    links.style.cssText = [
      'display:flex', 'flex-direction:column',
      'position:fixed', 'top:70px', 'left:0', 'right:0',
      'background:rgba(10,22,40,0.98)',
      'padding:24px 5vw', 'gap:18px', 'z-index:99'
    ].join(';');
    cta.style.cssText = [
      'display:block', 'margin:0 5vw 20px',
      'text-align:center',
      'position:fixed', 'top:calc(70px + 200px)',
      'left:0', 'right:0', 'z-index:99'
    ].join(';');
  }
}

// 4. Services tabs
function showTab(id, btn) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + id).classList.add('active');
  btn.classList.add('active');
}

// 5. FAQ accordion
function toggleFaq(el) {
  el.parentElement.classList.toggle('open');
}
