/* Lead Master · Oferta — scroll vertical, menú, animaciones al entrar y precio editable */
(function () {
  'use strict';

  var root = document.documentElement;
  var progress = document.getElementById('progressBar');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.panel'));
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fmt = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 2 });

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* ---------- modo claro / oscuro ---------- */
  var themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('lm-theme', next); } catch (e) {}
    });
  }

  /* ---------- ir a una sección ---------- */
  function goTo(i) {
    var p = panels[Math.max(0, Math.min(panels.length - 1, i))];
    if (p) p.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-go]');
    if (btn) goTo(parseInt(btn.getAttribute('data-go'), 10));
  });

  /* sección actual: la última cuyo borde de arriba ya pasó el tercio de la pantalla */
  function currentIndex() {
    var line = window.innerHeight * 0.33;
    var idx = 0;
    panels.forEach(function (p, i) { if (p.getBoundingClientRect().top <= line) idx = i; });
    return idx;
  }

  /* ---------- teclado: ← → saltan de sección (para presentar); ↑ ↓ y espacio, normal ---------- */
  document.addEventListener('keydown', function (e) {
    var tag = (document.activeElement || {}).tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(currentIndex() + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(currentIndex() - 1); }
  });

  /* ---------- arrastrar con el mouse para subir y bajar (en el celular ya lo hace el dedo) ---------- */
  var NO_DRAG = 'button, a, input, textarea, select, label, .o-edit';
  var drag = null, glide = null;

  function stopGlide() { if (glide) { cancelAnimationFrame(glide); glide = null; } }

  document.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    if (!e.target.closest('#canvas') || e.target.closest(NO_DRAG)) return;
    stopGlide();
    drag = { y: e.clientY, start: window.scrollY, lastY: e.clientY, lastT: performance.now(), v: 0, moved: false };
    e.preventDefault(); // sin seleccionar texto mientras se arrastra
  });

  document.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var dy = e.clientY - drag.y;
    if (!drag.moved && Math.abs(dy) > 3) { drag.moved = true; root.classList.add('is-grabbing'); }
    if (!drag.moved) return;
    window.scrollTo(0, drag.start - dy);
    var now = performance.now();
    var dt = Math.max(1, now - drag.lastT);
    drag.v = 0.8 * ((drag.lastY - e.clientY) / dt) + 0.2 * drag.v; // px por ms
    drag.lastY = e.clientY;
    drag.lastT = now;
  });

  function endDrag() {
    if (!drag) return;
    var v = drag.moved && performance.now() - drag.lastT < 80 ? drag.v : 0;
    drag = null;
    root.classList.remove('is-grabbing');
    if (reduce || Math.abs(v) < 0.05) return;
    // inercia: sigue un poco y frena, como en un tablero
    var last = performance.now();
    (function step(now) {
      var dt = now - last; last = now;
      window.scrollBy(0, v * dt);
      v *= Math.pow(0.94, dt / 16);
      glide = Math.abs(v) > 0.02 ? requestAnimationFrame(step) : null;
    })(last);
  }
  document.addEventListener('pointerup', endDrag);
  document.addEventListener('pointercancel', endDrag);
  window.addEventListener('wheel', stopGlide, { passive: true });

  /* ---------- barra de progreso + chip activo ---------- */
  var ticking = false, lastIdx = -1;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0).toFixed(2) + '%';
      var i = currentIndex();
      if (i !== lastIdx) {
        lastIdx = i;
        chips.forEach(function (c, ci) { c.classList.toggle('is-active', ci === i); });
        var chip = chips[i];
        if (chip && chip.parentElement) {
          var nav = chip.parentElement;
          nav.scrollTo({ left: Math.max(0, chip.offsetLeft - nav.clientWidth / 2 + chip.offsetWidth / 2), behavior: 'smooth' });
        }
      }
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- dolor 1: contador "sin saber en qué van" ---------- */
  var crmCounter = $('[data-counter="crm"]');
  var crmTimer = null;
  function startCrmCounter() {
    if (!crmCounter || crmTimer || reduce) return;
    var n = 12;
    crmTimer = setInterval(function () {
      n = n >= 48 ? 12 : n + 1;
      crmCounter.textContent = n;
    }, 650);
  }

  /* ---------- números: cuentan desde cero al entrar ---------- */
  function countUp(panel) {
    $all('[data-count]', panel).forEach(function (el) {
      var target = parseInt(el.getAttribute('data-count'), 10);
      if (reduce) { el.textContent = fmt.format(target); return; }
      var t0 = performance.now(), dur = 1400;
      (function tick(now) {
        var t = Math.min(1, (now - t0) / dur);
        el.textContent = fmt.format(Math.round(target * (1 - Math.pow(1 - t, 3))));
        if (t < 1) requestAnimationFrame(tick);
      })(t0);
    });
  }

  /* ---------- asesor / dueño ---------- */
  var role = $('.o-role');
  var day = $('.o-day');
  if (role && day) {
    $all('.o-role-btn', role).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var v = btn.getAttribute('data-role');
        role.setAttribute('data-role', v);
        day.setAttribute('data-view', v);
        $all('.o-role-btn', role).forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-on', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
      });
    });
  }

  /* ============================================================
     PRECIO EDITABLE
     El lápiz casi invisible (esquina del precio) abre un editor.
     «Guardar» deja el precio en este navegador. «Copiar enlace» arma
     un enlace con ese precio dentro (#o=…) para mandárselo al cliente.
     ============================================================ */
  /* Dos maneras de vender:
     - Mensual: inicial 0. Paga la mensualidad (precio) desde el mes meses+1.
     - Plan:    inicial > 0. Un pago que ya incluye `meses`; la mensualidad
                corre desde el mes meses+1. Mensualidad 0 = no hay mensualidad. */
  var DEFAULTS = { badge: '🎁 Solo en diciembre', antes: 2000, inicial: 0, meses: 0, precio: 197, incluidos: 5, extra: 7, moneda: 'USD' };
  var PRESETS = {
    mensual: DEFAULTS,
    plan: { badge: '🎁 Plan 6 meses', antes: 0, inicial: 4200, meses: 6, precio: 197, incluidos: 5, extra: 7, moneda: 'USD' }
  };
  var CAMPOS = ['badge', 'antes', 'inicial', 'meses', 'precio', 'incluidos', 'extra', 'moneda'];
  var KEY = 'lm-oferta-precio-v1';
  var priceBox = $('#precio');
  var editor = $('#priceEditor');
  var editBtn = $('#editPrice');
  var priceNow = $('.o-price-now');

  function num(v, fallback) {
    if (typeof v === 'number') return isFinite(v) && v >= 0 ? v : fallback;
    var s = String(v == null ? '' : v).trim().replace(/\s/g, '');
    if (!s) return fallback;
    // "2.000" o "1.500.000" = miles; "197,5" = decimales
    if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
    s = s.replace(/\.(?=.*[.,])/g, '').replace(',', '.');
    var n = parseFloat(s);
    return isFinite(n) && n >= 0 ? n : fallback;
  }

  function clean(o) {
    o = o || {};
    return {
      badge: typeof o.badge === 'string' ? o.badge.slice(0, 60) : DEFAULTS.badge,
      antes: num(o.antes, DEFAULTS.antes),
      // un precio guardado antes de existir el plan no trae estos dos: queda mensual
      inicial: num(o.inicial, 0),
      meses: Math.min(60, Math.round(num(o.meses, 0))),
      precio: num(o.precio, DEFAULTS.precio),
      incluidos: Math.max(1, Math.round(num(o.incluidos, DEFAULTS.incluidos))),
      extra: num(o.extra, DEFAULTS.extra),
      moneda: typeof o.moneda === 'string' && o.moneda.trim() ? o.moneda.trim().slice(0, 8) : DEFAULTS.moneda
    };
  }

  function encode(o) { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function decode(s) {
    try {
      s = s.replace(/-/g, '+').replace(/_/g, '/');
      while (s.length % 4) s += '=';
      return JSON.parse(decodeURIComponent(escape(atob(s))));
    } catch (e) { return null; }
  }

  function fromHash() {
    var m = /(?:^#|&)o=([^&]+)/.exec(location.hash);
    return m ? decode(m[1]) : null;
  }

  function load() {
    var h = fromHash();
    if (h) return clean(h);
    try {
      var saved = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (saved) return clean(saved);
    } catch (e) {}
    return clean(DEFAULTS);
  }

  var cfg = load();
  var seats = cfg.incluidos;

  function setP(name, value) {
    $all('[data-p="' + name + '"]').forEach(function (el) {
      if (el.textContent === value) return;
      el.textContent = value;
      if (reduce || name !== 'total') return;
      el.classList.remove('o-bump');
      void el.offsetWidth; // reinicia la animación
      el.classList.add('o-bump');
    });
  }

  function esPlan(o) { return o.inicial > 0; }

  // el paso «Mensualidad» de Próximos pasos (sin cifras: el precio se ve al final)
  function pasoMensual(o) {
    var desde = o.meses + 1;
    if (!(o.precio > 0)) return null;
    if (esPlan(o)) {
      return o.meses > 0
        ? { cuando: 'Mes ' + desde, texto: 'Los primeros ' + o.meses + ' meses ya van incluidos en el plan. Desde el mes ' + desde + ' empieza la mensualidad.' }
        : { cuando: 'Mes 1', texto: 'Además del pago inicial, la mensualidad corre desde el primer mes.' };
    }
    return o.meses > 0
      ? { cuando: 'Mes ' + desde, texto: 'Los primeros ' + o.meses + ' meses no pagas mensualidad. Empieza en el mes ' + desde + '.' }
      : { cuando: 'Mes 1', texto: 'La mensualidad corre desde el primer mes.' };
  }

  // resumen en una línea para el closer, dentro del editor
  function resumen(o) {
    var m = ' ' + o.moneda, desde = o.meses + 1;
    var mensual = o.precio > 0
      ? fmt.format(o.precio) + m + '/mes' + (desde > 1 ? ' desde el mes ' + desde : ' desde el primer mes')
      : 'sin mensualidad';
    if (esPlan(o)) {
      return 'El cliente ve: un pago de ' + fmt.format(o.inicial) + m +
        (o.meses > 0 ? ' que incluye ' + o.meses + (o.meses === 1 ? ' mes' : ' meses') : '') + ' y ' + mensual + '.';
    }
    return 'El cliente ve: ' + mensual + ', con ' + o.incluidos + ' asesores.';
  }

  function renderPrice() {
    if (!priceBox) return;
    var plan = esPlan(cfg);
    if (plan) seats = cfg.incluidos; // en el plan no hay − / +
    setP('badge', cfg.badge);
    setP('antes', fmt.format(cfg.antes));
    setP('inicial', fmt.format(cfg.inicial));
    setP('meses', String(cfg.meses));
    setP('desde', String(cfg.meses + 1));
    setP('moneda', cfg.moneda);
    setP('incluidos', fmt.format(cfg.incluidos));
    setP('extra', fmt.format(cfg.extra));
    setP('seats', String(seats));
    setP('total', fmt.format(cfg.precio + Math.max(0, seats - cfg.incluidos) * cfg.extra));
    $all('[data-p="badge"]').forEach(function (el) { el.hidden = !cfg.badge.trim(); });
    priceBox.classList.toggle('sin-antes', !(cfg.antes > 0));
    priceBox.classList.toggle('es-plan', plan);
    priceBox.classList.toggle('con-meses', cfg.meses > 0);
    priceBox.classList.toggle('sin-mensual', !(cfg.precio > 0));
    priceBox.classList.toggle('sin-extra', !(cfg.extra > 0));

    var paso = $('#pasoMensual');
    if (paso) {
      var p = pasoMensual(cfg);
      paso.hidden = !p;
      if (p) { setP('paso-cuando', p.cuando); setP('paso-texto', p.texto); }
    }
  }

  $all('.o-step-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      seats = Math.max(1, Math.min(500, seats + parseInt(b.getAttribute('data-seats'), 10)));
      renderPrice();
    });
  });

  var msgEl = editor ? $('.o-edit-msg', editor) : null;
  function say(t) { if (msgEl) msgEl.textContent = t || ''; }

  var hintEl = editor ? $('.o-edit-hint', editor) : null;
  function updateHint() { if (hintEl) hintEl.textContent = resumen(readForm()); }

  function fillForm(o) {
    CAMPOS.forEach(function (k) {
      var input = editor.elements[k];
      if (input) input.value = typeof o[k] === 'number' ? fmt.format(o[k]) : o[k];
    });
    updateHint();
  }
  function readForm() {
    var o = {};
    CAMPOS.forEach(function (k) { o[k] = editor.elements[k].value; });
    return clean(o);
  }

  function openEditor() {
    fillForm(cfg);
    say('');
    editor.hidden = false;
    priceNow.classList.add('is-editing');
    editor.elements.precio.focus();
    editor.elements.precio.select();
  }
  function closeEditor() {
    editor.hidden = true;
    priceNow.classList.remove('is-editing');
    say('');
  }

  function linkFor(o) { return location.origin + location.pathname + '#o=' + encode(o); }

  if (editor && editBtn) {
    editBtn.addEventListener('click', openEditor);

    editor.addEventListener('submit', function (e) {
      e.preventDefault();
      cfg = readForm();
      seats = cfg.incluidos;
      try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch (err) {}
      // si la página se abrió con un enlace de precio, el enlace queda con el precio nuevo
      if (fromHash()) history.replaceState(null, '', linkFor(cfg));
      renderPrice();
      closeEditor();
    });

    $('.o-edit-cancel', editor).addEventListener('click', closeEditor);

    editor.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); closeEditor(); editBtn.focus(); }
    });

    editor.addEventListener('input', updateHint);

    $all('.o-edit-chip', editor).forEach(function (b) {
      b.addEventListener('click', function () {
        fillForm(clean(PRESETS[b.getAttribute('data-preset')] || DEFAULTS));
        say('Plantilla cargada: ajusta lo que quieras y dale Guardar.');
      });
    });

    $all('.o-edit-link', editor).forEach(function (b) {
      b.addEventListener('click', function () {
        var act = b.getAttribute('data-act');
        if (act === 'copiar') {
          var url = linkFor(readForm());
          var done = function () { say('Enlace copiado. Quien lo abra ve este precio.'); };
          if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(url).then(done, function () { window.prompt('Copia este enlace:', url); });
          } else {
            window.prompt('Copia este enlace:', url);
          }
        }
      });
    });
  }
  renderPrice();

  /* ---------- secciones que entran en pantalla: arrancan sus animaciones ---------- */
  function onEnter(panel) {
    if (panel.querySelector('[data-counter="crm"]')) startCrmCounter();
    if (panel.querySelector('[data-count]')) countUp(panel);
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && !e.target.classList.contains('in-view')) {
          e.target.classList.add('in-view');
          onEnter(e.target);
        }
      });
    }, { rootMargin: '0px 0px -22% 0px', threshold: 0 });
    panels.forEach(function (p) { io.observe(p); });
  } else {
    panels.forEach(function (p) { p.classList.add('in-view'); onEnter(p); });
  }
})();
