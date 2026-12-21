// Shared drop-down menu for all the English practice apps.
// Include it at the start of <body> with: <script src="menu.js"></script> (or ../menu.js from a subfolder).
(() => {
  const root = new URL('./', document.currentScript.src);
  const MENU = [
    ['Connectors', '', [
      ['50 English connectors', ''],
      ['Connectors quiz', '#quiz'],
    ]],
    ['Grammar', 'grammar/', [
      ['Past Simple', '#past'],
      ['Articles: a / an / the', '#art'],
      ['Verb patterns: to / -ing', '#verbs'],
      ['Singular, plural & uncountable', '#count'],
      ['Present Perfect vs Past Simple', '#perfect'],
      ['Questions', '#questions'],
      ['Data centre & IT vocabulary', '#vocab'],
      ['Phrasal verbs', '#phrasal'],
      ['Prepositions: in / on / at', '#prep'],
      ['Confusing words', '#pairs'],
      ['Grammar quiz', '#quiz'],
    ]],
    ['Job interviews', 'interview/', [
      ['The STAR method', '#star'],
      ['Common questions', '#basics'],
      ['Story: fixing a server', '#server'],
      ['Story: improving a process', '#docs'],
      ['More example stories', '#examples'],
      ['Write your answers', '#mine'],
      ['Interview quiz', '#quiz'],
    ]],
  ];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const page = p => p.replace(/index\.html$/, '');
  const here = () => page(location.pathname);

  const css = document.createElement('style');
  css.textContent = `
.pm{position:sticky;top:0;z-index:70;background:#121633;color:#fff;font-family:Lexend,system-ui,sans-serif}
.pm-in{max-width:1240px;margin:0 auto;padding:6px 18px;position:relative;display:flex;align-items:center;gap:12px}
.pm-btn{display:flex;align-items:center;gap:10px;background:#ffd23f;color:#121633;border:0;border-radius:999px;padding:8px 18px;min-height:44px;font:inherit;font-weight:700;cursor:pointer;max-width:100%}
.pm-btn span{font-weight:400;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pm-s{display:none}
@media (max-width:640px){.pm-l{display:none}.pm-s{display:inline}}
.pm-btn i{font-style:normal;transition:transform .2s}
.pm-btn[aria-expanded=true] i{transform:rotate(180deg)}
.pm-panel{position:absolute;left:18px;right:18px;top:calc(100% + 4px);background:var(--bg,#fff);color:var(--ink,#121633);border:2px solid var(--line,#d5dcf5);border-radius:16px;box-shadow:0 14px 40px rgba(0,0,0,.3);padding:18px;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px 24px;max-height:calc(100vh - 80px);overflow:auto}
.pm-panel[hidden]{display:none}
.pm-panel h3{margin:0 0 6px;font-size:13px;text-transform:uppercase;letter-spacing:.06em;color:var(--blue,#2340d9)}
.pm-panel h3 a{color:inherit;text-decoration:none}
.pm-panel ul{list-style:none;margin:0 0 8px;padding:0}
.pm-panel li a{display:block;padding:8px 10px;border-radius:8px;color:inherit;text-decoration:none;min-height:40px}
.pm-panel li a:hover{background:var(--sky,#e9eeff)}
.pm-panel li a[aria-current=page]{background:var(--blue,#2340d9);color:#fff;font-weight:600}
`;
  document.head.appendChild(css);

  const bar = document.createElement('div');
  bar.className = 'pm';
  bar.innerHTML = `<div class="pm-in"><button class="pm-btn" aria-expanded="false" aria-controls="pm-panel">☰ <b class="pm-l">What do you want to practise?</b><b class="pm-s">Menu</b> <span id="pm-cur"></span><i>▾</i></button>
  <nav class="pm-panel" id="pm-panel" aria-label="Practice menu" hidden>${MENU.map(([g, path, items]) => `<div><h3><a href="${esc(new URL(path, root).href)}">${esc(g)}</a></h3><ul>${items.map(([label, hash], i) => `<li><a href="${esc(new URL(path + hash, root).href)}" data-p="${esc(page(new URL(path, root).pathname))}" data-h="${esc(hash)}" data-first="${i === 0}">${esc(label)}</a></li>`).join('')}</ul></div>`).join('')}</nav></div>`;
  document.body.prepend(bar);

  const btn = bar.querySelector('.pm-btn'), panel = bar.querySelector('.pm-panel');
  const open = v => { panel.hidden = !v; btn.setAttribute('aria-expanded', v); };
  btn.addEventListener('click', () => open(panel.hidden));
  document.addEventListener('click', e => { if (!bar.contains(e.target)) open(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { open(false); btn.focus(); } });
  panel.addEventListener('click', e => { if (e.target.closest('a')) open(false); });

  function mark() {
    let cur = null;
    panel.querySelectorAll('li a').forEach(a => {
      const on = a.dataset.p === here() && (a.dataset.h === location.hash || (!location.hash && a.dataset.first === 'true'));
      if (on) { a.setAttribute('aria-current', 'page'); cur = a; } else a.removeAttribute('aria-current');
    });
    document.getElementById('pm-cur').textContent = cur ? '· ' + cur.textContent : '';
  }
  addEventListener('hashchange', mark);
  mark();
})();
