/* ===========================
   DR CASULA ELECTRICAL — main.js
   =========================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- STICKY HEADER ---------- */
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  /* ---------- MOBILE NAV ---------- */
  const hamburger = document.querySelector('.hamburger');
  const mainNav   = document.querySelector('.main-nav');

  if (hamburger && mainNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mainNav.classList.toggle('open');
    });

    // Close nav when a link is clicked
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mainNav.classList.remove('open');
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!header.contains(e.target)) {
        hamburger.classList.remove('open');
        mainNav.classList.remove('open');
      }
    });
  }

  /* ---------- ACTIVE NAV LINK ---------- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ---------- FAQ ACCORDION ---------- */
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
      const answer = q.nextElementSibling;
      const isOpen = q.classList.contains('open');

      // Close all others in the same list
      const parentList = q.closest('.faq-list');
      if (parentList) {
        parentList.querySelectorAll('.faq-question.open').forEach(openQ => {
          if (openQ !== q) {
            openQ.classList.remove('open');
            openQ.nextElementSibling.classList.remove('open');
          }
        });
      }

      q.classList.toggle('open', !isOpen);
      answer.classList.toggle('open', !isOpen);
    });
  });

  /* ---------- FADE-IN ANIMATION ---------- */
  const fadeEls = document.querySelectorAll('.fade-in');
  if (fadeEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    fadeEls.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 6) * 80}ms`;
      observer.observe(el);
    });
  }

  /* ---------- FORM VALIDATION ---------- */
  document.querySelectorAll('form.validated').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      form.querySelectorAll('[required]').forEach(input => {
        const value = input.value.trim();
        const group = input.closest('.form-group');

        if (!value) {
          valid = false;
          input.style.borderColor = '#e53e3e';
          if (group && !group.querySelector('.form-error')) {
            const err = document.createElement('span');
            err.className = 'form-error';
            err.style.cssText = 'color:#e53e3e;font-size:0.78rem;font-weight:600;display:block;margin-top:4px;';
            err.textContent = 'This field is required.';
            group.appendChild(err);
          }
        } else {
          input.style.borderColor = '';
          group && group.querySelectorAll('.form-error').forEach(e => e.remove());
        }
      });

      // Basic email validation
      const emailField = form.querySelector('input[type="email"]');
      if (emailField && emailField.value.trim()) {
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRe.test(emailField.value)) {
          valid = false;
          emailField.style.borderColor = '#e53e3e';
        }
      }

      if (valid) {
        const btn = form.querySelector('[type="submit"]');
        const orig = btn.textContent;
        btn.textContent = '✓ Sent! We\'ll be in touch shortly.';
        btn.style.background = '#38a169';
        btn.disabled = true;
        setTimeout(() => {
          btn.textContent = orig;
          btn.style.background = '';
          btn.disabled = false;
          form.reset();
        }, 4000);
      }
    });

    // Clear error on input
    form.querySelectorAll('input, textarea, select').forEach(input => {
      input.addEventListener('input', () => {
        input.style.borderColor = '';
        const group = input.closest('.form-group');
        group && group.querySelectorAll('.form-error').forEach(e => e.remove());
      });
    });
  });

  /* ---------- PHONE NUMBER FORMAT ---------- */
  document.querySelectorAll('input[data-phone]').forEach(input => {
    input.addEventListener('input', () => {
      const digits = input.value.replace(/\D/g, '').slice(0, 10);
      input.value = digits;
    });
  });

});
