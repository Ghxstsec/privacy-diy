/* Hardware y precios. Revisado: 2026-11-28 (mercado muy volátil por la crisis de DRAM/NAND).
 * eur = precio nuevo (tiendas ES/UE), usedEur = segunda mano/reacondicionado, usd = precio EE. UU.
 * bw = ancho de banda de memoria (GB/s). Las cifras "~" son el punto medio de varias fuentes.
 * Campos del configurador: watts, socket, ramType, gpuSlots, cap (fuente), eff (eficiencia real),
 *   gpuMem (memoria utilizable por la GPU en equipos de memoria unificada), cpuOnly. */
window.DATA = window.DATA || {};
window.DATA.updated = '28 nov 2026';

const SRC = {
  wallaAM4: 'https://es.wallapop.com/electronica/procesador-amd',
  geizhals: 'https://geizhals.de',
};

window.DATA.components = [
  // ---------------- GPUs ----------------
  { id: 'gpu-rtx-3060-12', cat: 'GPU', name: 'RTX 3060 12 GB (usada)', mem: 12, bw: 360, usedEur: 240, watts: 170, spec: 'GDDR6 · 170 W', note: 'La entrada más barata a la IA local con CUDA. Mueve modelos de hasta ~14B en Q4.', sources: ['https://es.wallapop.com/item/nvidia-rtx-3060-12gb-1264201675', 'https://es.wallapop.com/item/rtx-3060-12gb-1213912982'] },
  { id: 'gpu-arc-b580', cat: 'GPU', name: 'Intel Arc B580 12 GB', mem: 12, bw: 456, eur: 390, watts: 190, eff: 0.6, spec: 'GDDR6 · SYCL/Vulkan', note: 'Nueva. En Alemania ~390 €; en España llegó a ~320 € en septiembre. Software menos maduro que CUDA.', sources: ['https://geizhals.de/asrock-arc-b580-challenger-12gb-oc-90-ga5lzz-00uanf-a3365541.html', 'https://gpupricehistory.com/es/arc-b580'] },
  { id: 'gpu-rtx-3080ti', cat: 'GPU', name: 'RTX 3080 Ti 12 GB (usada)', mem: 12, bw: 912, usedEur: 450, watts: 350, spec: 'GDDR6X · 350 W', note: 'Rapidísima, pero sólo 12 GB. Por algo más, una 3090 duplica la VRAM.', sources: ['https://es.wallapop.com/electronica/nvidia-rtx-3080-ti'] },
  { id: 'gpu-rtx-4060ti-16', cat: 'GPU', name: 'RTX 4060 Ti 16 GB (usada)', mem: 16, bw: 288, usedEur: 500, watts: 165, spec: 'GDDR6 · 165 W', note: '16 GB con poco consumo, pero un ancho de banda muy bajo (288 GB/s).', sources: ['https://es.wallapop.com/item/msi-rtx-4060-ti-16gb-gddr6-ventus-2x-1286103863'] },
  { id: 'gpu-rtx-5060ti-16', cat: 'GPU', name: 'RTX 5060 Ti 16 GB', mem: 16, bw: 448, eur: 690, usd: 760, watts: 180, spec: 'GDDR7 · 180 W', note: 'La GPU nueva más barata con 16 GB. Su ancho de banda es bajo para lo que cuesta.', sources: ['https://gpuprix.com/spain/gpus/geforce-rtx-5060-ti-16gb', 'https://www.pcgamer.com/black-friday-graphics-card-deals/'] },
  { id: 'gpu-rx-9060xt-16', cat: 'GPU', name: 'RX 9060 XT 16 GB', mem: 16, bw: 320, eur: 650, watts: 160, eff: 0.65, spec: 'GDDR6 · ROCm/Vulkan', note: 'Desde 519 € en alguna tienda, pero la mayoría de precios va de 650 a 850 €. Con 320 GB/s es lenta para LLMs.', sources: ['https://www.alternate.es/Tarjetas-gr%C3%A1ficas/RX-9060-XT'] },
  { id: 'gpu-rx-9070xt', cat: 'GPU', name: 'RX 9070 XT', mem: 16, bw: 640, eur: 1000, usd: 979, watts: 304, eff: 0.65, spec: 'GDDR6 · 304 W', note: 'Buena con Vulkan/ROCm en llama.cpp.', sources: ['https://www.pccomponentes.com/categorias/tarjetas-graficas/amd-rx-9070-xt', 'https://www.muycomputer.com/2026/11/27/black-friday-en-pccomponentes-las-mejores-ofertas-actualizadas-a-diario/'] },
  { id: 'gpu-rtx-5070ti', cat: 'GPU', name: 'RTX 5070 Ti', mem: 16, bw: 896, eur: 1450, usd: 1300, watts: 300, spec: 'GDDR7 · 300 W', note: 'Cuesta casi el triple de su PVP. Con 16 GB, por precio pierde frente a una 3090 usada.', sources: ['https://elchapuzasinformatico.com/2026/11/geforce-rtx-5070-ti-triple-de-su-precio/', 'https://gpuprix.com/spain/gpus/geforce-rtx-5070-ti'] },
  { id: 'gpu-rtx-5080', cat: 'GPU', name: 'RTX 5080', mem: 16, bw: 960, eur: 1950, usd: 2150, watts: 360, spec: 'GDDR7 · 360 W', note: 'Sólo 16 GB. No compensa para IA.', sources: ['https://gpupricehistory.com/es/rtx-5080'] },
  { id: 'gpu-rtx-3090', cat: 'GPU', name: 'RTX 3090 24 GB (usada)', mem: 24, bw: 936, usedEur: 1300, usd: 1350, watts: 350, spec: 'GDDR6X · 350 W', note: 'La reina calidad/precio para IA local. En Wallapop hay anuncios a 700–900 €, pero suelen ser antiguos: lo realista hoy son 1.100–1.450 €. Pruébala antes de pagar y revisa las temperaturas de la memoria.', sources: ['https://gpudojo.com/rtx-3090', 'https://cresvament.com/prices/graphics-cards/rtx-3090'] },
  { id: 'gpu-rx-7900xtx', cat: 'GPU', name: 'RX 7900 XTX 24 GB (usada)', mem: 24, bw: 960, usedEur: 950, usd: 1044, watts: 355, eff: 0.65, spec: 'GDDR6 · 355 W', note: '24 GB unos 350 € más baratos que una 3090. Con Vulkan va bien en llama.cpp; ROCm sigue por detrás de CUDA en otras herramientas.', sources: ['https://es.wallapop.com/item/xfx-rx-7900-xtx-24gb-tarjeta-grafica-1295769050', 'https://www.pcprice.watch/gpu-buying-guide/rx-7900-xtx-price-used-and-specs'] },
  { id: 'gpu-arc-pro-b60', cat: 'GPU', name: 'Intel Arc Pro B60 24 GB', mem: 24, bw: 456, eur: 870, usd: 900, watts: 200, eff: 0.6, spec: 'GDDR6 · SYCL/Vulkan', note: '24 GB nuevos por menos de 900 €, pero con la mitad de ancho de banda que una 3090.', sources: ['https://geizhals.de/asrock-arc-pro-b60-creator-a3701605.html'] },
  { id: 'gpu-rtx-4090', cat: 'GPU', name: 'RTX 4090 24 GB (usada)', mem: 24, bw: 1008, usedEur: 2600, usd: 3235, watts: 450, spec: 'GDDR6X · 450 W', note: 'Muy cara para tener la misma VRAM que una 3090. Sólo compensa si haces también imagen o vídeo.', sources: ['https://dealhunter.io/prices/rtx-4090'] },
  { id: 'gpu-r9700', cat: 'GPU', name: 'Radeon AI Pro R9700 32 GB', mem: 32, bw: 640, usd: 2400, watts: 300, eff: 0.65, spec: 'GDDR6 · 300 W', note: 'PVP de 1.299 $, pero se vende a ~2.400 $. Precio en euros sin verificar.', sources: ['https://pricehistory.app/p/powercolor-amd-radeon-ai-pro-r9700-32gb-BFcRhGIm'] },
  { id: 'gpu-rtx-5090', cat: 'GPU', name: 'RTX 5090 32 GB', mem: 32, bw: 1792, eur: 6400, usd: 6500, watts: 575, eff: 0.65, spec: 'GDDR7 · 575 W', note: 'La más rápida, pero cuesta unas 3 veces su PVP. Por menos dinero, dos 3090 usadas dan más VRAM.', sources: ['https://www.geeknetic.es/Noticia/39932/El-precio-medio-de-las-RTX-5090-ya-supera-los-6200-euros-en-Espana.html', 'https://gpupricehistory.com/es/rtx-5090'] },

  // ---------------- Memoria unificada / equipos completos ----------------
  { id: 'sys-evo-x2-64', cat: 'Mini PC / unificada', name: 'GMKtec EVO-X2 · AI Max+ 395 · 64 GB', mem: 64, gpuMem: 48, bw: 256, eur: 2030, watts: 140, spec: 'Strix Halo · LPDDR5X-8000', note: 'Unos 48 GB utilizables por la GPU.', sources: ['https://de.gmktec.com/en/products/gmktec-evo-x2-amd-ryzen%E2%84%A2-ai-max-395-mini-pc-1'] },
  { id: 'sys-evo-x2-128', cat: 'Mini PC / unificada', name: 'GMKtec EVO-X2 · AI Max+ 395 · 128 GB', mem: 128, gpuMem: 110, bw: 256, eur: 3350, usd: 3300, watts: 140, spec: 'Strix Halo · ~96–110 GB para la GPU', note: 'Ideal para MoE grandes (gpt-oss-120b, Qwen3 235B en Q3). Consume ~140 W. Lento con modelos densos grandes.', sources: ['https://de.gmktec.com/en/products/gmktec-evo-x2-amd-ryzen%E2%84%A2-ai-max-395-mini-pc-1', 'https://www.galaxus.at/en/s1/product/gmktec-evo-x2-2000-gb-128-gb-amd-ryzen-ai-max-395-pc-61575547'] },
  { id: 'sys-bosgame-m5', cat: 'Mini PC / unificada', name: 'Bosgame M5 · AI Max+ 395 · 128 GB / 2 TB', mem: 128, gpuMem: 110, bw: 256, eur: 3399, usd: 3099, watts: 140, spec: 'Strix Halo', note: 'Mismo chip que el EVO-X2. Precio de Amazon.es a 27 de octubre de 2026.', sources: ['https://www.javadex.es/blog/bosgame-m5-128gb-2tb-mini-pc-ia-local-2026', 'https://www.bosgame.com/products/bosgame-m5-ai-mini-desktop-ryzen-ai-max-395-96gb-128gb-2tb'] },
  { id: 'sys-framework-desktop', cat: 'Mini PC / unificada', name: 'Framework Desktop · AI Max+ 395 · 128 GB', mem: 128, gpuMem: 110, bw: 256, eur: 3379, usd: 3449, watts: 140, spec: 'Strix Halo · DIY, sin SSD', note: 'Precio UE tras la subida de mayo de 2026 (sin verificar ahora) y sin stock en noviembre. Es reparable y la placa es Mini-ITX estándar.', sources: ['https://voltgridnews.com/story/framework-desktop-review-128gb-ryzen-ai-max-395-at-45-tok-s-3-449', 'https://llmrequirements.com/news/2026-05-16-framework-strix-halo-eu-uk-bump'] },
  { id: 'sys-dgx-spark', cat: 'Mini PC / unificada', name: 'NVIDIA DGX Spark (GB10) 128 GB', mem: 128, gpuMem: 115, bw: 273, eur: 7000, usd: 6950, watts: 240, spec: 'Grace Blackwell · CUDA', note: 'Salió a 3.999 $ y su precio de lista ya es 6.950 $. Casi el mismo ancho de banda que Strix Halo por el doble de precio: sólo compensa si necesitas CUDA o FP4.', sources: ['https://physicalailab.io/en/nvidia-dgx-spark-price-specs-buy/', 'https://www.tomshardware.com/pc-components/gpus/nvidia-dgx-spark-review'] },
  { id: 'sys-mac-mini-m5pro-64', cat: 'Mac', name: 'Mac mini M5 Pro · 64 GB / 1 TB', mem: 64, gpuMem: 48, bw: 307, eur: 3299, eff: 0.7, watts: 80, spec: '307 GB/s', note: 'Precio de oferta en un distribuidor (K-tuin); en otras tiendas, ~3.660 €. Precio oficial de Apple en España sin verificar.', sources: ['https://www.k-tuin.com/comprar-un-mac/nuevo-mac-mini', 'https://www.shopdutyfree.es/comprar-mac-mini-m5-pro-64gb-1tb'] },
  { id: 'sys-mac-studio-m5max-128', cat: 'Mac', name: 'Mac Studio M5 Max · 128 GB / 1 TB', mem: 128, gpuMem: 100, bw: 614, eur: 6189, eff: 0.7, watts: 150, spec: '614 GB/s', note: 'El modelo base (36 GB) cuesta 3.029 €; pasar a 128 GB suma unos 2.200 €. Precio de LDLC Francia; el oficial en España, sin verificar.', sources: ['https://www.ldlc.pro/fiche/PB00761422.html', 'https://www.applesfera.com/sobremesa/apple-mac-studio-m5-max-m5-ultra-caracteristicas-precio-ficha-tecnica'] },
  { id: 'sys-mac-studio-m5ultra-96', cat: 'Mac', name: 'Mac Studio M5 Ultra · 96 GB / 1 TB', mem: 96, gpuMem: 72, bw: 1200, eur: 6649, usd: 5499, eff: 0.6, watts: 250, spec: '1,2 TB/s · CPU 30 / GPU 64 núcleos', note: 'Configuración base. Mucho ancho de banda, pero 96 GB se quedan cortos para el precio.', sources: ['https://hipertextual.com/apple/nuevos-mac-studio-m5-ultra-y-m5-max-caracteristicas-y-precios/', 'https://support.apple.com/128107'] },
  { id: 'sys-mac-studio-m5ultra-256', cat: 'Mac', name: 'Mac Studio M5 Ultra · 256 GB / 1 TB', mem: 256, gpuMem: 200, bw: 1200, eur: 12479, eff: 0.6, watts: 250, spec: '1,2 TB/s · CPU 36 / GPU 80 núcleos', note: 'Precio calculado (8.079 € de la versión de 36 núcleos + 4.400 € de memoria), sin verificar en el configurador de Apple.', sources: ['https://www.teknofilo.com/dos-mac-studio-m5-ultra-256-gb-mas-baratos-uno-512-gb/', 'https://www.elnacional.cat/es/tecnologia/desorbitado-precio-mac-studio-mas-20000-euros-en-su-configuracion-mas-avanzada_1686487_102.html'] },
  { id: 'sys-mac-studio-m5ultra-512', cat: 'Mac', name: 'Mac Studio M5 Ultra · 512 GB / 1 TB', mem: 512, gpuMem: 470, bw: 1200, eur: 25129, usd: 22299, eff: 0.6, watts: 270, spec: '1,2 TB/s', note: 'Lo único "de escritorio" que mueve modelos de 400B o más en Q4. Precio del configurador de Apple España.', sources: ['https://www.teknofilo.com/dos-mac-studio-m5-ultra-256-gb-mas-baratos-uno-512-gb/', 'https://www.techrepublic.com/article/news-apple-mac-studio-512gb-ram-price-specs/'] },
  { id: 'sys-mac-studio-m4max-used', cat: 'Mac', name: 'Mac Studio M4 Max 128 GB (usado)', mem: 128, gpuMem: 100, bw: 546, usd: 2329, eff: 0.7, watts: 150, spec: '546 GB/s', note: 'Descatalogado. Reacondicionado desde 2.329 $; de segunda mano se ha vendido entre 1.800 y 2.170 $ según la memoria.', sources: ['https://www.refurb.me/blog/mac-studio'] },

  // ---------------- Mini PCs homelab ----------------
  { id: 'sys-lenovo-m720q', cat: 'Mini PC homelab', name: 'Lenovo ThinkCentre M720q/M920q (usado)', mem: 16, gpuMem: 12, bw: 42, usedEur: 180, eff: 0.6, cpuOnly: true, watts: 35, spec: 'i5 8.ª/9.ª gen · 8–16 GB · ~10 W en reposo', note: 'El clásico del homelab barato: silencioso, con NVMe y una ranura PCIe (M920q).', sources: ['https://es.wallapop.com/item/mini-pc-lenovo-thinkcentre-m720q-1326990920', 'https://es.wallapop.com/item/mini-pc-lenovo-thinkcentre-m920q-1315426271'] },
  { id: 'sys-beelink-eq14', cat: 'Mini PC homelab', name: 'Beelink EQ14 · N150 · 16 GB / 500 GB', mem: 16, gpuMem: 12, bw: 38, eur: 409, eff: 0.6, cpuOnly: true, watts: 15, spec: 'Intel N150 · 6 W TDP', note: 'Nuevo y con garantía. Gasta menos de 10 € de luz al año.', sources: ['https://eu.bee-link.com/products/beelink-eq14-n150', 'https://cloudzat.com/es/mini-pc-n150/'] },
  { id: 'sys-rpi5-8', cat: 'Mini PC homelab', name: 'Raspberry Pi 5 · 8 GB', mem: 8, gpuMem: 5, bw: 17, eur: 220, eff: 0.6, cpuOnly: true, watts: 8, spec: 'ARM · 3–8 W', note: 'Ha subido mucho: por precio, un mini PC N150 o un Tiny usado sale mejor.', sources: ['https://www.globerada.com/precios/raspberry-pi-5-8gb.html'] },

  // ---------------- CPU ----------------
  { id: 'cpu-r5-5600-used', cat: 'CPU', name: 'Ryzen 5 5600 (usado)', socket: 'AM4', watts: 76, usedEur: 100, eur: 125, spec: 'AM4 · 6C/12T', note: 'De segunda mano, 80–125 €; nuevo, ~120–130 €.', sources: [SRC.wallaAM4, 'https://geizhals.de/amd-ryzen-5-5600-100-100000927box-a2709114.html'] },
  { id: 'cpu-r5-7600', cat: 'CPU', name: 'Ryzen 5 7600', socket: 'AM5', watts: 90, eur: 170, usd: 170, spec: 'AM5 · 6C/12T', note: 'Suficiente si el modelo va entero en la GPU.', sources: ['https://pccomtracker.com/producto/amd-ryzen-5-7600-3851-ghz-box-1296'] },
  { id: 'cpu-r7-9700x', cat: 'CPU', name: 'Ryzen 7 9700X', socket: 'AM5', watts: 90, eur: 260, spec: 'AM5 · 8C/16T · AVX-512', note: 'Mejor si vas a hacer offload de parte del modelo a la CPU.', sources: ['https://www.cowcotland.com/news/102856/prix-des-processeurs-amd-nous-sort-un-+142-euros-intel-repond-avec-du-30-euros.html'] },
  { id: 'cpu-epyc-7302-used', cat: 'CPU', name: 'AMD EPYC 7302 (usado)', socket: 'SP3', watts: 155, usedEur: 170, spec: 'SP3 · 16C · 8 canales DDR4 · 128 líneas PCIe', note: 'Unos 140–200 € en eBay.de. Lo que importa son sus 128 líneas PCIe para 4 GPUs.', sources: ['https://serverdeals.at/en/model/amd-epyc-7302'] },

  // ---------------- Placas base ----------------
  { id: 'mb-b550-used', cat: 'Placa base', name: 'Placa B550 (usada)', socket: 'AM4', ramType: 'DDR4', gpuSlots: 2, usedEur: 85, spec: 'AM4 · PCIe 4.0 x16 + x4', note: 'La segunda ranura va a x4 por el chipset: sirve para una segunda GPU, pero más lenta.', sources: ['https://es.wallapop.com/item/placa-base-msi-mag-b550-tomahawk-1301025597', 'https://es.wallapop.com/item/placa-base-msi-mpg-b550-gaming-plus-am4-ddr4-1325574195'] },
  { id: 'mb-b650m', cat: 'Placa base', name: 'ASRock B650M-HDV/M.2', socket: 'AM5', ramType: 'DDR5', gpuSlots: 1, eur: 90, spec: 'AM5 · micro-ATX', note: 'La AM5 más barata. Sólo una GPU.', sources: ['https://geizhals.de/asrock-b650m-hdv-m-2-90-mxbla0-a0uayz-a2914109.html'] },
  { id: 'mb-proart-b850', cat: 'Placa base', name: 'ASUS ProArt B850-Creator WiFi Neo', socket: 'AM5', ramType: 'DDR5', gpuSlots: 2, eur: 295, usd: 300, spec: 'AM5 · PCIe 5.0 x8/x8', note: 'Reparte las líneas PCIe en x8/x8 para dos GPUs.', sources: ['https://www.pccomponentes.com/placa-base-asus-proart-b850-creator-wifi-neo-b850-am5-ddr5-atx-wifi-7-pcie-5-0-raid'] },
  { id: 'mb-h12ssl', cat: 'Placa base', name: 'Supermicro H12SSL-i', socket: 'SP3', ramType: 'DDR4 ECC RDIMM', gpuSlots: 5, eur: 780, spec: 'SP3 · 5× PCIe 4.0 x16', note: 'Nueva (versión bulk). En eBay hay combos usados de EPYC 7302 + H12SSL por ~1.025 $.', sources: ['https://geizhals.eu/supermicro-h12ssl-i-bulk-mbd-h12ssl-i-b-a2426251.html', 'https://www.ebay.com/itm/127462871938'] },

  // ---------------- RAM ----------------
  { id: 'ram-ddr4-32-used', cat: 'RAM', name: 'DDR4 32 GB (2×16) 3200 (usada)', ramType: 'DDR4', mem: 32, bw: 51, usedEur: 170, eur: 300, spec: 'Dual channel ~51 GB/s', note: 'Nueva ronda los 300 €; de segunda mano, 150–190 €.', sources: ['https://www.wallapop.com/item/32gb-ddr4-dual-channel-kingston-3200-2x16gb-ram-1208320384', 'https://geizhals.de/kingston-fury-beast-dimm-kit-32gb-kf432c16bbk2-32-a2564435.html'] },
  { id: 'ram-ddr5-32', cat: 'RAM', name: 'DDR5 32 GB (2×16) 6000', ramType: 'DDR5', mem: 32, bw: 96, eur: 520, usd: 438, spec: 'Dual channel ~80–96 GB/s', note: 'Crisis de DRAM: cuesta unas 5 veces lo de 2025. Si puedes, espera o compra de segunda mano.', sources: ['https://elchapuzasinformatico.com/2026/10/precio-memoria-ram-32-gb-octubre-2026/', 'https://www.digitalcitizen.life/ddr5-ram-prices-surge-to-499-for-32gb-as-global-memory-shortage-pushes-ddr4-costs-higher-2/'] },
  { id: 'ram-ddr5-64', cat: 'RAM', name: 'DDR5 64 GB (2×32) 6000', ramType: 'DDR5', mem: 64, bw: 96, eur: 1500, usd: 949, spec: 'Dual channel', note: 'En España cuesta mucho más que en EE. UU.', sources: ['https://www.pccomponentes.com/memoria-ram-kingston-fury-beast-ddr5-6000mhz-64gb-2x32gb-cl30-amd-expo', 'https://bottleneckpc.com/blog/best-ram-deals'] },
  { id: 'ram-rdimm-128', cat: 'RAM', name: 'DDR4 ECC RDIMM 128 GB (4×32) (usada)', ramType: 'DDR4 ECC RDIMM', mem: 128, bw: 102, usd: 716, spec: '4 canales ~102 GB/s (8 canales: 204 GB/s)', note: 'Calculado a partir de la mediana de 179 $ por módulo de 32 GB usado. Con 8 módulos duplicas el ancho de banda para el offload a CPU.', sources: ['https://cresvament.com/deals/memory/ddr4-32gb-ecc-rdimm'] },

  // ---------------- Almacenamiento ----------------
  { id: 'ssd-1tb', cat: 'Almacenamiento', name: 'NVMe 1 TB (Kingston NV3)', eur: 145, spec: 'PCIe 4.0', note: 'La versión bulk sale por ~95–100 €.', sources: ['https://geizhals.de/kingston-nv3-nvme-pcie-4-0-ssd-1tb-snv3s-1000g-a3248579.html'] },
  { id: 'ssd-2tb', cat: 'Almacenamiento', name: 'NVMe 2 TB (WD SN5100 / Kioxia G3)', eur: 255, usd: 260, spec: 'PCIe 4.0', note: 'Los modelos ocupan mucho: cuenta con 20–130 GB por modelo.', sources: ['https://www.xataka.com/seleccion/este-wd-2-tb-pocos-ssd-nvme-que-compraria-justo-antes-black-friday-2026'] },
  { id: 'ssd-4tb', cat: 'Almacenamiento', name: 'Samsung 990 Pro 4 TB', eur: 819, usd: 470, spec: 'PCIe 4.0', note: 'En España, casi el doble que en EE. UU.', sources: ['https://cloudzat.com/es/black-friday/ofertas-ssd-nvme-de-4-tb/'] },
  { id: 'hdd-8tb', cat: 'Disco duro', name: 'HDD 8 TB NAS (IronWolf / Red Plus)', eur: 318, spec: 'CMR · 5–8 W', note: 'La crisis de memoria también ha disparado los discos duros.', sources: ['https://geizhals.eu/seagate-ironwolf-nas-hdd-8tb-st8000vn004-a2085161.html', 'https://geizhals.de/western-digital-wd-red-plus-8tb-wd80efpx-a3068091.html'] },
  { id: 'hdd-16tb-refurb', cat: 'Disco duro', name: 'HDD 16 TB Seagate Exos (reacondicionado)', usedEur: 213, eur: 700, spec: 'Enterprise · CMR', note: 'Reacondicionado (Alternate.es, ~213 €; otras tiendas 327–380 €). Nuevo, 680–750 €. Úsalos en RAID/ZFS con copia de seguridad.', sources: ['https://www.alternate.es/Seagate/Exos-X18-16-TB-Unidad-de-disco-duro/html/product/1910678', 'https://geizhals.de/seagate-exos-x-x18-16tb-st16000nm000j-a2380605.html'] },

  // ---------------- Fuentes ----------------
  { id: 'psu-750', cat: 'Fuente', name: 'Fuente 750 W 80+ Gold (MSI MAG A750GL)', cap: 750, eur: 95, spec: 'ATX 3.0', note: '', sources: ['https://geizhals.de/msi-mag-a750gl-pcie5-750w-atx-3-0-306-7zp8b11-ce0-a2979498.html'] },
  { id: 'psu-850', cat: 'Fuente', name: 'Fuente 850 W 80+ Gold (Corsair RM850e)', cap: 850, eur: 111, spec: 'ATX 3.1', note: '', sources: ['https://geizhals.de/corsair-rme-series-2025-rm850e-850w-atx-3-1-cp-9020296-eu-a3385902.html'] },
  { id: 'psu-1000', cat: 'Fuente', name: 'Fuente 1000 W 80+ Gold (Enermax Revolution III)', cap: 1000, eur: 90, usd: 90, spec: 'ATX', note: 'Oferta de Black Friday. Fuera de ofertas, una Corsair RMe 1000 cuesta ~175 €.', sources: ['https://www.chollonario.com/ofertas/fuente-de-alimentacion-enermax-revolution-iii-1000w-80-gold-por-89-90-2132'] },
  { id: 'psu-1200', cat: 'Fuente', name: 'Fuente 1200 W (be quiet! Pure Power 12 M)', cap: 1200, eur: 119, spec: 'ATX 3.0', note: '', sources: ['https://geizhals.de/be-quiet-pure-power-12-m-1200w-atx-3-0-bn346-a2952821.html'] },
  { id: 'psu-1500', cat: 'Fuente', name: 'Fuente 1500 W Platinum (Corsair HX1500i)', cap: 1500, eur: 245, spec: 'ATX 3.1 · para 2 GPUs de 350 W', note: '', sources: ['https://geizhals.de/corsair-hxi-series-2025-hx1500i-1500w-atx-3-1-cp-9020309-eu-a3473506.html'] },
  { id: 'psu-dual-2700', cat: 'Fuente', name: '2 fuentes (1500 W + 1200 W) + adaptador de sincronización', cap: 2700, eur: 382, spec: 'Para 4 GPUs', note: 'HX1500i + Pure Power 12 M 1200 W + adaptador Kolink (~18 €). Repártelas en dos enchufes de circuitos distintos si puedes.', sources: ['https://geizhals.de/corsair-hxi-series-2025-hx1500i-1500w-atx-3-1-cp-9020309-eu-a3473506.html', 'https://aio.lv/en/product--kolink-kl-ac-2psu--4598350.md'] },

  // ---------------- Cajas y accesorios ----------------
  { id: 'case-budget', cat: 'Caja', name: 'Montech X3 Mesh', eur: 47, spec: 'ATX', note: '', sources: ['https://geizhals.de/montech-x3-mesh-a2601934.html'] },
  { id: 'case-mid', cat: 'Caja', name: 'Phanteks XT Pro Ultra', eur: 70, spec: 'ATX · airflow', note: '', sources: ['https://geizhals.de/phanteks-xt-pro-ultra-satin-black-ph-xt523p1-dbk01-a3147261.html'] },
  { id: 'case-full', cat: 'Caja', name: 'Phanteks Enthoo Pro 2', eur: 160, spec: 'Full tower · 2 GPUs grandes', note: '', sources: ['https://geizhals.de/phanteks-enthoo-pro-2-tempered-glass-ph-es620ptg-dbk01-a2338920.html'] },
  { id: 'case-nas', cat: 'Caja', name: 'Jonsbo N4 (NAS)', eur: 127, spec: 'micro-ATX · 4 bahías de 3,5"', note: 'El N3 (8 bahías, Mini-ITX) cuesta ~170 €.', sources: ['https://www.galaxus.at/en/s1/producttype/pc-case-77/brand/jonsbo-72854/compare/n2-vs-n3-vs-n4-vs-n5-21522'] },
  { id: 'case-frame', cat: 'Caja', name: 'Bastidor abierto para 6–8 GPUs', eur: 57, spec: 'Estilo minería', note: 'Mucho mejor ventilado que cualquier caja para 4 GPUs.', sources: ['https://www.amazon.es/Mining-Rig-Ordenador-Accesorios-Herramientas/dp/B09BB8RYL8'] },
  { id: 'acc-riser', cat: 'Accesorio', name: 'Riser PCIe 4.0 x16 (40–60 cm)', usd: 70, spec: 'PCIe 4.0', note: 'Compra risers certificados para PCIe 4.0: los baratos provocan errores.', sources: ['https://www.newegg.com/p/pl?d=lian-li+pcie+4.0+riser+cable'] },
];

/* Perfiles usados por la calculadora.
 * fastGB/fastBW = memoria donde va el modelo (VRAM o unificada utilizable por la GPU).
 * slowGB/slowBW = RAM del sistema para offload. eff = eficiencia real frente a la teórica. */
window.DATA.hwProfiles = [
  { id: 'cpu-ddr5', name: 'Sólo CPU · 64 GB DDR5', fastGB: 58, fastBW: 85, eff: 0.6, unified: true, cpu: true },
  { id: 'n150', name: 'Mini PC N150 · 16 GB (homelab)', fastGB: 12, fastBW: 38, eff: 0.6, unified: true, cpu: true },
  { id: 'e-3060', name: 'RTX 3060 12 GB + 32 GB DDR4', fastGB: 12, fastBW: 360, slowGB: 32, slowBW: 51, eff: 0.7 },
  { id: 'neo-x1-pro', name: 'GMKtec NEO-X1 Pro · RTX 5070 12 GB + 64 GB DDR5', fastGB: 12, fastBW: 672, slowGB: 64, slowBW: 85, eff: 0.7 },
  { id: 'b-5060ti', name: 'RTX 5060 Ti 16 GB + 32 GB DDR4', fastGB: 16, fastBW: 448, slowGB: 32, slowBW: 51, eff: 0.7 },
  { id: 'rx9070xt', name: 'RX 9070 XT 16 GB + 32 GB', fastGB: 16, fastBW: 640, slowGB: 32, slowBW: 85, eff: 0.65 },
  { id: 'm-3090', name: 'RTX 3090 24 GB + 32 GB DDR5', fastGB: 24, fastBW: 936, slowGB: 32, slowBW: 85, eff: 0.7 },
  { id: 'm-7900xtx', name: 'RX 7900 XTX 24 GB + 32 GB DDR5', fastGB: 24, fastBW: 960, slowGB: 32, slowBW: 85, eff: 0.65 },
  { id: 'rtx5090', name: 'RTX 5090 32 GB + 64 GB', fastGB: 32, fastBW: 1792, slowGB: 64, slowBW: 85, eff: 0.65 },
  { id: 'h-2x3090', name: '2× RTX 3090 48 GB + 64 GB DDR5', fastGB: 48, fastBW: 936, slowGB: 64, slowBW: 85, eff: 0.65 },
  { id: 'w-4x3090', name: '4× RTX 3090 96 GB + 128 GB (EPYC)', fastGB: 96, fastBW: 936, slowGB: 128, slowBW: 102, eff: 0.6 },
  { id: 'strix-64', name: 'GMKtec EVO-X2 · Strix Halo · 64 GB unificada', fastGB: 48, fastBW: 256, eff: 0.75, unified: true },
  { id: 'strix-128', name: 'GMKtec EVO-X2 · Strix Halo · 128 GB unificada', fastGB: 110, fastBW: 256, eff: 0.75, unified: true },
  { id: 'spark', name: 'DGX Spark · 128 GB unificada', fastGB: 115, fastBW: 273, eff: 0.75, unified: true },
  { id: 'm5pro-64', name: 'Mac mini M5 Pro · 64 GB', fastGB: 48, fastBW: 307, eff: 0.7, unified: true },
  { id: 'm5max-128', name: 'Mac Studio M5 Max · 128 GB', fastGB: 100, fastBW: 614, eff: 0.7, unified: true },
  { id: 'm5ultra-256', name: 'Mac Studio M5 Ultra · 256 GB', fastGB: 200, fastBW: 1200, eff: 0.6, unified: true },
  { id: 'm5ultra-512', name: 'Mac Studio M5 Ultra · 512 GB', fastGB: 470, fastBW: 1200, eff: 0.6, unified: true },
];

/* Builds. Las piezas con id del catálogo se pueden abrir en el configurador (cfg).
 * category: 'ia' | 'homelab'. tier: budget | mid | high | workstation. */
window.DATA.builds = [
  // ================= IA local =================
  {
    id: 'budget-3060', category: 'ia', tier: 'budget',
    title: 'Entrada · 12 GB por menos de 900 €',
    summary: 'Lo mínimo sensato para IA local en 2026: una RTX 3060 12 GB usada sobre una plataforma AM4 de segunda mano. Modelos de 7–14B a buena velocidad.',
    mem: { vram: 12, ram: 32, bw: 360 }, watts: 330,
    cfg: { gpu: 'gpu-rtx-3060-12', cpu: 'cpu-r5-5600-used', mb: 'mb-b550-used', ram: 'ram-ddr4-32-used', ssd: 'ssd-1tb', psu: 'psu-750', case: 'case-budget' },
    parts: [
      { cat: 'GPU', id: 'gpu-rtx-3060-12', name: 'RTX 3060 12 GB', eur: 240, used: true },
      { cat: 'CPU', id: 'cpu-r5-5600-used', name: 'Ryzen 5 5600', eur: 100, used: true },
      { cat: 'Placa', id: 'mb-b550-used', name: 'Placa B550', eur: 85, used: true },
      { cat: 'RAM', id: 'ram-ddr4-32-used', name: 'DDR4 32 GB 3200', eur: 170, used: true },
      { cat: 'SSD', id: 'ssd-1tb', name: 'NVMe 1 TB', eur: 145 },
      { cat: 'Fuente', id: 'psu-750', name: 'Fuente 750 W 80+ Gold', eur: 95 },
      { cat: 'Caja', id: 'case-budget', name: 'Montech X3 Mesh', eur: 47 },
    ],
    runs: [
      { model: 'Qwen3.5 9B · Q4_K_M (estimado)', tps: '~40–48 tok/s' },
      { model: 'Gemma 4 12B · Q4_K_M (estimado)', tps: '~30–35 tok/s' },
      { model: 'Qwen3 14B · Q4_K_M, justo (estimado)', tps: '~25–28 tok/s' },
      { model: 'gpt-oss-20b · MXFP4 con offload parcial (estimado)', tps: '~20–35 tok/s' },
    ],
    caveats: 'Con 12 GB, los modelos de 20B o más necesitan offload a RAM. Es una build para aprender y para modelos pequeños, no para 30B.',
    sources: ['https://es.wallapop.com/item/nvidia-rtx-3060-12gb-1264201675', 'https://es.wallapop.com/electronica/procesador-amd', 'https://geizhals.de/kingston-nv3-nvme-pcie-4-0-ssd-1tb-snv3s-1000g-a3248579.html'],
  },
  {
    id: 'budget-5060ti', category: 'ia', tier: 'budget',
    title: 'Budget · 16 GB VRAM',
    summary: 'Una GPU nueva de 16 GB, con garantía, sobre la misma plataforma AM4 usada. gpt-oss-20b y Gemma 4 26B-A4B entran enteros en la VRAM.',
    mem: { vram: 16, ram: 32, bw: 448 }, watts: 340,
    cfg: { gpu: 'gpu-rtx-5060ti-16', cpu: 'cpu-r5-5600-used', mb: 'mb-b550-used', ram: 'ram-ddr4-32-used', ssd: 'ssd-1tb', psu: 'psu-750', case: 'case-budget' },
    parts: [
      { cat: 'GPU', id: 'gpu-rtx-5060ti-16', name: 'RTX 5060 Ti 16 GB', eur: 690 },
      { cat: 'CPU', id: 'cpu-r5-5600-used', name: 'Ryzen 5 5600', eur: 100, used: true },
      { cat: 'Placa', id: 'mb-b550-used', name: 'Placa B550', eur: 85, used: true },
      { cat: 'RAM', id: 'ram-ddr4-32-used', name: 'DDR4 32 GB 3200', eur: 170, used: true },
      { cat: 'SSD', id: 'ssd-1tb', name: 'NVMe 1 TB', eur: 145 },
      { cat: 'Fuente', id: 'psu-750', name: 'Fuente 750 W 80+ Gold', eur: 95 },
      { cat: 'Caja', id: 'case-budget', name: 'Montech X3 Mesh', eur: 47 },
    ],
    runs: [
      { model: 'gpt-oss-20b · MXFP4 (medido)', tps: '82–92 tok/s' },
      { model: 'Qwen3 14B · Q4_K_M (medido)', tps: '~41 tok/s' },
      { model: 'Gemma 4 26B-A4B · IQ4_XS, justo (estimado)', tps: '~50–70 tok/s' },
      { model: 'Qwen3.6 35B-A3B · Q4 + offload MoE (estimado)', tps: '~20–35 tok/s' },
    ],
    caveats: 'Con 16 GB, un modelo de 24B cabe en Q4 sólo con contexto corto. Por unos 600 € más, la build Mid sobre AM4 usado te da 24 GB y el doble de ancho de banda.',
    alt: { id: 'sys-evo-x2-64', name: 'GMKtec EVO-X2 64 GB (Strix Halo)', eur: 2030, why: 'Sale bastante por encima del presupuesto, pero da ~48 GB para la GPU con un consumo de unos 140 W. Más lento por GB que una GPU dedicada, pero mueve MoE medianos.' },
    sources: ['https://gpuprix.com/spain/gpus/geforce-rtx-5060-ti-16gb', 'https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-5060-ti-16gb/'],
  },
  {
    id: 'mid-3090-am4', category: 'ia', tier: 'mid',
    title: 'Mid · 24 GB sobre AM4 usado',
    summary: 'La forma más barata de tener 24 GB de VRAM: una RTX 3090 usada sobre una plataforma AM4 de segunda mano. Si el modelo cabe en la GPU, la CPU y la RAM antiguas dan igual.',
    mem: { vram: 24, ram: 32, bw: 936 }, watts: 490,
    cfg: { gpu: 'gpu-rtx-3090', cpu: 'cpu-r5-5600-used', mb: 'mb-b550-used', ram: 'ram-ddr4-32-used', ssd: 'ssd-1tb', psu: 'psu-1000', case: 'case-mid' },
    parts: [
      { cat: 'GPU', id: 'gpu-rtx-3090', name: 'RTX 3090 24 GB', eur: 1300, used: true, note: 'Pruébala en mano antes de pagar.' },
      { cat: 'CPU', id: 'cpu-r5-5600-used', name: 'Ryzen 5 5600', eur: 100, used: true },
      { cat: 'Placa', id: 'mb-b550-used', name: 'Placa B550', eur: 85, used: true },
      { cat: 'RAM', id: 'ram-ddr4-32-used', name: 'DDR4 32 GB 3200', eur: 170, used: true },
      { cat: 'SSD', id: 'ssd-1tb', name: 'NVMe 1 TB', eur: 145 },
      { cat: 'Fuente', id: 'psu-1000', name: 'Fuente 1000 W 80+ Gold', eur: 90 },
      { cat: 'Caja', id: 'case-mid', name: 'Phanteks XT Pro Ultra', eur: 70 },
    ],
    runs: [
      { model: 'Qwen3 30B-A3B · Q4_K_M (medido, 4K ctx)', tps: '~154 tok/s' },
      { model: 'gpt-oss-20b · MXFP4 (medido, 4K ctx)', tps: '~148 tok/s' },
      { model: 'Qwen3.8 27B / Gemma 4 31B · Q4_K_M (estimado)', tps: '~30–38 tok/s' },
    ],
    caveats: 'Con DDR4 a 51 GB/s, el offload a RAM es lento: aquí manda que el modelo quepa en los 24 GB.',
    sources: ['https://gpudojo.com/rtx-3090', 'https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3090/'],
  },
  {
    id: 'mid-7900xtx', category: 'ia', tier: 'mid',
    title: 'Mid AMD · RX 7900 XTX',
    summary: '24 GB y casi el mismo ancho de banda que una 3090 por unos 350 € menos. Con llama.cpp y Vulkan rinde muy bien; con otras herramientas (vLLM, ComfyUI) ROCm da más guerra que CUDA.',
    mem: { vram: 24, ram: 32, bw: 960 }, watts: 505,
    cfg: { gpu: 'gpu-rx-7900xtx', cpu: 'cpu-r5-7600', mb: 'mb-proart-b850', ram: 'ram-ddr5-32', ssd: 'ssd-2tb', psu: 'psu-1000', case: 'case-mid' },
    parts: [
      { cat: 'GPU', id: 'gpu-rx-7900xtx', name: 'RX 7900 XTX 24 GB', eur: 950, used: true },
      { cat: 'CPU', id: 'cpu-r5-7600', name: 'Ryzen 5 7600', eur: 170 },
      { cat: 'Placa', id: 'mb-proart-b850', name: 'ASUS ProArt B850-Creator (x8/x8)', eur: 295 },
      { cat: 'RAM', id: 'ram-ddr5-32', name: 'DDR5 32 GB 6000', eur: 520 },
      { cat: 'SSD', id: 'ssd-2tb', name: 'NVMe 2 TB', eur: 255 },
      { cat: 'Fuente', id: 'psu-1000', name: 'Fuente 1000 W 80+ Gold', eur: 90 },
      { cat: 'Caja', id: 'case-mid', name: 'Phanteks XT Pro Ultra', eur: 70 },
    ],
    runs: [
      { model: 'Llama-2 7B Q4_0, benchmark estándar (medido, Vulkan)', tps: '~191 tok/s' },
      { model: 'Qwen3.8 27B · Q4_K_M (estimado)', tps: '~30–38 tok/s' },
      { model: 'Qwen3 30B-A3B · Q4_K_M (estimado)', tps: '~100–150 tok/s' },
    ],
    caveats: 'El procesado del prompt va ~30 % por detrás de una 3090. Para imagen y vídeo (ComfyUI), mejor NVIDIA.',
    sources: ['https://github.com/ggml-org/llama.cpp/discussions/10879', 'https://es.wallapop.com/item/xfx-rx-7900-xtx-24gb-tarjeta-grafica-1295769050'],
  },
  {
    id: 'mid-3090', category: 'ia', tier: 'mid',
    title: 'Mid · 24 GB VRAM (AM5, ampliable)',
    summary: 'RTX 3090 usada sobre AM5 nueva, con una placa x8/x8 que permite añadir una segunda 3090 más adelante. El camino a 48 GB.',
    mem: { vram: 24, ram: 32, bw: 936 }, watts: 500,
    cfg: { gpu: 'gpu-rtx-3090', cpu: 'cpu-r5-7600', mb: 'mb-proart-b850', ram: 'ram-ddr5-32', ssd: 'ssd-2tb', psu: 'psu-1000', case: 'case-mid' },
    parts: [
      { cat: 'GPU', id: 'gpu-rtx-3090', name: 'RTX 3090 24 GB', eur: 1300, used: true, note: 'Pruébala en mano antes de pagar.' },
      { cat: 'CPU', id: 'cpu-r5-7600', name: 'Ryzen 5 7600', eur: 170 },
      { cat: 'Placa', id: 'mb-proart-b850', name: 'ASUS ProArt B850-Creator (x8/x8)', eur: 295 },
      { cat: 'RAM', id: 'ram-ddr5-32', name: 'DDR5 32 GB 6000', eur: 520 },
      { cat: 'SSD', id: 'ssd-2tb', name: 'NVMe 2 TB', eur: 255 },
      { cat: 'Fuente', id: 'psu-1000', name: 'Fuente 1000 W 80+ Gold', eur: 90, note: 'Ya preparada para una segunda GPU limitada en potencia.' },
      { cat: 'Caja', id: 'case-mid', name: 'Phanteks XT Pro Ultra', eur: 70 },
    ],
    runs: [
      { model: 'Qwen3 30B-A3B · Q4_K_M (medido, 4K ctx)', tps: '~154 tok/s' },
      { model: 'gpt-oss-20b · MXFP4 (medido, 4K ctx)', tps: '~148 tok/s' },
      { model: 'Qwen3.8 27B / Gemma 4 31B · Q4_K_M (estimado)', tps: '~30–38 tok/s' },
      { model: 'Qwen3.6 35B-A3B · Q4_K_M (estimado)', tps: '~110–140 tok/s' },
      { model: 'gpt-oss-120b · offload MoE, 64 GB RAM (estimado)', tps: '~15–25 tok/s' },
    ],
    caveats: 'Para gpt-oss-120b con offload necesitas 64 GB de RAM: 32 GB no bastan.',
    alt: { id: 'sys-evo-x2-128', name: 'GMKtec EVO-X2 128 GB (Strix Halo)', eur: 3350, why: 'Unos 650 € más, pero con ~110 GB para la GPU. Mueve gpt-oss-120b a ~53 tok/s (medido) en un equipo silencioso de ~140 W. A cambio, es 3–4 veces más lento que la 3090 con modelos densos de 32B.' },
    sources: ['https://gpudojo.com/rtx-3090', 'https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3090/', 'https://github.com/visorcraft/strix-halo-llm-perf'],
  },
  {
    id: 'mid-strix', category: 'ia', tier: 'mid',
    title: 'Mini PC 128 GB · Strix Halo',
    summary: 'Un mini PC silencioso con ~110 GB de memoria para la GPU. Brilla con modelos MoE grandes (gpt-oss-120b, Qwen3 235B en Q3) y sufre con modelos densos grandes.',
    mem: { unified: 128, bw: 256 }, watts: 140,
    cfg: { system: 'sys-evo-x2-128' },
    parts: [{ cat: 'Equipo', id: 'sys-evo-x2-128', name: 'GMKtec EVO-X2 · AI Max+ 395 · 128 GB', eur: 3350 }],
    runs: [
      { model: 'Qwen3 30B-A3B · Q4_K_M (medido)', tps: '~86 tok/s' },
      { model: 'gpt-oss-120b · MXFP4 (medido)', tps: '~53 tok/s' },
      { model: 'Qwen3-Coder-Next 80B · Q4_K_M (medido)', tps: '~43 tok/s' },
      { model: 'Qwen3 235B-A22B · Q3_K_M (medido)', tps: '~17 tok/s' },
      { model: 'Llama 70B · Q4_K_M, denso (medido)', tps: '~5 tok/s' },
    ],
    caveats: 'El procesado del prompt es lento (~1.000–1.700 tok/s en un 7B): los documentos largos tardan en "leerse". En Linux hay que subir el límite de memoria asignable a la GPU.',
    alt: { id: 'sys-bosgame-m5', name: 'Bosgame M5 128 GB / 2 TB', eur: 3399, why: 'Mismo chip y mismo rendimiento, con el doble de SSD. El Framework Desktop (~3.379 €) es la opción reparable, pero en noviembre está sin stock.' },
    sources: ['https://github.com/visorcraft/strix-halo-llm-perf', 'https://de.gmktec.com/en/products/gmktec-evo-x2-amd-ryzen%E2%84%A2-ai-max-395-mini-pc-1'],
  },
  {
    id: 'high-2x7900xtx', category: 'ia', tier: 'high',
    title: 'High AMD · 2× RX 7900 XTX',
    summary: '48 GB de VRAM unos 700 € más barato que con dos 3090. Llama 70B en Q4 medido a 13,4 tok/s con ROCm.',
    mem: { vram: 48, ram: 64, bw: 960 }, watts: 860,
    cfg: { gpu: 'gpu-rx-7900xtx', gpuN: 2, cpu: 'cpu-r7-9700x', mb: 'mb-proart-b850', ram: 'ram-ddr5-64', ssd: 'ssd-2tb', psu: 'psu-1500', case: 'case-full' },
    parts: [
      { cat: 'GPU', id: 'gpu-rx-7900xtx', name: '2× RX 7900 XTX 24 GB', eur: 1900, used: true },
      { cat: 'CPU', id: 'cpu-r7-9700x', name: 'Ryzen 7 9700X', eur: 260 },
      { cat: 'Placa', id: 'mb-proart-b850', name: 'ASUS ProArt B850-Creator (x8/x8)', eur: 295 },
      { cat: 'RAM', id: 'ram-ddr5-64', name: 'DDR5 64 GB 6000', eur: 1500 },
      { cat: 'SSD', id: 'ssd-2tb', name: 'NVMe 2 TB', eur: 255 },
      { cat: 'Fuente', id: 'psu-1500', name: 'Fuente 1500 W Platinum', eur: 245 },
      { cat: 'Caja', id: 'case-full', name: 'Phanteks Enthoo Pro 2', eur: 160 },
    ],
    runs: [
      { model: 'Llama 3.1 70B · Q4_K_M (medido, ROCm)', tps: '~13,4 tok/s' },
      { model: 'gpt-oss-120b · MXFP4, VRAM + RAM (estimado)', tps: '~25–40 tok/s' },
      { model: 'Qwen3.8 27B · Q8_0 (estimado)', tps: '~18–24 tok/s' },
    ],
    caveats: 'Dos tarjetas de 3 slots no caben en todas las placas: revisa la separación entre ranuras o usa un riser.',
    sources: ['https://github.com/1337hero/rx7900xtx-llama-bench-rocm', 'https://es.wallapop.com/item/xfx-rx-7900-xtx-24gb-tarjeta-grafica-1295769050'],
  },
  {
    id: 'high-2x3090', category: 'ia', tier: 'high',
    title: 'High · 48 GB VRAM (2× RTX 3090)',
    summary: 'Dos RTX 3090 usadas dan 48 GB de VRAM por menos de lo que cuesta una sola 5090. Modelos densos de 70B en Q4 y MoE grandes con offload.',
    mem: { vram: 48, ram: 64, bw: 936 }, watts: 850,
    cfg: { gpu: 'gpu-rtx-3090', gpuN: 2, cpu: 'cpu-r7-9700x', mb: 'mb-proart-b850', ram: 'ram-ddr5-64', ssd: 'ssd-2tb', psu: 'psu-1500', case: 'case-full' },
    parts: [
      { cat: 'GPU', id: 'gpu-rtx-3090', name: '2× RTX 3090 24 GB', eur: 2600, used: true, note: 'Busca modelos de 2 slots o usa un riser, y limita cada una a 280 W.' },
      { cat: 'CPU', id: 'cpu-r7-9700x', name: 'Ryzen 7 9700X', eur: 260 },
      { cat: 'Placa', id: 'mb-proart-b850', name: 'ASUS ProArt B850-Creator (x8/x8)', eur: 295 },
      { cat: 'RAM', id: 'ram-ddr5-64', name: 'DDR5 64 GB 6000', eur: 1500 },
      { cat: 'SSD', id: 'ssd-2tb', name: 'NVMe 2 TB', eur: 255 },
      { cat: 'Fuente', id: 'psu-1500', name: 'Fuente 1500 W Platinum (Corsair HX1500i)', eur: 245 },
      { cat: 'Caja', id: 'case-full', name: 'Phanteks Enthoo Pro 2', eur: 160 },
    ],
    runs: [
      { model: 'Llama 3.3 70B · Q4_K_M (estimado; 2× 7900 XTX mide 13,4)', tps: '~14–17 tok/s' },
      { model: 'Qwen3.8 27B · Q8_0 (estimado)', tps: '~20–25 tok/s' },
      { model: 'gpt-oss-120b · MXFP4, 48 GB VRAM + RAM (estimado)', tps: '~30–45 tok/s' },
      { model: 'Mistral Small 4 119B · Q3/Q4 + offload (estimado)', tps: '~15–25 tok/s' },
    ],
    caveats: 'Consume ~800 W en carga y hace ruido. Una RTX 5090 (~6.400 €) va el doble de rápido, pero con sólo 32 GB, y el equipo completo se iría a unos 9.000 €.',
    alt: { id: 'sys-mac-studio-m5max-128', name: 'Mac Studio M5 Max 128 GB', eur: 6189, why: 'Unos 900 € más: ~100 GB utilizables a 614 GB/s, en silencio y con ~150 W. Mueve gpt-oss-120b y Qwen3.5 122B mejor que dos 3090, pero los modelos densos de 70B van más lentos y el prompt se procesa más despacio.' },
    sources: ['https://gpudojo.com/rtx-3090', 'https://bottleneckpc.com/blog/best-ram-deals', 'https://github.com/1337hero/rx7900xtx-llama-bench-rocm'],
  },
  {
    id: 'high-m5max', category: 'ia', tier: 'high',
    title: 'Mac Studio M5 Max · 128 GB',
    summary: 'Silencio, ~150 W y ~100 GB de memoria a 614 GB/s. La opción "enchufar y listo" para MoE de 100–120B con MLX.',
    mem: { unified: 128, bw: 614 }, watts: 150,
    cfg: { system: 'sys-mac-studio-m5max-128' },
    parts: [{ cat: 'Equipo', id: 'sys-mac-studio-m5max-128', name: 'Mac Studio M5 Max · 128 GB / 1 TB', eur: 6189 }],
    runs: [
      { model: 'Qwen3.5 122B-A10B · 4 bits MLX (M4 Max mide 38; estimado)', tps: '~40–48 tok/s' },
      { model: 'gpt-oss-120b · MXFP4 (estimado)', tps: '~55–75 tok/s' },
      { model: 'Llama 3.3 70B · Q4 (estimado)', tps: '~9–11 tok/s' },
    ],
    caveats: 'Precio de LDLC Francia: el oficial en España no está verificado. macOS no es un sistema "sin cuentas": puedes usarlo sin Apple ID, pero desactiva la telemetría.',
    sources: ['https://www.ldlc.pro/fiche/PB00761422.html', 'https://omlx.ai/benchmarks'],
  },
  {
    id: 'ws-4x3090', category: 'ia', tier: 'workstation',
    title: 'Workstation · 96 GB VRAM (4× RTX 3090)',
    summary: 'EPYC usado con 128 líneas PCIe, 4 RTX 3090 en un bastidor abierto y 128 GB de RAM ECC. gpt-oss-120b entero en VRAM, y MoE de más de 200B con offload.',
    mem: { vram: 96, ram: 128, bw: 936 }, watts: 1650,
    cfg: { gpu: 'gpu-rtx-3090', gpuN: 4, cpu: 'cpu-epyc-7302-used', mb: 'mb-h12ssl', ram: 'ram-rdimm-128', ssd: 'ssd-2tb', psu: 'psu-dual-2700', case: 'case-frame' },
    parts: [
      { cat: 'GPU', id: 'gpu-rtx-3090', name: '4× RTX 3090 24 GB', eur: 5200, used: true, note: 'Limita cada una a 250–280 W: pierdes ~5 % de velocidad y ahorras ~300 W.' },
      { cat: 'CPU', id: 'cpu-epyc-7302-used', name: 'AMD EPYC 7302', eur: 170, used: true },
      { cat: 'Placa', id: 'mb-h12ssl', name: 'Supermicro H12SSL-i', eur: 780 },
      { cat: 'RAM', id: 'ram-rdimm-128', name: 'DDR4 ECC RDIMM 128 GB (4×32)', eur: 615, used: true, note: 'Convertido de USD.' },
      { cat: 'SSD', id: 'ssd-2tb', name: 'NVMe 2 TB', eur: 255 },
      { cat: 'Fuente', id: 'psu-dual-2700', name: '2 fuentes (1500 W + 1200 W) + adaptador', eur: 382 },
      { cat: 'Caja', id: 'case-frame', name: 'Bastidor abierto', eur: 57 },
      { cat: 'Riser', id: 'acc-riser', name: '4× riser PCIe 4.0', eur: 240, note: 'Convertido de USD.' },
    ],
    runs: [
      { model: 'gpt-oss-120b · MXFP4, todo en VRAM (estimado)', tps: '~80–110 tok/s' },
      { model: 'Qwen3.5 122B-A10B · Q4_K_M (estimado)', tps: '~40–50 tok/s' },
      { model: 'Llama 3.3 70B · Q8_0 (estimado)', tps: '~7–9 tok/s' },
      { model: 'Qwen3 235B-A22B · Q3 con offload (estimado)', tps: '~8–15 tok/s' },
    ],
    caveats: 'Consume ~1.300–1.650 W: comprueba que el enchufe y el circuito de casa lo aguantan, y cuenta con ruido y calor. Con vLLM (tensor parallel) va bastante más rápido que con llama.cpp.',
    alt: { id: 'sys-mac-studio-m5ultra-256', name: 'Mac Studio M5 Ultra 256 GB', eur: 12479, why: '~200 GB a 1,2 TB/s en silencio. Mueve Qwen3.5 397B y DeepSeek V4-Flash en Q4. Cuesta el doble, y el precio está calculado, sin verificar.' },
    sources: ['https://serverdeals.at/en/model/amd-epyc-7302', 'https://geizhals.eu/supermicro-h12ssl-i-bulk-mbd-h12ssl-i-b-a2426251.html', 'https://cresvament.com/deals/memory/ddr4-32gb-ecc-rdimm', 'https://www.amazon.es/Mining-Rig-Ordenador-Accesorios-Herramientas/dp/B09BB8RYL8'],
  },

  // ================= Homelab =================
  {
    id: 'home-tiny', category: 'homelab', tier: 'budget',
    title: 'Homelab usado · 180 €',
    summary: 'Un Lenovo Tiny de segunda mano: ~10 W en reposo, silencioso y con NVMe. Suficiente para una docena de servicios en Docker.',
    mem: { ram: 16 }, watts: 15,
    cfg: { system: 'sys-lenovo-m720q' },
    parts: [{ cat: 'Equipo', id: 'sys-lenovo-m720q', name: 'Lenovo ThinkCentre M720q/M920q · i5 · 16 GB', eur: 180, used: true, note: 'Si trae 8 GB, amplíalo a 16 GB.' }],
    runs: [
      { model: 'Vaultwarden, AdGuard Home, Uptime Kuma, FreshRSS', tps: '✓' },
      { model: 'Home Assistant (en VM o contenedor)', tps: '✓' },
      { model: 'Jellyfin con transcodificación Intel QuickSync', tps: '✓' },
      { model: 'Immich con reconocimiento facial (lento pero va)', tps: '~' },
    ],
    caveats: 'No sirve para LLMs más allá de modelos de 1–3B. Para almacenamiento serio, mira la build NAS.',
    sources: ['https://es.wallapop.com/item/mini-pc-lenovo-thinkcentre-m720q-1326990920', 'https://es.wallapop.com/item/mini-pc-lenovo-thinkcentre-m920q-1315426271'],
  },
  {
    id: 'home-n150', category: 'homelab', tier: 'budget',
    title: 'Homelab nuevo · Mini PC N150',
    summary: 'Nuevo y con garantía: un Intel N150 con 16 GB que consume 6–15 W. Ideal como primer servidor para salir de la nube.',
    mem: { ram: 16 }, watts: 12,
    cfg: { system: 'sys-beelink-eq14' },
    parts: [{ cat: 'Equipo', id: 'sys-beelink-eq14', name: 'Beelink EQ14 · N150 · 16 GB / 500 GB', eur: 409 }],
    runs: [
      { model: 'Nextcloud AIO o Seafile para pocos usuarios', tps: '✓' },
      { model: 'Vaultwarden, Pi-hole, wg-easy, Home Assistant', tps: '✓' },
      { model: 'Jellyfin (QuickSync, 2–3 transcodificaciones)', tps: '✓' },
      { model: 'Qwen3.5 4B en CPU, para tareas sencillas (estimado)', tps: '~6–9 tok/s' },
    ],
    caveats: 'Sólo un disco interno: para copias de seguridad, añade un disco USB o un NAS.',
    sources: ['https://eu.bee-link.com/products/beelink-eq14-n150', 'https://cloudzat.com/es/mini-pc-n150/'],
  },
  {
    id: 'home-nas', category: 'homelab', tier: 'mid',
    title: 'NAS DIY · 48 TB útiles',
    summary: 'Caja Jonsbo N4 con AM4 usado y 4 discos Exos de 16 TB reacondicionados en RAIDZ1/RAID5: ~48 TB útiles para fotos (Immich), archivos y copias de seguridad.',
    mem: { ram: 32, disk: '4×16 TB' }, watts: 75,
    cfg: { cpu: 'cpu-r5-5600-used', mb: 'mb-b550-used', ram: 'ram-ddr4-32-used', ssd: 'ssd-1tb', hdd: 'hdd-16tb-refurb', hddN: 4, psu: 'psu-750', case: 'case-nas' },
    parts: [
      { cat: 'CPU', id: 'cpu-r5-5600-used', name: 'Ryzen 5 5600', eur: 100, used: true, note: 'Para Jellyfin con transcodificación, mejor un 5600G (con gráfica integrada) o una Arc A310.' },
      { cat: 'Placa', id: 'mb-b550-used', name: 'Placa B550 micro-ATX', eur: 85, used: true },
      { cat: 'RAM', id: 'ram-ddr4-32-used', name: 'DDR4 32 GB 3200', eur: 170, used: true, note: 'ZFS agradece la RAM. La memoria ECC es opcional en AM4 (según la placa).' },
      { cat: 'SSD', id: 'ssd-1tb', name: 'NVMe 1 TB (sistema y apps)', eur: 145 },
      { cat: 'Discos', id: 'hdd-16tb-refurb', name: '4× HDD 16 TB Exos (reacondicionado)', eur: 852, used: true, note: 'Mezcla lotes o vendedores para no tener todos los discos de la misma partida.' },
      { cat: 'Fuente', id: 'psu-750', name: 'Fuente 750 W 80+ Gold', eur: 95 },
      { cat: 'Caja', id: 'case-nas', name: 'Jonsbo N4', eur: 127 },
    ],
    runs: [
      { model: 'TrueNAS Community (ZFS) o Unraid', tps: '✓' },
      { model: 'Immich, Nextcloud, Paperless-ngx, Jellyfin', tps: '✓' },
      { model: 'Copias de seguridad cifradas de todos tus equipos', tps: '✓' },
    ],
    caveats: 'RAID no es una copia de seguridad: guarda una copia de lo importante fuera de casa (otro NAS, o un disco cifrado en casa de alguien de confianza). Los discos nuevos cuestan ~700 € cada uno.',
    sources: ['https://www.alternate.es/Seagate/Exos-X18-16-TB-Unidad-de-disco-duro/html/product/1910678', 'https://www.galaxus.at/en/s1/producttype/pc-case-77/brand/jonsbo-72854/compare/n2-vs-n3-vs-n4-vs-n5-21522'],
  },
];

window.DATA.featuredBuilds = ['budget-3060', 'mid-3090-am4', 'mid-strix', 'high-2x3090'];
window.DATA.cfgDefault = 'mid-3090';
