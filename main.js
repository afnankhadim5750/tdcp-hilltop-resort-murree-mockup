// TDCP HillTop Resort Khajut — interactions
(function () {
  'use strict';

  // --- Mobile menu: instant toggle (no transition; headless test freezes transitions)
  var toggle = document.querySelector('[data-menu-toggle]');
  var menu = document.querySelector('[data-mobile-menu]');
  function setMenu(open) {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  if (toggle && menu) {
    toggle.addEventListener('click', function () { setMenu(menu.hidden); });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
  }

  // --- Active nav highlight
  var navLinks = document.querySelectorAll('.desktop-nav a');
  var sections = Array.prototype.slice.call(navLinks).map(function (a) {
    return document.querySelector(a.getAttribute('href'));
  }).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          navLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    sections.forEach(function (s) { obs.observe(s); });
  }

  // --- Reveal on scroll (respects reduced motion via CSS)
  var revealEls = document.querySelectorAll('.card, .food-card, .quote, .gtk-card, .why-list li, .g-item');
  revealEls.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var robs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visible'); robs.unobserve(e.target); } });
    }, { threshold: 0.08 });
    revealEls.forEach(function (el) { robs.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  // --- Lightbox
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbCap = document.getElementById('lbCap');
  function openLb(btn) {
    lbImg.src = btn.getAttribute('data-full');
    lbImg.alt = btn.getAttribute('data-alt') || '';
    lbCap.textContent = btn.querySelector('span') ? btn.querySelector('span').textContent : '';
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeLb() {
    lb.hidden = true;
    lbImg.src = '';
    document.body.style.overflow = '';
  }
  document.querySelectorAll('.g-item').forEach(function (btn) {
    btn.addEventListener('click', function () { openLb(btn); });
  });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target.hasAttribute('data-lb-close')) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); });

  // --- Booking call-script form
  var form = document.getElementById('bookForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('bfName').value.trim() || 'my family';
      var date = document.getElementById('bfDate').value;
      var guests = document.getElementById('bfGuests').value;
      var need = document.getElementById('bfNeed').value;
      var dateText = date ? ' on ' + date : ' on a date I will confirm';
      var text = 'Assalam-o-Alaikum, this is ' + name + '. I would like to book ' +
        need.toLowerCase() + ' at TDCP HillTop Resort Khajut' + dateText +
        ' for ' + guests.toLowerCase() + '. Could you please confirm availability and the rate?';
      document.getElementById('callScriptText').textContent = '"' + text + '"';
      document.getElementById('callScript').hidden = false;
      document.getElementById('callScript').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
})();
