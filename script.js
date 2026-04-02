// Ansari's Collection - Interactive JS
// Wait for DOM
document.addEventListener('DOMContentLoaded', function() {
  // Smooth scrolling for nav links
  document.querySelectorAll('a[href^=\"#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });

  // Simple product add to cart alert (demo)
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', function() {
      alert('Added to cart! (Demo)');
    });
  });

  // Enhanced animations including stats counters
  // Stats counter animation
  function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-count'));
      const count = parseInt(counter.textContent.replace(/,/g, ''));
      const increment = target / 100;
      
      if (count < target) {
        counter.textContent = Math.ceil(count + increment).toLocaleString();
        setTimeout(animateCounters, 20);
      } else {
        counter.textContent = target.toLocaleString();
      }
    });
  }

  // Trigger counters when stats section visible
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const statsSection = document.querySelector('.stats');
  if (statsSection) statsObserver.observe(statsSection);

  // Fade in on scroll
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in-up');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-in-up').forEach(el => {
    fadeObserver.observe(el);
  });


  // Contact form validation (basic)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thank you for your message! (Demo)');
      this.reset();
    });
  }
});

