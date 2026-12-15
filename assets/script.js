(function () {
  var root = document.documentElement;

  // Language toggle. Dutch is in the markup, so the page works without this.
  var btn = document.getElementById('lang');
  function apply(lang) {
    root.lang = lang;
    document.querySelectorAll('[data-' + lang + ']').forEach(function (el) { el.textContent = el.getAttribute('data-' + lang); });
    document.querySelectorAll('[data-' + lang + '-placeholder]').forEach(function (el) { el.placeholder = el.getAttribute('data-' + lang + '-placeholder'); });
    document.querySelectorAll('[data-' + lang + '-label]').forEach(function (el) { el.setAttribute('aria-label', el.getAttribute('data-' + lang + '-label')); });
    document.querySelectorAll('[data-' + lang + '-alt]').forEach(function (el) { el.alt = el.getAttribute('data-' + lang + '-alt'); });
    btn.textContent = lang === 'nl' ? 'EN' : 'NL';
    btn.setAttribute('aria-label', lang === 'nl' ? 'Switch to English' : 'Schakel naar Nederlands');
  }
  var lang = 'nl';
  try { lang = localStorage.getItem('lang') === 'en' ? 'en' : 'nl'; } catch (e) {}
  if (lang !== 'nl') apply(lang);
  btn.addEventListener('click', function () {
    lang = lang === 'nl' ? 'en' : 'nl';
    try { localStorage.setItem('lang', lang); } catch (e) {}
    apply(lang);
  });

  // Each sketch draws itself once, when it scrolls into view.
  // Sketches are visible by default; nothing is hidden if this never runs.
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!calm && 'IntersectionObserver' in window) {
    var draw = function (target) {
        // Strokes marked "last" (the check mark, the red loop) are drawn at the end.
        var ps = [].slice.call(target.querySelectorAll('.strokes path'));
        ps = ps.filter(function (p) { return !p.classList.contains('last'); }).concat(ps.filter(function (p) { return p.classList.contains('last'); }));
        var first = target.closest('.s1'), step = first ? 85 : 45;
        ps.forEach(function (p, i) {
          p.style.setProperty('--len', Math.ceil(p.getTotalLength()) + 2);
          p.style.setProperty('--i', i);
        });
        var total = (ps.length - 1) * step + 800;
        target.style.setProperty('--step', step + 'ms');
        target.style.setProperty('--dur', '.8s');
        target.style.setProperty('--txt', Math.round(total * 0.45) + 'ms');
        target.style.setProperty('--end', (total - 300) + 'ms');
        target.classList.add('drawing');
    };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        draw(en.target);
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.sketch').forEach(function (s) {
      var top = s.getBoundingClientRect().top;
      if (top > window.innerHeight) io.observe(s);
      else if (s.closest('.case-fig') && top > -100) draw(s);  // case pages: the sketch at the top draws itself on load
    });
  }


  // The note under the photo writes itself, then the bee flies in after "Veldhoven."
  // Without JS, or with reduced motion, both are simply shown.
  (function () {
    var p = document.querySelector('.note .write'), bee = document.querySelector('.note .bee');
    if (!p || !bee) return;
    var note = p.parentNode;
    // Put the start of the bee's trail right after the last letter, wherever the text wraps.
    function place() {
      var tw = document.createTreeWalker(p, NodeFilter.SHOW_TEXT, null), n, last = null;
      while ((n = tw.nextNode())) if (n.nodeValue.trim() && !n.parentNode.closest('.sr')) last = n;
      if (!last) return;
      var rg = document.createRange(), len = last.nodeValue.replace(/\s+$/, '').length;
      rg.setStart(last, len - 1); rg.setEnd(last, len);
      var lr = rg.getBoundingClientRect(), nr = note.getBoundingClientRect(), k = bee.getBoundingClientRect().width / 150;
      bee.style.left = (lr.right - nr.left + 3 - 4 * k) + 'px';
      bee.style.top = (lr.bottom - nr.top - 6 - 66 * k) + 'px';
    }
    place();
    window.addEventListener('resize', place);
    btn.addEventListener('click', function () { requestAnimationFrame(place); });
    if (document.fonts) document.fonts.ready.then(place);
    function show() { place(); p.classList.add('ready'); bee.classList.add('ready'); }
    var r = p.getBoundingClientRect();
    if (calm || r.top > window.innerHeight || r.bottom < 0 || !document.fonts) { show(); return; }
    var safety = setTimeout(show, 6000);
    function write() {
      var t = p.textContent, vis = document.createElement('span'), sr = document.createElement('span'), chars = [];
      sr.className = 'sr'; sr.textContent = t; vis.setAttribute('aria-hidden', 'true');
      t.split(' ').forEach(function (word, i) {
        if (i) vis.appendChild(document.createTextNode(' '));
        var ws = document.createElement('span'); ws.className = 'w';
        for (var k = 0; k < word.length; k++) { var c = document.createElement('span'); c.className = 'ch'; c.textContent = word[k]; ws.appendChild(c); chars.push(c); }
        vis.appendChild(ws);
      });
      p.textContent = ''; p.appendChild(sr); p.appendChild(vis); place();
      var at = 0;
      chars.forEach(function (c, i) {
        var d = Math.round(28 + c.offsetWidth * 4.2);
        c.style.setProperty('--t', at + 'ms'); c.style.setProperty('--d', d + 'ms');
        at += d - 8;
        var nx = c.parentNode.lastChild === c;
        if (c.textContent === '.') at += 260; else if (nx) at += 110;
      });
      p.classList.add('writing', 'ready');
      setTimeout(fly, at + 120);
    }
    function fly() {
      clearTimeout(safety);
      var pos = bee.querySelector('.bee-pos'), path = bee.querySelector('.trail'), m = bee.querySelector('.trail-m');
      var L = path.getTotalLength(), end = path.getPointAtLength(L), T = 2600, t0 = null;
      m.style.strokeDasharray = L; m.style.strokeDashoffset = L;
      bee.classList.add('ready', 'flying');
      function ease(x) { return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
      function frame(ts) {
        if (t0 === null) t0 = ts;
        var x = Math.min(1, (ts - t0) / T), l = ease(x) * L;
        var a = path.getPointAtLength(l), p0 = path.getPointAtLength(Math.max(0, l - 1.5)), p1 = path.getPointAtLength(Math.min(L, l + 1.5));
        var ang = Math.atan2(p1.y - p0.y, p1.x - p0.x) * 180 / Math.PI;
        if (x > .8) ang *= (1 - x) / .2;
        pos.setAttribute('transform', 'translate(' + a.x.toFixed(2) + ' ' + a.y.toFixed(2) + ') rotate(' + ang.toFixed(1) + ')');
        pos.style.opacity = Math.min(1, x * 8);
        m.style.strokeDashoffset = L - l;
        if (x < 1) requestAnimationFrame(frame);
        else {
          pos.setAttribute('transform', 'translate(' + end.x + ' ' + end.y + ')');
          m.style.strokeDasharray = 'none';
          bee.classList.remove('flying'); bee.classList.add('landed');
        }
      }
      requestAnimationFrame(frame);
    }
    document.fonts.ready.then(function () { setTimeout(write, 650); }, show);
  })();

  // Order check: real rules on sample data. The table is readable without this.
  (function () {
    var body = document.getElementById('demo-rows'), b = document.getElementById('demo-btn'), st = document.getElementById('demo-status');
    if (!body || !b) return;
    var trs = [].slice.call(body.querySelectorAll('tr.row'));
    var start = trs.map(function (tr) { return [1, 3, 4].map(function (i) { return tr.children[i].textContent; }); });
    var fix = { 2: [0, '1043'], 3: [1, '10'], 4: [2, '30-11'] };
    var step = 0;
    function both(el, nl, en) { el.setAttribute('data-nl', nl); el.setAttribute('data-en', en); el.textContent = lang === 'nl' ? nl : en; }
    // Each rule returns [cell index, Dutch reason, English reason].
    function check(v, seen) {
      var out = [];
      if (!/^\d{4}$/.test(v[0])) out.push([0, 'Een ordernummer heeft vier cijfers.', 'An order number has four digits.']);
      else if (seen.indexOf(v[0]) >= 0) out.push([0, 'Ordernummer ' + v[0] + ' staat er al in. Dubbel geteld?', 'Order number ' + v[0] + ' is already in the list. Counted twice?']);
      if (/^[\dOo]+$/.test(v[1]) && /[Oo]/.test(v[1])) out.push([1, 'Hier staat de letter O waar een nul hoort.', 'There is a letter O here where a zero belongs.']);
      else if (!/^[1-9]\d*$/.test(v[1])) out.push([1, 'Het aantal is geen heel getal.', 'The quantity is not a whole number.']);
      var m = /^(\d{1,2})-(\d{1,2})$/.exec(v[2]);
      if (!m) out.push([2, 'Deze datum kan ik niet lezen.', 'I cannot read this date.']);
      else if (+m[2] !== 11) out.push([2, 'Deze datum valt buiten november.', 'This date is outside November.']);
      else if (+m[1] < 1 || +m[1] > 30) out.push([2, m[1] + ' november bestaat niet.', m[1] + ' November does not exist.']);
      return out;
    }
    // A hand-drawn red ring around a wrong value.
    function ring(td) {
      var v = td.textContent; td.textContent = '';
      var sp = document.createElement('span'); sp.className = 'wrong'; sp.textContent = v; td.appendChild(sp);
      var w = sp.offsetWidth + 18, h = sp.offsetHeight + 10, n = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(n, 'svg'), p = document.createElementNS(n, 'path');
      svg.setAttribute('class', 'ring'); svg.setAttribute('width', w); svg.setAttribute('height', h); svg.setAttribute('aria-hidden', 'true');
      p.setAttribute('d', 'M' + w * .2 + ' ' + h * .14 + 'C' + w * .85 + ' ' + -h * .08 + ' ' + w * 1.06 + ' ' + h * .4 + ' ' + w * .82 + ' ' + h * .82 +
        'C' + w * .55 + ' ' + h * 1.08 + ' ' + -w * .04 + ' ' + h * .95 + ' ' + w * .04 + ' ' + h * .45 + 'C' + w * .08 + ' ' + h * .12 + ' ' + w * .4 + ' ' + h * .02 + ' ' + w * .62 + ' ' + h * .1);
      svg.appendChild(p); sp.appendChild(svg);
      p.style.setProperty('--len', Math.ceil(p.getTotalLength()) + 2);
    }
    function cells(tr) { return [tr.children[1], tr.children[3], tr.children[4]]; }
    function paint(run) {
      var seen = [], bad = 0;
      trs.forEach(function (tr) {
        var c = cells(tr), v = c.map(function (x) { return x.textContent; }), errs = run ? check(v, seen) : [], why = tr.nextElementSibling;
        seen.push(v[0]);
        tr.style.setProperty('--r', trs.indexOf(tr)); why.style.setProperty('--r', trs.indexOf(tr));
        c.forEach(function (x) { if (x.querySelector('.wrong')) x.textContent = x.textContent; });
        tr.classList.toggle('ok', run && !errs.length); tr.classList.toggle('bad', errs.length > 0);
        errs.forEach(function (e) { ring(c[e[0]]); });
        why.hidden = !errs.length;
        both(why.lastElementChild, errs.map(function (e) { return e[1]; }).join(' '), errs.map(function (e) { return e[2]; }).join(' '));
        if (errs.length) bad++;
      });
      return bad;
    }
    function render() {
      if (step === 0) {
        trs.forEach(function (tr, i) { cells(tr).forEach(function (x, j) { x.textContent = start[i][j]; }); });
        paint(false);
        both(b, 'Laat de controle lopen', 'Run the check'); both(st, 'Nog niet gecontroleerd.', 'Not checked yet.');
      } else {
        if (step === 2) Object.keys(fix).forEach(function (i) { cells(trs[i])[fix[i][0]].textContent = fix[i][1]; });
        var bad = paint(true);
        // Show each fix the way you would on paper: old value struck through, new one written beside it.
        if (step === 2) Object.keys(fix).forEach(function (i) {
          var td = cells(trs[i])[fix[i][0]], sp = document.createElement('span'), o = document.createElement('s'), nw = document.createElement('span');
          sp.className = 'fixed'; o.textContent = start[i][fix[i][0]]; nw.className = 'new'; nw.textContent = fix[i][1];
          td.textContent = ''; sp.appendChild(o); sp.appendChild(nw); td.appendChild(sp);
        });
        if (bad) { both(b, 'Verbeter de fouten', 'Fix the mistakes'); both(st, 'Het rapport wacht. ' + bad + ' regels houd ik tegen.', 'The report waits. I am holding back ' + bad + ' rows.'); }
        else { both(b, 'Opnieuw', 'Start again'); both(st, 'Alles klopt. Het rapport is gemaakt.', 'Everything is right. The report has been made.'); }
      }
    }
    b.addEventListener('click', function () { step = (step + 1) % 3; render(); });
    b.hidden = false; render();
  })();

  // Contact form: Formspree via fetch, with a normal POST as fallback.
  var form = document.getElementById('form');
  var status = document.getElementById('status');
  var msg = {
    nl: { ok: 'Bedankt. Je hoort binnen één werkdag van me.', err: 'Dat ging niet goed. Mail me gerust op info@damsdevelopment.nl.' },
    en: { ok: 'Thanks. You will hear from me within one working day.', err: 'That did not work. Feel free to email info@damsdevelopment.nl.' }
  };
  if (form) form.addEventListener('submit', function (e) {
    if (!window.fetch) return;
    e.preventDefault();
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) { status.textContent = r.ok ? msg[lang].ok : msg[lang].err; if (r.ok) form.reset(); })
      .catch(function () { status.textContent = msg[lang].err; });
  });
})();
