/* =============================================
   VoyageIndia — Contact JS
   Form Validation & Submission
   ============================================= */

(function () {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name  = form.querySelector('[name="name"]');
    const email = form.querySelector('[name="email"]');

    // Simple validation
    if (!name.value.trim()) {
      highlight(name, 'Please enter your name.');
      return;
    }
    if (!email.value.trim() || !/\S+@\S+\.\S+/.test(email.value)) {
      highlight(email, 'Please enter a valid email.');
      return;
    }

    // Fake submit (replace with fetch/Formspree/Netlify Forms in production)
    const btn = form.querySelector('.form-submit');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    setTimeout(() => {
      btn.style.display = 'none';
      success.classList.add('show');
      form.querySelectorAll('input, select, textarea').forEach(el => { el.value = ''; el.checked = false; });
    }, 1200);
  });

  function highlight(el, msg) {
    el.style.borderColor = '#e05c5c';
    el.focus();
    const err = el.parentElement.querySelector('.field-error');
    if (!err) {
      const span = document.createElement('span');
      span.className = 'field-error';
      span.style.cssText = 'font-size:12px;color:#e05c5c;margin-top:-4px;';
      span.textContent = msg;
      el.parentElement.appendChild(span);
    }
    el.addEventListener('input', () => {
      el.style.borderColor = '';
      el.parentElement.querySelectorAll('.field-error').forEach(e => e.remove());
    }, { once: true });
  }
})();
