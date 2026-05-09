/* ===========================================================
   WHIRR Contracting — minimal JS
   1. Mobile nav toggle
   2. Get Started form: client-side validation + Web3Forms submit
   =========================================================== */

(function () {
  'use strict';

  /* ---------- Mobile nav ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const primaryNav = document.getElementById('primary-nav');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      const open = primaryNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // Close menu when a link is clicked (better mobile UX)
    primaryNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        primaryNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Form validation + submission ---------- */
  // Handle ALL .get-started__form forms on the page (in case there's more than one)
  const forms = document.querySelectorAll('.get-started__form');
  if (!forms.length) return;

  const isEmail = function (v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  };

  forms.forEach(function (form) {
    const status = form.querySelector('.form-status');
    const submitBtn = form.querySelector('button[type="submit"]');

    const setStatus = function (msg, type) {
      if (!status) return;
      status.textContent = msg || '';
      status.classList.remove('is-error', 'is-success');
      if (type) status.classList.add('is-' + type);
    };

    const validate = function () {
      let valid = true;
      form.querySelectorAll('input').forEach(function (input) {
        input.classList.remove('is-invalid');
      });

      const fullName = form.querySelector('input[name="full_name"]');
      const email    = form.querySelector('input[name="email"]');
      const message  = form.querySelector('input[name="message"]');

      if (fullName && !fullName.value.trim()) { fullName.classList.add('is-invalid'); valid = false; }
      if (email && !isEmail(email.value.trim())) { email.classList.add('is-invalid'); valid = false; }
      if (message && !message.value.trim()) { message.classList.add('is-invalid'); valid = false; }

      return valid;
    };

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      setStatus('', null);

      if (!validate()) {
        setStatus('Please fill in the required fields correctly.', 'error');
        return;
      }

      submitBtn.disabled = true;
      const original = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';

      try {
        const data = new FormData(form);
        const res = await fetch(form.action, {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' }
        });
        const json = await res.json().catch(function () { return {}; });

        if (res.ok && json.success) {
          form.reset();
          setStatus('Thanks — your message has been sent. We will be in touch shortly.', 'success');
        } else {
          setStatus(json.message || 'Something went wrong. Please try again or email bids@whirrcontracting.com.', 'error');
        }
      } catch (err) {
        setStatus('Network error. Please try again or email bids@whirrcontracting.com.', 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = original;
      }
    });

    // Clear "invalid" styling as user types
    form.querySelectorAll('input').forEach(function (input) {
      input.addEventListener('input', function () {
        input.classList.remove('is-invalid');
      });
    });
  });
})();