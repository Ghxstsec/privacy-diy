/* Hardware y precios. Revisado: 2026-11-28 (mercado muy volátil por la crisis de DRAM).
 * eur = precio nuevo (tiendas ES/UE), usedEur = segunda mano, usd = precio EE. UU.
 * Ancho de banda (bw) en GB/s según ficha del fabricante.
 * Las cifras "~" son el punto medio de varias fuentes que no coinciden. */
window.DATA = window.DATA || {};
window.DATA.updated = '28 nov 2026';

window.DATA.components = [
  // GPUs
  { id: 'gpu-rtx-5060ti-16', cat: 'GPU', name: 'RTX 5060 Ti 16 GB', mem: 16, bw: 448, eur: 690, usd: 760, spec: 'GDDR7 · 180 W', note: 'La GPU nueva más barata con 16 GB. Su ancho de banda es bajo para lo que cuesta.', sources: ['https://gpuprix.com/spain/gpus/geforce-rtx-5060-ti-16gb', 'https://www.pcgamer.com/black-friday-graphics-card-deals/'] },
  { id: 'gpu-rx-9060xt-16', cat: 'GPU', name: 'RX 9060 XT 16 GB', mem: 16, bw: 320, eur: 650, spec: 'GDDR6 · ROCm/Vulkan', note: 'Desde 519 € en alguna tienda, pero la mayoría de precios va de 650 a 850 €. Con un ancho de banda de 320 GB/s es lenta para LLMs.', sources: ['https://www.alternate.es/Tarjetas-gr%C3%A1ficas/RX-9060-XT'] },
  { id: 'gpu-rx-9070xt', cat: 'GPU', name: 'RX 9070 XT', mem: 16, bw: 640, eur: 1000, usd: 979, spec: 'GDDR6 · 304 W', note: 'Buena con Vulkan/ROCm en llama.cpp.', sources: ['https://www.pccomponentes.com/categorias/tarjetas-graficas/amd-rx-9070-xt', 'https://www.muycomputer.com/2026/11/27/black-friday-en-pccomponentes-las-mejores-ofertas-actualizadas-a-diario/'] },
  { id: 'gpu-rtx-5070ti', cat: 'GPU', name: 'RTX 5070 Ti', mem: 16, bw: 896, eur: 1450, usd: 1300, spec: 'GDDR7 · 300 W', note: 'Cuesta casi el triple de su PVP. Con 16 GB, por precio pierde frente a una 3090 usada.', sources: ['https://elchapuzasinformatico.com/2026/11/geforce-rtx-5070-ti-triple-de-su-precio/', 'https://gpuprix.com/spain/gpus/geforce-rtx-5070-ti'] },
  { id: 'gpu-rtx-5080', cat: 'GPU', name: 'RTX 5080', mem: 16, bw: 960, eur: 1950, usd: 2150, spec: 'GDDR7 · 360 W', note: 'Sólo 16 GB. No compensa para IA.', sources: ['https://gpupricehistory.com/es/rtx-5080'] },
  { id: 'gpu-rtx-5090', cat: 'GPU', name: 'RTX 5090', mem: 32, bw: 1792, eur: 6400, usd: 6500, spec: 'GDDR7 · 575 W', note: 'La más rápida, pero cuesta unas 3 veces su PVP. Por menos dinero, dos 3090 usadas dan más VRAM.', sources: ['https://www.geeknetic.es/Noticia/39932/El-precio-medio-de-las-RTX-5090-ya-supera-los-6200-euros-en-Espana.html', 'https://gpupricehistory.com/es/rtx-5090'] },
  { id: 'gpu-rtx-3090', cat: 'GPU', name: 'RTX 3090 (usada)', mem: 24, bw: 936, usedEur: 1300, usd: 1350, spec: 'GDDR6X · 350 W', note: 'La reina calidad/precio para IA local. En Wallapop hay anuncios a 700–900 €, pero suelen ser antiguos: lo realista hoy son 1.100–1.450 €. Pruébala antes de pagar y revisa las temperaturas de la memoria.', sources: ['https://gpudojo.com/rtx-3090', 'https://cresvament.com/prices/graphics-cards/rtx-3090'] },
  { id: 'gpu-rx-7900xtx', cat: 'GPU', name: 'RX 7900 XTX (usada)', mem: 24, bw: 960, usedEur: 1000, usd: 1044, spec: 'GDDR6 · 355 W', note: '24 GB algo más baratos que una 3090. El soporte de software (ROCm) es peor que CUDA. Precio en euros sin verificar.', sources: ['https://www.pcprice.watch/gpu-buying-guide/rx-7900-xtx-price-used-and-specs'] },
  { id: 'gpu-rtx-4090', cat: 'GPU', name: 'RTX 4090 (usada)', mem: 24, bw: 1008, usedEur: 2600, usd: 3235, spec: 'GDDR6X · 450 W', note: 'Muy cara para tener la misma VRAM que una 3090. Sólo compensa si haces también imagen o vídeo.', sources: ['https://dealhunter.io/prices/rtx-4090'] },
  { id: 'gpu-arc-pro-b60', cat: 'GPU', name: 'Intel Arc Pro B60 24 GB', mem: 24, bw: 456, usd: 900, spec: 'GDDR6 · SYCL/Vulkan', note: 'Precio en euros sin verificar. Funciona con llama.cpp (SYCL/Vulkan), pero el ecosistema está menos maduro.', sources: ['https://openclawdc.com/blog/intel-arc-pro-b70-local-llm/'] },
  { id: 'gpu-r9700', cat: 'GPU', name: 'Radeon AI Pro R9700 32 GB', mem: 32, bw: 640, usd: 2400, spec: 'GDDR6 · 300 W', note: 'PVP de 1.299 $, pero se vende a ~2.400 $. Precio en euros sin verificar.', sources: ['https://pricehistory.app/p/powercolor-amd-radeon-ai-pro-r9700-32gb-BFcRhGIm'] },
  // Memoria unificada
  { id: 'sys-evo-x2-64', cat: 'Mini PC / unificada', name: 'GMKtec EVO-X2 · Ryzen AI Max+ 395 · 64 GB', mem: 64, bw: 256, eur: 2030, spec: 'Strix Halo · LPDDR5X-8000', note: 'Unos 48 GB utilizables por la GPU.', sources: ['https://de.gmktec.com/en/products/gmktec-evo-x2-amd-ryzen%E2%84%A2-ai-max-395-mini-pc-1'] },
  { id: 'sys-evo-x2-128', cat: 'Mini PC / unificada', name: 'GMKtec EVO-X2 · Ryzen AI Max+ 395 · 128 GB', mem: 128, bw: 256, eur: 3350, usd: 3500, spec: 'Strix Halo · ~96–110 GB para la GPU', note: 'Ideal para MoE grandes (gpt-oss-120b, GLM Air, Qwen3 235B en Q2/Q3). Consume poco (~140 W). Lento con modelos densos grandes.', sources: ['https://de.gmktec.com/en/products/gmktec-evo-x2-amd-ryzen%E2%84%A2-ai-max-395-mini-pc-1', 'https://www.galaxus.at/en/s1/product/gmktec-evo-x2-2000-gb-128-gb-amd-ryzen-ai-max-395-pc-61575547'] },
  { id: 'sys-framework-desktop', cat: 'Mini PC / unificada', name: 'Framework Desktop · AI Max+ 395 · 128 GB', mem: 128, bw: 256, usd: 3449, spec: 'Strix Halo · DIY', note: 'Sin stock en noviembre de 2026. Es reparable y tiene placa estándar Mini-ITX.', sources: ['https://voltgridnews.com/story/framework-desktop-review-128gb-ryzen-ai-max-395-at-45-tok-s-3-449'] },
  { id: 'sys-dgx-spark', cat: 'Mini PC / unificada', name: 'NVIDIA DGX Spark (GB10) 128 GB', mem: 128, bw: 273, eur: 7000, usd: 6950, spec: 'Grace Blackwell · CUDA', note: 'Salió a 3.999 $ y su precio de lista ya es 6.950 $. Tiene casi el mismo ancho de banda que Strix Halo por el doble de precio; sólo compensa si necesitas CUDA o FP4.', sources: ['https://physicalailab.io/en/nvidia-dgx-spark-price-specs-buy/', 'https://www.tomshardware.com/pc-components/gpus/nvidia-dgx-spark-review'] },
  { id: 'sys-mac-studio-m5max', cat: 'Mac', name: 'Mac Studio M5 Max', mem: 128, bw: 614, eur: 3029, usd: 2499, spec: 'Desde 36 GB, hasta 128 GB', note: 'Los 3.029 € son el precio de la configuración base de 36 GB; la de 128 GB cuesta bastante más (precio no verificado). Con MLX va muy bien.', sources: ['https://www.applesfera.com/sobremesa/apple-mac-studio-m5-max-m5-ultra-caracteristicas-precio-ficha-tecnica', 'https://9to5mac.com/2026/08/25/apple-unveils-next-generation-mac-studio-with-m5-max-and-m5-ultra/'] },
  { id: 'sys-mac-studio-m5ultra', cat: 'Mac', name: 'Mac Studio M5 Ultra', mem: 512, bw: 1200, eur: 6649, usd: 5499, spec: 'Hasta 512 GB · 1,2 TB/s', note: 'Los 6.649 € son el precio base; la memoria base y el coste de cada ampliación no están verificados. Es el único equipo "de sobremesa" que mueve modelos de 400B o más con soltura.', sources: ['https://support.apple.com/128107', 'https://www.techrepublic.com/article/news-apple-mac-studio-m5-ultra-5499-worth-it/'] },
  { id: 'sys-mac-studio-m4max-used', cat: 'Mac', name: 'Mac Studio M4 Max (usado/reacond.)', mem: 128, bw: 546, usd: 2329, spec: '36–128 GB', note: 'Descatalogado. De segunda mano se ha vendido entre 1.800 y 2.170 $ según la memoria.', sources: ['https://www.refurb.me/blog/mac-studio'] },
  // Plataforma
  { id: 'cpu-r5-7600', cat: 'CPU', name: 'Ryzen 5 7600', eur: 170, usd: 170, spec: 'AM5 · 6C/12T', note: 'Suficiente si el modelo va entero en la GPU.', sources: ['https://pccomtracker.com/producto/amd-ryzen-5-7600-3851-ghz-box-1296'] },
  { id: 'cpu-r7-9700x', cat: 'CPU', name: 'Ryzen 7 9700X', eur: 260, spec: 'AM5 · 8C/16T · AVX-512', note: 'Mejor si vas a descargar parte del modelo (offload) a la CPU.', sources: ['https://www.cowcotland.com/news/102856/prix-des-processeurs-amd-nous-sort-un-+142-euros-intel-repond-avec-du-30-euros.html'] },
  { id: 'mb-proart-b850', cat: 'Placa base', name: 'ASUS ProArt B850-Creator WiFi Neo', eur: 295, usd: 300, spec: 'AM5 · PCIe 5.0 x8/x8', note: 'Reparte las líneas PCIe en x8/x8 para dos GPUs.', sources: ['https://www.pccomponentes.com/placa-base-asus-proart-b850-creator-wifi-neo-b850-am5-ddr5-atx-wifi-7-pcie-5-0-raid'] },
  { id: 'ram-ddr5-32', cat: 'RAM', name: 'DDR5 32 GB (2×16) 6000', mem: 32, bw: 96, eur: 520, usd: 438, spec: 'Dual channel ~80–96 GB/s', note: 'Crisis de DRAM: cuesta unas 5 veces lo de 2025. Si puedes, espera o compra de segunda mano.', sources: ['https://elchapuzasinformatico.com/2026/10/precio-memoria-ram-32-gb-octubre-2026/', 'https://www.digitalcitizen.life/ddr5-ram-prices-surge-to-499-for-32gb-as-global-memory-shortage-pushes-ddr4-costs-higher-2/'] },
  { id: 'ram-ddr5-64', cat: 'RAM', name: 'DDR5 64 GB (2×32) 6000', mem: 64, bw: 96, eur: 1500, usd: 949, spec: 'Dual channel', note: 'En España cuesta mucho más que en EE. UU.', sources: ['https://www.pccomponentes.com/memoria-ram-kingston-fury-beast-ddr5-6000mhz-64gb-2x32gb-cl30-amd-expo', 'https://bottleneckpc.com/blog/best-ram-deals'] },
  { id: 'psu-1000', cat: 'Fuente', name: 'Fuente 1000 W 80+ Gold (Enermax Revolution III)', eur: 90, usd: 90, spec: 'ATX', note: 'Oferta de Black Friday. Fuera de ofertas, una Corsair RMe 1000 cuesta ~175 €.', sources: ['https://www.chollonario.com/ofertas/fuente-de-alimentacion-enermax-revolution-iii-1000w-80-gold-por-89-90-2132'] },
  { id: 'psu-1600', cat: 'Fuente', name: 'Fuente 1600 W 80+ Titanium (Seasonic TX-1600)', eur: 520, spec: 'Para 2×3090', note: 'Precio de ficha antigua, sin verificar. Otra opción: una de 1200 W limitando cada 3090 a 280 W.', sources: ['https://www.pccomponentes.com/seasonic-prime-tx-1600-1600w-80-plus-titanium-modular'] },
  { id: 'ssd-2tb', cat: 'Almacenamiento', name: 'NVMe 2 TB (WD SN5100 / Kioxia G3)', eur: 255, usd: 260, spec: 'PCIe 4.0', note: 'Los modelos ocupan mucho: cuenta con 20–130 GB por modelo.', sources: ['https://www.xataka.com/seleccion/este-wd-2-tb-pocos-ssd-nvme-que-compraria-justo-antes-black-friday-2026'] },
  { id: 'ssd-4tb', cat: 'Almacenamiento', name: 'Samsung 990 Pro 4 TB', eur: 819, usd: 470, spec: 'PCIe 4.0', note: '', sources: ['https://cloudzat.com/es/black-friday/ofertas-ssd-nvme-de-4-tb/'] },
];

/* Perfiles usados por la calculadora.
 * fastGB/fastBW = memoria donde va el modelo (VRAM o unificada utilizable por la GPU).
 * slowGB/slowBW = RAM del sistema para offload. eff = eficiencia real vs teórica. */
window.DATA.hwProfiles = [
  { id: 'cpu-ddr5', name: 'Sólo CPU · 64 GB DDR5', fastGB: 58, fastBW: 85, eff: 0.6, unified: true, cpu: true },
  { id: 'b-5060ti', name: 'RTX 5060 Ti 16 GB + 32 GB RAM (Budget)', fastGB: 16, fastBW: 448, slowGB: 32, slowBW: 50, eff: 0.7 },
  { id: 'rx9070xt', name: 'RX 9070 XT 16 GB + 32 GB', fastGB: 16, fastBW: 640, slowGB: 32, slowBW: 85, eff: 0.65 },
  { id: 'm-3090', name: 'RTX 3090 24 GB + 32 GB DDR5 (Mid)', fastGB: 24, fastBW: 936, slowGB: 32, slowBW: 85, eff: 0.7 },
  { id: 'rtx5090', name: 'RTX 5090 32 GB + 64 GB', fastGB: 32, fastBW: 1792, slowGB: 64, slowBW: 85, eff: 0.65 },
  { id: 'h-2x3090', name: '2× RTX 3090 48 GB + 64 GB DDR5 (High)', fastGB: 48, fastBW: 936, slowGB: 64, slowBW: 85, eff: 0.65 },
  { id: 'strix-128', name: 'Ryzen AI Max+ 395 · 128 GB unificada', fastGB: 110, fastBW: 256, eff: 0.75, unified: true },
  { id: 'spark', name: 'DGX Spark · 128 GB unificada', fastGB: 115, fastBW: 273, eff: 0.75, unified: true },
  { id: 'm5max-128', name: 'Mac Studio M5 Max · 128 GB', fastGB: 100, fastBW: 614, eff: 0.7, unified: true },
  { id: 'm5ultra-512', name: 'Mac Studio M5 Ultra · 512 GB', fastGB: 470, fastBW: 1200, eff: 0.6, unified: true },
];

window.DATA.builds = [
  {
    tier: 'budget',
    title: 'Budget · 16 GB VRAM',
    summary: 'Hoy no se puede montar nada decente para IA por 800–1.200 € con piezas nuevas: la RAM cuesta unas 5 veces lo de 2025 y las GPUs entre 1,6 y 3 veces su PVP. Esta build pone una GPU nueva de 16 GB sobre una plataforma AM4 de segunda mano.',
    mem: { vram: 16, ram: 32, bw: 448 },
    parts: [
      { cat: 'GPU', id: 'gpu-rtx-5060ti-16', name: 'RTX 5060 Ti 16 GB', eur: 690 },
      { cat: 'CPU+placa+RAM', id: 'combo-am4-used', name: 'Ryzen 5 5600 + B550 + 32 GB DDR4 (usado)', eur: 300, used: true, note: 'Precio estimado de segunda mano (sin verificar). La DDR4 también ha subido.', query: 'Ryzen 5 5600 B550' },
      { cat: 'SSD', id: 'ssd-1tb', name: 'NVMe 1 TB PCIe 4.0', eur: 130, note: 'Estimado según el precio medio de ~206 €/TB.', query: 'NVMe 1TB PCIe 4.0' },
      { cat: 'Fuente', id: 'psu-750', name: 'Fuente 750 W 80+ Gold', eur: 85, query: 'fuente 750W 80 plus gold' },
      { cat: 'Caja', id: 'case-budget', name: 'Caja ATX con buen flujo de aire', eur: 60, note: 'Estimado.', query: 'caja ATX airflow' },
    ],
    runs: [
      { model: 'gpt-oss-20b · MXFP4 (medido)', tps: '82–92 tok/s' },
      { model: 'Qwen3 14B · Q4_K_M (medido)', tps: '~41 tok/s' },
      { model: 'Qwen3.5 9B · Q4_K_M (estimado)', tps: '~55–65 tok/s' },
      { model: 'Gemma 4 26B-A4B · IQ4_XS (justo, estimado)', tps: '~50–70 tok/s' },
      { model: 'Qwen3.6 35B-A3B · Q4 + offload MoE (estimado)', tps: '~20–35 tok/s' },
    ],
    caveats: 'Con 16 GB, un modelo de 24B cabe en Q4 sólo con contexto corto. Si encuentras una RTX 3090 usada a ~1.100 €, por unos 400 € más tendrás 24 GB y el doble de ancho de banda: es mejor compra.',
    alt: { id: 'sys-evo-x2-64', name: 'GMKtec EVO-X2 64 GB (Strix Halo)', eur: 2030, why: 'Sale bastante por encima del presupuesto, pero da ~48 GB para la GPU con un consumo de unos 140 W. Es más lento por cada GB que una GPU dedicada, pero mueve MoE medianos.' },
    sources: ['https://gpuprix.com/spain/gpus/geforce-rtx-5060-ti-16gb', 'https://criteriotech.es/herramientas/precio-ram-ssd/', 'https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-5060-ti-16gb/'],
  },
  {
    tier: 'mid',
    title: 'Mid · 24 GB VRAM',
    summary: 'Una RTX 3090 de segunda mano sobre AM5 nueva es lo que más rinde por euro en IA local. La placa permite añadir una segunda 3090 más adelante.',
    mem: { vram: 24, ram: 32, bw: 936 },
    parts: [
      { cat: 'GPU', id: 'gpu-rtx-3090', name: 'RTX 3090 24 GB', eur: 1300, used: true, note: 'Pruébala en mano antes de pagar.' },
      { cat: 'CPU', id: 'cpu-r5-7600', name: 'Ryzen 5 7600', eur: 170 },
      { cat: 'Placa', id: 'mb-proart-b850', name: 'ASUS ProArt B850-Creator (x8/x8)', eur: 295 },
      { cat: 'RAM', id: 'ram-ddr5-32', name: 'DDR5 32 GB 6000', eur: 520 },
      { cat: 'SSD', id: 'ssd-2tb', name: 'NVMe 2 TB', eur: 255 },
      { cat: 'Fuente', id: 'psu-1000', name: 'Fuente 1000 W 80+ Gold', eur: 90, note: 'Ya preparada para una segunda GPU limitada en potencia.' },
      { cat: 'Caja', id: 'case-mid', name: 'Caja ATX amplia', eur: 90, note: 'Estimado.', query: 'caja ATX full tower airflow' },
    ],
    runs: [
      { model: 'Qwen3 30B-A3B · Q4_K_M (medido, 4K ctx)', tps: '~154 tok/s' },
      { model: 'gpt-oss-20b · MXFP4 (medido, 4K ctx)', tps: '~148 tok/s' },
      { model: 'Qwen3.8 27B / Gemma 4 31B · Q4_K_M (estimado)', tps: '~30–38 tok/s' },
      { model: 'Qwen3.6 35B-A3B · Q4_K_M (estimado)', tps: '~110–140 tok/s' },
      { model: 'gpt-oss-120b · offload MoE, 64 GB RAM (estimado)', tps: '~15–25 tok/s' },
    ],
    caveats: 'Para gpt-oss-120b con offload necesitas 64 GB de RAM: 32 GB no bastan.',
    alt: { id: 'sys-evo-x2-128', name: 'GMKtec EVO-X2 128 GB (Strix Halo)', eur: 3350, why: 'Unos 650 € más, pero con ~110 GB para la GPU. Mueve gpt-oss-120b a ~53 tok/s (medido) en un equipo silencioso de ~140 W. A cambio, es unas 3–4 veces más lento que la 3090 con modelos densos de 32B.' },
    sources: ['https://gpudojo.com/rtx-3090', 'https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3090/', 'https://github.com/visorcraft/strix-halo-llm-perf'],
  },
  {
    tier: 'high',
    title: 'High · 48 GB VRAM',
    summary: 'Dos RTX 3090 de segunda mano dan 48 GB de VRAM por menos dinero que una sola 5090 nueva. Con eso mueves modelos densos de 70B en Q4 y MoE grandes con offload.',
    mem: { vram: 48, ram: 64, bw: 936 },
    parts: [
      { cat: 'GPU', id: 'gpu-rtx-3090', name: '2× RTX 3090 24 GB', eur: 2700, used: true, note: 'Busca modelos de 2 slots o usa un riser; pon un límite de potencia de 280 W a cada una.' },
      { cat: 'CPU', id: 'cpu-r7-9700x', name: 'Ryzen 7 9700X', eur: 260 },
      { cat: 'Placa', id: 'mb-proart-b850', name: 'ASUS ProArt B850-Creator (x8/x8)', eur: 295 },
      { cat: 'RAM', id: 'ram-ddr5-64', name: 'DDR5 64 GB 6000', eur: 1500 },
      { cat: 'SSD', id: 'ssd-2tb', name: 'NVMe 2 TB', eur: 255 },
      { cat: 'Fuente', id: 'psu-1600', name: 'Fuente 1600 W Titanium', eur: 520, note: 'Con 1200 W basta si limitas las GPUs.' },
      { cat: 'Caja', id: 'case-high', name: 'Caja full tower / banco abierto', eur: 150, note: 'Estimado.', query: 'caja full tower E-ATX' },
    ],
    runs: [
      { model: 'Llama 3.3 70B · Q4_K_M (estimado; 2×7900 XTX mide 13,4)', tps: '~14–17 tok/s' },
      { model: 'Qwen3.8 27B · Q8_0 (estimado)', tps: '~20–25 tok/s' },
      { model: 'gpt-oss-120b · MXFP4, 48 GB VRAM + RAM (estimado)', tps: '~30–45 tok/s' },
      { model: 'Mistral Small 4 119B · Q3/Q4 + offload (estimado)', tps: '~15–25 tok/s' },
    ],
    caveats: 'Consume ~800 W en carga y hace ruido. Una RTX 5090 (unos 6.400 €) va el doble de rápido, pero con sólo 32 GB, y el equipo completo se iría a unos 9.000 €.',
    alt: { id: 'sys-mac-studio-m5ultra', name: 'Mac Studio M5 Ultra', eur: 6649, why: 'Con 1,2 TB/s y hasta 512 GB de memoria unificada mueve DeepSeek, Kimi o Qwen de más de 235B en Q4, en silencio y con ~200 W. El procesado del prompt es más lento que en NVIDIA. Precio base; la memoria base no está verificada.' },
    sources: ['https://gpudojo.com/rtx-3090', 'https://bottleneckpc.com/blog/best-ram-deals', 'https://github.com/1337hero/rx7900xtx-llama-bench-rocm', 'https://9to5mac.com/2026/08/25/apple-unveils-next-generation-mac-studio-with-m5-max-and-m5-ultra/'],
  },
];
