/* Scientists[room] add-ons — LAB 아이콘 hover 효과 + ABOUT 연구 기록 책장
   index.html 맨 아래에서 <script src="sr-addons.js"></script> 로 불러옵니다. */
(function () {
  var font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap';
  document.head.appendChild(font);
  var css = document.createElement('style');
  css.id = 'sr-addons-css';
  css.textContent = `
/* ================= LAB 아이콘 hover ================= */
/* 공통: SVG 요소를 각자 중심 기준으로 변형 */
.lab-col .lc-fig svg * { transform-box: fill-box; transform-origin: center; }

/* LAB 01 정체성 — 픽셀 디더 피라미드. hover 하면 안쪽 픽셀이 하나씩 꺼지고 윤곽 픽셀만 남음 */
.fx-identity .fx-px { transition: opacity .08s linear; transition-delay: 0s; }
.fx-identity:hover .fx-px:not(.edge):not(.keep) { opacity: 0; transition-delay: var(--d); }

/* LAB 02 기록 — 단어 단위로 머뭇거리며 써짐 */
.fx-record .fx-word { transform-origin: left center; }
.fx-record:hover .fx-word {
  animation: fxWrite var(--t, .35s) cubic-bezier(.5, 0, .2, 1) var(--d, 0s) both;
}
@keyframes fxWrite {
  0%   { transform: scaleX(0); opacity: .25; }
  70%  { opacity: 1; }
  100% { transform: scaleX(1); opacity: 1; }
}

/* LAB 03 물성 — 형태가 점으로 부서져 흩어짐 */
.fx-matter .lc-fig svg > polygon { transition: opacity .35s ease; }
.fx-matter:hover .lc-fig svg > polygon { opacity: 0; }
.fx-matter .fx-dots circle { opacity: 0; }
.fx-matter:hover .fx-dots circle {
  animation: fxScatter 1.6s cubic-bezier(.2, .7, .2, 1) var(--d, 0s) both;
}
@keyframes fxScatter {
  0%   { opacity: 1; transform: translate(0, 0) scale(1); }
  100% { opacity: var(--o, .4); transform: translate(var(--dx), var(--dy)) scale(.55); }
}

/* LAB 04 흐름 — 원이 왼쪽부터 차례로 그려지며 이어짐 */
.fx-flow .lc-fig circle { transform: rotate(180deg); }
.fx-flow:hover .lc-fig circle {
  stroke-dasharray: 302;
  animation: fxDraw .9s cubic-bezier(.65, 0, .35, 1) both;
}
.fx-flow:hover .lc-fig circle:nth-child(2) { animation-delay: .6s; }
.fx-flow:hover .lc-fig circle:nth-child(3) { animation-delay: 1.2s; }
@keyframes fxDraw { from { stroke-dashoffset: 302; } to { stroke-dashoffset: 0; } }

/* LAB 05 시선 — 동심원이 서로 다른 방향·속도로 회전, 가운데 점은 맥박 */
.fx-gaze:hover .lc-fig g circle:nth-child(1) { stroke-dasharray: 54 18.3; animation: fxSpin 10s linear infinite; }
.fx-gaze:hover .lc-fig g circle:nth-child(2) { stroke-dasharray: 46 16.8; animation: fxSpin 6s linear infinite reverse; }
.fx-gaze:hover .lc-fig g circle:nth-child(3) { stroke-dasharray: 32 12;   animation: fxSpin 3.5s linear infinite; }
.fx-gaze:hover .lc-fig svg > circle { animation: fxPupil 1.6s ease-in-out infinite; }
@keyframes fxSpin  { to { transform: rotate(360deg); } }
@keyframes fxPupil { 0%, 100% { transform: scale(1); } 50% { transform: scale(.45); } }

/* 모션 줄이기 설정 존중 */
@media (prefers-reduced-motion: reduce) {
  .lab-col .lc-fig svg *, .lab-col:hover .lc-fig svg * { animation: none !important; transition: none !important; }
}

/* ================= ABOUT — 연구 기록 책장 ================= */
#srAbout { --ink: #f5f5f5; --paper: #f5f5f5; --spine-ink: #050505; --line: rgba(255,255,255,.22);
  color: var(--ink); padding-bottom: 40px; }
#aboutScroll.sr-on > .about-name,
#aboutScroll.sr-on > .about-role,
#aboutScroll.sr-on > .about-intro,
#aboutScroll.sr-on > .about-section { display: none !important; }
.sr-serif { font-family: "Instrument Serif", "Times New Roman", serif; font-style: italic; font-weight: 400; }

/* 헤더 */
.sr-hero { padding: 8px 0 34px; }
.sr-title { margin: 0; font-weight: 400; letter-spacing: -.045em; line-height: .86; font-size: clamp(46px, 11vw, 78px); }
.sr-title .sr-serif { font-size: .72em; letter-spacing: -.01em; margin-right: .12em; }
.sr-title span { display: block; }
.sr-title span:last-child { padding-left: 1.05em; }
.sr-who { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 14px; margin-top: 30px; }
.sr-who small { font-size: 9px; letter-spacing: .12em; opacity: .7; }
.sr-who i { height: 1px; background: currentColor; opacity: .7; }
.sr-who b { font-weight: 400; font-size: 26px; letter-spacing: -.03em; }
.sr-role { margin: 6px 0 0; text-align: right; font-size: 12px; opacity: .75; }
.sr-intro { margin: 22px 0 0; font-size: 12.5px; line-height: 1.75; opacity: .82; }

/* 표 */
.sr-table-head { display: grid; grid-template-columns: 54px 1fr; font-size: 9px; letter-spacing: .1em; opacity: .6;
  padding-bottom: 8px; border-bottom: 1px solid var(--line); margin-top: 12px; }
.sr-row { display: grid; grid-template-columns: 54px 1fr; padding: 22px 0 8px; border-bottom: 1px solid var(--line); }
.sr-no { font-size: 22px; line-height: 1; }
.sr-row h3 { margin: 0 0 4px; font-size: 21px; font-weight: 400; letter-spacing: -.02em; }
.sr-row h3 + small { display: block; font-size: 9px; letter-spacing: .12em; opacity: .55; margin-bottom: 12px; }
.sr-items { display: grid; grid-template-columns: 1fr 1fr; column-gap: 22px; }
.sr-item { display: grid; grid-template-columns: 30px 1fr; padding: 9px 0 10px; border-top: 1px solid rgba(255,255,255,.12);
  font-size: 11.5px; line-height: 1.45; }
.sr-item em { font-style: normal; font-size: 9.5px; opacity: .55; padding-top: 2px; }
.sr-item strong { display: block; font-weight: 500; }
.sr-item span { display: block; opacity: .62; }
.sr-item time { display: block; font-size: 9.5px; opacity: .45; margin-top: 3px; letter-spacing: .02em; }
.sr-courses { font-size: 11.5px; line-height: 1.7; opacity: .75; }

/* 책장 */
.sr-shelf-head { display: flex; justify-content: space-between; align-items: flex-end; margin: 54px 0 14px; }
.sr-shelf-head h3 { margin: 0; font-weight: 400; font-size: 34px; letter-spacing: -.04em; line-height: .9; }
.sr-shelf-head small { font-size: 9px; letter-spacing: .12em; opacity: .6; text-align: right; line-height: 1.6; }
.sr-shelf { display: flex; align-items: flex-end; gap: 5px; border-bottom: 1px solid var(--ink);
  padding: 30px 4px 0; margin-bottom: 26px; min-height: 140px; }
.sr-book { position: relative; flex: none; background: var(--paper); color: var(--spine-ink); cursor: pointer;
  border: 0; padding: 0; font: inherit; text-align: left;
  transform-origin: 50% 100%; transition: transform .45s cubic-bezier(.3, 1.4, .5, 1); }
.sr-book:hover, .sr-book:focus-visible, .sr-book.is-on { transform: translateY(-14px) rotate(var(--r, 0deg)); outline: none; }
.sr-book.lean { transform: rotate(var(--r)); transform-origin: 0 100%; margin-right: 26px; }
.sr-book.lean:hover, .sr-book.lean.is-on { transform: translateY(-14px) rotate(var(--r)); }
.sr-spine { width: var(--w); height: var(--h); display: flex; flex-direction: column; justify-content: space-between;
  align-items: center; padding: 10px 0 8px; box-sizing: border-box; overflow: hidden; }
.sr-spine .t { writing-mode: vertical-rl; text-orientation: sideways; font-size: var(--fs); letter-spacing: -.02em;
  line-height: 1.05; white-space: nowrap; max-height: calc(var(--h) - 92px); overflow: hidden; text-overflow: ellipsis; }
.sr-spine .c { writing-mode: vertical-rl; text-orientation: sideways; font-size: 8.5px; letter-spacing: .06em; }
.sr-spine .n { font-size: 15px; line-height: 1; font-weight: 500; }
.sr-bar { width: 62%; height: 18px; background: repeating-linear-gradient(90deg, #050505 0 var(--b1), transparent var(--b1) var(--b2)); }
.sr-stack { display: flex; flex-direction: column; gap: 4px; margin-left: auto; align-self: flex-end; }
.sr-book.flat .sr-spine { width: var(--w); height: var(--h); flex-direction: row; padding: 0 10px; }
.sr-book.flat .t, .sr-book.flat .c { writing-mode: horizontal-tb; max-height: none; max-width: calc(var(--w) - 70px); }
.sr-book.flat .t { font-size: 12px; overflow: hidden; text-overflow: ellipsis; }
.sr-book.flat:hover, .sr-book.flat.is-on { transform: translateX(-10px); }
.sr-readout { display: flex; justify-content: space-between; gap: 16px; padding: 12px 0; margin-top: -10px;
  border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); font-size: 11px; letter-spacing: .04em; min-height: 18px; }
.sr-readout b { font-weight: 500; }
.sr-readout span { opacity: .65; text-align: right; }

/* 책이 위에서 떨어져 쌓이는 등장 */
.sr-shelf .sr-book { opacity: 0; }
.sr-shelf.in .sr-book { animation: srDrop .75s cubic-bezier(.3, 1.25, .5, 1) var(--d) both; }
@keyframes srDrop {
  0%   { opacity: 0; translate: 0 -260px; }
  60%  { opacity: 1; }
  100% { opacity: 1; translate: 0 0; }
}
@media (max-width: 560px) {
  .sr-items { grid-template-columns: 1fr; }
  .sr-table-head, .sr-row { grid-template-columns: 40px 1fr; }
}
@media (prefers-reduced-motion: reduce) { .sr-shelf.in .sr-book { animation: none; opacity: 1; } }
`;
  document.head.appendChild(css);
})();

/* ================= LAB 아이콘 hover ================= */
(function () {
  var FX = ['fx-identity', 'fx-record', 'fx-matter', 'fx-flow', 'fx-gaze'];
  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  // LAB 01 정체성 — 픽셀 디더 피라미드 (아래는 촘촘, 위로 갈수록 성기게)
  function buildIdentity(svg) {
    svg.innerHTML = '';
    svg.setAttribute('data-fx', '1');
    svg.setAttribute('shape-rendering', 'crispEdges');
    var C = 8, B = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
    function inside(x, y) { return y >= 20 && y <= 180 && Math.abs(x - 100) <= (y - 20) / 2; }
    for (var gy = 0; gy < 25; gy++) {
      for (var gx = 0; gx < 25; gx++) {
        var x = gx * C, y = gy * C, cx = x + C / 2, cy = y + C / 2;
        if (!inside(cx, cy)) continue;
        var edge = !inside(cx - C, cy) || !inside(cx + C, cy) || !inside(cx, cy + C) || !inside(cx, cy - C);
        var dens = .32 + .68 * ((cy - 20) / 160);                // 아래로 갈수록 밝게
        dens -= .18 * Math.max(0, 1 - Math.hypot(cx - 118, cy - 120) / 34); // 가운데 어두운 반점
        if (!edge && dens * 16 <= B[gy % 4][gx % 4]) continue;
        var keep = !edge && Math.random() < .07;                 // hover 후에도 남는 픽셀 몇 개
        svg.appendChild(el('rect', {
          class: 'fx-px' + (edge ? ' edge' : '') + (keep ? ' keep' : ''),
          x: x + .6, y: y + .6, width: C - 1.2, height: C - 1.2,
          style: '--d:' + (Math.random() * .9).toFixed(2) + 's'
        }));
      }
    }
  }

  // LAB 02 기록 — 줄을 단어 조각으로 나누고 불규칙한 타이밍 부여 (평소 모양은 그대로)
  function buildRecord(svg) {
    svg.setAttribute('data-fx', '1');
    var t = 0;
    [].slice.call(svg.querySelectorAll('rect')).forEach(function (r, line) {
      var x = +r.getAttribute('x'), w = +r.getAttribute('width'),
          y = r.getAttribute('y'), h = r.getAttribute('height'), end = x + w;
      t += line ? .12 + Math.random() * .12 : .05;  // 줄 바꿈 전 잠깐 멈춤
      while (x < end - 1) {
        var ww = Math.min(end - x, 22 + Math.random() * 42);
        if (end - x - ww < 14) ww = end - x;
        var dur = ww / 300 + Math.random() * .08;
        svg.insertBefore(el('rect', {
          class: 'fx-word', x: x.toFixed(1), y: y, width: (ww + (x + ww < end - 1 ? 1 : 0)).toFixed(1), height: h,  // 1px 겹쳐 이음매 숨김
          style: '--d:' + t.toFixed(2) + 's;--t:' + dur.toFixed(2) + 's'
        }), r);
        t += dur * (.45 + Math.random() * .25) + (Math.random() < .2 ? .15 : 0); // 가끔 머뭇거림
        x += ww;
      }
      r.remove();
    });
  }

  // LAB 03 물성 — 윤곽·접힌 면을 따라 점 생성
  function addDots(svg) {
    var g = el('g', { class: 'fx-dots' });
    var pts = [], step = 7;
    var P = [[20,20],[180,20],[180,112],[112,180],[20,180],[20,20]];
    for (var i = 0; i < P.length - 1; i++) {
      var a = P[i], b = P[i + 1];
      var n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / step);
      for (var k = 0; k < n; k++) pts.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]);
    }
    for (var y = 115; y <= 178; y += step)
      for (var x = 115; x <= 178; x += step)
        if (x + y <= 290) pts.push([x, y]);
    pts.forEach(function (p) {
      var c = el('circle', { cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: 2.4 });
      var f = .25 + Math.random() * .55;
      c.style.setProperty('--dx', ((p[0] - 100) * f + (Math.random() - .5) * 46).toFixed(1) + 'px');
      c.style.setProperty('--dy', ((p[1] - 100) * f + (Math.random() - .5) * 46).toFixed(1) + 'px');
      c.style.setProperty('--o', (.15 + Math.random() * .6).toFixed(2));
      c.style.setProperty('--d', (Math.random() * .35).toFixed(2) + 's');
      g.appendChild(c);
    });
    svg.appendChild(g);
  }

  function init() {
    document.querySelectorAll('.lab-grid').forEach(function (grid) {
      grid.querySelectorAll('.lab-col:not(.lab-mood)').forEach(function (col, i) {
        if (FX[i] && !col.classList.contains(FX[i])) col.classList.add(FX[i]);
      });
    });
    document.querySelectorAll('.fx-identity .lc-fig svg:not([data-fx])').forEach(buildIdentity);
    document.querySelectorAll('.fx-record .lc-fig svg:not([data-fx])').forEach(buildRecord);
    document.querySelectorAll('.fx-matter .lc-fig svg').forEach(function (svg) {
      if (!svg.querySelector('.fx-dots')) addDots(svg);
    });
  }

  // 카드가 다시 그려질 때(언어 전환·탭 전환 등)도 적용
  var raf;
  new MutationObserver(function () {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(init);
  }).observe(document.body, { childList: true, subtree: true });
  init();
})();

/* ================= ABOUT — 연구 기록 책장 ================= */
(function () {
  function txt(el) { return el ? el.innerText.trim() : ''; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
  function pad(n) { return String(n).padStart(2, '0'); }

  // 기존 About 내용 읽기 (내용 수정은 원래 HTML에서 하면 그대로 반영됨)
  function read(scroll) {
    var secs = [].slice.call(scroll.querySelectorAll(':scope > .about-section')).map(function (s) {
      var title = txt(s.querySelector('.about-section-title')).replace(/^\d+\.\s*/, '');
      return {
        title: title, meta: txt(s.querySelector('.about-section-meta')),
        entries: [].slice.call(s.querySelectorAll('.about-entry')).map(function (e) {
          var body = e.children[1] || e;
          return { date: txt(e.querySelector('.about-entry-date')), title: txt(body.children[0]), desc: txt(body.children[1]) };
        }),
        groups: [].slice.call(s.querySelectorAll('.course-group')).map(function (g) {
          var l = g.innerText.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
          return { title: l[0].replace(/^\d+\.\s*/, ''), meta: l[1] || '', body: l.slice(2).join(' ') };
        })
      };
    });
    return { name: txt(scroll.querySelector('.about-name')), role: txt(scroll.querySelector('.about-role')),
             intro: txt(scroll.querySelector('.about-intro')), secs: secs };
  }

  function row(no, sec) {
    var items = sec.groups.length
      ? sec.groups.map(function (g, i) {
          return '<div class="sr-item"><em>[' + pad(i + 1) + ']</em><div><strong>' + esc(g.title) + '</strong><span>' + esc(g.body) + '</span><time>' + esc(g.meta) + '</time></div></div>';
        })
      : sec.entries.map(function (e, i) {
          return '<div class="sr-item"><em>[' + pad(i + 1) + ']</em><div><strong>' + esc(e.title) + '</strong>' +
                 (e.desc ? '<span>' + esc(e.desc) + '</span>' : '') + '<time>' + esc(e.date) + '</time></div></div>';
        });
    return '<div class="sr-row"><div class="sr-no sr-serif">(' + pad(no) + ')</div><div><h3>' + esc(sec.title.toUpperCase()) +
           '</h3><small>' + esc(sec.meta) + '</small><div class="sr-items">' + items.join('') + '</div></div></div>';
  }

  function book(p, i, flat) {
    var h = hash(p.title);
    var len = p.title.length;
    var w = flat ? 118 + (h % 34) : 32 + Math.min(22, Math.round(len * 1.1)) + (h % 8);
    var ht = flat ? 26 + (h % 6) : Math.min(330, 190 + len * 6 + (h % 50));
    var fs = flat ? 13 : (len > 14 ? 13 : len > 9 ? 15 : 18);
    var b1 = 1 + (h % 2), b2 = b1 + 2 + (h % 3);
    var code = 'P-' + String(i + 1).padStart(3, '0');
    return '<button class="sr-book' + (flat ? ' flat' : '') + '" style="--w:' + w + 'px;--h:' + ht + 'px;--fs:' + fs + 'px;--d:' + (i * 70) + 'ms"' +
      ' data-t="' + esc(p.title) + '" data-s="' + esc(p.desc) + '" data-d="' + esc(p.date) + '" data-c="' + code + '">' +
      '<span class="sr-spine"><span class="n">' + pad(i + 1) + '</span><span class="t">' + esc(p.title) + '</span>' +
      (flat ? '' : '<span class="c">' + code + '</span><span class="sr-bar" style="--b1:' + b1 + 'px;--b2:' + b2 + 'px"></span>') +
      '</span></button>';
  }

  function shelves(projects, width) {
    var perRow = Math.max(4, Math.floor((width - 200) / 54));   // 오른쪽엔 눕힌 책 2권
    var out = '', i = 0;
    while (i < projects.length) {
      var stand = projects.slice(i, i + perRow), flats = projects.slice(i + perRow, i + perRow + 2);
      var html = stand.map(function (p, k) { return book(p, i + k, false); });
      if (stand.length > 3) html[html.length - 1] = html[html.length - 1].replace('class="sr-book"', 'class="sr-book lean" ').replace('style="', 'style="--r:' + (10 + (hash(stand[stand.length - 1].title) % 8)) + 'deg;');
      var stack = flats.map(function (p, k) { return book(p, i + perRow + k, true); }).join('');
      out += '<div class="sr-shelf">' + html.join('') + (stack ? '<div class="sr-stack">' + stack + '</div>' : '') + '</div>';
      i += perRow + flats.length;
    }
    return out;
  }

  function build(scroll) {
    var d = read(scroll);
    if (!d.secs.length) return;
    var projIdx = -1;
    d.secs.forEach(function (s, i) { if (/project/i.test(s.title)) projIdx = i; });
    var proj = projIdx > -1 ? d.secs[projIdx] : null;
    var rows = d.secs.filter(function (s, i) { return i !== projIdx; });
    var total = d.secs.reduce(function (n, s) { return n + s.entries.length; }, 0);

    var root = document.createElement('div');
    root.id = 'srAbout';
    root.innerHTML =
      '<header class="sr-hero"><h1 class="sr-title"><span><em class="sr-serif">the</em>RESEARCH</span><span>RECORDS</span></h1>' +
      '<div class="sr-who"><small>RESEARCHER</small><i></i><b>(' + esc(d.name.replace(/\.$/, '').toUpperCase()) + ')</b></div>' +
      '<p class="sr-role">' + esc(d.role) + '</p>' + (d.intro ? '<p class="sr-intro">' + esc(d.intro) + '</p>' : '') + '</header>' +
      '<div class="sr-table-head"><span>№</span><span>Record</span></div>' +
      rows.map(function (s, i) { return row(i + 1, s); }).join('') +
      (proj ? '<div class="sr-shelf-head"><h3><em class="sr-serif">the</em> Shelf</h3><small>' + esc(proj.meta) + '<br>' +
        pad(proj.entries.length) + ' VOLUMES · ' + total + ' RECORDS</small></div><div class="sr-shelves"></div>' +
        '<div class="sr-readout"><b>● PICK A VOLUME</b><span>HOVER / TAP</span></div>' : '');

    var contact = scroll.querySelector(':scope > .about-contact');
    scroll.insertBefore(root, contact || null);
    scroll.classList.add('sr-on');

    if (!proj) return;
    var wrap = root.querySelector('.sr-shelves'), readout = root.querySelector('.sr-readout');
    var lastW = 0;
    function layout() {
      var w = wrap.getBoundingClientRect().width || 600;
      if (Math.abs(w - lastW) < 30) return;
      lastW = w;
      wrap.innerHTML = shelves(proj.entries, w);
      observe();
    }
    function show(b) {
      readout.innerHTML = '<b>● ' + esc(b.dataset.c) + ' · ' + esc(b.dataset.t) + '</b><span>' + esc(b.dataset.s || '') + ' · ' + esc(b.dataset.d) + '</span>';
    }
    function reset() { readout.innerHTML = '<b>● PICK A VOLUME</b><span>HOVER / TAP</span>'; }
    wrap.addEventListener('mouseover', function (e) { var b = e.target.closest('.sr-book'); if (b) show(b); });
    wrap.addEventListener('mouseleave', reset);
    wrap.addEventListener('click', function (e) {
      var b = e.target.closest('.sr-book'); if (!b) return;
      wrap.querySelectorAll('.is-on').forEach(function (x) { if (x !== b) x.classList.remove('is-on'); });
      b.classList.toggle('is-on'); b.classList.contains('is-on') ? show(b) : reset();
    });
    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { root: scroll, threshold: .25 }) : null;
    function observe() { wrap.querySelectorAll('.sr-shelf').forEach(function (s) { io ? io.observe(s) : s.classList.add('in'); }); }
    layout();
    window.addEventListener('resize', layout);
    // 패널이 닫혀 있다가 열릴 때 폭 다시 계산
    new ResizeObserver(layout).observe(wrap);
  }

  function init() {
    var scroll = document.getElementById('aboutScroll');
    if (!scroll || scroll.querySelector('#srAbout')) return;
    build(scroll);
  }
  // 언어 전환 등으로 About 내용이 다시 그려지면 다시 생성
  new MutationObserver(function () {
    var scroll = document.getElementById('aboutScroll');
    if (scroll && !scroll.querySelector('#srAbout') && scroll.querySelector(':scope > .about-section')) build(scroll);
  }).observe(document.body, { childList: true, subtree: true });
  init();
})();
