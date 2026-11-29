/* privacy-diy · renderizado de secciones. Cada función sólo actúa si su contenedor existe en la página. */
(function () {
  'use strict';
  const PD = window.PD, D = PD.D, esc = PD.esc, t = PD.t, tv = PD.tv, f = PD.f, $ = PD.$;

  const TIER_STYLE = { budget: 'text-emerald-400', mid: 'text-sky-400', high: 'text-fuchsia-400', workstation: 'text-amber-400' };
  const buildTotal = (b) => b.parts.reduce((a, p) => a + (p.eur || 0), 0);
  PD.buildTotal = buildTotal;

  // ---------- builds ----------
  function buildCard(b) {
    const parts = b.parts
      .map((p, i) => {
        const note = PD.tr('buildParts', b.id + ':' + i, 'note', p.note);
        const name = PD.tr('buildParts', b.id + ':' + i, 'name', p.name);
        return `<li class="py-2.5"><div class="flex items-baseline justify-between gap-3"><div class="min-w-0"><span class="mr-1.5 font-mono text-[10px] uppercase text-slate-500">${esc(tv(p.cat))}</span><span class="text-slate-100">${esc(name)}</span></div>
          <span class="whitespace-nowrap font-mono text-slate-100">${PD.eur(p.eur)}</span></div>
          <div class="mt-1 flex items-center justify-between gap-3"><div class="min-w-0 text-xs text-slate-500">${p.used ? `<span class="badge-info mr-1">${esc(t('used'))}</span>` : ''}${esc(note || '')}</div><div class="shrink-0">${PD.priceLink(p.query || p.name)}</div></div></li>`;
      })
      .join('');
    const runs = b.runs
      .map((r, i) => `<li class="flex justify-between gap-3"><span class="min-w-0">${esc(PD.tr('buildRuns', b.id + ':' + i, 'model', r.model))}</span><span class="whitespace-nowrap font-mono text-slate-100">${esc(r.tps)}</span></li>`)
      .join('');
    const alt = b.alt
      ? `<div class="mt-4 rounded-lg border border-dashed border-ink-600 p-4"><div class="kicker !text-slate-400">${esc(t('builds.alt'))}</div>
          <div class="mt-1 font-semibold text-slate-100">${esc(PD.tr('components', b.alt.id, 'name', b.alt.name))} — <span class="font-mono">${PD.eur(b.alt.eur)}</span></div>
          <p class="mt-1 text-sm">${esc(PD.tr('builds', b.id, 'altWhy', b.alt.why))}</p><div class="mt-2">${PD.priceLink(b.alt.query || b.alt.name)}</div></div>`
      : '';
    const caveats = f('builds', b, 'caveats');
    return `<article class="card flex flex-col" id="build-${esc(b.id)}">
      <div class="flex flex-wrap gap-1.5"><span class="chip">${esc(tv('cat.' + b.category))}</span><span class="chip ${TIER_STYLE[b.tier] || ''}">${esc(tv('tier.' + b.tier))}</span></div>
      <div class="mt-2 flex items-baseline justify-between gap-2"><h3 class="text-xl font-bold ${TIER_STYLE[b.tier] || ''}">${esc(f('builds', b, 'title'))}</h3>
      <span class="whitespace-nowrap font-mono text-lg text-slate-100">${PD.eur(buildTotal(b))}</span></div>
      <p class="mt-1 text-sm">${esc(f('builds', b, 'summary'))}</p>
      <div class="mt-3 flex flex-wrap gap-1.5">
        ${b.mem.vram ? `<span class="chip">VRAM ${PD.gb(b.mem.vram)}</span>` : ''}${b.mem.unified ? `<span class="chip">${esc(t('unifiedMem'))} ${PD.gb(b.mem.unified)}</span>` : ''}
        ${b.mem.ram ? `<span class="chip">RAM ${PD.gb(b.mem.ram)}</span>` : ''}${b.mem.bw ? `<span class="chip">${esc(b.mem.bw)} GB/s</span>` : ''}${b.mem.disk ? `<span class="chip">${esc(t('disk'))} ${esc(b.mem.disk)}</span>` : ''}${b.watts ? `<span class="chip">~${b.watts} W</span>` : ''}
      </div>
      <ul class="mt-4 divide-y divide-ink-700 border-y border-ink-700">${parts}</ul>
      <div class="mt-4"><div class="kicker">${esc(t(b.category === 'homelab' ? 'builds.services' : 'builds.runs'))}</div><ul class="mt-2 space-y-1 text-sm">${runs}</ul></div>
      ${caveats ? `<p class="mt-3 text-xs text-amber-300/80">⚠ ${esc(caveats)}</p>` : ''}
      ${alt}
      <div class="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">${PD.sources(b.sources)}
        ${b.cfg ? `<a class="btn !py-1 !text-xs hover:no-underline" href="configurador.html?lang=${PD.lang}&build=${esc(b.id)}">${esc(t('builds.openCfg'))} →</a>` : ''}</div>
    </article>`;
  }
  PD.buildCard = buildCard;

  function mountBuilds() {
    if (!$('#builds') || !D.builds) return;
    const tiers = ['budget', 'mid', 'high', 'workstation'].filter((x) => D.builds.some((b) => b.tier === x));
    PD.mountList({
      root: '#builds',
      items: D.builds,
      placeholder: t('builds.search'),
      fields: (b) => [b.title, f('builds', b, 'title'), f('builds', b, 'summary'), b.parts.map((p) => p.name).join(' '), b.runs.map((r) => r.model).join(' ')].join(' '),
      filters: [
        { key: 'cat', label: t('f.category'), values: ['ia', 'homelab'].map((v) => ({ value: v, label: tv('cat.' + v) })), match: (b, v) => b.category === v },
        { key: 'tier', label: t('f.budget'), values: tiers.map((v) => ({ value: v, label: tv('tier.' + v) })), match: (b, v) => b.tier === v },
        { key: 'mem', label: t('f.memory'), values: [{ value: '16', label: '≤ 16 GB' }, { value: '24', label: '24–32 GB' }, { value: '48', label: '48 GB+' }], match: (b, v) => { const m = b.mem.vram || b.mem.unified || 0; return v === '16' ? m > 0 && m <= 16 : v === '24' ? m > 16 && m <= 32 : m > 32; } },
      ],
      sort: (a, b) => (a.category === b.category ? buildTotal(a) - buildTotal(b) : a.category === 'ia' ? -1 : 1),
      render: (items) => `<div class="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">${items.map(buildCard).join('')}</div>`,
    });
  }

  function mountComponents() {
    if (!$('#components') || !D.components) return;
    const cats = [...new Set(D.components.map((c) => c.cat))];
    PD.mountList({
      root: '#components',
      items: D.components,
      placeholder: t('components.search'),
      fields: (c) => [c.name, f('components', c, 'name'), c.cat, tv(c.cat), f('components', c, 'note'), c.spec].join(' '),
      filters: [{ key: 'cat', label: t('f.type'), values: cats, match: (it, v) => it.cat === v }],
      sort: (a, b) => (a.cat === b.cat ? (a.eur ?? a.usedEur ?? 0) - (b.eur ?? b.usedEur ?? 0) : a.cat.localeCompare(b.cat)),
      render: (items) => `<div class="overflow-x-auto"><table class="tbl"><thead><tr><th>${esc(t('th.component'))}</th><th>${esc(t('th.type'))}</th><th>${esc(t('th.memory'))}</th><th>${esc(t('th.bandwidth'))}</th><th class="text-right">${esc(t('th.new'))}</th><th class="text-right">${esc(t('th.used'))}</th><th class="text-right">USD</th><th></th></tr></thead><tbody>
        ${items
          .map((c) => {
            const note = f('components', c, 'note');
            return `<tr><td><span class="font-medium text-slate-100">${esc(f('components', c, 'name'))}</span>${c.spec ? `<div class="text-xs text-slate-500">${esc(f('components', c, 'spec'))}</div>` : ''}${note ? `<div class="max-w-md text-xs text-slate-400">${esc(note)}</div>` : ''}<div>${PD.sources(c.sources)}</div></td>
            <td><span class="chip">${esc(tv(c.cat))}</span></td><td class="font-mono">${c.mem ? PD.gb(c.mem) : '—'}</td><td class="font-mono">${c.bw ? c.bw + ' GB/s' : '—'}</td>
            <td class="text-right font-mono">${PD.eur(c.eur)}</td><td class="text-right font-mono">${PD.eur(c.usedEur)}</td><td class="text-right font-mono">${PD.usd(c.usd)}</td><td class="text-right">${PD.priceLink(c.query || c.name)}</td></tr>`;
          })
          .join('')}</tbody></table></div>`,
    });
  }

  // ---------- modelos ----------
  function mountModels() {
    if (!$('#models') || !D.models) return;
    const uses = [...new Set(D.models.flatMap((m) => m.uses))];
    const sizeOf = (p) => (p <= 9.5 ? 's' : p <= 40 ? 'm' : p <= 150 ? 'l' : 'xl');
    const q4 = PD.quant('Q4_K_M'), q8 = PD.quant('Q8_0');
    PD.mountList({
      root: '#models',
      items: D.models,
      placeholder: t('models.search'),
      fields: (m) => [m.name, m.dev, m.license, m.arch, tv(m.arch), f('models', m, 'notes'), ...m.uses, ...m.uses.map(tv)].join(' '),
      filters: [
        { key: 'size', label: t('f.size'), values: [{ value: 's', label: '≤ 9B' }, { value: 'm', label: '10–40B' }, { value: 'l', label: '41–150B' }, { value: 'xl', label: '> 150B' }], match: (m, v) => sizeOf(m.params) === v },
        { key: 'arch', label: t('f.arch'), values: ['Denso', 'MoE'], match: (m, v) => m.arch === v },
        { key: 'use', label: t('f.use'), values: uses, match: (m, v) => m.uses.includes(v) },
      ],
      sort: (a, b) => a.params - b.params,
      render: (items) => `<div class="overflow-x-auto"><table class="tbl"><thead><tr><th>${esc(t('th.model'))}</th><th>${esc(t('th.params'))}</th><th>${esc(t('th.ctx'))}</th><th>Q4_K_M ≈</th><th>Q8_0 ≈</th><th>${esc(t('th.use'))}</th><th>${esc(t('th.license'))}</th></tr></thead><tbody>
      ${items
        .map((m) => {
          const notes = f('models', m, 'notes');
          return `<tr><td><a href="${esc(m.hf)}" target="_blank" rel="noopener noreferrer nofollow" class="font-medium">${esc(m.name)}</a><div class="text-xs text-slate-500">${esc(m.dev)} · ${esc(f('models', m, 'release') || '')}</div>${notes ? `<div class="max-w-md text-xs text-slate-400">${esc(notes)}</div>` : ''}</td>
          <td class="whitespace-nowrap font-mono">${m.params}B${m.active ? ` <span class="text-slate-500">(${m.active}B)</span>` : ''}<div><span class="${m.arch === 'MoE' ? 'badge-info' : 'chip !py-0'}">${esc(tv(m.arch))}</span></div></td>
          <td class="font-mono">${esc(m.ctx)}</td>
          <td class="font-mono">${PD.gb((m.params * q4.bpw) / 8)}</td><td class="font-mono">${PD.gb((m.params * q8.bpw) / 8)}</td>
          <td><div class="flex flex-wrap gap-1">${m.uses.map((u) => `<span class="chip">${esc(tv(u))}</span>`).join('')}</div></td>
          <td class="text-xs">${esc(f('models', m, 'license'))}</td></tr>`;
        })
        .join('')}</tbody></table></div>`,
    });
  }

  function mountUncensored() {
    if (!$('#uncensored') || !D.uncensored) return;
    PD.mountList({
      root: '#uncensored',
      items: D.uncensored,
      placeholder: t('uncensored.search'),
      fields: (u) => [u.name, u.base, u.method, tv(u.method), f('uncensored', u, 'note')].join(' '),
      filters: [{ key: 'm', label: t('f.method'), values: [...new Set(D.uncensored.map((u) => u.method))], match: (u, v) => u.method === v }],
      render: (items) => `<div class="overflow-x-auto"><table class="tbl"><thead><tr><th>${esc(t('th.model'))}</th><th>${esc(t('th.base'))}</th><th>${esc(t('th.method'))}</th><th>${esc(t('th.notes'))}</th></tr></thead><tbody>${items
        .map((u) => `<tr><td>${PD.extLink(u.url, u.name, 'font-medium')}</td><td>${esc(u.base)}</td><td><span class="chip">${esc(tv(u.method))}</span></td><td class="text-xs">${esc(f('uncensored', u, 'note'))}</td></tr>`)
        .join('')}</tbody></table></div>`,
    });
  }

  function renderQuants() {
    const el = $('#quants-out');
    if (!el) return;
    el.innerHTML = `<div class="overflow-x-auto"><table class="tbl"><thead><tr><th>${esc(t('th.format'))}</th><th>${esc(t('th.bpw'))}</th><th>${esc(t('th.gbPerB'))}</th><th>${esc(t('th.quality'))}</th><th>${esc(t('th.when'))}</th></tr></thead><tbody>${(D.quants || [])
      .map((q) => `<tr><td class="font-mono text-slate-100">${esc(q.id)}</td><td class="font-mono">${q.bpw}</td><td class="font-mono">${(q.bpw / 8).toFixed(2)}</td><td>${esc(PD.tr('quants', q.id, 'quality', q.quality))}</td><td class="text-xs">${esc(PD.tr('quants', q.id, 'note', q.note || ''))}</td></tr>`)
      .join('')}</tbody></table></div>`;
  }

  // ---------- tarjetas genéricas ----------
  const grid = (items, card) => `<div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">${items.map(card).join('')}</div>`;

  function kycBadge(k) {
    const cls = k === 'none' ? 'badge-ok' : k === 'optional' || k === 'partial' ? 'badge-warn' : 'badge-bad';
    return `<span class="${cls}">${esc(t('kyc.' + k))}</span>`;
  }

  function mountServices() {
    if (!$('#nokyc') || !D.nokyc) return;
    const cats = [...new Set(D.nokyc.map((s) => s.cat))];
    const payHas = (s, w) => (s.pay || []).map(PD.norm).some((p) => p.includes(w));
    PD.mountList({
      root: '#nokyc',
      items: D.nokyc,
      placeholder: t('nokyc.search'),
      fields: (s) => [s.name, s.cat, tv(s.cat), f('nokyc', s, 'note'), (s.pay || []).join(' '), s.alt].join(' '),
      filters: [
        { key: 'cat', label: t('f.category'), values: cats, match: (s, v) => s.cat === v },
        { key: 'kyc', label: 'KYC', values: [{ value: 'none', label: t('kyc.none') }, { value: 'optional', label: t('kyc.optional') }], match: (s, v) => s.kyc === v },
        { key: 'sh', label: 'Self-host', values: [{ value: '1', label: t('selfhostable') }, { value: 'alt', label: t('withSelfhostAlt') }], match: (s, v) => (v === '1' ? s.selfhost : !!(s.selfhost || s.alt)) },
        { key: 'pay', label: t('f.payment'), values: [{ value: 'monero', label: 'Monero' }, { value: 'efectivo', label: tv('Efectivo') }, { value: 'gratis', label: tv('Gratis') }], match: (s, v) => payHas(s, v) },
      ],
      render: (items) =>
        grid(
          items,
          (s) => `<article class="card flex flex-col gap-2">
        <div class="flex items-start justify-between gap-2"><h3 class="font-semibold">${PD.extLink(s.url, s.name, 'text-slate-100')}</h3>${kycBadge(s.kyc)}</div>
        <div class="flex flex-wrap gap-1"><span class="chip">${esc(tv(s.cat))}</span>${s.oss ? '<span class="badge-ok">Open source</span>' : ''}${s.selfhost ? `<span class="badge-info">${esc(t('selfhostable'))}</span>` : ''}${s.onion ? '<span class="chip">.onion</span>' : ''}</div>
        <p class="text-sm">${esc(f('nokyc', s, 'note'))}</p>
        ${s.pay && s.pay.length ? `<div class="text-xs text-slate-400">${esc(t('payment'))}: ${s.pay.map((p) => esc(tv(p))).join(' · ')}</div>` : ''}
        ${s.alt ? `<div class="text-xs text-slate-400">${esc(t('selfhostAlt'))}: <span class="text-slate-200">${esc(s.alt)}</span></div>` : ''}
        <div class="mt-auto flex items-center justify-between pt-1">${PD.sources(s.sources)}</div>
      </article>`
        ),
    });
  }

  function diffBadge(d) {
    return `<span class="${d === 'Fácil' ? 'badge-ok' : d === 'Media' ? 'badge-warn' : 'badge-bad'}">${esc(tv(d))}</span>`;
  }

  function mountSelfhosted() {
    if (!$('#selfhosted') || !D.selfhosted) return;
    const cats = [...new Set(D.selfhosted.map((s) => s.cat))];
    PD.mountList({
      root: '#selfhosted',
      items: D.selfhosted,
      placeholder: t('selfhost.search'),
      fields: (s) => [s.name, s.cat, tv(s.cat), s.replaces, f('selfhosted', s, 'replaces'), f('selfhosted', s, 'note'), s.license].join(' '),
      filters: [
        { key: 'cat', label: t('f.category'), values: cats, match: (s, v) => s.cat === v },
        { key: 'diff', label: t('f.difficulty'), values: ['Fácil', 'Media', 'Difícil'], match: (s, v) => s.difficulty === v },
      ],
      render: (items) =>
        grid(
          items,
          (s) => `<article class="card flex flex-col gap-2">
        <div class="flex items-start justify-between gap-2"><h3 class="font-semibold">${PD.extLink(s.url, s.name, 'text-slate-100')}</h3>${diffBadge(s.difficulty)}</div>
        <div class="text-xs text-slate-400">${esc(t('replaces'))}: <span class="text-slate-200">${esc(f('selfhosted', s, 'replaces'))}</span></div>
        <p class="text-sm">${esc(f('selfhosted', s, 'note'))}</p>
        <div class="mt-auto flex flex-wrap gap-1 pt-1"><span class="chip">${esc(tv(s.cat))}</span><span class="chip">${esc(f('selfhosted', s, 'license'))}</span>${s.hw ? `<span class="chip">${esc(f('selfhosted', s, 'hw'))}</span>` : ''}${s.repo ? PD.extLink(s.repo, t('code'), 'chip') : ''}</div>
      </article>`
        ),
    });
  }

  function mountSoftware() {
    if (!$('#software') || !D.software) return;
    const cats = [...new Set(D.software.map((s) => s.cat))];
    PD.mountList({
      root: '#software',
      items: D.software,
      placeholder: t('software.search'),
      fields: (s) => [s.name, s.cat, tv(s.cat), f('software', s, 'note'), s.license].join(' '),
      filters: [
        { key: 'cat', label: t('f.category'), values: cats, match: (s, v) => s.cat === v },
        { key: 'off', label: t('f.privacy'), values: [{ value: '1', label: t('offlineNoAccount') }], match: (s) => s.offline },
      ],
      render: (items) =>
        grid(
          items,
          (s) => `<article class="card flex flex-col gap-2">
        <div class="flex items-start justify-between gap-2"><h3 class="font-semibold">${PD.extLink(s.url, s.name, 'text-slate-100')}</h3>${s.offline ? `<span class="badge-ok">${esc(t('offlineNoAccount'))}</span>` : `<span class="badge-warn">${esc(t('careful'))}</span>`}</div>
        <p class="text-sm">${esc(f('software', s, 'note'))}</p>
        <div class="mt-auto flex flex-wrap gap-1 pt-1"><span class="chip">${esc(tv(s.cat))}</span><span class="chip">${esc(f('software', s, 'license'))}</span></div>
      </article>`
        ),
    });
  }

  // ---------- VPN ----------
  function verdictBadge(v) {
    return `<span class="${v === 'Recomendada' ? 'badge-ok' : v === 'Aceptable' ? 'badge-warn' : 'badge-bad'}">${esc(tv(v))}</span>`;
  }

  function mountVPNs() {
    if (!$('#vpns') || !D.vpns) return;
    const order = { Recomendada: 0, Aceptable: 1, Evitar: 2 };
    const fields = ['price', 'jurisdiction', 'owner', 'account', 'payments', 'audits', 'clients', 'protocols'];
    PD.mountList({
      root: '#vpns',
      items: D.vpns,
      placeholder: t('vpn.search'),
      fields: (x) => [x.name, ...fields.map((k) => f('vpns', x, k)), f('vpns', x, 'notes'), x.payments].join(' '),
      filters: [
        { key: 'v', label: t('f.verdict'), values: ['Recomendada', 'Aceptable', 'Evitar'], match: (x, v) => x.verdict === v },
        { key: 'p', label: t('f.payment'), values: [{ value: 'monero', label: 'Monero' }, { value: 'efectivo', label: tv('Efectivo') }], match: (x, v) => PD.norm(x.payments).includes(v) },
        { key: 'a', label: t('f.account'), values: [{ value: 'num', label: t('noEmail') }], match: (x) => x.noEmail },
      ],
      sort: (a, b) => order[a.verdict] - order[b.verdict],
      render: (items) =>
        `<div class="grid gap-4 lg:grid-cols-2">${items
          .map(
            (x) => `<article class="card flex flex-col gap-2 ${x.verdict === 'Evitar' ? 'opacity-80' : ''}">
          <div class="flex items-start justify-between gap-2"><h3 class="text-lg font-semibold">${PD.extLink(x.url, x.name, 'text-slate-100')}</h3>${verdictBadge(x.verdict)}</div>
          <p class="text-sm text-slate-200">${esc(f('vpns', x, 'reason'))}</p>
          <dl class="grid grid-cols-[auto,1fr] gap-x-3 gap-y-1 text-sm">
            ${fields.map((k) => `<dt class="text-slate-500">${esc(t('vpn.' + k))}</dt><dd class="${k === 'price' ? 'font-mono' : ''}">${esc(f('vpns', x, k))}</dd>`).join('')}
          </dl>
          ${f('vpns', x, 'notes') ? `<p class="text-xs text-slate-400">${esc(f('vpns', x, 'notes'))}</p>` : ''}
          <div class="mt-auto flex items-center justify-between pt-1">${PD.sources(x.sources)}</div>
        </article>`
          )
          .join('')}</div>`,
    });
  }

  // ---------- calculadora ----------
  function mountCalc() {
    if (!$('#calc') || !D.models || !D.hwProfiles) return;
    const selM = $('#calc-model'), selQ = $('#calc-quant'), selH = $('#calc-hw'), ctxI = $('#calc-ctx'), ctxL = $('#calc-ctx-l'), out = $('#calc-out');
    const act = t('activeShort');
    selM.innerHTML = D.models
      .slice()
      .sort((a, b) => a.params - b.params)
      .map((m) => `<option value="${esc(m.id)}">${esc(m.name)} — ${m.params}B${m.active ? ' (' + m.active + 'B ' + esc(act) + ')' : ''}</option>`)
      .join('');
    selQ.innerHTML = D.quants.map((q) => `<option value="${esc(q.id)}" ${q.id === 'Q4_K_M' ? 'selected' : ''}>${esc(q.id)} · ${q.bpw} bpw</option>`).join('');
    selH.innerHTML = D.hwProfiles.map((h) => `<option value="${esc(h.id)}">${esc(PD.tr('hwProfiles', h.id, 'name', h.name))}</option>`).join('');
    let mid = D.calcDefault;
    try { mid = new URLSearchParams(location.search).get('model') || mid; } catch {}
    selM.value = (D.models.find((m) => m.id === mid) || D.models[0]).id;
    if (D.calcDefaultHw) selH.value = D.calcDefaultHw;
    const syncQuant = () => { const m = D.models.find((x) => x.id === selM.value); if (m.nativeQuant) selQ.value = m.nativeQuant; };
    syncQuant();

    function run() {
      const m = D.models.find((x) => x.id === selM.value);
      const q = PD.quant(selQ.value);
      const h = D.hwProfiles.find((x) => x.id === selH.value);
      const ctx = Math.pow(2, +ctxI.value) * 1024;
      ctxL.textContent = ctx / 1024 + 'k';
      const r = PD.estimate(m, q, ctx, h);
      const rows = D.hwProfiles
        .map((hh) => ({ hh, e: PD.estimate(m, q, ctx, hh) }))
        .map(({ hh, e }) => `<tr class="${hh.id === h.id ? 'bg-acid-500/10' : ''}"><td>${esc(PD.tr('hwProfiles', hh.id, 'name', hh.name))}</td><td class="font-mono">${PD.gb(hh.fastGB)}</td><td>${PD.fitBadge(e.fit)}</td><td class="text-right font-mono">${e.fit === 'no' ? '—' : PD.tps(e.tps)}</td></tr>`)
        .join('');
      const tile = (label, val, accent) => `<div class="card !p-4"><div class="text-xs text-slate-500">${label}</div><div class="font-mono text-xl ${accent ? 'text-acid-400' : 'text-slate-100'}">${val}</div></div>`;
      out.innerHTML = `
        <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          ${tile(esc(t('calc.weights')), PD.gb(r.weights))}${tile(esc(t('calc.kv', { ctx: ctxL.textContent })), PD.gb(r.kv))}
          ${tile(esc(t('calc.total')), PD.gb(r.need))}${tile(esc(t('calc.speed')), r.fit === 'no' ? '—' : PD.tps(r.tps), true)}
        </div>
        <div class="mt-3 flex flex-wrap items-center gap-2 text-sm">${PD.fitBadge(r.fit, true)}<span class="text-slate-400">${esc(r.where)}</span><span class="text-slate-500">· ${esc(PD.tr('quants', q.id, 'note', q.note || ''))}</span></div>
        <div class="mt-5 overflow-x-auto"><table class="tbl"><thead><tr><th>${esc(t('th.hardware'))}</th><th>${esc(t('th.fastMem'))}</th><th>${esc(t('th.fits'))}</th><th class="text-right">${esc(t('th.estimate'))}</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    }
    selM.addEventListener('input', () => { syncQuant(); run(); });
    [selQ, selH, ctxI].forEach((e) => e.addEventListener('input', run));
    run();
  }


  // ---------- agentes ----------
  function mountAgents() {
    const C = PD.content();
    const set = (id, html) => { const e = $(id); if (e && html) e.innerHTML = html; };
    set('#agents-guide', C.agentsGuide);
    if (C.agentSafety) set('#agent-safety-out', C.agentSafety.map((a) => `<div class="card"><h3 class="font-semibold">${esc(a.t)}</h3><p class="mt-2 text-sm">${esc(a.b)}</p></div>`).join(''));

    if ($('#agentmodels') && D.agentModels) {
      const tierOf = (g) => (g <= 16 ? 's' : g <= 32 ? 'm' : g <= 128 ? 'l' : 'xl');
      const B = D.agentBenchmarks || [];
      const cell = (m, k) => {
        const v = m.bench && m.bench[k];
        if (v == null) return '<td class="text-slate-600">—</td>';
        const vendor = m.benchSrc && m.benchSrc[k] === 'vendor';
        return `<td class="whitespace-nowrap font-mono">${esc(v)}${vendor ? ` <span class="text-[10px] text-amber-300/80" title="${esc(t('agents.vendor'))}">${esc(t('agents.vendorShort'))}</span>` : ''}</td>`;
      };
      PD.mountList({
        root: '#agentmodels',
        items: D.agentModels,
        placeholder: t('agents.search'),
        fields: (m) => [m.name, m.dev, m.kind, tv(m.kind), f('agentModels', m, 'note'), m.license].join(' '),
        filters: [
          { key: 'mem', label: t('f.memory'), values: [{ value: 's', label: '≤ 16 GB' }, { value: 'm', label: '17–32 GB' }, { value: 'l', label: '33–128 GB' }, { value: 'xl', label: '> 128 GB' }], match: (m, v) => tierOf(m.mem) === v },
          { key: 'kind', label: t('f.type'), values: [...new Set(D.agentModels.map((m) => m.kind))], match: (m, v) => m.kind === v },
        ],
        sort: (a, b) => a.mem - b.mem,
        render: (items) => `<div class="overflow-x-auto"><table class="tbl"><thead><tr><th>${esc(t('th.model'))}</th><th>${esc(t('th.params'))}</th><th>${esc(t('agents.minMem'))}</th>${B.map((b) => `<th title="${esc(PD.tr('agentBenchmarks', b.id, 'desc', b.desc))}">${esc(b.label)}</th>`).join('')}<th>${esc(t('th.notes'))}</th></tr></thead><tbody>${items
          .map((m) => `<tr><td>${PD.extLink(m.url, m.name, 'font-medium')}<div class="text-xs text-slate-500">${esc(m.dev)} · ${esc(f('agentModels', m, 'license'))}</div><div class="mt-1"><span class="chip">${esc(tv(m.kind))}</span></div></td>
            <td class="whitespace-nowrap font-mono">${m.params}B${m.active ? ` <span class="text-slate-500">(${m.active}B)</span>` : ''}</td>
            <td class="whitespace-nowrap font-mono">${m.mem} GB${m.modelRef ? `<div><a class="text-xs" href="calculadora.html?lang=${PD.lang}&model=${esc(m.modelRef)}">${esc(t('agents.calc'))} →</a></div>` : ''}</td>
            ${B.map((b) => cell(m, b.id)).join('')}
            <td class="max-w-sm text-xs">${esc(f('agentModels', m, 'note'))}<div class="mt-1">${PD.sources(m.sources)}</div></td></tr>`)
          .join('')}</tbody></table></div>
          <dl class="mt-4 grid gap-x-4 gap-y-1 text-xs text-slate-500 sm:grid-cols-2">${B.map((b) => `<div><dt class="inline font-semibold text-slate-300">${esc(b.label)}</dt>: <dd class="inline">${esc(PD.tr('agentBenchmarks', b.id, 'desc', b.desc))}</dd></div>`).join('')}</dl>`,
      });
    }

    const rt = $('#agent-runtimes-out');
    if (rt && D.agentRuntimes) {
      rt.innerHTML = `<div class="overflow-x-auto"><table class="tbl"><thead><tr><th>${esc(t('agents.engine'))}</th><th>${esc(t('agents.howTo'))}</th><th>${esc(t('agents.families'))}</th><th>${esc(t('agents.caveats'))}</th></tr></thead><tbody>${D.agentRuntimes
        .map((r) => `<tr><td>${PD.extLink(r.url, r.name, 'font-medium')}</td><td class="font-mono text-xs text-slate-200">${esc(r.howto)}</td><td class="text-xs">${esc(f('agentRuntimes', r, 'families'))}</td><td class="text-xs">${esc(f('agentRuntimes', r, 'caveats'))}${r.sources ? `<div class="mt-1">${PD.sources(r.sources)}</div>` : ''}</td></tr>`)
        .join('')}</tbody></table></div>`;
    }

    if ($('#agenttools') && D.agentTools) {
      const cats = [...new Set(D.agentTools.map((x) => x.cat))];
      const localBadge = (l) => `<span class="${l === 'yes' ? 'badge-ok' : l === 'caveat' ? 'badge-warn' : 'badge-bad'}">${esc(t('agents.local.' + l))}</span>`;
      PD.mountList({
        root: '#agenttools',
        items: D.agentTools,
        placeholder: t('agents.toolsSearch'),
        fields: (x) => [x.name, x.cat, tv(x.cat), f('agentTools', x, 'note'), f('agentTools', x, 'telemetry'), x.license].join(' '),
        filters: [
          { key: 'cat', label: t('f.category'), values: cats, match: (x, v) => x.cat === v },
          { key: 'loc', label: t('f.privacy'), values: [{ value: 'yes', label: t('agents.local.yes') }], match: (x) => x.local === 'yes' },
        ],
        render: (items) => `<div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">${items
          .map((x) => `<article class="card flex flex-col gap-2">
            <div class="flex items-start justify-between gap-2"><h3 class="font-semibold">${PD.extLink(x.url, x.name, 'text-slate-100')}</h3>${localBadge(x.local)}</div>
            <p class="text-sm">${esc(f('agentTools', x, 'note'))}</p>
            ${x.telemetry ? `<p class="text-xs text-slate-400"><span class="text-slate-500">${esc(t('agents.telemetry'))}:</span> ${esc(f('agentTools', x, 'telemetry'))}</p>` : ''}
            <div class="mt-auto flex flex-wrap items-center gap-1 pt-1"><span class="chip">${esc(tv(x.cat))}</span><span class="chip">${esc(f('agentTools', x, 'license'))}</span>${x.repo ? PD.extLink(x.repo, t('code'), 'chip') : ''}</div>
            ${x.sources ? `<div>${PD.sources(x.sources)}</div>` : ''}
          </article>`)
          .join('')}</div>`,
      });
    }
  }


  // ---------- acelerar ----------
  function mountSpeed() {
    const C = PD.content();
    const my = $('#speed-myths');
    if (my && C.speedMyths) {
      my.innerHTML = C.speedMyths
        .map((m) => `<div class="card flex flex-col gap-2"><div class="text-xs font-semibold uppercase tracking-wide text-rose-400">${esc(t('speed.myth'))}</div><p class="font-semibold text-slate-100">${esc(m.myth)}</p>
          <div class="text-xs font-semibold uppercase tracking-wide text-emerald-400">${esc(t('speed.reality'))}</div><p class="text-sm">${esc(m.reality)}</p></div>`)
        .join('');
    }
    if ($('#speedtech') && D.speedTechniques) {
      const hws = [...new Set(D.speedTechniques.flatMap((x) => x.hw))];
      const gainCls = { alta: 'badge-ok', media: 'badge-info', baja: 'badge-warn', capacidad: 'chip' };
      PD.mountList({
        root: '#speedtech',
        items: D.speedTechniques,
        placeholder: t('speed.search'),
        fields: (x) => ['name', 'what', 'speedup', 'tools', 'quality', 'caveats'].map((k) => f('speedTechniques', x, k)).concat([x.name, x.cat, tv(x.cat), ...x.hw.map(tv)]).join(' '),
        filters: [
          { key: 'cat', label: t('f.category'), values: [...new Set(D.speedTechniques.map((x) => x.cat))], match: (x, v) => x.cat === v },
          { key: 'hw', label: t('th.hardware'), values: hws, match: (x, v) => x.hw.includes(v) },
          { key: 'gain', label: t('speed.gain'), values: ['alta', 'media', 'baja', 'capacidad'].map((v) => ({ value: v, label: t('speed.gain.' + v) })), match: (x, v) => x.gain === v },
        ],
        render: (items) => `<div class="grid gap-4 lg:grid-cols-2">${items
          .map((x) => `<article class="card flex flex-col gap-2" id="tec-${esc(x.id)}">
            <div class="flex items-start justify-between gap-2"><h3 class="text-lg font-semibold text-slate-100">${esc(f('speedTechniques', x, 'name'))}</h3><span class="${gainCls[x.gain] || 'chip'} whitespace-nowrap">${esc(t('speed.gain.' + x.gain))}</span></div>
            <div class="flex flex-wrap gap-1"><span class="chip">${esc(tv(x.cat))}</span>${x.hw.map((h) => `<span class="chip">${esc(tv(h))}</span>`).join('')}</div>
            <p class="text-sm">${esc(f('speedTechniques', x, 'what'))}</p>
            <dl class="grid grid-cols-[auto,1fr] gap-x-3 gap-y-1 text-sm">
              <dt class="text-slate-500">${esc(t('speed.measured'))}</dt><dd class="text-slate-100">${esc(f('speedTechniques', x, 'speedup'))}</dd>
              <dt class="text-slate-500">${esc(t('speed.quality'))}</dt><dd>${esc(f('speedTechniques', x, 'quality'))}</dd>
              <dt class="text-slate-500">${esc(t('speed.tools'))}</dt><dd class="font-mono text-xs text-slate-200">${esc(f('speedTechniques', x, 'tools'))}</dd>
            </dl>
            ${f('speedTechniques', x, 'caveats') ? `<p class="text-xs text-amber-300/80">⚠ ${esc(f('speedTechniques', x, 'caveats'))}</p>` : ''}
            <div class="mt-auto pt-1">${PD.sources(x.sources)}</div>
          </article>`)
          .join('')}</div>`,
      });
    }
    const rc = $('#speed-recipes-out');
    if (rc && D.speedRecipes) {
      rc.innerHTML = D.speedRecipes
        .map((r) => {
          const steps = PD.tr('speedRecipes', r.id, 'steps', r.steps) || [];
          return `<article class="card flex flex-col gap-3" id="receta-${esc(r.id)}"><h3 class="text-lg font-semibold text-slate-100">${esc(f('speedRecipes', r, 'title'))}</h3>
            <p class="text-sm text-slate-400">${esc(f('speedRecipes', r, 'intro'))}</p>
            <ol class="list-decimal space-y-2 pl-5 text-sm">${steps.map((st) => `<li>${esc(st)}</li>`).join('')}</ol>
            ${r.cmd ? `<pre class="overflow-x-auto rounded-lg border border-ink-700 bg-ink-950 p-3 font-mono text-xs text-slate-200">${esc(f('speedRecipes', r, 'cmd'))}</pre>` : ''}
            <p class="text-sm"><span class="text-slate-500">${esc(t('speed.expect'))}:</span> <span class="text-slate-100">${esc(f('speedRecipes', r, 'expect'))}</span></p>
            <div class="mt-auto">${PD.sources(r.sources)}</div></article>`;
        })
        .join('');
    }
  }


  // ---------- seguridad (en la página de modelos) ----------
  function mountSecurity() {
    const C = PD.content();
    const intro = $('#security-intro');
    if (intro && C.securityIntro) intro.innerHTML = C.securityIntro;
    const out = $('#security-out');
    if (!out || !D.securityEvidence) return;
    const yes = (v) => (v ? '<span class="badge-ok">✓</span>' : '<span class="text-slate-600">—</span>');
    const srcBadge = (k) => `<span class="${k === 'indep' ? 'badge-ok' : k === 'vendor' ? 'badge-warn' : 'badge-info'}">${esc(t('security.src.' + k))}</span>`;
    out.innerHTML = `<div class="overflow-x-auto"><table class="tbl"><thead><tr><th>${esc(t('th.model'))}</th><th>${esc(tv('Pentesting'))}</th><th>${esc(tv('Análisis de código'))}</th><th>${esc(t('security.evidence'))}</th><th>${esc(t('th.notes'))}</th></tr></thead><tbody>${D.securityEvidence
      .map((r) => `<tr><td class="font-medium text-slate-100">${esc(r.name)}${r.modelRef ? `<div><a class="text-xs" href="calculadora.html?lang=${PD.lang}&model=${esc(r.modelRef)}">${esc(t('agents.calc'))} →</a></div>` : ''}</td>
        <td>${yes(r.pentest)}</td><td>${yes(r.code)}</td>
        <td class="text-xs"><div class="mb-1">${srcBadge(r.src)}</div>${esc(f('securityEvidence', r, 'evidence'))}</td>
        <td class="max-w-md text-xs">${esc(f('securityEvidence', r, 'note'))}${r.sources && r.sources.length ? `<div class="mt-1">${PD.sources(r.sources)}</div>` : ''}</td></tr>`)
      .join('')}</tbody></table></div>`;
  }

  // ---------- contenido editorial ----------
  function renderContent() {
    const C = PD.content();
    const set = (id, html) => { const e = $(id); if (e && html) e.innerHTML = html; };
    set('#nokyc-intro', C.nokycIntro);
    set('#vpn-intro', C.vpnIntro);
    set('#abliteration-explainer', C.abliteration);
    set('#rag-guide', C.rag);
    set('#quant-explainer', C.quantExplainer);
    if (C.anon) set('#anon-guide', C.anon.map((a) => `<div class="card"><h3 class="font-semibold">${esc(a.t)}</h3><p class="mt-2 text-sm">${esc(a.b)}</p></div>`).join(''));
    if (C.method) set('#method', C.method.map((m) => `<p>${esc(m)}</p>`).join(''));
  }

  // ---------- portada ----------
  function renderHome() {
    const el = $('#home-hub');
    if (!el) return;
    const counts = {
      builds: (D.builds || []).length, configurator: (D.components || []).length, calculator: (D.hwProfiles || []).length, models: (D.models || []).length,
      agents: (D.agentModels || []).length, speed: (D.speedTechniques || []).length, software: (D.software || []).length, selfhost: (D.selfhosted || []).length, nokyc: (D.nokyc || []).length, vpn: (D.vpns || []).length, opsec: (PD.content().anon || []).length,
    };
    const card = (p) => `<a href="${PD.href(p.file)}" class="card group flex flex-col gap-2 transition hover:border-acid-500 hover:no-underline">
        <div class="flex items-baseline justify-between gap-2"><h3 class="font-semibold text-slate-100 group-hover:text-acid-400">${esc(t('nav.' + p.id))}</h3><span class="font-mono text-xs text-slate-500">${counts[p.id] ?? ''}</span></div>
        <p class="text-sm text-slate-400">${esc(t('hub.' + p.id))}</p></a>`;
    el.innerHTML = ['ai', 'privacy']
      .map((g) => `<div><h2 class="kicker">${esc(t('nav.group.' + g))}</h2><div class="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">${PD.PAGES.filter((p) => p.group === g).map(card).join('')}</div></div>`)
      .join('');
    const fb = $('#home-builds');
    if (fb && D.builds) {
      const pick = (D.featuredBuilds || []).map((id) => D.builds.find((b) => b.id === id)).filter(Boolean);
      fb.innerHTML = pick
        .map((b) => `<a href="${PD.href('builds.html#build-' + b.id)}" class="card flex flex-col gap-1 hover:border-acid-500 hover:no-underline">
          <span class="text-xs ${TIER_STYLE[b.tier]}">${esc(tv('tier.' + b.tier))}</span>
          <span class="font-semibold text-slate-100">${esc(f('builds', b, 'title'))}</span>
          <span class="font-mono text-2xl text-slate-100">${PD.eur(buildTotal(b))}</span>
          <span class="text-xs text-slate-400">${esc(PD.tr('buildRuns', b.id + ':0', 'model', b.runs[0].model))} · <span class="font-mono">${esc(b.runs[0].tps)}</span></span></a>`)
        .join('');
    }
  }

  renderContent();
  renderHome();
  mountBuilds();
  mountComponents();
  renderQuants();
  mountCalc();
  mountModels();
  mountUncensored();
  mountSoftware();
  mountSelfhosted();
  mountServices();
  mountVPNs();
  mountAgents();
  mountSpeed();
  mountSecurity();
  // Si la URL trae #ancla, desplazarse una vez renderizado el contenido
  if (location.hash) { const tgt = document.getElementById(location.hash.slice(1)); if (tgt) tgt.scrollIntoView(); }
})();
