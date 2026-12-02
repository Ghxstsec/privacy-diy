/* privacy-diy · layout común: cabecera, navegación, idioma, búsqueda global, pie, textos estáticos. */
(function () {
  'use strict';
  const PD = window.PD, D = PD.D, esc = PD.esc, t = PD.t, $ = PD.$, $$ = PD.$$;

  PD.PAGES = [
    { id: 'builds', file: 'builds.html', group: 'ai' },
    { id: 'configurator', file: 'configurador.html', group: 'ai' },
    { id: 'calculator', file: 'calculadora.html', group: 'ai' },
    { id: 'models', file: 'modelos.html', group: 'ai' },
    { id: 'agents', file: 'agentes.html', group: 'ai' },
    { id: 'speed', file: 'acelerar.html', group: 'ai' },
    { id: 'software', file: 'software.html', group: 'ai' },
    { id: 'selfhost', file: 'selfhost.html', group: 'privacy' },
    { id: 'nokyc', file: 'sin-kyc.html', group: 'privacy' },
    { id: 'vpn', file: 'vpn.html', group: 'privacy' },
    { id: 'opsec', file: 'anonimato.html', group: 'privacy' },
  ];
  const page = document.body.dataset.page || 'home';
  const LANG_NAMES = { es: 'ES', en: 'EN' };

  function navGroup(g) {
    return PD.PAGES.filter((p) => p.group === g)
      .map((p) => `<a href="${PD.href(p.file)}" class="${p.id === page ? 'text-acid-400' : 'text-slate-300'} block rounded px-3 py-1.5 hover:bg-ink-800 hover:text-acid-400 hover:no-underline">${esc(t('nav.' + p.id))}</a>`)
      .join('');
  }

  function header() {
    const el = $('#site-header');
    if (!el) return;
    const langBtns = PD.langs
      .map((l) => `<button type="button" data-lang="${l}" class="px-2 py-1 font-mono text-xs ${l === PD.lang ? 'bg-acid-500 text-ink-950' : 'text-slate-400 hover:text-acid-400'}" aria-pressed="${l === PD.lang}">${LANG_NAMES[l] || l.toUpperCase()}</button>`)
      .join('');
    const dd = (g) => `<div class="group relative">
        <button type="button" class="flex items-center gap-1 py-2 text-sm ${PD.PAGES.some((p) => p.group === g && p.id === page) ? 'text-acid-400' : 'text-slate-300'} hover:text-acid-400" aria-haspopup="true">${esc(t('nav.group.' + g))} <span aria-hidden="true">▾</span></button>
        <div class="invisible absolute left-0 top-full z-50 min-w-[13rem] rounded-lg border border-ink-700 bg-ink-900 p-1 opacity-0 shadow-2xl transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">${navGroup(g)}</div>
      </div>`;
    el.outerHTML = `<header class="sticky top-0 z-40 border-b border-ink-700 bg-ink-950/90 backdrop-blur">
      <div class="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <a href="${PD.href('index.html')}" class="flex shrink-0 items-center gap-2 font-mono font-bold text-slate-100 hover:no-underline">
          <span class="grid h-7 w-7 place-items-center rounded bg-acid-500 text-ink-950">p</span><span class="hidden sm:inline">privacy-diy</span></a>
        <nav class="hidden items-center gap-5 lg:flex" aria-label="${esc(t('nav.main'))}">${dd('ai')}${dd('privacy')}</nav>
        <div id="gsearch-wrap" class="relative ml-auto w-full max-w-xs">
          <input id="gsearch" type="search" class="input" placeholder="${esc(t('search.global'))}" autocomplete="off" aria-label="${esc(t('search.globalLabel'))}" />
          <div id="gsearch-out" class="absolute right-0 mt-1 hidden max-h-96 w-full overflow-y-auto rounded-lg border border-ink-700 bg-ink-900 p-1 shadow-2xl"></div>
        </div>
        <div class="flex shrink-0 overflow-hidden rounded-lg border border-ink-700" role="group" aria-label="${esc(t('lang'))}">${langBtns}</div>
        <button id="menu-btn" class="btn lg:hidden" aria-label="${esc(t('nav.menu'))}" aria-expanded="false">☰</button>
      </div>
      <nav id="mobile-nav" class="hidden border-t border-ink-700 px-4 py-3 lg:hidden" aria-label="${esc(t('nav.main'))}">
        <div class="grid grid-cols-2 gap-4 text-sm">
          <div><div class="kicker mb-1 px-3">${esc(t('nav.group.ai'))}</div>${navGroup('ai')}</div>
          <div><div class="kicker mb-1 px-3">${esc(t('nav.group.privacy'))}</div>${navGroup('privacy')}</div>
        </div>
      </nav>
    </header>`;
    $$('[data-lang]').forEach((b) => b.addEventListener('click', () => PD.setLang(b.dataset.lang)));
    const btn = $('#menu-btn'), nav = $('#mobile-nav');
    btn.addEventListener('click', () => { nav.classList.toggle('hidden'); btn.setAttribute('aria-expanded', String(!nav.classList.contains('hidden'))); });
  }

  function footer() {
    const el = $('#site-footer');
    if (!el) return;
    const links = PD.PAGES.map((p) => `<a href="${PD.href(p.file)}" class="text-slate-400">${esc(t('nav.' + p.id))}</a>`).join('<span aria-hidden="true">·</span>');
    el.outerHTML = `<footer class="mt-16 border-t border-ink-700 py-10 text-xs text-slate-500">
      <div class="mx-auto max-w-7xl space-y-3 px-4 text-center">
        <nav class="flex flex-wrap justify-center gap-2">${links}</nav>
        <p>${esc(t('footer.privacy'))} · ${esc(t('footer.updated'))} <span data-updated></span></p>
        <p>${esc(t('footer.star'))} <a href="https://github.com/Ghxstsec/privacy-diy" target="_blank" rel="noopener noreferrer">github.com/Ghxstsec/privacy-diy</a></p>
        <p>${esc(t('footer.legal'))}</p>
      </div></footer>`;
  }

  // Textos estáticos del HTML: data-i18n="clave" (innerHTML) y data-i18n-attr="attr:clave"
  function applyStatic() {
    $$('[data-i18n]').forEach((e) => {
      const k = e.dataset.i18n, v = PD.t(k);
      if (v !== k) e.innerHTML = v;
    });
    $$('[data-i18n-attr]').forEach((e) => {
      e.dataset.i18nAttr.split(';').forEach((pair) => { const [a, k] = pair.split(':'); const v = PD.t(k); if (v !== k) e.setAttribute(a, v); });
    });
    $$('a[data-href]').forEach((a) => (a.href = PD.href(a.dataset.href)));
    $$('[data-updated]').forEach((e) => (e.textContent = PD.t('updatedDate') !== 'updatedDate' ? PD.t('updatedDate') : D.updated || ''));
    const tk = 'title.' + page;
    if (PD.t(tk) !== tk) document.title = PD.t(tk) + ' · privacy-diy';
    const dk = 'desc.' + page, md = $('meta[name="description"]');
    if (md && PD.t(dk) !== dk) md.setAttribute('content', PD.t(dk));
  }

  // Búsqueda global entre páginas: lleva a la página con ?q= rellenado
  function globalSearch() {
    const input = $('#gsearch'), box = $('#gsearch-out');
    if (!input) return;
    const idx = [];
    const add = (title, sub, file, keys) => idx.push({ title, sub, file, n: PD.norm(keys.filter(Boolean).join(' ')) });
    (D.models || []).forEach((m) => add(m.name, t('nav.models') + ' · ' + m.params + 'B', 'modelos.html', [m.name, m.dev, ...(m.uses || []).map(PD.tv), ...(m.uses || [])]));
    (D.builds || []).forEach((b) => add(PD.f('builds', b, 'title'), t('nav.builds'), 'builds.html', [b.title, PD.f('builds', b, 'title'), b.tier, b.category]));
    (D.components || []).forEach((c) => add(c.name, t('nav.builds') + ' · ' + PD.tv(c.cat), 'builds.html', [c.name, c.cat, PD.tv(c.cat), c.spec]));
    (D.nokyc || []).forEach((c) => add(c.name, t('nav.nokyc') + ' · ' + PD.tv(c.cat), 'sin-kyc.html', [c.name, c.cat, PD.tv(c.cat)]));
    (D.selfhosted || []).forEach((c) => add(c.name, t('nav.selfhost') + ' · ' + PD.f('selfhosted', c, 'replaces'), 'selfhost.html', [c.name, c.replaces, PD.f('selfhosted', c, 'replaces'), c.cat, PD.tv(c.cat)]));
    (D.software || []).forEach((c) => add(c.name, t('nav.software') + ' · ' + PD.tv(c.cat), 'software.html', [c.name, c.cat, PD.tv(c.cat)]));
    (D.vpns || []).forEach((c) => add(c.name, 'VPN · ' + PD.tv(c.verdict), 'vpn.html', [c.name, c.jurisdiction]));
    (D.uncensored || []).forEach((c) => add(c.name, t('nav.models') + ' · abliterated', 'modelos.html#sin-censura', [c.name, c.base, 'abliterated uncensored']));

    function go() {
      const terms = PD.norm(input.value).split(/\s+/).filter(Boolean);
      if (!terms.length) { box.classList.add('hidden'); return; }
      const res = idx.filter((i) => terms.every((x) => i.n.includes(x))).slice(0, 14);
      box.innerHTML = res.length
        ? res
            .map((r) => {
              const [f, h] = r.file.split('#');
              const url = f + '?lang=' + PD.lang + '&q=' + encodeURIComponent(r.title) + (h ? '#' + h : '');
              return `<a href="${esc(url)}" class="block rounded px-3 py-2 hover:bg-ink-800 hover:no-underline"><div class="text-sm text-slate-100">${esc(r.title)}</div><div class="text-xs text-slate-500">${esc(r.sub)}</div></a>`;
            })
            .join('')
        : `<div class="px-3 py-2 text-sm text-slate-500">${esc(t('noResults'))}</div>`;
      box.classList.remove('hidden');
    }
    input.addEventListener('input', go);
    input.addEventListener('focus', go);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const a = $('a', box); if (a) location.href = a.href; } });
    document.addEventListener('click', (e) => { if (!e.target.closest('#gsearch-wrap')) box.classList.add('hidden'); });
    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement.tagName;
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'SELECT' && tag !== 'TEXTAREA') { e.preventDefault(); input.focus(); }
      if (e.key === 'Escape') { box.classList.add('hidden'); input.blur(); }
    });
  }

  // El layout se monta antes que las secciones (layout.js se carga antes que sections.js)
  header();
  footer();
  applyStatic();
  globalSearch();
})();
