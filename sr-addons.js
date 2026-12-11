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

/* LAB 05 시선 — 픽셀 디더 지구. hover 하면 천천히 자전 (JS가 픽셀을 다시 그림) */
.fx-gaze .lc-fig svg { animation: none; }

/* 터치 기기(폰·태블릿): 마우스를 올릴 수 없으니 효과가 저절로 계속 반복 — LAB 목록과 메인 LAB 띠 아이콘 모두.
   html.sr-auto 는 JS가 '마우스로 가리킬 수 없는 기기'에 붙임 */
  html.sr-auto .fx-identity .fx-px:not(.edge):not(.keep),
  html.sr-auto .fx-identity:hover .fx-px:not(.edge):not(.keep) { animation: fxIdLoop 5s ease-in-out var(--d) infinite both; transition: none; }
  @keyframes fxIdLoop { 0%, 12% { opacity: 1; } 28%, 62% { opacity: 0; } 80%, 100% { opacity: 1; } }

  html.sr-auto .fx-record .fx-word,
  html.sr-auto .fx-record:hover .fx-word { animation: fxWriteLoop 6.5s cubic-bezier(.5, 0, .2, 1) var(--d, 0s) infinite both; }
  @keyframes fxWriteLoop {   /* 써지고 → 잠시 머물고 → 지워짐 */
    0%   { transform: scaleX(0); opacity: .25; }
    6%   { transform: scaleX(1); opacity: 1; }
    58%  { transform: scaleX(1); opacity: 1; }
    66%  { transform: scaleX(0); opacity: .25; }
    100% { transform: scaleX(0); opacity: .25; }
  }

  html.sr-auto .fx-matter svg > polygon,
  html.sr-auto .fx-matter:hover svg > polygon { animation: fxShapeLoop 5.5s ease-in-out infinite both; transition: none; }
  html.sr-auto .fx-matter .fx-dots circle,
  html.sr-auto .fx-matter:hover .fx-dots circle { animation: fxScatterLoop 5.5s cubic-bezier(.2, .7, .2, 1) var(--d, 0s) infinite both; }
  @keyframes fxShapeLoop { 0%, 8% { opacity: 1; } 14%, 80% { opacity: 0; } 90%, 100% { opacity: 1; } }
  @keyframes fxScatterLoop {   /* 흩어졌다가 → 다시 모여 형태로 */
    0%, 8%   { opacity: 0; transform: translate(0, 0) scale(1); }
    10%      { opacity: 1; transform: translate(0, 0) scale(1); }
    40%, 55% { opacity: var(--o, .4); transform: translate(var(--dx), var(--dy)) scale(.55); }
    82%      { opacity: 1; transform: translate(0, 0) scale(1); }
    90%, 100% { opacity: 0; transform: translate(0, 0) scale(1); }
  }

  html.sr-auto .fx-flow svg circle,
  html.sr-auto .fx-flow:hover svg > circle { stroke-dasharray: 302; animation: fxFlowLoop 4.2s cubic-bezier(.65, 0, .35, 1) infinite both; }
  html.sr-auto .fx-flow svg circle:nth-child(2) { animation-delay: .5s; }
  html.sr-auto .fx-flow svg circle:nth-child(3) { animation-delay: 1s; }
  @keyframes fxFlowLoop {   /* 그려지고 → 이어진 채로 → 앞으로 풀리며 계속 돎 */
    0%   { stroke-dashoffset: 302; }
    35%  { stroke-dashoffset: 0; }
    65%  { stroke-dashoffset: 0; }
    100% { stroke-dashoffset: -302; }
  }


/* 모션 줄이기 설정 존중 */
@media (prefers-reduced-motion: reduce) {
  html:not(.sr-auto) .lab-col .lc-fig svg *, html:not(.sr-auto) .lab-col:hover .lc-fig svg * { animation: none !important; transition: none !important; }
}

/* ================= LAB 상세 카드 — 글자 크기·이미지 크기 통일 ================= */
.sr-card .sr-no { font-size: 34px; }
.sr-card .sr-title { font-size: 20px; line-height: 1.2; min-height: 2.4em; display: -webkit-box;
  -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.sr-card .sr-cat { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sr-card .sr-img { aspect-ratio: 4 / 3; }
.sr-card .sr-img img { object-fit: contain; padding: 8px; }   /* 틀 크기는 같게, 작품은 잘리지 않게 전체 표시 */
@media (max-width: 900px) {
  .sr-card .sr-no { font-size: 30px; }
  .sr-card .sr-title { font-size: 18px; }
}

/* ================= 메인 화면 — LAB 띠 ================= */
.sr-labrail { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr));
  border-top: 1px solid rgba(255,255,255,.28); margin-bottom: 4px; }
.sr-labrail button { display: flex; align-items: center; gap: 14px; min-height: 64px; padding: 12px 16px;
  background: transparent; border: 0; border-right: 1px solid rgba(255,255,255,.12); color: #f5f5f5;
  font: inherit; text-align: left; cursor: pointer; transition: background .3s, color .3s, padding .3s; }
.sr-labrail button:last-child { border-right: 0; }
.sr-labrail button:hover, .sr-labrail button:focus-visible { background: #f5f5f5; color: #050505; outline: none; }
.sr-labrail button:first-child { padding-left: 0; }
.sr-labrail button:first-child:hover, .sr-labrail button:first-child:focus-visible { padding-left: 12px; }
/* LAB 06 — 실시간 관측소 */
.sr-labrail .ri .lm-dot { fill: #f2e35a; animation: lmBlink 1.6s steps(1) infinite; }
.sr-labrail button:hover .lm-dot { fill: currentColor; }
.sr-labrail .ri { flex: none; width: 30px; height: 30px; }
.sr-labrail .ri svg { width: 100%; height: 100%; display: block; animation: none !important; }
.sr-labrail .rt { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.sr-labrail .rt small { font-size: 9px; letter-spacing: .14em; opacity: .55; }
.sr-labrail .rt b { font-size: 12px; font-weight: 500; letter-spacing: .02em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
@media (max-width: 900px) {
  .sr-labrail button { flex-direction: column; align-items: flex-start; gap: 8px; padding: 10px 6px 8px 8px; min-height: 0; }
  .sr-labrail button:first-child { padding-left: 0; }
  .sr-labrail button:first-child:hover { padding-left: 6px; }
  .sr-labrail .ri { width: 22px; height: 22px; }
  .sr-labrail button { min-width: 0; }
  .sr-labrail .rt b { font-size: 9.5px; white-space: normal; line-height: 1.25; word-break: break-word; }
  .sr-labrail .rt small { font-size: 8px; }
}
@media (max-width: 600px) {   /* 폰: 3칸 × 2줄, 아이콘 옆에 글자 */
  .sr-labrail { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .sr-labrail button { flex-direction: row; align-items: center; gap: 8px; padding: 10px 6px 10px 8px;
    border-bottom: 1px solid rgba(255,255,255,.12); }
  .sr-labrail button:nth-child(3n) { border-right: 0; }
  .sr-labrail button:nth-child(3n+1) { padding-left: 0; }
  .sr-labrail button:nth-child(3n+1):hover { padding-left: 6px; }
  .sr-labrail .rt b { font-size: 10px; word-break: keep-all; }
}

/* 폰: 첫 화면 높이를 '실제로 보이는 높이'(주소창·하단 도구막대 제외)에 맞춤 — 100vh는 도구막대 뒤까지 잡혀 하단이 가려짐 */
@media (max-width: 900px) {
  .hero { height: 100vh; height: 100dvh; min-height: 0; }
}
/* 폰: 하단 LAB 6칸이 화면 안에 다 들어오도록 제목·지구본을 위로 올리고 조금 작게 */
@media (max-width: 600px) {
  .hero .title { top: 8%; }
  #earthWrap { top: 39%; width: 64vw; height: 64vw; }
  .guide-circle { top: 39%; width: 82vw; }
  .hero .bottom { bottom: max(16px, env(safe-area-inset-bottom)); gap: 16px; }
  .hero .bottom .item p { font-size: 9.5px; }
}
@media (max-width: 600px) and (max-height: 720px) {   /* 주소창 때문에 세로가 짧은 폰 */
  .hero .title { top: 7.5%; }
  #earthWrap { top: 35%; width: 56vw; height: 56vw; }
  .guide-circle { top: 35%; width: 72vw; }
  .hero .bottom .item p { display: none; }
}

/* ================= ABOUT — 연구 기록 책장 (전체 화면) ================= */
#aboutPanel.sr-full { width: 100vw; border-right: 0; }
#aboutPanel.sr-full .about-header { padding-left: clamp(24px, 5vw, 72px); padding-right: clamp(24px, 5vw, 72px); }
#aboutPanel.sr-full .about-scroll { padding: 40px clamp(24px, 5vw, 72px) 80px; overflow-x: hidden; }
#srAbout { --ink: #f5f5f5; --paper: #f5f5f5; --spine-ink: #050505; --line: rgba(255,255,255,.2);
  color: var(--ink); padding-bottom: 50px; }
#aboutScroll.sr-on > .about-name,
#aboutScroll.sr-on > .about-role,
#aboutScroll.sr-on > .about-intro,
#aboutScroll.sr-on > .about-section { display: none !important; }
/* 폰트는 사이트 기본 폰트 하나로 통일 */
#srAbout, #srAbout button { font-family: inherit; }
.sr-serif { font-style: normal; font-weight: 400; opacity: .55; }

/* 헤더 */
.sr-hero { padding: 10px 0 70px; }
.sr-hero-info { max-width: 620px; margin: 44px 0 0 auto; }
.sa-title { margin: 0; font-weight: 400; letter-spacing: -.05em; line-height: .84; font-size: clamp(52px, 10vw, 168px); }
/* 제목의 "the"만 세리프 이탤릭 */
.sa-title .sr-serif { font-family: "Instrument Serif", "Times New Roman", serif; font-style: italic; opacity: 1;
  font-size: .7em; letter-spacing: -.01em; margin-right: .1em; }
.sa-title span { display: block; }
.sa-title span:last-child { padding-left: 0; }   /* 두 줄 모두 왼쪽 정렬 */
.sr-who { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 16px; }
.sr-who small { font-size: 10px; letter-spacing: .14em; opacity: .7; }
.sr-who i { height: 1px; background: currentColor; opacity: .7; }
.sr-who b { font-weight: 400; font-size: clamp(24px, 3vw, 40px); letter-spacing: -.03em; }
.sr-role { margin: 8px 0 0; text-align: right; font-size: 12px; opacity: .75; letter-spacing: .04em; }
.sr-intro { margin: 26px 0 0; font-size: 13px; line-height: 1.8; opacity: .8; }
.sr-index { display: grid; grid-template-columns: 70px 1fr auto; font-size: 10px; letter-spacing: .12em; opacity: .6;
  padding-bottom: 10px; border-bottom: 1px solid var(--line); }

/* 칸(섹션)마다 한 단의 책장 */
.sr-sec { display: grid; grid-template-columns: 70px minmax(0, 1fr); gap: 0 20px; padding-top: 46px; }
.sa-no { font-size: clamp(14px, 1.3vw, 18px); line-height: 1; letter-spacing: .02em; padding-top: .55em; grid-row: span 2; opacity: .55; }
.sr-sec-head { display: flex; justify-content: space-between; align-items: baseline; gap: 20px; }
.sr-sec-head h3 { margin: 0; font-weight: 400; font-size: clamp(24px, 3vw, 44px); letter-spacing: -.035em; line-height: .95; }
.sr-sec-head small { font-size: 10px; letter-spacing: .12em; opacity: .55; text-align: right; line-height: 1.6; white-space: nowrap; }
.sr-shelves { grid-column: 2; }
.sr-shelf { display: flex; align-items: flex-end; gap: 6px; border-bottom: 1px solid var(--ink);
  padding: 34px 4px 0; min-height: 120px; }
.sr-shelf + .sr-shelf { margin-top: 18px; }
.sr-book { position: relative; flex: none; background: var(--paper); color: var(--spine-ink); cursor: pointer;
  border: 0; padding: 0; font: inherit; text-align: left;
  transform-origin: 50% 100%; transition: transform .45s cubic-bezier(.3, 1.4, .5, 1); }
.sr-book:hover, .sr-book:focus-visible, .sr-book.is-on { transform: translateY(-14px); outline: none; }
.sr-book.lean { transform: rotate(var(--r)); transform-origin: 0 100%; margin-right: 30px; }
.sr-book.lean:hover, .sr-book.lean:focus-visible, .sr-book.lean.is-on { transform: translateY(-14px) rotate(var(--r)); }
.sr-spine { width: var(--w); height: var(--h); display: flex; flex-direction: column; justify-content: space-between;
  align-items: center; padding: 10px 0 8px; box-sizing: border-box; overflow: hidden; }
.sr-cols { display: flex; flex-direction: row-reverse; gap: 6px; max-height: calc(var(--h) - 96px); overflow: hidden; }
.sr-spine .t, .sr-spine .s, .sr-spine .c { writing-mode: vertical-rl; text-orientation: sideways; white-space: nowrap; }
.sr-spine .t { font-size: var(--fs); letter-spacing: -.01em; line-height: 1.05; overflow: hidden; text-overflow: ellipsis; }
.sr-spine .s { font-size: 10px; line-height: 1.1; opacity: .65; overflow: hidden; text-overflow: ellipsis; }
.sr-spine .c { font-size: 9px; letter-spacing: .08em; }
.sr-spine .n { font-size: 13px; line-height: 1; font-weight: 500; letter-spacing: .02em; }
.sr-bar { width: 62%; height: 18px; background: repeating-linear-gradient(90deg, #050505 0 var(--b1), transparent var(--b1) var(--b2)); }
.sr-stack { display: flex; flex-direction: column; gap: 4px; align-self: flex-end; }
.sr-stack.end { margin-left: auto; }
.sr-book.flat .sr-spine { flex-direction: row; justify-content: flex-start; gap: 12px; padding: 0 12px; }
.sr-book.flat .sr-cols { flex-direction: row; align-items: baseline; gap: 10px; max-height: none; min-width: 0; }
.sr-book.flat .t, .sr-book.flat .s { writing-mode: horizontal-tb; }
.sr-book.flat .t { font-size: 14px; }
.sr-book.flat .c { writing-mode: horizontal-tb; margin-left: auto; }
.sr-book.flat:hover, .sr-book.flat:focus-visible, .sr-book.flat.is-on { transform: translateX(10px); }
/* 수업 칸: 책 오른쪽 빈 공간에 hover한 분야의 과목 목록 */
.sr-aside { flex: 1; align-self: stretch; display: flex; align-items: flex-end; min-width: 0; padding: 0 0 10px 40px;
  font-size: 12px; line-height: 1.9; color: rgba(255,255,255,.55); word-break: keep-all; }
/* 눕힌 책(가로 글) — 내용이 긴 칸 */
.sr-book.wide { margin-left: var(--o, 0px); }
.sr-book.wide .sr-spine { height: auto; min-height: 46px; align-items: center; gap: 16px; padding: 10px 16px; }
.sr-book.wide .sr-cols { flex-direction: column; align-items: flex-start; gap: 3px; flex: 1; }
.sr-book.wide .t { font-size: 14px; font-weight: 400; white-space: normal; }
.sr-book.wide .s { font-size: 11px; line-height: 1.5; opacity: .62; white-space: normal;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.sr-book.wide .c { align-self: center; white-space: nowrap; font-size: 9px; letter-spacing: .08em; }
.sr-book.wide .sr-bar { width: 46px; flex: none; }
.sr-readout { grid-column: 2; display: flex; justify-content: space-between; gap: 24px; padding: 12px 0; margin-top: 0;
  border-bottom: 1px solid var(--line); font-size: 11px; letter-spacing: .03em; line-height: 1.6; min-height: 18px; }
.sr-readout b { font-weight: 500; white-space: nowrap; }
.sr-readout span { opacity: .65; text-align: right; }

/* 책이 위에서 떨어져 쌓이는 등장 */
.sr-shelf .sr-book { opacity: 0; }
.sr-shelf.in .sr-book { animation: srDrop .75s cubic-bezier(.3, 1.25, .5, 1) var(--d) both; }
@keyframes srDrop {
  0%   { opacity: 0; translate: 0 -240px; }
  60%  { opacity: 1; }
  100% { opacity: 1; translate: 0 0; }
}
@media (max-width: 900px) {
  .sr-hero { padding-bottom: 50px; }
  .sr-hero-info { margin-top: 34px; }
  .sr-shelves, .sr-readout { grid-column: 1 / -1; }
  .sr-sec, .sr-index { grid-template-columns: 44px minmax(0, 1fr); }
  .sr-index span:last-child { display: none; }
  .sr-sec-head { flex-direction: column; gap: 6px; }
  .sr-sec-head small { text-align: left; }
  .sr-readout { flex-direction: column; gap: 4px; }
  .sr-readout span { text-align: left; }
}
@media (max-width: 600px) {
  .sr-book.wide .c, .sr-book.wide .sr-bar { display: none; }   /* 좁은 화면은 글 위주로 — 코드·기간은 아래 줄에 표시 */
  .sr-book.wide .sr-spine { padding: 10px 14px; gap: 12px; }
}
@media (prefers-reduced-motion: reduce) { .sr-shelf.in .sr-book { animation: none; opacity: 1; } }
`;
  document.head.appendChild(css);
  // 마우스로 가리킬 수 없는 기기(폰·태블릿)면 아이콘 효과 자동 반복
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) document.documentElement.classList.add('sr-auto');
  // 지구본 크기가 CSS로 바뀌었으니 캔버스 크기 다시 계산
  setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 0);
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

  // LAB 05 시선 — 픽셀 디더 지구(달 레퍼런스). 위경도에 바다·크레이터 지도를 두고 빛 방향으로 명암 → 4×4 디더
  var GAZE_SPOTS = [  // [경도, 위도, 반경, 어두움]
    [-.9, .35, .45, .9], [-.25, .55, .3, .8], [.45, .25, .35, .85], [.95, -.1, .4, .7], [-.45, -.2, .26, .9],
    [.1, -.5, .2, .9], [1.8, .3, .5, .8], [2.55, -.25, .42, .8], [-1.9, 0, .5, .7], [-2.8, .4, .35, .8],
    [3.05, -.5, .3, .7], [-1.3, -.55, .22, .85], [1.35, .65, .25, .75], [-.05, .05, .12, .95]
  ];
  function buildGaze(svg) {
    svg.innerHTML = '';
    svg.setAttribute('data-fx', '1');
    svg.setAttribute('shape-rendering', 'crispEdges');
    var C = 7, R = 90, B = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
    var L = [-.3, -.35, .89], ll = Math.hypot(L[0], L[1], L[2]); L = L.map(function (v) { return v / ll; });
    var cells = [];
    for (var gy = 0; gy * C < 200; gy++) for (var gx = 0; gx * C < 200; gx++) {
      var cx = gx * C + C / 2, cy = gy * C + C / 2, nx = (cx - 100) / R, ny = (cy - 100) / R, q = nx * nx + ny * ny;
      if (q > 1) continue;
      var nz = Math.sqrt(1 - q);
      var r = el('rect', { x: gx * C + .5, y: gy * C + .5, width: C - 1, height: C - 1 });
      svg.appendChild(r);
      cells.push({ r: r, lat: Math.asin(-ny), lon: Math.atan2(nx, nz), lit: Math.max(0, nx * L[0] + ny * L[1] + nz * L[2]),
                   rim: q > .86, th: B[gy % 4][gx % 4] });
    }
    function paint(off) {
      cells.forEach(function (c) {
        var dark = 0, lon = c.lon + off;
        GAZE_SPOTS.forEach(function (sp) {
          var dl = Math.atan2(Math.sin(lon - sp[0]), Math.cos(lon - sp[0]));
          var d2 = (dl * Math.cos(c.lat)) * (dl * Math.cos(c.lat)) + (c.lat - sp[1]) * (c.lat - sp[1]);
          dark += sp[3] * Math.exp(-d2 / (sp[2] * sp[2]));
        });
        var v = (.42 + .72 * c.lit) * (1 - .92 * Math.min(1, dark));   // 밝은 고지 / 어두운 바다 대비
        c.r.setAttribute('opacity', (c.rim && c.lit > .05) || v * 16 > c.th ? 1 : 0);
      });
    }
    var off = 0, raf = 0, last = 0;
    paint(0);
    var col = svg.closest('.lab-col, button');
    if (!col) return;
    function spin(t) {
      if (t - last > 70) { off += .045; paint(off); last = t; }   // 픽셀 느낌이 나도록 끊어서 회전
      raf = requestAnimationFrame(spin);
    }
    col.addEventListener('mouseenter', function () { if (!raf && !document.documentElement.classList.contains('sr-auto')) raf = requestAnimationFrame(spin); });
    col.addEventListener('mouseleave', function () { cancelAnimationFrame(raf); raf = 0; });
    // 터치 기기: 계속 자전 (화면에 보일 때만 다시 그림)
    if (document.documentElement.classList.contains('sr-auto')) {
      var seen = false;
      (function auto(t) {
        if (col.isConnected) seen = true;
        if (col.isConnected && col.getClientRects().length && t - last > 70) { off += .045; paint(off); last = t; }
        if (col.isConnected || !seen) requestAnimationFrame(auto);   // 화면에서 사라지면 멈춤
      })(0);
    }
  }

  window.__srBuildGaze = buildGaze;   // 메인 LAB 띠의 복제 아이콘도 자전하도록
  function init() {
    document.querySelectorAll('.lab-grid').forEach(function (grid) {
      grid.querySelectorAll('.lab-col:not(.lab-mood)').forEach(function (col, i) {
        if (FX[i] && !col.classList.contains(FX[i])) col.classList.add(FX[i]);
      });
    });
    document.querySelectorAll('.fx-identity .lc-fig svg:not([data-fx])').forEach(buildIdentity);
    document.querySelectorAll('.fx-record .lc-fig svg:not([data-fx])').forEach(buildRecord);
    document.querySelectorAll('.fx-gaze .lc-fig svg:not([data-fx])').forEach(buildGaze);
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
/* 기존 About 내용(경력·강의·수업·활동)을 읽어 섹션마다 한 단의 책장으로 꽂음. 프로젝트 섹션은 제외.
   내용 수정은 index.html의 원래 데이터에서 하면 그대로 반영됩니다. */
(function () {
  function txt(el) { return el ? el.innerText.trim() : ''; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function hash(s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
  function pad(n) { return String(n).padStart(2, '0'); }

  function read(scroll) {
    var secs = [].slice.call(scroll.querySelectorAll(':scope > .about-section')).map(function (s) {
      var title = txt(s.querySelector('.about-section-title')).replace(/^\d+\.\s*/, '');
      var items = [].slice.call(s.querySelectorAll('.about-entry')).map(function (e) {
        var body = e.children[1] || e;
        return { date: txt(e.querySelector('.about-entry-date')), title: txt(body.children[0]), desc: txt(body.children[1]) };
      });
      [].slice.call(s.querySelectorAll('.course-group')).forEach(function (g) {
        // 수업 칸은 분야명과 과목 수만 (개별 수업 이름은 넣지 않음)
        items.push({ title: txt(g.querySelector('.course-title')).replace(/^\d+\.\s*/, ''),
                     desc: '', date: txt(g.querySelector('.course-count')),
                     list: txt(g.querySelector('.course-list')) });   // 과목 목록은 hover 때만 보여줌
      });
      return { title: title, meta: txt(s.querySelector('.about-section-meta')), items: items,
               flat: !!s.querySelector('.course-group') };   // 수업 목록처럼 긴 칸은 눕혀서 가로 글로
    }).filter(function (s) { return s.items.length && !/project/i.test(s.title); });
    return { name: txt(scroll.querySelector('.about-name')), role: txt(scroll.querySelector('.about-role')),
             intro: txt(scroll.querySelector('.about-intro')), secs: secs };
  }

  function prefix(title) {
    var w = title.replace(/[^A-Za-z ]/g, '').trim().split(/\s+/)[0] || 'REC';
    return w.slice(0, 3).toUpperCase();
  }

  function book(it, code, n, d, flat, wide, k, maxW) {
    var h = hash(it.title + it.desc);
    var len = it.title.length;
    var short = wide ? it.desc.replace(/\n/g, ' · ') : it.desc.split(/[\n·]/)[0].trim();
    var w = flat ? (wide ? maxW * ((maxW < 560 ? .9 : .7) + (h % (maxW < 560 ? 10 : 26)) / 100) : 150 + (h % 70)) : (42 + Math.min(18, Math.round(len * .9)) + (h % 12)) * k;   // 책 크기는 제각각, 글자 크기만 통일
    var off = wide ? Math.round((maxW - w) * ((h % 7) / 6)) : 0;   // 쌓인 책이 조금씩 어긋나게
    var ht = flat ? 30 + (h % 6) : Math.min(340, Math.max(220, 120 + len * 12) + (h % 50)) * k;
    if (flat && maxW) w = Math.min(w, maxW);
    if (wide) w = Math.min(w, 980);
    w = Math.round(w); ht = Math.round(ht);
    var fs = 14;   // 책 안 글자 크기 통일
    var b1 = 1 + (h % 2), b2 = b1 + 2 + (h % 3);
    return '<button class="sr-book' + (flat ? ' flat' : '') + (wide ? ' wide' : '') + '" style="--w:' + w + 'px;--h:' + ht + 'px;--fs:' + fs + 'px;--d:' + d + 'ms;--o:' + Math.min(off, 120) + 'px"' +
      ' data-t="' + esc(it.title) + '" data-s="' + esc(it.desc) + '" data-d="' + esc(it.date) + '" data-c="' + code + '"' +
      (it.list ? ' data-l="' + esc(it.list) + '"' : '') + '>' +
      '<span class="sr-spine"><span class="n">' + pad(n) + '</span>' +
      '<span class="sr-cols"><span class="t">' + esc(it.title) + '</span>' + (short ? '<span class="s">' + esc(short) + '</span>' : '') + '</span>' +
      (wide ? '<span class="c">' + code + (it.date ? ' · ' + esc(it.date) : '') + '</span><span class="sr-bar" style="--b1:' + b1 + 'px;--b2:' + b2 + 'px"></span>' :
       flat ? '<span class="c">' + code + '</span>' : '<span class="c">' + code + '</span><span class="sr-bar" style="--b1:' + b1 + 'px;--b2:' + b2 + 'px"></span>') +
      '</span></button>';
  }

  // 한 섹션 = 한 단(넘치면 다음 단). 항목이 2개 이하면 눕혀서 쌓고, 많으면 세우고 끝은 기울임
  function shelves(sec, pre, width) {
    var n = sec.items.length, out = '';
    var k = width > 1100 ? 1.22 : width < 500 ? .86 : 1;   // 화면 폭에 따라 책 크기
    function code(i) { return pre + '-' + String(i + 1).padStart(3, '0'); }
    if (n <= 2 || sec.flat) {
      var side = sec.flat && width > 900;   // 컴퓨터: 책 오른쪽 빈 공간에 과목 목록
      var maxW = side ? Math.round(width * .52) : width - 8;
      var stack = sec.items.map(function (it, i) { return book(it, code(i), i + 1, i * 90, true, true, k, maxW); }).join('');
      return '<div class="sr-shelf"><div class="sr-stack">' + stack + '</div>' + (side ? '<div class="sr-aside"></div>' : '') + '</div>';
    }
    var perRow = Math.max(3, Math.floor((width - (width > 600 ? 230 : 40)) / (66 * k)));
    var i = 0;
    while (i < n) {
      var stand = sec.items.slice(i, i + perRow);
      var flats = width > 600 ? sec.items.slice(i + perRow, i + perRow + 2) : [];
      var html = stand.map(function (it, j) { return book(it, code(i + j), i + j + 1, (i + j) * 70, false, false, k); });
      if (stand.length >= 4) {
        var last = stand[stand.length - 1];
        html[html.length - 1] = html[html.length - 1].replace('class="sr-book"', 'class="sr-book lean"')
          .replace('style="', 'style="--r:' + (9 + (hash(last.title) % 8)) + 'deg;');
      }
      var st = flats.map(function (it, j) { return book(it, code(i + perRow + j), i + perRow + j + 1, (i + perRow + j) * 70, true, false, k); }).join('');
      out += '<div class="sr-shelf">' + html.join('') + (st ? '<div class="sr-stack end">' + st + '</div>' : '') + '</div>';
      i += perRow + flats.length;
    }
    return out;
  }

  function build(scroll) {
    var d = read(scroll);
    if (!d.secs.length) return;
    var panel = document.getElementById('aboutPanel');
    if (panel) panel.classList.add('sr-full');
    var total = d.secs.reduce(function (n, s) { return n + s.items.length; }, 0);

    var root = document.createElement('div');
    root.id = 'srAbout';
    root.innerHTML =
      '<header class="sr-hero"><h1 class="sa-title"><span><em class="sr-serif">the</em>RESEARCH</span><span>RECORDS</span></h1>' +
      '<div class="sr-hero-info"><div class="sr-who"><small>RESEARCHER</small><i></i><b>(' + esc(d.name.replace(/\.$/, '').toUpperCase()) + ')</b></div>' +
      '<p class="sr-role">' + esc(d.role) + '</p>' + (d.intro ? '<p class="sr-intro">' + esc(d.intro) + '</p>' : '') + '</div></header>' +
      '<div class="sr-index"><span>№</span><span>RECORD SHELVES</span><span>' + pad(d.secs.length) + ' SHELVES · ' + total + ' VOLUMES</span></div>' +
      d.secs.map(function (s, i) {
        return '<section class="sr-sec" data-i="' + i + '"><div class="sa-no sr-serif">(' + pad(i + 1) + ')</div>' +
          '<div class="sr-sec-head"><h3>' + esc(s.title.toUpperCase()) + '</h3><small>' + esc(s.meta) + ' · ' + pad(s.items.length) + ' VOLUMES</small></div>' +
          '<div class="sr-shelves"></div><div class="sr-readout"><b>● PICK A VOLUME</b><span>HOVER / TAP</span></div></section>';
      }).join('');

    var contact = scroll.querySelector(':scope > .about-contact');
    scroll.insertBefore(root, contact || null);
    scroll.classList.add('sr-on');

    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { root: scroll, threshold: .2 }) : null;

    [].slice.call(root.querySelectorAll('.sr-sec')).forEach(function (secEl) {
      var sec = d.secs[+secEl.dataset.i], pre = prefix(sec.title);
      var wrap = secEl.querySelector('.sr-shelves'), readout = secEl.querySelector('.sr-readout');
      var lastW = 0;
      function layout() {
        var w = wrap.getBoundingClientRect().width;
        if (!w || Math.abs(w - lastW) < 40) return;
        lastW = w;
        wrap.innerHTML = shelves(sec, pre, w);
        wrap.querySelectorAll('.sr-shelf').forEach(function (s) { io ? io.observe(s) : s.classList.add('in'); });
      }
      function show(b) {
        var aside = wrap.querySelector('.sr-aside');
        if (aside) aside.textContent = b.dataset.l || '';
        var sub = (b.dataset.s || '').replace(/\n/g, ' · ');
        if (!aside && b.dataset.l) sub = b.dataset.l;   // 모바일: 과목 목록은 아래 회색 줄에
        readout.innerHTML = '<b>● ' + esc(b.dataset.c) + ' · ' + esc(b.dataset.t) + '</b><span>' +
          esc(sub) + (b.dataset.d ? (sub ? ' — ' : '') + esc(b.dataset.d) : '') + '</span>';
      }
      function reset() {
        readout.innerHTML = '<b>● PICK A VOLUME</b><span>HOVER / TAP</span>';
        var aside = wrap.querySelector('.sr-aside'); if (aside) aside.textContent = '';
      }
      wrap.addEventListener('mouseover', function (e) { var b = e.target.closest('.sr-book'); if (b) show(b); });
      wrap.addEventListener('mouseleave', function () { if (!wrap.querySelector('.is-on')) reset(); });
      wrap.addEventListener('click', function (e) {
        var b = e.target.closest('.sr-book'); if (!b) return;
        wrap.querySelectorAll('.is-on').forEach(function (x) { if (x !== b) x.classList.remove('is-on'); });
        b.classList.toggle('is-on'); b.classList.contains('is-on') ? show(b) : reset();
      });
      if ('ResizeObserver' in window) new ResizeObserver(layout).observe(wrap);
      layout();
    });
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

/* ================= SR SPACETIME — 터치 기기: 첫 탭은 미리보기, 같은 점 두 번째 탭에 열기 ================= */
(function () {
  if (!window.matchMedia('(hover: none)').matches) return;
  var armed = null;
  document.addEventListener('click', function (e) {
    var rec = e.target.closest && e.target.closest('.tc-rec');
    if (!rec) { armed = null; return; }
    if (armed !== rec) {
      e.preventDefault(); e.stopImmediatePropagation();
      armed = rec;
      rec.dispatchEvent(new MouseEvent('mouseenter'));
      rec.parentNode.querySelectorAll('.tc-rec.on').forEach(function (g) { if (g !== rec) g.classList.remove('on'); });
      rec.classList.add('on');
      setTimeout(function () { rec.classList.add('on'); }, 30);   // 탭 직후 blur로 꺼지는 강조 유지
    } else {
      armed = null;
    }
  }, true);
})();

/* ================= 메인 화면 — PROJECTS → LAB, 하단 LAB 01~06 띠 ================= */
/* 지구본의 점이 작아 누르기 어려워서, 메인에서 LAB으로 바로 들어가는 띠를 둠. 누르면 그 LAB이 펼쳐진 목록이 열림 */
(function () {
  var btn = document.getElementById('projectsMenuButton');
  if (btn) btn.textContent = 'LAB';
  var right = document.querySelector('.bottom .right-item');
  if (right) {
    var h = right.querySelector('h3'), p = right.querySelector('p');
    if (h) h.textContent = 'Research Labs';
    if (p) p.textContent = 'Choose a LAB below, or click the points on the globe.';
  }

  function openLab(num) {
    btn.click();
    setTimeout(function () {
      var col = [].slice.call(document.querySelectorAll('#projectIndexList .lab-col')).filter(function (c) {
        var n = c.querySelector('.lc-num'); return n && n.textContent.trim() === num;
      })[0];
      if (!col) {   // 다른 정렬(SR/YEAR)로 열렸으면 LAB으로 바꾼 뒤 다시 찾기
        var sort = document.querySelector('.project-sort-button[data-sort="lab"]');
        if (sort) sort.click();
        setTimeout(function () { openLab.retry(num); }, 350);
        return;
      }
      col.click();
    }, 120);
  }
  openLab.retry = function (num) {
    var col = [].slice.call(document.querySelectorAll('#projectIndexList .lab-col')).filter(function (c) {
      var n = c.querySelector('.lc-num'); return n && n.textContent.trim() === num;
    })[0];
    if (col) col.click();
  };

  function build() {
    var bottom = document.querySelector('.hero .bottom');
    if (!bottom || bottom.querySelector('.sr-labrail')) return;
    var cols = [].slice.call(document.querySelectorAll('#projectIndexList .lab-grid .lab-col:not(.lab-mood)'));
    if (!cols.length) return;
    var rail = document.createElement('nav');
    rail.className = 'sr-labrail';
    rail.setAttribute('aria-label', 'Research labs');
    cols.forEach(function (c) {
      var num = c.querySelector('.lc-num').textContent.trim();
      var name = c.querySelector('.lc-name').textContent.trim();
      var fig = c.querySelector('.lc-fig svg');
      var b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = '<span class="ri"></span><span class="rt"><small>LAB ' + num + '</small><b></b></span>';
      b.querySelector('b').textContent = name;
      var fx = (c.className.match(/\bfx-[a-z]+/) || [])[0];
      if (fx) b.classList.add(fx);   // 아이콘 효과를 띠에서도 (터치 기기는 자동 반복)
      if (fig) {
        var clone = fig.cloneNode(true);
        b.querySelector('.ri').appendChild(clone);
        if (fx === 'fx-gaze' && window.__srBuildGaze) { clone.removeAttribute('data-fx'); window.__srBuildGaze(clone); }
      }
      b.addEventListener('click', function () { openLab(num); });
      rail.appendChild(b);
    });
    // LAB 06 — 세계 날씨 관측소 (도시·기온을 LAB 06 타일에서 실시간으로 읽어옴)
    var mood = document.querySelector('#projectIndexList .lab-mood');
    if (mood) {
      var b6 = document.createElement('button');
      b6.type = 'button';
      b6.innerHTML = '<span class="ri"><svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="10" aria-hidden="true">' +
        '<path d="M30 140 A70 70 0 0 1 170 140"/><line x1="10" y1="140" x2="190" y2="140"/>' +
        '<circle class="lm-dot" cx="100" cy="100" r="16" stroke="none"/></svg></span>' +
        '<span class="rt"><small>LAB 06</small><b>OBSERVATORY</b></span>';
      var sync = function () {
        var city = mood.querySelector('.lm-city'), temp = mood.querySelector('.lm-temp');
        var t = (city ? city.textContent : '') + (temp && temp.textContent.indexOf('--') < 0 ? ' ' + temp.textContent : '');
        if (t.trim()) b6.querySelector('b').textContent = t.trim();
      };
      sync(); setInterval(sync, 5000);
      b6.addEventListener('click', function () {
        btn.click();
        setTimeout(function () {   // LAB 목록을 열고 날씨 줄(LAB 06)이 보이게 스크롤
          var wx = document.querySelector('#projectIndexList .wx-strip') || document.querySelector('#projectIndexList .lab-mood');
          if (wx) wx.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 450);
      });
      rail.appendChild(b6);
    }
    bottom.insertBefore(rail, bottom.firstChild);
  }
  // LAB 목록이 처음 그려지고 아이콘 효과가 붙은 뒤에 만들기
  var tries = 0;
  (function wait() {
    build();
    if (!document.querySelector('.sr-labrail') && tries++ < 40) setTimeout(wait, 150);
  })();
})();

/* ================= LAB 상세 — 돌아가기·다른 LAB으로 이동 ================= */
/* 상세 화면 위에 [← ALL LABS | LAB 01~05 | 이전·다음] 띠를 두고,
   휴대폰 뒤로가기·ESC도 사이트를 떠나지 않고 한 단계씩 돌아오게 함 */
(function () {
  var list = document.getElementById('projectIndexList');
  var idx = document.getElementById('projectIndexPanel');
  var panel = document.getElementById('projectPanel');
  var backP = document.getElementById('backPanel');
  if (!list || !idx) return;

  var st = document.createElement('style');
  st.textContent = `
.sr-labnav { display: flex; align-items: stretch; gap: 0; margin: 16px 0 0; border: 1px solid rgba(255,255,255,.2);
  font-size: 11px; letter-spacing: .06em; }
.sr-labnav button { appearance: none; border: 0; background: transparent; color: #f5f5f5; font: inherit; letter-spacing: inherit;
  cursor: pointer; padding: 12px 16px; white-space: nowrap; transition: background .25s, color .25s; }
.sr-labnav button:hover, .sr-labnav button:focus-visible { background: rgba(255,255,255,.12); outline: none; }
.sr-labnav .ln-all { border-right: 1px solid rgba(255,255,255,.2); font-weight: 500; }
.sr-labnav .ln-tabs { display: flex; flex: 1; min-width: 0; overflow-x: auto; scrollbar-width: none; }
.sr-labnav .ln-tabs::-webkit-scrollbar { display: none; }
.sr-labnav .ln-tab { flex: 1 0 auto; text-align: left; border-right: 1px solid rgba(255,255,255,.12); opacity: .6; }
.sr-labnav .ln-tab small { display: block; font-size: 9px; opacity: .7; margin-bottom: 3px; }
.sr-labnav .ln-tab.on { background: #f5f5f5; color: #050505; opacity: 1; cursor: default; }
.sr-labnav .ln-tab:not(.on):hover { opacity: 1; }
.sr-labnav .ln-step { border-left: 1px solid rgba(255,255,255,.2); font-size: 14px; padding: 12px 18px; }
.sr-labnav .ln-step:disabled { opacity: .25; cursor: default; background: transparent; }
.lab-caption .lab-back { display: none; }
/* 상세 높이: 화면 안에 카드 아래(사진·하단 줄)까지 다 들어오게 */
.lab-detail { height: max(380px, calc(100dvh - 214px - 92px - 72px)); }
.lab-detail { position: relative; }
.sr-track { cursor: grab; scroll-behavior: smooth; }
.sr-track.drag { cursor: grabbing; scroll-behavior: auto; user-select: none; }
.sr-track.drag .sr-card { pointer-events: none; }
.sr-card { min-height: 0; }
/* 카드 넘기기 화살표 + 진행 막대 */
.sr-tnav { position: absolute; right: 0; bottom: -44px; display: flex; align-items: center; gap: 14px; font-size: 10px;
  letter-spacing: .08em; color: rgba(255,255,255,.55); }
.sr-tnav .bar { width: 160px; height: 2px; background: rgba(255,255,255,.15); position: relative; overflow: hidden; }
.sr-tnav .bar i { position: absolute; top: 0; bottom: 0; left: 0; background: #f5f5f5; }
.sr-tnav button { appearance: none; width: 38px; height: 38px; border: 1px solid rgba(255,255,255,.3); border-radius: 50%;
  background: #050505; color: #f5f5f5; font: inherit; font-size: 15px; cursor: pointer; transition: background .2s, color .2s; }
.sr-tnav button:hover { background: #f5f5f5; color: #050505; }
.sr-tnav button:disabled { opacity: .25; cursor: default; background: #050505; color: #f5f5f5; }
.lab-detail { margin-bottom: 72px; }   /* 작은 기존 버튼 대신 아래 띠의 큰 버튼 사용 */
@media (max-width: 900px) {
  .lab-detail { height: auto; }
  .sr-track { cursor: auto; height: auto; }
  .sr-card .sr-img { margin-top: 18px; }
  .sr-tnav { position: static; justify-content: flex-end; margin-top: 12px; }
  .sr-tnav .bar { flex: 1; width: auto; }
  .lab-detail { margin-bottom: 40px; }
  .sr-labnav { flex-wrap: wrap; }
  .sr-labnav .ln-all { flex: 1; text-align: left; padding: 14px 14px; font-size: 12px; }
  .sr-labnav .ln-step { padding: 14px 18px; }
  .sr-labnav .ln-tabs { order: 3; flex-basis: 100%; border-top: 1px solid rgba(255,255,255,.2); }
  .sr-labnav .ln-tab { flex: 0 0 auto; padding: 10px 14px; }
}`;
  document.head.appendChild(st);

  function cur() {
    var m = (list.querySelector('.lab-detail .lab-col .lc-num') || {}).textContent;
    return m ? m.trim() : null;
  }
  function labs() {   // LAB 번호·이름 목록 (상세 화면의 문구와 메인 띠에서)
    var out = [];
    document.querySelectorAll('.sr-labrail button').forEach(function (b) {
      var n = (b.querySelector('small') || {}).textContent || '';
      n = n.replace(/\D/g, '');
      if (n && n !== '06') out.push({ n: n, name: b.querySelector('b').textContent });
    });
    if (!out.length) ['01', '02', '03', '04', '05'].forEach(function (n) { out.push({ n: n, name: '' }); });
    return out;
  }
  function allLabs() { var b = list.querySelector('.lab-caption .lab-back'); if (b) b.click(); }
  function go(num) {
    if (num === cur()) return;
    allLabs();   // 전체 목록으로 돌아간 뒤 해당 LAB을 다시 엶
    var col = [].slice.call(list.querySelectorAll('.lab-col')).filter(function (c) {
      var n = c.querySelector('.lc-num'); return n && n.textContent.trim() === num;
    })[0];
    if (col) col.click();
    list.scrollTop = 0;
  }

  function build() {
    var detail = list.querySelector('.lab-detail');
    if (!detail || list.querySelector('.sr-labnav')) return;
    var now = cur(), L = labs(), i = L.map(function (x) { return x.n; }).indexOf(now);
    var nav = document.createElement('nav');
    nav.className = 'sr-labnav';
    nav.setAttribute('aria-label', 'LAB navigation');
    nav.innerHTML = '<button type="button" class="ln-all">←&nbsp; ALL LABS</button><div class="ln-tabs"></div>' +
      '<button type="button" class="ln-step" aria-label="Previous LAB">‹</button><button type="button" class="ln-step" aria-label="Next LAB">›</button>';
    var tabs = nav.querySelector('.ln-tabs');
    L.forEach(function (x) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'ln-tab' + (x.n === now ? ' on' : '');
      b.innerHTML = '<small>LAB ' + x.n + '</small><span></span>';
      b.querySelector('span').textContent = x.name || ('LAB ' + x.n);
      if (x.n === now) b.setAttribute('aria-current', 'true');
      b.addEventListener('click', function () { go(x.n); });
      tabs.appendChild(b);
    });
    var steps = nav.querySelectorAll('.ln-step');
    steps[0].disabled = i <= 0; steps[1].disabled = i < 0 || i >= L.length - 1;
    steps[0].addEventListener('click', function () { if (i > 0) go(L[i - 1].n); });
    steps[1].addEventListener('click', function () { if (i < L.length - 1) go(L[i + 1].n); });
    nav.querySelector('.ln-all').addEventListener('click', allLabs);
    detail.parentNode.insertBefore(nav, detail);
    enhanceTrack(detail);
    var on = tabs.querySelector('.on');
    if (on && on.scrollIntoView) tabs.scrollLeft = on.offsetLeft - 40;
  }

  // 작품 카드 줄: 마우스 휠(세로)·드래그로 옆으로 넘기기, 화살표·진행 막대
  function enhanceTrack(detail) {
    var tr = detail.querySelector('.sr-track');
    if (!tr || tr.dataset.fx) return;
    tr.dataset.fx = '1';
    var nav = document.createElement('div');
    nav.className = 'sr-tnav';
    nav.innerHTML = '<span class="cnt"></span><span class="bar"><i></i></span>' +
      '<button type="button" aria-label="Previous works">←</button><button type="button" aria-label="Next works">→</button>';
    detail.appendChild(nav);
    var bs = nav.querySelectorAll('button'), bar = nav.querySelector('i'), cnt = nav.querySelector('.cnt');
    var n = tr.querySelectorAll('.sr-card').length;
    function step() { var c = tr.querySelector('.sr-card'); return c ? c.getBoundingClientRect().width : 300; }
    function upd() {
      var max = tr.scrollWidth - tr.clientWidth;
      var vis = Math.max(1, Math.round(tr.clientWidth / step()));
      var first = Math.min(n, Math.round(tr.scrollLeft / step()) + 1);
      bar.style.width = (max > 0 ? Math.max(8, 100 * tr.clientWidth / tr.scrollWidth) : 100) + '%';
      bar.style.left = (max > 0 ? (100 - parseFloat(bar.style.width)) * tr.scrollLeft / max : 0) + '%';
      cnt.textContent = String(first).padStart(2, '0') + '–' + String(Math.min(n, first + vis - 1)).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
      bs[0].disabled = tr.scrollLeft <= 2; bs[1].disabled = tr.scrollLeft >= max - 2;
      nav.style.display = max > 2 ? '' : 'none';
    }
    bs[0].addEventListener('click', function () { tr.scrollBy({ left: -step() * 2, behavior: 'smooth' }); });
    bs[1].addEventListener('click', function () { tr.scrollBy({ left: step() * 2, behavior: 'smooth' }); });
    tr.addEventListener('scroll', upd, { passive: true });
    window.addEventListener('resize', upd);
    setTimeout(upd, 60); setTimeout(upd, 600);
    // 세로 휠 → 가로 스크롤 (끝에 닿으면 페이지가 원래대로 세로로 움직임)
    tr.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      var max = tr.scrollWidth - tr.clientWidth;
      if ((e.deltaY > 0 && tr.scrollLeft >= max - 1) || (e.deltaY < 0 && tr.scrollLeft <= 0)) return;
      e.preventDefault();
      tr.style.scrollBehavior = 'auto';
      tr.scrollLeft += e.deltaY * (e.deltaMode === 1 ? 32 : 1);
      tr.style.scrollBehavior = '';
    }, { passive: false });
    // 마우스로 끌어서 넘기기 (끌었으면 클릭은 무시)
    var down = null, moved = false;
    tr.addEventListener('mousedown', function (e) { if (e.button) return; down = { x: e.clientX, l: tr.scrollLeft }; moved = false; });
    window.addEventListener('mousemove', function (e) {
      if (!down) return;
      var dx = e.clientX - down.x;
      if (!moved && Math.abs(dx) > 6) { moved = true; tr.classList.add('drag'); }
      if (moved) tr.scrollLeft = down.l - dx;
    });
    window.addEventListener('mouseup', function () { down = null; setTimeout(function () { tr.classList.remove('drag'); }, 0); });
    tr.addEventListener('click', function (e) { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  }

  /* 휴대폰 뒤로가기 / 브라우저 뒤로가기: LAB 상세 → 전체 LAB, 작업 화면 → 그 LAB 상세 */
  var ignore = false;
  function inLab() { return idx.classList.contains('active') && !!list.querySelector('.lab-detail'); }
  function fromLab() { return panel && panel.classList.contains('active') && backP && !backP.classList.contains('hidden') && !!list.querySelector('.lab-detail'); }
  function syncHistory() {
    var marked = history.state && history.state.srLab;
    if ((inLab() || fromLab()) && !marked) history.pushState({ srLab: 1 }, '');
    else if (!inLab() && !fromLab() && marked) { ignore = true; history.back(); }
  }
  window.addEventListener('popstate', function () {
    if (ignore) { ignore = false; return; }
    if (fromLab()) backP.click();
    else if (inLab()) allLabs();
  });
  // ESC: 상세에서는 전체 LAB으로, LAB에서 연 작업은 그 LAB으로
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (document.querySelector('.lightbox.active, #imageLightbox.active')) return;
    if (fromLab()) { e.stopImmediatePropagation(); backP.click(); }
    else if (inLab()) { e.stopImmediatePropagation(); allLabs(); }
  }, true);

  var t;
  function tick() { clearTimeout(t); t = setTimeout(function () { build(); syncHistory(); }, 30); }
  new MutationObserver(tick).observe(list, { childList: true });
  [idx, panel, backP].forEach(function (el) { if (el) new MutationObserver(tick).observe(el, { attributes: true, attributeFilter: ['class'] }); });
  tick();
})();

/* ================= 폰 메인 — 지구본을 제목과 LAB 띠 사이 가운데에 ================= */
/* 휴대폰마다 화면 높이가 달라서 % 위치로는 위로 쏠리거나 아래가 비어 보임 → 실제 빈 공간을 재서 가운데·크기 맞춤 */
(function () {
  var mq = window.matchMedia('(max-width: 600px)');
  var last = '';
  function fit() {
    var hero = document.querySelector('.hero'), title = document.querySelector('.hero .title');
    var earth = document.getElementById('earthWrap'), guide = document.querySelector('.hero .guide-circle');
    var rail = document.querySelector('.sr-labrail');
    if (!hero || !title || !earth) return;
    if (!mq.matches || !rail) {
      if (last) { earth.style.top = earth.style.width = earth.style.height = '';
        if (guide) guide.style.top = guide.style.width = ''; last = ''; window.dispatchEvent(new Event('resize')); }
      return;
    }
    var h = hero.getBoundingClientRect(), t = title.getBoundingClientRect(), r = rail.getBoundingClientRect();
    var top = t.bottom - h.top, bottom = r.top - h.top, gap = bottom - top;
    if (gap < 120) return;
    var size = Math.round(Math.min(window.innerWidth * .72, gap * .8));
    var cy = Math.round(top + gap / 2 + size * .02);   // earthWrap은 -48%로 올려 그려지므로 살짝 보정
    var key = size + ',' + cy;
    if (key === last) return;
    last = key;
    earth.style.top = cy + 'px';
    earth.style.width = earth.style.height = size + 'px';
    if (guide) { guide.style.top = (top + gap / 2) + 'px'; guide.style.width = Math.round(Math.min(window.innerWidth * .9, size * 1.28)) + 'px'; }
    window.dispatchEvent(new Event('resize'));   // 지구본 캔버스 크기 다시 계산
  }
  var t;
  function soon() { clearTimeout(t); t = setTimeout(fit, 80); }
  window.addEventListener('resize', function () { if (!fit.busy) soon(); });
  window.addEventListener('orientationchange', soon);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(soon);
  var tries = 0;
  (function wait() { fit(); if (!last && tries++ < 40) setTimeout(wait, 150); })();
})();

/* ================= 상단 "Projects" 제목 → LAB 01~05 전체 목록으로 ================= */
/* 원래는 홈으로 닫혔는데, 어디서 누르든 LAB 전체 목록 첫 화면으로 오게 함 (닫기는 오른쪽 X) */
(function () {
  var home = document.getElementById('projectsHome');
  if (!home) return;
  home.setAttribute('aria-label', 'All LABs');
  home.title = 'LAB 01–05';
  home.addEventListener('click', function (e) {
    e.preventDefault(); e.stopImmediatePropagation();
    var list = document.getElementById('projectIndexList');
    var back = list && list.querySelector('.lab-caption .lab-back');
    if (back) back.click();   // LAB 상세 → 전체 목록
    var sort = document.querySelector('.project-sort-button[data-sort="lab"]');
    if (sort && !sort.classList.contains('active')) sort.click();   // SR·YEAR 보기 → LAB 보기
    else if (sort && !list.querySelector('.lab-grid')) sort.click();
    if (list) list.scrollTo({ top: 0, behavior: 'smooth' });
    var pager = list && list.querySelector('.m-pager');
    if (pager) pager.scrollTo({ left: 0, behavior: 'smooth' });
  }, true);
})();

/* ================= 작업 상세 — 오른쪽으로 밀면 뒤로가기 (터치 기기) ================= */
/* 화면이 손가락을 따라 오른쪽으로 밀리고, 충분히 밀면 LAB에서 연 작업은 그 LAB으로, 아니면 닫힘.
   사진 넘기기(슬라이더) 위에서 시작한 밀기는 사진 넘기기로 둠 */
(function () {
  var panel = document.getElementById('projectPanel');
  var backP = document.getElementById('backPanel'), closeP = document.getElementById('closePanel');
  if (!panel) return;
  var sx = 0, sy = 0, st = 0, dx = 0, mode = '';   // mode: '' 판단 전, 'x' 가로 밀기, 'n' 무시
  function back() {
    if (backP && !backP.classList.contains('hidden')) backP.click();   // LAB 목록에서 열었으면 그 LAB으로
    else if (closeP) closeP.click();                                   // 지구본 등에서 열었으면 닫기
  }
  panel.addEventListener('touchstart', function (e) {
    mode = '';
    if (e.touches.length !== 1 || !panel.classList.contains('active') || e.target.closest('.slider')) { mode = 'n'; return; }
    sx = e.touches[0].clientX; sy = e.touches[0].clientY; st = Date.now(); dx = 0;
  }, { passive: true });
  panel.addEventListener('touchmove', function (e) {
    if (mode === 'n') return;
    var x = e.touches[0].clientX - sx, y = e.touches[0].clientY - sy;
    if (!mode) {
      if (Math.abs(x) < 10 && Math.abs(y) < 10) return;
      mode = (x > 0 && Math.abs(x) > Math.abs(y) * 1.5) ? 'x' : 'n';   // 오른쪽 가로 밀기만
      if (mode === 'x') panel.style.transition = 'none';
    }
    if (mode !== 'x') return;
    dx = Math.max(0, x);
    panel.style.transform = 'translateX(' + dx + 'px)';
    if (e.cancelable) e.preventDefault();
  }, { passive: false });
  function end() {
    if (mode !== 'x') { mode = ''; return; }
    mode = '';
    var fast = dx > 40 && dx / Math.max(1, Date.now() - st) > .5;
    panel.style.transition = '';
    panel.style.transform = '';
    if (dx > window.innerWidth * .28 || fast) back();
  }
  panel.addEventListener('touchend', end);
  panel.addEventListener('touchcancel', end);
})();
