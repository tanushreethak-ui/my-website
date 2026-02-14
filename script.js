// script.js
// - Handles mobile nav toggle, contact form behavior, and small UI interactions

document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggle
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('hidden');
    navToggle.classList.toggle('open');
  });

  // Contact form handling: opens user's email client with prefilled message (no backend)
  const form = document.getElementById('contactForm');
  const clearBtn = document.getElementById('clearBtn');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Basic validation
    if (!name || !email || !message) {
      alert('Please fill in all fields.');
      return;
    }

    // Build a mailto link as fallback (opens email client)
    const subject = encodeURIComponent('Portfolio message from ' + name);
    const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
    window.location.href = 'mailto:tanishathak@gmail.com?subject=' + subject + '&body=' + body;
  });

  // Clear button resets the form
  clearBtn.addEventListener('click', () => {
    form.reset();
  });

  // Smooth reveal on scroll using IntersectionObserver
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.info-card, .skill-card, .about-card, .contact-info, .hero-card').forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'all 600ms cubic-bezier(.2,.9,.2,1)';
    observer.observe(el);
  });
});

/* Optional small helper: adds 'reveal' style via CSS when visible */
document.addEventListener('readystatechange', () => {
  const style = document.createElement('style');
  style.textContent = `
    .reveal{opacity:1 !important;transform:none !important}
  `;
  document.head.appendChild(style);
});
