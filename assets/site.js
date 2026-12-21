/* =========================================================
   3ページ共通の設定と動き
   ★ Zoom・Padlet・アンケートのURLは、ここだけ書き換えれば全ページに反映されます
   ========================================================= */
const SITE = {
  title: '情報科実践事例報告会2026',
  padlet: 'https://padlet.com/momoppu/2026-s023wafrajvmlw3zymw7',
  survey: 'https://forms.gle/toqpQNFZkEMZTE9c8',                       // アンケートのURL
  rooms: {                           // Zoom会議室（url の '#' を実際のURLに）
    1: { name:'第1会議室', id:'872 8801 0900', pass:'355337',   url:'https://us06web.zoom.us/j/87288010900?pwd=T0eS0dPpN8wZELR3zkWYHryyMUQini.1' },
    2: { name:'第2会議室', id:'810 5330 4768', pass:'609355',   url:'https://us05web.zoom.us/j/81053304768?pwd=TYYSYIp0X5i4xJwEmU6axsKEndFKUe.1' },
    3: { name:'第3会議室', id:'829 5289 1116', pass:'028146',   url:'https://us05web.zoom.us/j/82952891116?pwd=IlphnY6I2V6EKaUEb9DCrXkKtJ483k.1' },
    4: { name:'第4会議室', id:'XXX XXXX XXXX',  pass:'XXXXXX', url:'#' }
  }
};

(function(){
  const body = document.body;
  const root = body.dataset.root || '';
  const page = body.dataset.page || 'home';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  /* ---- 共通ナビゲーション（3ページのヘッダー・フッター） ---- */
  const items = [['home','全体のご案内',root || './'], ['ondemand','オンデマンド発表',root+'ondemand/'], ['poster','ポスター発表',root+'poster/']];
  const navLinks = () => items.map(([k,label,href]) =>
    `<a href="${href}"${k===page?' aria-current="page"':''}>${label}</a>`).join('') +
    `<a class="ext" href="${esc(SITE.padlet)}" target="_blank" rel="noopener" aria-label="交流（Padlet・別タブ）">交流（Padlet）<span aria-hidden="true">↗</span></a>`;
  window.renderSiteNavigation = function(){
    document.querySelectorAll('[data-global-nav]').forEach(nav => { nav.innerHTML = navLinks(); });
  };
  const bar = document.getElementById('topbar');
  if (bar){
    bar.innerHTML = `<div class="topbar-in"><a class="site" href="${root || './'}">${esc(SITE.title)}</a><nav class="global-nav" aria-label="報告会の共通ナビゲーション" data-global-nav></nav></div>`;
  }
  window.renderSiteNavigation();
  // 共通バーの高さを実測し、モバイルの折り返しにもアンカー位置を追従させる。
  if (bar){
    const syncBarHeight = () => document.documentElement.style.setProperty('--bar-h', Math.ceil(bar.getBoundingClientRect().height) + 'px');
    syncBarHeight();
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(syncBarHeight).observe(bar);
    else window.addEventListener('resize', syncBarHeight);
  }

  /* ---- 共通リンク・Zoom情報を流し込む ---- */
  document.querySelectorAll('[data-href]').forEach(a => { const u = SITE[a.dataset.href]; if (u) a.href = u; });
  document.querySelectorAll('[data-room-name]').forEach(el => { const r = SITE.rooms[el.dataset.roomName]; if (r) el.textContent = r.name; });
  document.querySelectorAll('[data-room-link]').forEach(a => {
    const r = SITE.rooms[a.dataset.roomLink];
    if (!r) return;
    // ポスターの参加リンクは未設定時に無効表示し、URL登録後は自動で有効にする。
    if (a.hasAttribute('data-room-pending') && (!r.url || r.url === '#')){
      a.removeAttribute('href');
      a.textContent = a.dataset.roomPending;
      a.setAttribute('aria-disabled','true');
      return;
    }
    a.href = r.url;
    a.removeAttribute('aria-disabled');
    if (r.url !== '#'){ a.target = '_blank'; a.rel = 'noopener'; }
  });
  document.querySelectorAll('[data-room-id]').forEach(el => { const r = SITE.rooms[el.dataset.roomId]; if (r) el.textContent = r.id; });
  document.querySelectorAll('[data-room-pass]').forEach(el => { const r = SITE.rooms[el.dataset.roomPass]; if (r) el.textContent = r.pass; });
  document.querySelectorAll('[data-copy]').forEach(btn => btn.addEventListener('click', () => {
    const [no, what] = btn.dataset.copy.split(':'); const r = SITE.rooms[no]; if (!r) return;
    copyText(what === 'pass' ? r.pass : r.id.replace(/\s/g,''), what === 'pass' ? 'パスコードをコピーしました' : 'ミーティングIDをコピーしました');
  }));
  document.querySelectorAll('[data-rooms]').forEach(ul => {
    ul.innerHTML = ul.dataset.rooms.split(',').map(n => SITE.rooms[n.trim()]).filter(Boolean).map(r =>
      `<li><span>${esc(r.name)}：<a href="${esc(r.url)}"${r.url!=='#'?' target="_blank" rel="noopener"':''}>リンク</a></span><span>ミーティングID：<code>${esc(r.id)}</code></span><span>パスコード：<code>${esc(r.pass)}</code></span></li>`).join('');
  });

  /* ---- サイドメニュー：表示中の章に印をつける ---- */
  window.initScrollSpy = function(){
    const links = [...document.querySelectorAll('.sidenav a[href^="#"]')];
    const secs = links.map(a => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
    if (!secs.length) return;
    const narrow = window.matchMedia('(max-width:760px)');
    let current = null, ticking = false;
    const update = () => {
      ticking = false;
      const line = (narrow.matches ? 160 : 110) + 40;      // 上部バー＋少し下を基準線に
      let id = secs[0].id;
      for (const s of secs){ if (s.getBoundingClientRect().top <= line) id = s.id; }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) id = secs[secs.length - 1].id;
      if (id === current) return;
      current = id;
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
      const act = links.find(a => a.classList.contains('active'));
      if (act && narrow.matches) act.parentElement.scrollTo({ left: act.offsetLeft - 12, behavior: 'smooth' });
    };
    addEventListener('scroll', () => { if (!ticking){ ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', update);
    update();
  };
})();

function copyText(text, message){
  const done = ok => showToast(ok ? (message || 'コピーしました') : 'コピーに失敗しました');
  if (navigator.clipboard && window.isSecureContext){ navigator.clipboard.writeText(text).then(() => done(true), () => done(false)); return; }
  const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  try { done(document.execCommand('copy')); } catch { done(false); }
  ta.remove();
}
function showToast(msg){
  let t = document.getElementById('toast');
  if (!t){ t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2200);
}
