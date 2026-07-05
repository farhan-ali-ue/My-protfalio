// ---------- mobile tab toggle ----------
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var tabs = document.querySelector('.tabs');
  if (!toggle || !tabs) return;
  toggle.addEventListener('click', function () {
    var open = tabs.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();

// ---------- terminal typing effect ----------
(function () {
  var el = document.querySelector('[data-terminal-type]');
  if (!el) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lines = JSON.parse(el.getAttribute('data-terminal-type'));

  function renderStatic() {
    el.innerHTML = '';
    lines.forEach(function (l) {
      var row = document.createElement('div');
      row.className = 'terminal-line';
      row.innerHTML = '<span class="terminal-prompt">' + l.prompt + '</span><span>' + l.text + '</span>';
      el.appendChild(row);
    });
  }

  if (reduceMotion) { renderStatic(); return; }

  el.innerHTML = '';
  var lineIndex = 0, charIndex = 0;

  function typeNext() {
    if (lineIndex >= lines.length) return;
    var current = lines[lineIndex];
    var row = el.querySelector('[data-row="' + lineIndex + '"]');
    if (!row) {
      row = document.createElement('div');
      row.className = 'terminal-line';
      row.setAttribute('data-row', lineIndex);
      row.innerHTML = '<span class="terminal-prompt">' + current.prompt + '</span><span class="terminal-typed"></span>';
      el.appendChild(row);
    }
    var typed = row.querySelector('.terminal-typed');
    if (charIndex <= current.text.length) {
      typed.textContent = current.text.slice(0, charIndex);
      if (lineIndex === lines.length - 1 && charIndex === current.text.length) {
        var cursor = document.createElement('span');
        cursor.className = 'terminal-cursor';
        row.appendChild(cursor);
      }
      charIndex++;
      setTimeout(typeNext, 18 + Math.random() * 22);
    } else {
      lineIndex++;
      charIndex = 0;
      setTimeout(typeNext, 260);
    }
  }
  typeNext();
})();

// ---------- project filter ----------
(function () {
  var buttons = document.querySelectorAll('.filter-btn');
  var cards = document.querySelectorAll('[data-tags]');
  if (!buttons.length || !cards.length) return;

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var filter = btn.getAttribute('data-filter');
      cards.forEach(function (card) {
        var tags = card.getAttribute('data-tags').split(',');
        card.style.display = (filter === 'all' || tags.indexOf(filter) !== -1) ? '' : 'none';
      });
    });
  });
})();

// ---------- contact form (static site: no backend, shows confirmation only) ----------
(function () {
  var form = document.querySelector('#contact-form');
  var box = document.querySelector('#success-box');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (box) {
      box.classList.add('show');
      form.reset();
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
})();
