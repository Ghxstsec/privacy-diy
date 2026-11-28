/* privacy-diy — lógica del frontend. Sin dependencias, sin peticiones externas. */
(function () {
  'use strict';

  const D = window.DATA || {};
  const AFF = window.AFFILIATES || { enabled: false, links: {}, stores: {} };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  // ---------- utilidades ----------
  const esc = (v) =>
    String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (s) =>
    String(s ?? '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '');
  const eur = (n) => (n == null ? '—' : n.toLocaleString('es-ES', { maximumFractionDigits: 0 }) + ' €');
  const usd = (n) => (n == null ? '—' : '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 }));
  const gb = (n) => (n == null ? '—' : (n < 10 ? n.toFixed(1) : Math.round(n)) + ' GB');
  const host = (u) => {
    try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; }
  };
  const extLink = (url, label, cls = '') =>
    url ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer nofollow" class="${cls}">${esc(label || host(url))}</a>` : '';

  function sources(list) {
    if (!list || !list.length) return '';
    return `<span class="text-xs text-slate-500">Fuentes: ${list
      .map((u, i) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer nofollow" class="text-slate-400">[${i + 1}]</a>`)
      .join(' ')}</span>`;
  }

  // Enlace de compra: afiliado si está activado y configurado; si no, neutro.
  function buyLink(id, query) {
    const l = AFF.enabled && AFF.links && AFF.links[id];
    if (l && l.url) {
      return `<a href="${esc(l.url)}" target="_blank" rel="sponsored nofollow noopener noreferrer" class="btn !py-1 !text-xs" data-aff="${esc(id)}">Comprar${l.store ? ' en ' + esc(l.store) : ''} <span class="badge-warn">afiliado</span></a>`;
    }
    if (AFF.enabled && query && AFF.stores) {
      const s = Object.values(AFF.stores).find((x) => x.tag);
      if (s) {
        const url = s.template.replace('{q}', encodeURIComponent(query)).replace('{tag}', encodeURIComponent(s.tag));
        return `<a href="${esc(url)}" target="_blank" rel="sponsored nofollow noopener noreferrer" class="btn !py-1 !text-xs">${esc(s.label)} <span class="badge-warn">afiliado</span></a>`;
      }
    }
    if (!query) return '';
    const url = 'https://geizhals.eu/?fs=' + encodeURIComponent(query);
    return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer nofollow" class="btn !py-1 !text-xs" title="Comparador de precios (sin afiliado)">Comparar precio ↗</a>`;
  }

  // ---------- motor genérico de listas con búsqueda + filtros ----------
  /**
   * cfg = { root, items, fields:[...], filters:[{key, label, values:[...], match:(item,val)=>bool}],
   *         render:(items)=>html, empty, sort }
   */
  function mountList(cfg) {
    const root = $(cfg.root);
    if (!root) return;
    const state = { q: '', f: {} };
    const search = $('[data-search]', root);
    const out = $('[data-out]', root);
    const count = $('[data-count]', root);
    const filterBox = $('[data-filters]', root);

    if (filterBox && cfg.filters) {
      filterBox.innerHTML = cfg.filters
        .map(
          (f) => `<div class="flex flex-wrap items-center gap-1.5"><span class="mr-1 text-xs text-slate-500">${esc(f.label)}:</span>
          <button type="button" class="chip chip-on" data-fk="${esc(f.key)}" data-fv="">Todos</button>
          ${f.values.map((v) => `<button type="button" class="chip" data-fk="${esc(f.key)}" data-fv="${esc(v.value ?? v)}">${esc(v.label ?? v)}</button>`).join('')}
        </div>`
        )
        .join('');
      filterBox.addEventListener('click', (e) => {
        const b = e.target.closest('[data-fk]');
        if (!b) return;
        const k = b.dataset.fk;
        state.f[k] = b.dataset.fv;
        $$(`[data-fk="${CSS.escape(k)}"]`, filterBox).forEach((x) => x.classList.toggle('chip-on', x === b));
        draw();
      });
    }
    if (search) {
      let t;
      search.addEventListener('input', () => {
        clearTimeout(t);
        t = setTimeout(() => { state.q = search.value; draw(); }, 80);
      });
    }

    function draw() {
      const terms = norm(state.q).split(/\s+/).filter(Boolean);
      let items = cfg.items.filter((it) => {
        if (terms.length) {
          const hay = norm(cfg.fields.map((k) => (Array.isArray(it[k]) ? it[k].join(' ') : it[k])).join(' '));
          if (!terms.every((t) => hay.includes(t))) return false;
        }
        for (const f of cfg.filters || []) {
          const v = state.f[f.key];
          if (v && !f.match(it, v)) return false;
        }
        return true;
      });
      if (cfg.sort) items = items.slice().sort(cfg.sort);
      out.innerHTML = items.length ? cfg.render(items) : `<p class="p-6 text-center text-slate-500">${cfg.empty || 'Sin resultados.'}</p>`;
      if (count) count.textContent = `${items.length} / ${cfg.items.length}`;
    }
    draw();
  }

  // ---------- estimación de memoria y velocidad ----------
  const QUANTS = D.quants || [];
  const qById = (id) => QUANTS.find((q) => q.id === id);

  // KV cache en GB. Si el modelo trae kvKBperToken lo usamos; si no, heurística.
  function kvGB(model, ctx, kvBytes = 2) {
    let perTokKB = model.kvKBperToken;
    if (perTokKB == null) {
      // heurística para GQA clásico, calibrada con Llama 8B (128 KiB), Qwen3 32B (256), Llama 70B (320)
      perTokKB = 128 * Math.sqrt(Math.min(model.params, 120) / 8);
    }
    return (perTokKB * (kvBytes / 2) * ctx) / (1024 * 1024);
  }

  function estimate(model, quant, ctx, hw) {
    const bpw = quant.bpw;
    const weights = (model.params * bpw) / 8; // GB
    const kv = kvGB(model, ctx);
    const overhead = 0.8 + weights * 0.03;
    const need = weights + kv + overhead;
    const active = model.active || model.params;
    const bytesPerTok = (active * bpw) / 8; // GB leídos por token
    // En MoE la eficiencia real es menor (routing, atención, kernels): calibrado con
    // llama.cpp: 3090 + Qwen3-30B-A3B ≈ 154 t/s, Strix Halo + gpt-oss-120b ≈ 53 t/s.
    const moe = model.arch === 'MoE' ? (hw.unified ? 0.75 : 0.5) : 1;
    hw = Object.assign({}, hw, { eff: hw.eff * moe });
    let fit = 'no', tps = 0, where = '';
    const fast = hw.fastGB, slow = hw.slowGB || 0;
    if (need <= fast) {
      fit = 'gpu';
      tps = (hw.fastBW * hw.eff) / bytesPerTok;
      where = hw.cpu ? 'En RAM (sólo CPU)' : hw.unified ? 'Memoria unificada' : 'Todo en VRAM';
    } else if (need <= fast + slow - 4) {
      fit = 'offload';
      // fracción de pesos activos que cae en memoria lenta (aprox. proporcional)
      const onFast = Math.max(0, fast - kv - overhead) / weights;
      const fr = Math.min(1, Math.max(0, onFast));
      const t = (bytesPerTok * fr) / (hw.fastBW * hw.eff) + (bytesPerTok * (1 - fr)) / (hw.slowBW * 0.6);
      tps = 1 / t;
      where = `Offload: ~${Math.round(fr * 100)}% en VRAM`;
    }
    return { weights, kv, overhead, need, tps, fit, where };
  }

  // ---------- secciones ----------
  function renderBuilds() {
    const el = $('#builds-out');
    if (!el || !D.builds) return;
    const tierStyle = { budget: 'text-emerald-400', mid: 'text-sky-400', high: 'text-fuchsia-400' };
    el.innerHTML = D.builds
      .map((b) => {
        const parts = b.parts
          .map(
            (p) => `<li class="py-2.5"><div class="flex items-baseline justify-between gap-3"><div class="min-w-0"><span class="mr-1.5 font-mono text-[10px] uppercase text-slate-500">${esc(p.cat)}</span><span class="text-slate-100">${esc(p.name)}</span></div>
              <span class="whitespace-nowrap font-mono text-slate-100">${eur(p.eur)}</span></div>
              <div class="mt-1 flex items-center justify-between gap-3"><div class="min-w-0 text-xs text-slate-500">${p.used ? '<span class="badge-info mr-1">usado</span>' : ''}${esc(p.note || '')}</div><div class="shrink-0">${buyLink(p.id, p.query || p.name)}</div></div></li>`
          )
          .join('');
        const total = b.parts.reduce((a, p) => a + (p.eur || 0), 0);
        const alt = b.alt
          ? `<div class="mt-4 rounded-lg border border-dashed border-ink-600 p-4"><div class="kicker !text-slate-400">Alternativa sin montar</div>
              <div class="mt-1 font-semibold text-slate-100">${esc(b.alt.name)} — <span class="font-mono">${eur(b.alt.eur)}</span></div>
              <p class="mt-1 text-sm">${esc(b.alt.why)}</p><div class="mt-2">${buyLink(b.alt.id, b.alt.query || b.alt.name)}</div></div>`
          : '';
        return `<article class="card flex flex-col" id="build-${esc(b.tier)}">
          <div class="flex items-baseline justify-between gap-2"><h3 class="text-xl font-bold ${tierStyle[b.tier] || ''}">${esc(b.title)}</h3>
          <span class="font-mono text-lg text-slate-100">${eur(total)}</span></div>
          <p class="mt-1 text-sm">${esc(b.summary)}</p>
          <div class="mt-3 flex flex-wrap gap-1.5">
            <span class="chip">VRAM ${gb(b.mem.vram)}</span><span class="chip">RAM ${gb(b.mem.ram)}</span>
            <span class="chip">${esc(b.mem.bw)} GB/s VRAM</span>
          </div>
          <ul class="mt-4 divide-y divide-ink-700 border-y border-ink-700">${parts}</ul>
          <div class="mt-4"><div class="kicker">Qué mueve bien</div><ul class="mt-2 space-y-1 text-sm">${b.runs
            .map((r) => `<li class="flex justify-between gap-3"><span class="min-w-0">${esc(r.model)}</span><span class="whitespace-nowrap font-mono text-slate-100">${esc(r.tps)}</span></li>`)
            .join('')}</ul></div>
          ${b.caveats ? `<p class="mt-3 text-xs text-amber-300/80">⚠ ${esc(b.caveats)}</p>` : ''}
          ${alt}
          <div class="mt-auto pt-4">${sources(b.sources)}</div>
        </article>`;
      })
      .join('');
  }

  function mountComponents() {
    if (!D.components) return;
    const cats = [...new Set(D.components.map((c) => c.cat))];
    mountList({
      root: '#components',
      items: D.components,
      fields: ['name', 'cat', 'note', 'spec'],
      filters: [{ key: 'cat', label: 'Tipo', values: cats, match: (it, v) => it.cat === v }],
      sort: (a, b) => (a.cat === b.cat ? (a.eur ?? a.usedEur ?? 0) - (b.eur ?? b.usedEur ?? 0) : a.cat.localeCompare(b.cat)),
      render: (items) => `<div class="overflow-x-auto"><table class="tbl"><thead><tr><th>Componente</th><th>Tipo</th><th>Memoria</th><th>Ancho banda</th><th class="text-right">Nuevo</th><th class="text-right">Usado</th><th class="text-right">USD</th><th></th></tr></thead><tbody>
        ${items
          .map(
            (c) => `<tr><td><span class="font-medium text-slate-100">${esc(c.name)}</span>${c.spec ? `<div class="text-xs text-slate-500">${esc(c.spec)}</div>` : ''}${c.note ? `<div class="text-xs text-slate-400">${esc(c.note)}</div>` : ''}<div>${sources(c.sources)}</div></td>
            <td><span class="chip">${esc(c.cat)}</span></td><td class="font-mono">${c.mem ? gb(c.mem) : '—'}</td><td class="font-mono">${c.bw ? c.bw + ' GB/s' : '—'}</td>
            <td class="text-right font-mono">${eur(c.eur)}</td><td class="text-right font-mono">${eur(c.usedEur)}</td><td class="text-right font-mono">${usd(c.usd)}</td><td class="text-right">${buyLink(c.id, c.query || c.name)}</td></tr>`
          )
          .join('')}</tbody></table></div>`,
    });
  }

  function mountModels() {
    if (!D.models) return;
    const uses = [...new Set(D.models.flatMap((m) => m.uses))];
    const sizes = [
      { value: 's', label: '≤ 9B' },
      { value: 'm', label: '10–40B' },
      { value: 'l', label: '41–150B' },
      { value: 'xl', label: '> 150B' },
    ];
    const sizeOf = (p) => (p <= 9.5 ? 's' : p <= 40 ? 'm' : p <= 150 ? 'l' : 'xl');
    mountList({
      root: '#models',
      items: D.models,
      fields: ['name', 'dev', 'uses', 'license', 'arch', 'notes'],
      filters: [
        { key: 'size', label: 'Tamaño', values: sizes, match: (m, v) => sizeOf(m.params) === v },
        { key: 'arch', label: 'Arquitectura', values: ['Denso', 'MoE'], match: (m, v) => m.arch === v },
        { key: 'use', label: 'Uso', values: uses, match: (m, v) => m.uses.includes(v) },
      ],
      sort: (a, b) => a.params - b.params,
      render: (items) => `<div class="overflow-x-auto"><table class="tbl"><thead><tr><th>Modelo</th><th>Params (activos)</th><th>Contexto</th><th>Q4_K_M ≈</th><th>Q8_0 ≈</th><th>Uso</th><th>Licencia</th></tr></thead><tbody>
      ${items
        .map((m) => {
          const q4 = qById('Q4_K_M'), q8 = qById('Q8_0');
          return `<tr><td><a href="${esc(m.hf)}" target="_blank" rel="noopener noreferrer nofollow" class="font-medium">${esc(m.name)}</a><div class="text-xs text-slate-500">${esc(m.dev)} · ${esc(m.release || '')}</div>${m.notes ? `<div class="text-xs text-slate-400 max-w-md">${esc(m.notes)}</div>` : ''}</td>
          <td class="font-mono whitespace-nowrap">${m.params}B${m.active ? ` <span class="text-slate-500">(${m.active}B)</span>` : ''}<div><span class="${m.arch === 'MoE' ? 'badge-info' : 'chip !py-0'}">${esc(m.arch)}</span></div></td>
          <td class="font-mono">${esc(m.ctx)}</td>
          <td class="font-mono">${q4 ? gb((m.params * q4.bpw) / 8) : '—'}</td><td class="font-mono">${q8 ? gb((m.params * q8.bpw) / 8) : '—'}</td>
          <td><div class="flex flex-wrap gap-1">${m.uses.map((u) => `<span class="chip">${esc(u)}</span>`).join('')}</div></td>
          <td class="text-xs">${esc(m.license)}</td></tr>`;
        })
        .join('')}</tbody></table></div>`,
    });
  }

  function mountCards(root, items, fields, filters, card, sort) {
    mountList({ root, items, fields, filters, sort, render: (its) => `<div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">${its.map(card).join('')}</div>` });
  }

  function kycBadge(k) {
    return k === 'none' ? '<span class="badge-ok">Sin KYC</span>' : k === 'optional' ? '<span class="badge-warn">KYC opcional</span>' : k === 'partial' ? '<span class="badge-warn">KYC parcial</span>' : '<span class="badge-bad">Revisar</span>';
  }

  function mountServices() {
    if (!D.nokyc) return;
    const cats = [...new Set(D.nokyc.map((s) => s.cat))];
    mountCards(
      '#nokyc',
      D.nokyc,
      ['name', 'cat', 'note', 'pay', 'alt'],
      [
        { key: 'cat', label: 'Categoría', values: cats, match: (s, v) => s.cat === v },
        { key: 'sh', label: 'Self-host', values: [{ value: '1', label: 'Self-hostable' }, { value: 'alt', label: 'Con alternativa self-host' }], match: (s, v) => (v === '1' ? s.selfhost : !!(s.selfhost || s.alt)) },
        { key: 'xmr', label: 'Pago', values: [{ value: 'xmr', label: 'Monero' }, { value: 'cash', label: 'Efectivo' }, { value: 'free', label: 'Gratis' }], match: (s, v) => (s.pay || []).map(norm).some((p) => p.includes(v === 'xmr' ? 'monero' : v === 'cash' ? 'efectivo' : 'gratis')) },
      ],
      (s) => `<article class="card flex flex-col gap-2">
        <div class="flex items-start justify-between gap-2"><h4 class="font-semibold">${extLink(s.url, s.name, 'text-slate-100')}</h4>${kycBadge(s.kyc)}</div>
        <div class="flex flex-wrap gap-1"><span class="chip">${esc(s.cat)}</span>${s.oss ? '<span class="badge-ok">Open source</span>' : ''}${s.selfhost ? '<span class="badge-info">Self-hostable</span>' : ''}${s.onion ? '<span class="chip">.onion</span>' : ''}</div>
        <p class="text-sm">${esc(s.note)}</p>
        ${s.pay && s.pay.length ? `<div class="text-xs text-slate-400">Pago: ${s.pay.map(esc).join(' · ')}</div>` : ''}
        ${s.alt ? `<div class="text-xs text-slate-400">Alternativa self-host: <span class="text-slate-200">${esc(s.alt)}</span></div>` : ''}
        <div class="mt-auto flex items-center justify-between pt-1">${sources(s.sources)}${AFF.enabled && AFF.links[s.id] ? buyLink(s.id) : ''}</div>
      </article>`
    );
  }

  function mountSelfhosted() {
    if (!D.selfhosted) return;
    const cats = [...new Set(D.selfhosted.map((s) => s.cat))];
    mountCards(
      '#selfhosted',
      D.selfhosted,
      ['name', 'cat', 'replaces', 'note', 'license'],
      [
        { key: 'cat', label: 'Categoría', values: cats, match: (s, v) => s.cat === v },
        { key: 'diff', label: 'Dificultad', values: ['Fácil', 'Media', 'Difícil'], match: (s, v) => s.difficulty === v },
      ],
      (s) => `<article class="card flex flex-col gap-2">
        <div class="flex items-start justify-between gap-2"><h4 class="font-semibold">${extLink(s.url, s.name, 'text-slate-100')}</h4><span class="${s.difficulty === 'Fácil' ? 'badge-ok' : s.difficulty === 'Media' ? 'badge-warn' : 'badge-bad'}">${esc(s.difficulty)}</span></div>
        <div class="text-xs text-slate-400">Sustituye a: <span class="text-slate-200">${esc(s.replaces)}</span></div>
        <p class="text-sm">${esc(s.note)}</p>
        <div class="mt-auto flex flex-wrap gap-1 pt-1"><span class="chip">${esc(s.cat)}</span><span class="chip">${esc(s.license)}</span>${s.hw ? `<span class="chip">${esc(s.hw)}</span>` : ''}${s.repo ? extLink(s.repo, 'código', 'chip') : ''}</div>
      </article>`
    );
  }

  function mountSoftware() {
    if (!D.software) return;
    const cats = [...new Set(D.software.map((s) => s.cat))];
    mountCards(
      '#software',
      D.software,
      ['name', 'cat', 'note', 'license'],
      [
        { key: 'cat', label: 'Categoría', values: cats, match: (s, v) => s.cat === v },
        { key: 'off', label: 'Privacidad', values: [{ value: '1', label: 'Offline y sin cuenta' }], match: (s) => s.offline },
      ],
      (s) => `<article class="card flex flex-col gap-2">
        <div class="flex items-start justify-between gap-2"><h4 class="font-semibold">${extLink(s.url, s.name, 'text-slate-100')}</h4>${s.offline ? '<span class="badge-ok">Offline · sin cuenta</span>' : '<span class="badge-warn">Ojo</span>'}</div>
        <p class="text-sm">${esc(s.note)}</p>
        <div class="mt-auto flex flex-wrap gap-1 pt-1"><span class="chip">${esc(s.cat)}</span><span class="chip">${esc(s.license)}</span></div>
      </article>`
    );
  }

  function mountUncensored() {
    if (!D.uncensored) return;
    mountList({
      root: '#uncensored',
      items: D.uncensored,
      fields: ['name', 'base', 'method', 'note'],
      filters: [{ key: 'm', label: 'Método', values: [...new Set(D.uncensored.map((u) => u.method))], match: (u, v) => u.method === v }],
      render: (items) => `<div class="overflow-x-auto"><table class="tbl"><thead><tr><th>Modelo</th><th>Base</th><th>Método</th><th>Notas</th></tr></thead><tbody>${items
        .map((u) => `<tr><td>${extLink(u.url, u.name, 'font-medium')}</td><td>${esc(u.base)}</td><td><span class="chip">${esc(u.method)}</span></td><td class="text-xs">${esc(u.note)}</td></tr>`)
        .join('')}</tbody></table></div>`,
    });
  }

  function verdictBadge(v) {
    return v === 'Recomendada' ? '<span class="badge-ok">Recomendada</span>' : v === 'Aceptable' ? '<span class="badge-warn">Aceptable</span>' : '<span class="badge-bad">Evitar</span>';
  }

  function mountVPNs() {
    if (!D.vpns) return;
    const order = { Recomendada: 0, Aceptable: 1, Evitar: 2 };
    mountList({
      root: '#vpns',
      items: D.vpns,
      fields: ['name', 'jurisdiction', 'notes', 'payments', 'account', 'owner'],
      filters: [
        { key: 'v', label: 'Veredicto', values: ['Recomendada', 'Aceptable', 'Evitar'], match: (x, v) => x.verdict === v },
        { key: 'p', label: 'Pago', values: [{ value: 'monero', label: 'Monero' }, { value: 'efectivo', label: 'Efectivo' }], match: (x, v) => norm(x.payments).includes(v) },
        { key: 'a', label: 'Cuenta', values: [{ value: 'num', label: 'Sin email' }], match: (x) => x.noEmail },
      ],
      sort: (a, b) => order[a.verdict] - order[b.verdict],
      render: (items) =>
        `<div class="grid gap-4 lg:grid-cols-2">${items
          .map(
            (x) => `<article class="card flex flex-col gap-2 ${x.verdict === 'Evitar' ? 'opacity-80' : ''}">
          <div class="flex items-start justify-between gap-2"><h4 class="text-lg font-semibold">${extLink(x.url, x.name, 'text-slate-100')}</h4>${verdictBadge(x.verdict)}</div>
          <p class="text-sm text-slate-200">${esc(x.reason)}</p>
          <dl class="grid grid-cols-[auto,1fr] gap-x-3 gap-y-1 text-sm">
            <dt class="text-slate-500">Precio</dt><dd class="font-mono">${esc(x.price)}</dd>
            <dt class="text-slate-500">Jurisdicción</dt><dd>${esc(x.jurisdiction)}</dd>
            <dt class="text-slate-500">Propietario</dt><dd>${esc(x.owner)}</dd>
            <dt class="text-slate-500">Cuenta</dt><dd>${esc(x.account)}</dd>
            <dt class="text-slate-500">Pagos</dt><dd>${esc(x.payments)}</dd>
            <dt class="text-slate-500">Auditorías</dt><dd>${esc(x.audits)}</dd>
            <dt class="text-slate-500">Clientes</dt><dd>${esc(x.clients)}</dd>
            <dt class="text-slate-500">Protocolos</dt><dd>${esc(x.protocols)}</dd>
          </dl>
          ${x.notes ? `<p class="text-xs text-slate-400">${esc(x.notes)}</p>` : ''}
          <div class="mt-auto flex items-center justify-between pt-1">${sources(x.sources)}${x.verdict !== 'Evitar' && AFF.enabled && AFF.links[x.id] ? buyLink(x.id) : ''}</div>
        </article>`
          )
          .join('')}</div>`,
    });
  }

  // ---------- calculadora ----------
  function mountCalc() {
    const root = $('#calc');
    if (!root || !D.models || !D.hwProfiles) return;
    const selM = $('#calc-model'), selQ = $('#calc-quant'), selH = $('#calc-hw'), ctxI = $('#calc-ctx'), ctxL = $('#calc-ctx-l'), out = $('#calc-out');
    selM.innerHTML = D.models
      .slice()
      .sort((a, b) => a.params - b.params)
      .map((m) => `<option value="${esc(m.id)}">${esc(m.name)} — ${m.params}B${m.active ? ' (' + m.active + 'B act.)' : ''}</option>`)
      .join('');
    selQ.innerHTML = QUANTS.map((q) => `<option value="${esc(q.id)}" ${q.id === 'Q4_K_M' ? 'selected' : ''}>${esc(q.id)} · ${q.bpw} bpw</option>`).join('');
    selH.innerHTML = D.hwProfiles.map((h) => `<option value="${esc(h.id)}">${esc(h.name)}</option>`).join('');
    const def = D.models.find((m) => m.id === D.calcDefault) || D.models[0];
    selM.value = def.id;
    if (D.calcDefaultHw) selH.value = D.calcDefaultHw;

    function run() {
      const m = D.models.find((x) => x.id === selM.value);
      const q = qById(selQ.value);
      const h = D.hwProfiles.find((x) => x.id === selH.value);
      const ctx = Math.pow(2, +ctxI.value) * 1024;
      ctxL.textContent = ctx >= 1024 * 1024 ? '1M' : ctx / 1024 + 'k';
      const r = estimate(m, q, ctx, h);
      const status =
        r.fit === 'gpu' ? '<span class="badge-ok">Cabe</span>' : r.fit === 'offload' ? '<span class="badge-warn">Cabe con offload a RAM (lento)</span>' : '<span class="badge-bad">No cabe</span>';
      const rows = D.hwProfiles
        .map((hh) => ({ hh, e: estimate(m, q, ctx, hh) }))
        .map(({ hh, e }) => `<tr class="${hh.id === h.id ? 'bg-acid-500/10' : ''}"><td>${esc(hh.name)}</td><td class="font-mono">${gb(hh.fastGB)}</td><td>${e.fit === 'gpu' ? '<span class="badge-ok">sí</span>' : e.fit === 'offload' ? '<span class="badge-warn">offload</span>' : '<span class="badge-bad">no</span>'}</td><td class="text-right font-mono">${e.fit === 'no' ? '—' : '~' + Math.max(0.1, e.tps).toFixed(e.tps < 10 ? 1 : 0) + ' tok/s'}</td></tr>`)
        .join('');
      out.innerHTML = `
        <div class="grid gap-3 sm:grid-cols-4">
          <div class="card !p-4"><div class="text-xs text-slate-500">Pesos</div><div class="font-mono text-xl text-slate-100">${gb(r.weights)}</div></div>
          <div class="card !p-4"><div class="text-xs text-slate-500">KV cache (${ctxL.textContent}, FP16)</div><div class="font-mono text-xl text-slate-100">${gb(r.kv)}</div></div>
          <div class="card !p-4"><div class="text-xs text-slate-500">Total necesario</div><div class="font-mono text-xl text-slate-100">${gb(r.need)}</div></div>
          <div class="card !p-4"><div class="text-xs text-slate-500">Velocidad generación</div><div class="font-mono text-xl text-acid-400">${r.fit === 'no' ? '—' : '~' + Math.max(0.1, r.tps).toFixed(r.tps < 10 ? 1 : 0) + ' tok/s'}</div></div>
        </div>
        <div class="mt-3 flex flex-wrap items-center gap-2 text-sm">${status}<span class="text-slate-400">${esc(r.where)}</span>${q.note ? `<span class="text-slate-500">· ${esc(q.note)}</span>` : ''}</div>
        <div class="mt-5 overflow-x-auto"><table class="tbl"><thead><tr><th>Hardware</th><th>Memoria rápida</th><th>¿Cabe?</th><th class="text-right">Estimado</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    }
    [selM, selQ, selH, ctxI].forEach((e) => e.addEventListener('input', run));
    run();
  }

  function renderQuants() {
    const el = $('#quants-out');
    if (!el) return;
    el.innerHTML = `<div class="overflow-x-auto"><table class="tbl"><thead><tr><th>Formato</th><th>Bits/peso</th><th>GB por 1B params</th><th>Calidad</th><th>Cuándo usarlo</th></tr></thead><tbody>${QUANTS.map(
      (q) => `<tr><td class="font-mono text-slate-100">${esc(q.id)}</td><td class="font-mono">${q.bpw}</td><td class="font-mono">${(q.bpw / 8).toFixed(2)}</td><td>${esc(q.quality)}</td><td class="text-xs">${esc(q.note || '')}</td></tr>`
    ).join('')}</tbody></table></div>`;
  }

  // ---------- búsqueda global ----------
  function mountGlobalSearch() {
    const input = $('#gsearch'), box = $('#gsearch-out');
    if (!input) return;
    const idx = [];
    (D.models || []).forEach((m) => idx.push({ t: m.name, s: 'Modelo · ' + m.params + 'B', h: '#modelos', k: [m.name, m.dev, ...(m.uses || [])] }));
    (D.components || []).forEach((c) => idx.push({ t: c.name, s: 'Hardware · ' + c.cat, h: '#componentes', k: [c.name, c.cat, c.spec] }));
    (D.nokyc || []).forEach((c) => idx.push({ t: c.name, s: 'No-KYC · ' + c.cat, h: '#nokyc-sec', k: [c.name, c.cat, c.note] }));
    (D.selfhosted || []).forEach((c) => idx.push({ t: c.name, s: 'Self-host · ' + c.replaces, h: '#selfhost-sec', k: [c.name, c.replaces, c.cat] }));
    (D.software || []).forEach((c) => idx.push({ t: c.name, s: 'Software IA · ' + c.cat, h: '#software-sec', k: [c.name, c.cat] }));
    (D.vpns || []).forEach((c) => idx.push({ t: c.name, s: 'VPN · ' + c.verdict, h: '#vpn-sec', k: [c.name, c.jurisdiction] }));
    idx.forEach((i) => (i.n = norm(i.k.join(' '))));
    function go() {
      const terms = norm(input.value).split(/\s+/).filter(Boolean);
      if (!terms.length) { box.classList.add('hidden'); return; }
      const res = idx.filter((i) => terms.every((t) => i.n.includes(t))).slice(0, 12);
      box.innerHTML = res.length
        ? res.map((r) => `<a href="${r.h}" data-q="${esc(r.t)}" class="block rounded px-3 py-2 hover:bg-ink-800 hover:no-underline"><div class="text-sm text-slate-100">${esc(r.t)}</div><div class="text-xs text-slate-500">${esc(r.s)}</div></a>`).join('')
        : '<div class="px-3 py-2 text-sm text-slate-500">Nada encontrado</div>';
      box.classList.remove('hidden');
    }
    input.addEventListener('input', go);
    input.addEventListener('focus', go);
    document.addEventListener('click', (e) => { if (!e.target.closest('#gsearch-wrap')) box.classList.add('hidden'); });
    box.addEventListener('click', (e) => {
      const a = e.target.closest('a[data-q]');
      if (!a) return;
      const sec = $(a.getAttribute('href'));
      const s = sec && $('[data-search]', sec);
      if (s) { s.value = a.dataset.q; s.dispatchEvent(new Event('input')); }
      box.classList.add('hidden');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'SELECT') { e.preventDefault(); input.focus(); }
      if (e.key === 'Escape') { box.classList.add('hidden'); input.blur(); }
    });
  }

  function renderContent() {
    const C = window.CONTENT || {};
    const set = (id, html) => { const e = $(id); if (e && html) e.innerHTML = html; };
    set('#nokyc-intro', C.nokycIntro);
    set('#vpn-intro', C.vpnIntro);
    set('#abliteration-explainer', C.abliteration);
    set('#rag-guide', C.rag);
    if (C.anon) set('#anon-guide', C.anon.map((a) => `<div class="card"><h3 class="font-semibold">${esc(a.t)}</h3><p class="mt-2 text-sm">${esc(a.b)}</p></div>`).join(''));
    if (C.method) set('#method', C.method.map((m) => `<p>${esc(m)}</p>`).join(''));
  }

  function meta() {
    $$('[data-updated]').forEach((e) => (e.textContent = D.updated || ''));
    const d = $('#aff-disclosure');
    if (d && AFF.enabled) { d.textContent = AFF.disclosure; d.classList.remove('hidden'); }
    const btn = $('#menu-btn'), nav = $('#mobile-nav');
    if (btn) btn.addEventListener('click', () => nav.classList.toggle('hidden'));
    if (nav) nav.addEventListener('click', (e) => { if (e.target.closest('a')) nav.classList.add('hidden'); });
  }

  document.addEventListener('DOMContentLoaded', () => {
    meta();
    renderContent();
    renderBuilds();
    mountComponents();
    renderQuants();
    mountCalc();
    mountModels();
    mountUncensored();
    mountSoftware();
    mountSelfhosted();
    mountServices();
    mountVPNs();
    mountGlobalSearch();
  });
})();
