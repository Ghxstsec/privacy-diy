/* Modelos de pesos abiertos, cuantizaciones y variantes sin censura. Revisado: 2026-11-28.
 * params/active en miles de millones (B). kvKBperToken = KV cache FP16 por token (KiB),
 * calculado de la config del modelo cuando se conoce; si falta, la calculadora estima.
 * Los modelos de 2026 marcados "(verificar)" sólo tienen fuentes secundarias. */
window.DATA = window.DATA || {};

// bpw efectivos medidos sobre ficheros reales (llama.cpp tools/quantize/quantize.cpp)
window.DATA.quants = [
  { id: 'F16', bpw: 16, quality: 'Referencia', note: 'Sólo para fine-tuning o modelos diminutos.' },
  { id: 'Q8_0', bpw: 8.5, quality: 'Prácticamente sin pérdida', note: '+0,003 de perplejidad. Úsalo si te sobra memoria.' },
  { id: 'Q6_K', bpw: 6.57, quality: 'Excelente', note: '+0,02 de perplejidad. Indistinguible de Q8 en la práctica.' },
  { id: 'Q5_K_M', bpw: 5.7, quality: 'Muy buena', note: 'Buen punto medio con modelos de 7–14B.' },
  { id: 'Q4_K_M', bpw: 4.9, quality: 'Buena (estándar)', note: 'La opción por defecto: +0,18 de perplejidad en un 8B y menos en modelos grandes.' },
  { id: 'IQ4_XS', bpw: 4.3, quality: 'Buena', note: 'Rinde más por GB que Q4_K_S. Requiere imatrix.' },
  { id: 'MXFP4', bpw: 4.25, quality: 'Nativa en gpt-oss', note: 'Formato en el que se entrenó gpt-oss: no pierde calidad en esos modelos.' },
  { id: 'Q3_K_M', bpw: 3.9, quality: 'Aceptable en modelos grandes', note: 'Pierde mucho en modelos de 8B; en MoE grandes, bien.' },
  { id: 'IQ3_XXS', bpw: 3.06, quality: 'Justa', note: 'Para encajar un modelo de 70B o más en poca memoria.' },
  { id: 'Q2_K', bpw: 2.9, quality: 'Pobre en modelos pequeños', note: 'Sólo para MoE de 200B o más. Mejor un UD-Q2_K_XL de Unsloth.' },
  { id: 'IQ1_M', bpw: 1.75, quality: 'Experimental', note: 'Sólo para MoE gigantes (más de 400B).' },
];

window.DATA.calcDefault = 'qwen38-27b';
window.DATA.calcDefaultHw = 'm-3090';

window.DATA.models = [
  // ≤ 9B
  { id: 'qwen35-4b', name: 'Qwen3.5 4B', dev: 'Alibaba', params: 4, arch: 'Denso', ctx: '262K', license: 'Apache 2.0', uses: ['Chat', 'Móvil/edge', 'RAG'], release: 'mar 2026', hf: 'https://huggingface.co/Qwen', notes: 'Multimodal. Cabe en cualquier portátil.' },
  { id: 'gemma4-e4b', name: 'Gemma 4 E4B', dev: 'Google', params: 8, active: 4.5, arch: 'Denso', ctx: '128K', license: 'Apache 2.0', uses: ['Móvil/edge', 'Visión', 'Multilingüe'], release: 'abr 2026', hf: 'https://huggingface.co/google/gemma-4-E4B-it', notes: 'Entiende texto, imagen y audio, en más de 140 idiomas. Calcula como ~4,5B efectivos.' },
  { id: 'llama31-8b', name: 'Llama 3.1 8B', dev: 'Meta', params: 8, arch: 'Denso', ctx: '128K', license: 'Llama 3.1 Community', uses: ['Chat'], release: 'jul 2024', hf: 'https://huggingface.co/meta-llama/Llama-3.1-8B-Instruct', kvKBperToken: 128, notes: 'Antiguo, pero tiene muchísimos fine-tunes y versiones abliterated. Repositorio gated (pide cuenta); usa resubidas GGUF de la comunidad.' },
  { id: 'qwen35-9b', name: 'Qwen3.5 9B', dev: 'Alibaba', params: 9, arch: 'Denso', ctx: '262K', license: 'Apache 2.0', uses: ['Chat', 'RAG', 'Código', 'Agentes'], release: 'mar 2026', hf: 'https://huggingface.co/Qwen/Qwen3.5-9B', kvKBperToken: 40, notes: 'El mejor modelo pequeño para equipos con 8–12 GB. Arquitectura híbrida con KV cache muy pequeño.' },
  { id: 'salamandra-7b', name: 'Salamandra 7B', dev: 'BSC (España)', params: 7.8, arch: 'Denso', ctx: '8K', license: 'Apache 2.0', uses: ['Español', 'Chat'], release: '2024–2026', hf: 'https://huggingface.co/BSC-LT', notes: 'Entrenado con español, catalán, euskera y gallego.' },
  // 10–40B
  { id: 'gemma4-12b', name: 'Gemma 4 12B', dev: 'Google', params: 12, arch: 'Denso', ctx: '256K', license: 'Apache 2.0', uses: ['Chat', 'Visión', 'Multilingüe'], release: 'jun 2026 (verificar)', hf: 'https://huggingface.co/google', notes: 'Pensado para GPUs de 12–16 GB.' },
  { id: 'phi4', name: 'Phi-4 reasoning-vision 15B', dev: 'Microsoft', params: 15, arch: 'Denso', ctx: '32K', license: 'MIT', uses: ['Razonamiento', 'Visión'], release: 'mar 2026 (verificar)', hf: 'https://huggingface.co/microsoft', notes: 'Fuerte en ciencias, técnica y matemáticas (STEM). Flojo en conocimiento general.' },
  { id: 'gptoss-20b', nativeQuant: 'MXFP4', name: 'gpt-oss-20b', dev: 'OpenAI', params: 20.9, active: 3.6, arch: 'MoE', ctx: '128K', license: 'Apache 2.0', uses: ['Razonamiento', 'Herramientas', 'Agentes'], release: 'ago 2025', hf: 'https://huggingface.co/openai/gpt-oss-20b', kvKBperToken: 24, notes: 'Pesa 12,1 GB en MXFP4 y cabe en 16 GB. Medido: ~148 tok/s en una 3090 y ~85 en una 5060 Ti.' },
  { id: 'devstral-small2', name: 'Devstral Small 2 24B', dev: 'Mistral', params: 24, arch: 'Denso', ctx: '128K', license: 'Apache 2.0', uses: ['Código', 'Agentes'], release: 'dic 2025', hf: 'https://huggingface.co/mistralai', notes: 'Pensado para agentes de programación.' },
  { id: 'gemma4-26b', name: 'Gemma 4 26B-A4B', dev: 'Google', params: 25.2, active: 3.8, arch: 'MoE', ctx: '256K', license: 'Apache 2.0', uses: ['Chat', 'Multilingüe', 'Visión', 'Agentes'], release: 'abr 2026', hf: 'https://huggingface.co/google/gemma-4-26B-A4B-it', notes: 'De lo mejor que corre en 16 GB: rápido, y en español muy bueno.' },
  { id: 'qwen38-27b', name: 'Qwen3.8 27B', dev: 'Alibaba', params: 27, arch: 'Denso', ctx: '262K', license: 'Apache 2.0', uses: ['Chat', 'Código', 'Visión', 'RAG', 'Agentes'], release: 'ago 2026 (verificar)', hf: 'https://huggingface.co/Qwen', kvKBperToken: 64, notes: 'La recomendación por defecto para 24–32 GB según r/LocalLLaMA. Híbrido DeltaNet + atención, con KV cache muy pequeño.' },
  { id: 'qwen36-27b', name: 'Qwen3.6 27B', dev: 'Alibaba', params: 27, arch: 'Denso', ctx: '262K', license: 'Apache 2.0', uses: ['Chat', 'Código', 'Agentes'], release: 'abr 2026', hf: 'https://huggingface.co/Qwen/Qwen3.6-27B', kvKBperToken: 64, notes: 'El GGUF Q4_K_M real ocupa 16,8–18 GB. Tiene variante abliterated de huihui-ai.' },
  { id: 'qwen3-30b-a3b', name: 'Qwen3 30B-A3B', dev: 'Alibaba', params: 30.5, active: 3.3, arch: 'MoE', ctx: '128K', license: 'Apache 2.0', uses: ['Chat', 'Código'], release: 'abr 2025', hf: 'https://huggingface.co/Qwen/Qwen3-30B-A3B', kvKBperToken: 96, notes: 'Referencia de benchmarks. Medido: 154 tok/s en una 3090 y 86 en Strix Halo.' },
  { id: 'gemma4-31b', name: 'Gemma 4 31B', dev: 'Google', params: 30.7, arch: 'Denso', ctx: '256K', license: 'Apache 2.0', uses: ['Chat', 'Visión', 'Multilingüe', 'Agentes'], release: 'abr 2026', hf: 'https://huggingface.co/google/gemma-4-31B-it', notes: 'El GGUF Q4_K_M ocupa ~18,5 GB. Excelente en español.' },
  { id: 'muse-glimmer-30b', name: 'Muse Glimmer 30B', dev: 'Meta', params: 30, arch: 'Denso', ctx: '—', license: 'Apache 2.0', uses: ['Agentes', 'Herramientas'], release: 'ago 2026 (verificar)', hf: 'https://venturebeat.com/technology/meta-returns-to-open-source-with-muse-glimmer-an-apache-2-0-licensed-30b-parameter-ai-model-optimized-for-agents-available-now', notes: 'La vuelta de Meta al open source, optimizado para agentes. Sólo se publican los pesos. Según Meta, cuantizado ocupa menos de 20 GB.' },
  { id: 'glm47-flash', name: 'GLM-4.7-Flash', dev: 'Z.ai', params: 30, active: 3, arch: 'MoE', ctx: '200K', license: 'MIT', uses: ['Código', 'Agentes'], release: 'ene 2026', hf: 'https://huggingface.co/zai-org/GLM-4.7-Flash', notes: 'Código en local, muy rápido.' },
  { id: 'qwen36-35b-a3b', name: 'Qwen3.6 35B-A3B', dev: 'Alibaba', params: 35, active: 3, arch: 'MoE', ctx: '262K', license: 'Apache 2.0', uses: ['Chat', 'Código', 'Visión', 'Agentes'], release: 'abr 2026', hf: 'https://huggingface.co/Qwen/Qwen3.6-35B-A3B', kvKBperToken: 40, notes: 'El GGUF Q4_K_M ocupa 20,75 GB. Va muy bien en 24 GB y en memoria unificada.' },
  { id: 'alia-40b', name: 'ALIA 40B', dev: 'BSC (España)', params: 40, arch: 'Denso', ctx: '32K', license: 'Apache 2.0', uses: ['Español', 'Chat'], release: '2025–2026', hf: 'https://huggingface.co/BSC-LT/ALIA-40b-instruct-2606', notes: 'Modelo público español: castellano, catalán, euskera y gallego.' },
  // 41–150B
  { id: 'llama33-70b', name: 'Llama 3.3 70B', dev: 'Meta', params: 70.6, arch: 'Denso', ctx: '128K', license: 'Llama 3.3 Community', uses: ['Chat'], release: 'dic 2024', hf: 'https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct', kvKBperToken: 320, notes: 'El GGUF Q4_K_M ocupa 42,5 GB. Lo ha superado Qwen3.8 27B, pero sigue siendo la base de muchos fine-tunes (Hermes 4 70B). Repositorio gated.' },
  { id: 'qwen3-coder-next', name: 'Qwen3-Coder-Next 80B-A3B', dev: 'Alibaba', params: 80, active: 3, arch: 'MoE', ctx: '262K', license: 'Apache 2.0 (verificar)', uses: ['Código', 'Agentes'], release: 'feb 2026', hf: 'https://huggingface.co/Qwen/Qwen3-Coder-Next', notes: 'Medido: 42,7 tok/s en Strix Halo (Q4_K_M).' },
  { id: 'llama4-scout', name: 'Llama 4 Scout', dev: 'Meta', params: 109, active: 17, arch: 'MoE', ctx: '10M', license: 'Llama 4 Community (restricción UE en multimodal)', uses: ['Chat', 'Visión'], release: 'abr 2025', hf: 'https://huggingface.co/meta-llama', notes: 'Superado. La licencia restringe el uso multimodal a usuarios domiciliados en la UE: revísala.' },
  { id: 'gptoss-120b', nativeQuant: 'MXFP4', name: 'gpt-oss-120b', dev: 'OpenAI', params: 116.8, active: 5.1, arch: 'MoE', ctx: '128K', license: 'Apache 2.0', uses: ['Razonamiento', 'Herramientas', 'Código', 'Agentes'], release: 'ago 2025', hf: 'https://huggingface.co/openai/gpt-oss-120b', kvKBperToken: 36, notes: 'Pesa 63,4 GB en MXFP4. Medido: 53 tok/s en Strix Halo, 60 en DGX Spark y 61 en M3 Ultra (MLX).' },
  { id: 'mistral-small4', name: 'Mistral Small 4 119B', dev: 'Mistral', params: 119, active: 6.5, arch: 'MoE', ctx: '256K', license: 'Apache 2.0', uses: ['Chat', 'Visión', 'Razonamiento', 'Multilingüe', 'Agentes'], release: 'mar 2026', hf: 'https://huggingface.co/mistralai', notes: 'Generalista europeo. Ideal para 128 GB de memoria unificada.' },
  { id: 'qwen35-122b', name: 'Qwen3.5 122B-A10B', dev: 'Alibaba', params: 122, active: 10, arch: 'MoE', ctx: '262K', license: 'Apache 2.0', uses: ['Chat', 'Código', 'Razonamiento'], release: 'feb 2026', hf: 'https://huggingface.co/Qwen', notes: 'Medido: 38 tok/s en M4 Max 128 GB y 52 en M3 Ultra (MLX, 4 bits).' },
  { id: 'mistral-medium35', name: 'Mistral Medium 3.5 128B', dev: 'Mistral', params: 128, arch: 'Denso', ctx: '256K', license: 'MIT modificada (tope de ingresos)', uses: ['Código', 'Visión'], release: 'abr 2026 (verificar)', hf: 'https://huggingface.co/mistralai', notes: 'Denso y enorme: lento en cualquier cosa que no sea varias GPUs.' },
  // > 150B
  { id: 'qwen3-235b', name: 'Qwen3 235B-A22B', dev: 'Alibaba', params: 235, active: 22, arch: 'MoE', ctx: '128K', license: 'Apache 2.0', uses: ['Chat', 'Razonamiento'], release: 'abr 2025', hf: 'https://huggingface.co/Qwen', notes: 'El GGUF Q3_K_M ocupa 104,7 GiB. Medido: 17 tok/s en Strix Halo.' },
  { id: 'deepseek-v4-flash', name: 'DeepSeek V4-Flash', dev: 'DeepSeek', params: 284, active: 13, arch: 'MoE', ctx: '1M', license: 'MIT', uses: ['Chat', 'Código', 'Razonamiento', 'Agentes'], release: 'abr–jul 2026 (verificar)', hf: 'https://huggingface.co/deepseek-ai', notes: 'Casi de frontera. Con cuantización de 2 bits ocupa ~81 GB y cabe en 128 GB de memoria unificada.' },
  { id: 'minimax-m3', name: 'MiniMax M3', dev: 'MiniMax', params: 428, active: 23, arch: 'MoE', ctx: '1M', license: 'minimax-community (verificar)', uses: ['Código', 'Visión', 'Agentes'], release: 'jun 2026 (verificar)', hf: 'https://huggingface.co/MiniMaxAI/MiniMax-M3', notes: '' },
  { id: 'glm52', name: 'GLM-5.2', dev: 'Z.ai', params: 753, active: 40, arch: 'MoE', ctx: '1M', license: 'MIT', uses: ['Código', 'Agentes'], release: 'jun 2026 (verificar)', hf: 'https://huggingface.co/zai-org', notes: 'El mejor modelo abierto para agentes de código. En casa sólo cabe en un Mac de 512 GB con cuantización baja. Parámetros activos aproximados.' },
  { id: 'kimi-k26', name: 'Kimi K2.6', dev: 'Moonshot', params: 1000, active: 32, arch: 'MoE', ctx: '256K', license: 'MIT modificada', uses: ['Agentes', 'Código'], release: 'abr 2026 (verificar)', hf: 'https://huggingface.co/moonshotai', notes: 'Hardware de servidor. En un M5 Ultra de 512 GB, sólo con cuantización de 1–2 bits.' },
  { id: 'mistral-large4', name: 'Mistral Large 4', dev: 'Mistral', params: 1050, active: 52, arch: 'MoE', ctx: '1M', license: 'Mistral Ecosystem Open-Weight', uses: ['Chat', 'Visión', 'Multilingüe'], release: 'oct 2026 (verificar)', hf: 'https://huggingface.co/mistralai', notes: 'Hardware de servidor.' },
  { id: 'deepseek-v4-pro', name: 'DeepSeek V4-Pro', dev: 'DeepSeek', params: 1600, active: 49, arch: 'MoE', ctx: '1M', license: 'MIT', uses: ['Razonamiento', 'Código'], release: 'abr 2026 (verificar)', hf: 'https://huggingface.co/deepseek-ai', notes: 'Hardware de servidor.' },
];

window.DATA.uncensored = [
  { name: 'Huihui Qwen3.6 27B abliterated', base: 'Qwen3.6 27B', method: 'Abliteration', url: 'https://huggingface.co/huihui-ai/Huihui-Qwen3.6-27B-abliterated', note: 'Lo más popular para 24 GB.' },
  { name: 'Huihui Qwen3.6 35B-A3B abliterated', base: 'Qwen3.6 35B-A3B', method: 'Abliteration', url: 'https://huggingface.co/huihui-ai/Huihui-Qwen3.6-35B-A3B-abliterated', note: 'MoE rápido. Tiene versión GGUF.' },
  { name: 'Huihui Gemma 4 abliterated (E4B/12B/26B/31B)', base: 'Gemma 4', method: 'Abliteration', url: 'https://huggingface.co/huihui-ai', note: 'Familia completa.' },
  { name: 'Gemma 4 12B abliterlitics (12 variants)', base: 'Gemma 4 12B', method: 'Abliteration', url: 'https://huggingface.co/DreamFast/Gemma4-12b-it-abliterlitics', note: 'Útil para ver cuánto empeora cada método de abliteration.' },
  { name: 'Gemma 4 31B Heretic (GGUF)', base: 'Gemma 4 31B', method: 'Heretic', url: 'https://huggingface.co/Stabhappy/gemma-4-31B-it-heretic-Gguf', note: 'Abliteración automática que minimiza a la vez los rechazos y la divergencia KL.' },
  { name: 'Hermes 4 (14B / 70B / 405B)', base: 'Llama 3.x', method: 'Fine-tune neutral', url: 'https://huggingface.co/NousResearch', note: '"Alineación neutral" por entrenamiento, no por abliteration. Herramientas y razonamiento bien conservados.' },
  { name: 'Hermes 4.3 36B', base: 'Seed-OSS 36B', method: 'Fine-tune neutral', url: 'https://nousresearch.com/introducing-hermes-4-3/', note: 'Contexto de 512K.' },
  { name: 'Dolphin Mistral 24B Venice Edition', base: 'Mistral Small 24B', method: 'Fine-tune', url: 'https://huggingface.co/dphn', note: 'Clásico de Eric Hartford. No hemos encontrado versión de 2026.' },
  { name: 'mlabonne abliterated (Llama 3.1 8B, Gemma 3)', base: 'Varios', method: 'Abliteration', url: 'https://huggingface.co/mlabonne', note: 'Autor de la guía de referencia sobre abliteration.' },
];
