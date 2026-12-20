/* StudyNet360 – Site vitrine : navigation et formulaire de devis */
(function () {
  'use strict';

  var WHATSAPP_NUMBER = '243853670299';           // numéro qui reçoit les demandes WhatsApp
  var CONTACT_EMAIL = 'contact@numerika360sarl.com';

  var header = document.getElementById('header');
  var burger = document.getElementById('burger');
  var menu = document.getElementById('menu');
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));

  /* ---------- Ombre de la navbar au défilement ---------- */
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Menu mobile ---------- */
  function closeMenu() {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Ouvrir le menu');
  }
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  /* ---------- Lien actif selon la section visible ---------- */
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  function setActive(id) {
    links.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + id);
    });
  }

  function updateActive() {
    var pos = window.scrollY + window.innerHeight * 0.35;
    var current = sections[0];
    sections.forEach(function (s) { if (s.offsetTop <= pos) current = s; });
    // en bas de page, activer la dernière section
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) {
      current = sections[sections.length - 1];
    }
    if (current) setActive(current.id);
  }
  window.addEventListener('scroll', updateActive, { passive: true });
  window.addEventListener('resize', updateActive);
  updateActive();

  /* ---------- Apparition des blocs ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---------- Boutons « Demander un devis » des offres : présélection ---------- */
  document.querySelectorAll('[data-type]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var radio = document.querySelector('input[name="type"][value="' + btn.dataset.type + '"]');
      if (radio) radio.checked = true;
    });
  });

  /* ---------- Formulaire de devis ---------- */
  var form = document.getElementById('devis-form');
  var errorBox = document.getElementById('form-error');
  var channel = 'whatsapp';

  form.querySelectorAll('button[type="submit"]').forEach(function (b) {
    b.addEventListener('click', function () { channel = b.dataset.channel; });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var required = ['nom', 'etablissement', 'telephone'];
    var ok = true;
    required.forEach(function (name) {
      var input = form.elements[name];
      var empty = !input.value.trim();
      input.classList.toggle('invalid', empty);
      if (empty) ok = false;
    });
    errorBox.hidden = ok;
    if (!ok) return;

    var d = {
      type: form.elements.type.value,
      nom: form.elements.nom.value.trim(),
      etab: form.elements.etablissement.value.trim(),
      tel: form.elements.telephone.value.trim(),
      email: form.elements.email.value.trim(),
      msg: form.elements.message.value.trim()
    };

    var lines = [
      'Bonjour, je souhaite obtenir un devis pour StudyNet360.',
      '',
      'Type : ' + d.type,
      'Nom : ' + d.nom,
      'Établissement : ' + d.etab,
      'Téléphone : ' + d.tel
    ];
    if (d.email) lines.push('E-mail : ' + d.email);
    if (d.msg) lines.push('', 'Message : ' + d.msg);
    var text = lines.join('\n');

    if (channel === 'email') {
      var subject = 'Demande de devis StudyNet360 – ' + d.type + ' – ' + d.etab;
      window.location.href = 'mailto:' + CONTACT_EMAIL +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(text);
    } else {
      window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    }
  });

  form.addEventListener('input', function (e) {
    if (e.target.classList.contains('invalid') && e.target.value.trim()) {
      e.target.classList.remove('invalid');
    }
  });

  /* ---------- Année du pied de page ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
