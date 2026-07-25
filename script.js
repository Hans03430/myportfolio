// Small interactive behaviors for the portfolio
document.addEventListener('DOMContentLoaded', () => {
  // Populate year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      mainNav.classList.toggle('open');
      // toggle visibility of the list
      const list = mainNav.querySelector('.nav-list');
      if (list) list.style.display = list.style.display === 'flex' ? 'none' : 'flex';
    });
  }

  // Project modal
  const projectModal = document.getElementById('projectModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalTags = document.getElementById('modalTags');
  const modalClose = document.getElementById('modalClose');

  function openModal(title, description, tags){
    projectModal.setAttribute('aria-hidden', 'false');
    modalTitle.textContent = title;
    modalDescription.textContent = description;
    modalTags.textContent = tags ? `Tags: ${tags}` : '';
    document.body.style.overflow = 'hidden';
  }
  function closeModal(){
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) closeModal();
  });

  // Wire up project cards
  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    const view = card.querySelector('.view-project');
    view && view.addEventListener('click', () => {
      const title = card.dataset.title || card.querySelector('.card-title')?.textContent || 'Project';
      const description = card.dataset.description || card.querySelector('.card-excerpt')?.textContent || '';
      const tags = card.dataset.tags || '';
      openModal(title, description, tags);
    });
  });

  // Contact form handling (demo — no real backend)
  const form = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      formStatus.textContent = '';
      const data = new FormData(form);
      const name = data.get('name')?.toString().trim();
      const email = data.get('email')?.toString().trim();
      const message = data.get('message')?.toString().trim();

      // Basic validation
      if (!name || !email || !message) {
        formStatus.textContent = 'Please complete all required fields.';
        return;
      }

      // Simulate async send
      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
        form.reset();
        formStatus.textContent = 'Thanks! Your message has been received (demo). I will get back to you soon.';
      }, 900);
    });
  }

  // Smooth scroll for in-page links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if (href && href.length > 1) {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    });
  });
});
