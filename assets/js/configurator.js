/* privacy-diy · configurador de builds.
 * Lee el catálogo de data/hardware.js. Campos que usa de cada componente:
 *   GPU: mem, bw, watts, eff?      CPU: socket, watts      Placa base: socket, ramType, gpuSlots
 *   RAM: mem, bw, ramType           Fuente: cap (W)          Sistemas (Mini PC/Mac): mem, bw, watts, gpuMem?
 * Estado compartible en la URL: ?cfg=gpu.<id>.<n>,cpu.<id>,…  o  ?build=<id de build> */
(function () {
  'use strict';
  const PD = window.PD, D = PD.D, esc = PD.esc, t = PD.t, tv = PD.tv, $ = PD.$;
  const root = $('#cfg');
  if (!root || !D.components) return;

  const USD_EUR = 0.86; // sólo para piezas sin precio en euros; se marca como conversión
  const C = D.components;
  const byCat = (...cats) => C.filter((c) => cats.includes(c.cat));
  const byId = (id) => C.find((c) => c.id === id);
  const SYSTEM_CATS = ['Mini PC / unificada', 'Mac', 'Mini PC homelab'];

  const SLOTS = [
    { key: 'gpu', cats: ['GPU'], qty: true, optional: true },
    { key: 'cpu', cats: ['CPU'] },
    { key: 'mb', cats: ['Placa base'] },
    { key: 'ram', cats: ['RAM'] },
    { key: 'ssd', cats: ['Almacenamiento'] },
    { key: 'hdd', cats: ['Disco duro'], qty: true, optional: true },
    { key: 'psu', cats: ['Fuente'] },
    { key: 'case', cats: ['Caja'] },
  ];

  function price(c) {
    if (!c) return { v: 0 };
    if (c.usedEur != null) return { v: c.usedEur, used: true }; // si hay precio de segunda mano, es el que usan las builds
    if (c.eur != null) return { v: c.eur };
    if (c.usd != null) return { v: Math.round(c.usd * USD_EUR), conv: true };
    return { v: 0, unknown: true };
  }

  // ---------- estado ----------
  const S = { mode: 'parts', system: null, gpu: null, gpuN: 1, cpu: null, mb: null, ram: null, ssd: null, hdd: null, hddN: 1, psu: null, case: null, quant: 'Q4_K_M', ctx: 8 };

  function loadPreset(b) {
    Object.assign(S, { mode: 'parts', system: null, gpu: null, gpuN: 1, cpu: null, mb: null, ram: null, ssd: null, hdd: null, hddN: 1, psu: null, case: null });
    const c = b.cfg || {};
    if (c.system) { S.mode = 'system'; S.system = c.system; }
    for (const k of ['gpu', 'cpu', 'mb', 'ram', 'ssd', 'hdd', 'psu', 'case']) if (c[k]) S[k] = c[k];
    if (c.gpuN) S.gpuN = c.gpuN;
    if (c.hddN) S.hddN = c.hddN;
  }

  function fromURL() {
    let p;
    try { p = new URLSearchParams(location.search); } catch { return false; }
    const bid = p.get('build');
    if (bid) { const b = (D.builds || []).find((x) => x.id === bid); if (b) { loadPreset(b); return true; } }
    const cfg = p.get('cfg');
    if (!cfg) return false;
    cfg.split(',').forEach((tok) => {
      const [k, id, n] = tok.split('.');
      if (k === 'sys' && byId(id)) { S.mode = 'system'; S.system = id; }
      else if (k in S && byId(id)) { S[k] = id; if (n && (k === 'gpu' || k === 'hdd')) S[k + 'N'] = Math.max(1, Math.min(8, +n || 1)); }
    });
    return true;
  }

  function toURL() {
    const toks = S.mode === 'system'
      ? [S.system && 'sys.' + S.system]
      : SLOTS.map((s) => S[s.key] && s.key + '.' + S[s.key] + (s.qty ? '.' + S[s.key + 'N'] : ''));
    const u = new URL(location.href);
    u.searchParams.delete('build');
    u.searchParams.set('cfg', toks.filter(Boolean).join(','));
    try { history.replaceState(null, '', u.toString()); } catch {}
    return u.toString();
  }

  // ---------- cálculo ----------
  function compute() {
    const items = [], warn = [], ok = [];
    let watts = 0, hw = null;
    if (S.mode === 'system') {
      const s = byId(S.system);
      if (s) {
        items.push({ c: s, n: 1 });
        watts = s.watts || 0;
        hw = { fastGB: s.gpuMem || s.mem, fastBW: s.bw, eff: s.eff || 0.75, unified: true, cpu: !!s.cpuOnly };
      }
      if (S.hdd) items.push({ c: byId(S.hdd), n: S.hddN });
    } else {
      SLOTS.forEach((s) => { const c = byId(S[s.key]); if (c) items.push({ c, n: s.qty ? S[s.key + 'N'] : 1, slot: s.key }); });
      const gpu = byId(S.gpu), cpu = byId(S.cpu), mb = byId(S.mb), ram = byId(S.ram), psu = byId(S.psu), hdd = byId(S.hdd);
      watts = (gpu ? (gpu.watts || 250) * S.gpuN : 0) + (cpu ? cpu.watts || 90 : 0) + 60 + (hdd ? 8 * S.hddN : 0);
      // compatibilidad
      if (cpu && mb && cpu.socket && mb.socket) (cpu.socket === mb.socket ? ok : warn).push(t(cpu.socket === mb.socket ? 'cfg.okSocket' : 'cfg.badSocket', { a: cpu.socket, b: mb.socket }));
      if (ram && mb && ram.ramType && mb.ramType) (ram.ramType === mb.ramType ? ok : warn).push(t(ram.ramType === mb.ramType ? 'cfg.okRam' : 'cfg.badRam', { a: ram.ramType, b: mb.ramType }));
      if (gpu && mb && mb.gpuSlots != null && S.gpuN > mb.gpuSlots) warn.push(t('cfg.badSlots', { n: S.gpuN, m: mb.gpuSlots }));
      if (gpu && S.gpuN > 1) warn.push(t('cfg.multiGpu'));
      if (psu && psu.cap) {
        const need = Math.round(watts * 1.3);
        (psu.cap >= need ? ok : warn).push(t(psu.cap >= need ? 'cfg.okPsu' : 'cfg.badPsu', { cap: psu.cap, need }));
      } else if (watts) warn.push(t('cfg.noPsu', { need: Math.round(watts * 1.3) }));
      if (!cpu || !mb || !ram) warn.push(t('cfg.incomplete'));
      if (ram) {
        hw = gpu
          ? { fastGB: gpu.mem * S.gpuN, fastBW: gpu.bw, eff: (gpu.eff || 0.7) * (S.gpuN > 1 ? 0.92 : 1), slowGB: ram.mem, slowBW: ram.bw || 60 }
          : { fastGB: Math.max(0, ram.mem - 6), fastBW: ram.bw || 60, eff: 0.6, unified: true, cpu: true };
      }
    }
    let total = 0, approx = false, used = false;
    items.forEach((it) => { const p = price(it.c); total += p.v * it.n; approx = approx || p.conv || p.unknown; used = used || p.used; });
    return { items, total, approx, used, watts, warn, ok, hw };
  }

  // ---------- UI ----------
  function optionList(cats, sel, allowNone) {
    const opts = byCat(...cats)
      .slice()
      .sort((a, b) => price(a).v - price(b).v)
      .map((c) => {
        const p = price(c);
        const extra = [c.mem ? c.mem + ' GB' : '', c.bw ? c.bw + ' GB/s' : '', c.cap ? c.cap + ' W' : '', c.socket || '', c.ramType || ''].filter(Boolean).join(' · ');
        return `<option value="${esc(c.id)}" ${c.id === sel ? 'selected' : ''}>${esc(PD.f('components', c, 'name'))}${extra ? ' — ' + esc(extra) : ''} · ${p.unknown ? '?' : PD.eur(p.v)}${p.used ? ' (' + esc(t('used')) + ')' : ''}${p.conv ? ' (≈USD)' : ''}</option>`;
      })
      .join('');
    return (allowNone ? `<option value="">${esc(t('cfg.none'))}</option>` : `<option value="">${esc(t('cfg.choose'))}</option>`) + opts;
  }

  function slotRow(s) {
    const qty = s.qty
      ? `<select data-qty="${s.key}" class="input !w-20" aria-label="${esc(t('cfg.qty'))}">${[1, 2, 3, 4, 6, 8].map((n) => `<option ${S[s.key + 'N'] === n ? 'selected' : ''}>${n}</option>`).join('')}</select>`
      : '';
    return `<div class="grid items-center gap-2 sm:grid-cols-[9rem,1fr,auto]">
      <label for="cfg-${s.key}" class="text-sm text-slate-400">${esc(t('cfg.slot.' + s.key))}</label>
      <select id="cfg-${s.key}" data-slot="${s.key}" class="input">${optionList(s.cats, S[s.key], s.optional)}</select>${qty || '<span></span>'}
    </div>`;
  }

  function shell() {
    const presets = (D.builds || []).filter((b) => b.cfg);
    root.innerHTML = `
      <div class="card">
        <div class="flex flex-wrap items-center gap-2"><span class="text-xs text-slate-500">${esc(t('cfg.start'))}:</span>
          ${presets.map((b) => `<button type="button" class="chip hover:border-acid-500" data-preset="${esc(b.id)}">${esc(PD.f('builds', b, 'title'))}</button>`).join('')}
        </div>
      </div>
      <div class="mt-6 grid gap-6 lg:grid-cols-5">
        <div class="card min-w-0 lg:col-span-3">
          <div class="flex overflow-hidden rounded-lg border border-ink-700 text-sm" role="tablist">
            <button type="button" role="tab" data-mode="parts" class="flex-1 px-3 py-2">${esc(t('cfg.modeParts'))}</button>
            <button type="button" role="tab" data-mode="system" class="flex-1 px-3 py-2">${esc(t('cfg.modeSystem'))}</button>
          </div>
          <div id="cfg-slots" class="mt-5 space-y-3"></div>
        </div>
        <div class="min-w-0 space-y-4 lg:col-span-2"><div id="cfg-summary" class="card"></div></div>
      </div>
      <div class="card mt-6">
        <div class="flex flex-wrap items-end gap-4">
          <h2 class="mr-auto text-lg font-semibold">${esc(t('cfg.whatRuns'))}</h2>
          <label class="text-sm"><span class="text-slate-400">${esc(t('calc.quant'))}</span>
            <select id="cfg-quant" class="input mt-1">${D.quants.map((q) => `<option value="${esc(q.id)}" ${q.id === S.quant ? 'selected' : ''}>${esc(q.id)} · ${q.bpw} bpw</option>`).join('')}</select></label>
          <label class="text-sm"><span class="text-slate-400">${esc(t('calc.ctx'))}</span>
            <select id="cfg-ctx" class="input mt-1">${[4, 8, 16, 32, 64, 128].map((k) => `<option value="${k}" ${k === S.ctx ? 'selected' : ''}>${k}k</option>`).join('')}</select></label>
          <label class="flex items-center gap-2 text-sm text-slate-400"><input id="cfg-fitonly" type="checkbox" class="accent-lime-500" checked /> ${esc(t('cfg.fitOnly'))}</label>
        </div>
        <p class="mt-2 text-xs text-slate-500">${esc(t('cfg.nativeNote'))}</p>
        <div id="cfg-models" class="mt-4"></div>
      </div>`;

    root.addEventListener('click', (e) => {
      const pb = e.target.closest('[data-preset]');
      if (pb) { loadPreset(D.builds.find((b) => b.id === pb.dataset.preset)); renderSlots(); update(); return; }
      const mb = e.target.closest('[data-mode]');
      if (mb) { S.mode = mb.dataset.mode; renderSlots(); update(); return; }
      if (e.target.closest('#cfg-copy')) {
        const url = toURL(), btn = $('#cfg-copy');
        const done = () => { btn.textContent = t('cfg.copied'); setTimeout(() => (btn.textContent = t('cfg.copy')), 1500); };
        try { navigator.clipboard.writeText(url).then(done, () => { $('#cfg-url').select(); }); } catch { $('#cfg-url').select(); }
      }
    });
    root.addEventListener('change', (e) => {
      const el = e.target;
      if (el.dataset.slot) S[el.dataset.slot] = el.value || null;
      else if (el.dataset.qty) S[el.dataset.qty + 'N'] = +el.value;
      else if (el.id === 'cfg-system') S.system = el.value || null;
      else if (el.id === 'cfg-quant') S.quant = el.value;
      else if (el.id === 'cfg-ctx') S.ctx = +el.value;
      update();
    });
  }

  function renderSlots() {
    root.querySelectorAll('[data-mode]').forEach((b) => {
      const on = b.dataset.mode === S.mode;
      b.className = 'flex-1 px-3 py-2 ' + (on ? 'bg-acid-500 font-semibold text-ink-950' : 'text-slate-300 hover:text-acid-400');
      b.setAttribute('aria-selected', String(on));
    });
    const box = $('#cfg-slots');
    if (S.mode === 'system') {
      box.innerHTML = `<div class="grid items-center gap-2 sm:grid-cols-[9rem,1fr,auto]"><label for="cfg-system" class="text-sm text-slate-400">${esc(t('cfg.slot.system'))}</label>
        <select id="cfg-system" class="input">${optionList(SYSTEM_CATS, S.system)}</select><span></span></div>
        ${slotRow(SLOTS.find((s) => s.key === 'hdd'))}
        <p class="text-xs text-slate-500">${esc(t('cfg.systemNote'))}</p>`;
    } else {
      box.innerHTML = SLOTS.map(slotRow).join('');
    }
  }

  function update() {
    const r = compute();
    const url = toURL();
    const lines = r.items
      .map(({ c, n }) => {
        const p = price(c);
        return `<li class="flex justify-between gap-3 py-1.5"><span class="min-w-0">${n > 1 ? n + '× ' : ''}${esc(PD.f('components', c, 'name'))}${p.used ? ` <span class="badge-info">${esc(t('used'))}</span>` : ''}${p.conv ? ' <span class="badge-warn">≈USD</span>' : ''}</span><span class="whitespace-nowrap font-mono">${p.unknown ? '?' : PD.eur(p.v * n)}</span></li>`;
      })
      .join('');
    const mem = r.hw ? (r.hw.cpu ? `RAM ${PD.gb(r.hw.fastGB)}` : `${r.hw.unified ? t('unifiedMem') : 'VRAM'} ${PD.gb(r.hw.fastGB)} · ${r.hw.fastBW} GB/s`) : '—';
    $('#cfg-summary').innerHTML = `
      <div class="flex items-baseline justify-between gap-2"><span class="text-sm text-slate-400">${esc(t('cfg.total'))}</span><span class="font-mono text-3xl text-slate-50">${PD.eur(r.total)}</span></div>
      ${r.approx ? `<p class="mt-1 text-xs text-amber-300/80">${esc(t('cfg.approx'))}</p>` : ''}
      <div class="mt-3 flex flex-wrap gap-1.5"><span class="chip">${esc(mem)}</span>${r.hw && r.hw.slowGB ? `<span class="chip">RAM ${PD.gb(r.hw.slowGB)}</span>` : ''}<span class="chip">~${Math.round(r.watts)} W ${esc(t('cfg.load'))}</span></div>
      <ul class="mt-4 divide-y divide-ink-700 border-y border-ink-700 text-sm">${lines || `<li class="py-2 text-slate-500">${esc(t('cfg.empty'))}</li>`}</ul>
      <ul class="mt-4 space-y-1 text-sm">${r.warn.map((w) => `<li class="text-amber-300">⚠ ${esc(w)}</li>`).join('')}${r.ok.map((w) => `<li class="text-emerald-400">✓ ${esc(w)}</li>`).join('')}</ul>
      <div class="mt-4 flex gap-2"><input id="cfg-url" class="input font-mono !text-xs" readonly value="${esc(url)}" aria-label="${esc(t('cfg.shareLink'))}" /><button id="cfg-copy" type="button" class="btn shrink-0">${esc(t('cfg.copy'))}</button></div>`;

    const out = $('#cfg-models');
    if (!r.hw) { out.innerHTML = `<p class="text-sm text-slate-500">${esc(t('cfg.needMem'))}</p>`; return; }
    const fitOnly = $('#cfg-fitonly').checked;
    const rows = D.models
      .map((m) => {
        const q = PD.quant(m.nativeQuant && S.quant === 'Q4_K_M' ? m.nativeQuant : S.quant);
        return { m, q, e: PD.estimate(m, q, S.ctx * 1024, r.hw) };
      })
      .filter((x) => !fitOnly || x.e.fit !== 'no')
      .sort((a, b) => b.m.params - a.m.params);
    out.innerHTML = rows.length
      ? `<div class="overflow-x-auto"><table class="tbl"><thead><tr><th>${esc(t('th.model'))}</th><th>${esc(t('th.quant'))}</th><th>${esc(t('th.needs'))}</th><th>${esc(t('th.fits'))}</th><th class="text-right">${esc(t('th.estimate'))}</th></tr></thead><tbody>${rows
          .map(({ m, q, e }) => `<tr><td><a href="calculadora.html?lang=${PD.lang}&model=${esc(m.id)}">${esc(m.name)}</a> <span class="text-xs text-slate-500">${m.params}B${m.active ? ' / ' + m.active + 'B' : ''}</span></td><td class="font-mono text-xs">${esc(q.id)}</td><td class="font-mono">${PD.gb(e.need)}</td><td>${PD.fitBadge(e.fit)}</td><td class="text-right font-mono">${e.fit === 'no' ? '—' : PD.tps(e.tps)}</td></tr>`)
          .join('')}</tbody></table></div>`
      : `<p class="text-sm text-slate-500">${esc(t('cfg.nothingFits'))}</p>`;
  }

  shell();
  if (!fromURL()) { const def = (D.builds || []).find((b) => b.id === D.cfgDefault); if (def) loadPreset(def); }
  renderSlots();
  update();
})();
