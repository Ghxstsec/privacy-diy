/* privacy-diy · núcleo: utilidades, i18n, motor de listas, estimación de rendimiento.
 * Scripts clásicos (no ES modules) para que la web funcione también abriendo el fichero local. */
(function () {
  'use strict';
  const PD = (window.PD = window.PD || {});
  const D = (PD.D = window.DATA || {});
  const AFF = (PD.AFF = window.AFFILIATES || { enabled: false, links: {}, stores: {} });

  // ---------- DOM y formato ----------
  const $ = (PD.$ = (s, r = document) => r.querySelector(s));
  PD.$$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (PD.esc = (v) =>
    String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
  const norm = (PD.norm = (s) => String(s ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''));
  PD.gb = (n) => (n == null ? '—' : (n < 10 ? n.toFixed(1) : Math.round(n)) + ' GB');
  PD.usd = (n) => (n == null ? '—' : '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 }));
  PD.eur = (n) => (n == null ? '—' : n.toLocaleString(PD.lang === 'es' ? 'es-ES' : 'en-IE', { maximumFractionDigits: 0 }) + ' €');
  PD.tps = (x) => '~' + Math.max(0.1, x).toFixed(x < 10 ? 1 : 0) + ' tok/s';
  const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } };
  PD.extLink = (url, label, cls = '') =>
    url ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer nofollow" class="${cls}">${esc(label || host(url))}</a>` : '';

  // ---------- i18n ----------
  // Idioma: ?lang= > preferencia guardada > idioma del navegador > es
  const UI = window.I18N_UI || {};
  PD.langs = Object.keys(UI).length ? Object.keys(UI) : ['es'];
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } }
  PD.lang = (() => {
    let l = null;
    try { l = new URLSearchParams(location.search).get('lang'); } catch {}
    if (l && PD.langs.includes(l)) { store('pd-lang', l); return l; }
    l = store('pd-lang');
    if (l && PD.langs.includes(l)) return l;
    const nav = (navigator.language || 'es').slice(0, 2);
    return PD.langs.includes(nav) ? nav : 'es';
  })();
  PD.setLang = (l) => {
    store('pd-lang', l);
    const u = new URL(location.href);
    u.searchParams.set('lang', l);
    location.href = u.toString();
  };
  document.documentElement.lang = PD.lang;

  // t('clave', {var}) → texto de interfaz. Fallback: español → la propia clave.
  PD.t = (key, vars) => {
    let s = (UI[PD.lang] && UI[PD.lang][key]) ?? (UI.es && UI.es[key]) ?? key;
    if (vars) for (const k in vars) s = s.split('{' + k + '}').join(vars[k]);
    return s;
  };
  // tv('Fácil') → traduce valores enumerados de los datos (categorías, usos, veredictos…)
  PD.tv = (v) => {
    const m = UI[PD.lang] && UI[PD.lang].$values;
    return (m && m[v]) || v;
  };
  // tr(colección, item, campo) → campo traducido desde data/i18n/<lang>.js si existe
  const TD = window.I18N_DATA || {};
  PD.tr = (coll, id, field, fallback) => {
    const o = TD[PD.lang] && TD[PD.lang][coll] && TD[PD.lang][coll][id];
    const v = o && o[field];
    return v != null && v !== '' ? v : fallback;
  };
  // Atajo: traduce un campo de un item con id (o name)
  PD.f = (coll, item, field) => PD.tr(coll, item.id || item.name, field, item[field]);
  // Contenido editorial: CONTENT[lang] con fallback a es
  PD.content = () => {
    const C = window.CONTENT || {};
    return Object.assign({}, C.es || {}, C[PD.lang] || {});
  };
  // Enlaces internos conservando el idioma
  PD.href = (page) => {
    const [p, h] = page.split('#');
    return p + '?lang=' + PD.lang + (h ? '#' + h : '');
  };

  // ---------- fragmentos comunes ----------
  PD.sources = (list) => {
    if (!list || !list.length) return '';
    return `<span class="text-xs text-slate-500">${esc(PD.t('sources'))}: ${list
      .map((u, i) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer nofollow" class="text-slate-400">[${i + 1}]</a>`)
      .join(' ')}</span>`;
  };

  // Enlace de compra: afiliado si está activado y configurado; si no, comparador neutro.
  PD.buyLink = (id, query) => {
    const l = AFF.enabled && AFF.links && AFF.links[id];
    if (l && l.url) {
      return `<a href="${esc(l.url)}" target="_blank" rel="sponsored nofollow noopener noreferrer" class="btn !py-1 !text-xs" data-aff="${esc(id)}">${esc(PD.t('buy'))}${l.store ? ' · ' + esc(l.store) : ''} <span class="badge-warn">${esc(PD.t('affiliate'))}</span></a>`;
    }
    if (AFF.enabled && query && AFF.stores) {
      const s = Object.values(AFF.stores).find((x) => x.tag);
      if (s) {
        const url = s.template.replace('{q}', encodeURIComponent(query)).replace('{tag}', encodeURIComponent(s.tag));
        return `<a href="${esc(url)}" target="_blank" rel="sponsored nofollow noopener noreferrer" class="btn !py-1 !text-xs">${esc(s.label)} <span class="badge-warn">${esc(PD.t('affiliate'))}</span></a>`;
      }
    }
    if (!query) return '';
    const url = 'https://geizhals.eu/?fs=' + encodeURIComponent(query);
    return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer nofollow" class="btn !py-1 !text-xs" title="${esc(PD.t('compareTitle'))}">${esc(PD.t('compare'))} ↗</a>`;
  };

  // ---------- motor genérico de listas: búsqueda + filtros ----------
  /** cfg = { root, items, fields:[...] | (item)=>string, filters:[{key,label,values,match}], render, sort } */
  PD.mountList = (cfg) => {
    const root = typeof cfg.root === 'string' ? $(cfg.root) : cfg.root;
    if (!root) return;
    const state = { q: '', f: {} };
    const search = $('[data-search]', root), out = $('[data-out]', root), count = $('[data-count]', root), fbox = $('[data-filters]', root);
    if (search && cfg.placeholder) search.placeholder = cfg.placeholder;
    const hayOf = (it) => norm(typeof cfg.fields === 'function' ? cfg.fields(it) : cfg.fields.map((k) => (Array.isArray(it[k]) ? it[k].join(' ') : it[k])).join(' '));
    const hay = new Map(cfg.items.map((it) => [it, hayOf(it)]));

    if (fbox && cfg.filters) {
      fbox.innerHTML = cfg.filters
        .map(
          (f) => `<div class="flex flex-wrap items-center gap-1.5"><span class="mr-1 text-xs text-slate-500">${esc(f.label)}:</span>
          <button type="button" class="chip chip-on" data-fk="${esc(f.key)}" data-fv="">${esc(PD.t('all'))}</button>
          ${f.values.map((v) => `<button type="button" class="chip" data-fk="${esc(f.key)}" data-fv="${esc(v.value ?? v)}">${esc(v.label ?? PD.tv(v))}</button>`).join('')}</div>`
        )
        .join('');
      fbox.addEventListener('click', (e) => {
        const b = e.target.closest('[data-fk]');
        if (!b) return;
        state.f[b.dataset.fk] = b.dataset.fv;
        PD.$$(`[data-fk="${CSS.escape(b.dataset.fk)}"]`, fbox).forEach((x) => x.classList.toggle('chip-on', x === b));
        draw();
      });
    }
    if (search) {
      let tm;
      search.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(() => { state.q = search.value; draw(); }, 80); });
    }
    function draw() {
      const terms = norm(state.q).split(/\s+/).filter(Boolean);
      let items = cfg.items.filter((it) => {
        if (terms.length && !terms.every((t) => hay.get(it).includes(t))) return false;
        for (const f of cfg.filters || []) { const v = state.f[f.key]; if (v && !f.match(it, v)) return false; }
        return true;
      });
      if (cfg.sort) items = items.slice().sort(cfg.sort);
      out.innerHTML = items.length ? cfg.render(items) : `<p class="p-6 text-center text-slate-500">${esc(PD.t('noResults'))}</p>`;
      if (count) count.textContent = `${items.length} / ${cfg.items.length}`;
    }
    draw();
    // ?q= en la URL rellena el buscador (lo usa la búsqueda global)
    try {
      const q = new URLSearchParams(location.search).get('q');
      if (q && search && root.dataset.primary !== undefined) { search.value = q; state.q = q; draw(); }
    } catch {}
  };

  // ---------- estimación de memoria y velocidad ----------
  PD.quant = (id) => (D.quants || []).find((q) => q.id === id);

  // KV cache en GB (FP16). Usa kvKBperToken del modelo; si falta, heurística GQA clásica
  // calibrada con Llama 8B (128 KiB/token), Qwen3 32B (256) y Llama 70B (320).
  PD.kvGB = (model, ctx) => {
    const perTokKB = model.kvKBperToken ?? 128 * Math.sqrt(Math.min(model.params, 120) / 8);
    return (perTokKB * ctx) / (1024 * 1024);
  };

  /** hw = { fastGB, fastBW, slowGB, slowBW, eff, unified, cpu } */
  PD.estimate = (model, quant, ctx, hw) => {
    const bpw = quant.bpw;
    const weights = (model.params * bpw) / 8;
    const kv = PD.kvGB(model, ctx);
    const overhead = 0.8 + weights * 0.03;
    const need = weights + kv + overhead;
    const bytesPerTok = ((model.active || model.params) * bpw) / 8;
    // En MoE la eficiencia real es menor (routing, atención, kernels). Calibrado con llama.cpp:
    // 3090 + Qwen3-30B-A3B ≈ 154 t/s; Strix Halo + gpt-oss-120b ≈ 53 t/s.
    const eff = hw.eff * (model.arch === 'MoE' ? (hw.unified ? 0.75 : 0.5) : 1);
    const fast = hw.fastGB, slow = hw.slowGB || 0;
    let fit = 'no', tps = 0, where = '';
    if (need <= fast) {
      fit = 'gpu';
      tps = (hw.fastBW * eff) / bytesPerTok;
      where = PD.t(hw.cpu ? 'whereCpu' : hw.unified ? 'whereUnified' : 'whereVram');
    } else if (slow && need <= fast + slow - 4) {
      fit = 'offload';
      const fr = Math.min(1, Math.max(0, (fast - kv - overhead) / weights));
      tps = 1 / ((bytesPerTok * fr) / (hw.fastBW * eff) + (bytesPerTok * (1 - fr)) / (hw.slowBW * 0.6));
      where = PD.t('whereOffload', { pct: Math.round(fr * 100) });
    }
    return { weights, kv, overhead, need, tps, fit, where };
  };

  PD.fitBadge = (fit, long) =>
    fit === 'gpu'
      ? `<span class="badge-ok">${esc(PD.t(long ? 'fitYes' : 'fitYesShort'))}</span>`
      : fit === 'offload'
      ? `<span class="badge-warn">${esc(PD.t(long ? 'fitOffload' : 'fitOffloadShort'))}</span>`
      : `<span class="badge-bad">${esc(PD.t(long ? 'fitNo' : 'fitNoShort'))}</span>`;

  // Cuantización por defecto para un modelo (gpt-oss viene en MXFP4)
  PD.defaultQuant = (m) => (m.nativeQuant ? m.nativeQuant : 'Q4_K_M');
})();
