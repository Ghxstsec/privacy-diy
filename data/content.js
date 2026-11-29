/* Textos editoriales en español. Las traducciones viven en data/i18n/content-<lang>.js
 * como window.CONTENT.<lang> = { ...mismas claves... }. */
window.CONTENT = window.CONTENT || {};
window.CONTENT.es = {
  quantExplainer: `
    <p>Cuantizar es guardar cada peso del modelo con menos bits. Un modelo de 32B en FP16 ocupa ~64 GB; en Q4_K_M, ~19 GB, con una pérdida de calidad pequeña.</p>
    <p class="font-mono text-slate-200">Memoria ≈ params(B) × bpw ÷ 8 + KV cache + ~1 GB</p>
    <p><strong class="text-slate-200">KV cache</strong>: la memoria que crece con el contexto. Con 32k tokens puede sumar varios GB en modelos clásicos; los híbridos (Qwen3.5+, Gemma 4, gpt-oss) gastan entre 4 y 8 veces menos. Cuantizarla a q8_0 la reduce a la mitad casi sin pérdida.</p>
    <p><strong class="text-slate-200">Regla práctica</strong>: mejor un modelo más grande en Q4 que uno pequeño en Q8. Por debajo de ~3 bpw la calidad cae rápido, salvo en modelos muy grandes (más de 100B).</p>
    <p><strong class="text-slate-200">Formatos</strong>: GGUF (llama.cpp, Ollama, LM Studio; CPU+GPU), EXL2/EXL3 (sólo GPU NVIDIA, muy rápido), AWQ/GPTQ (vLLM), MLX (Mac), MXFP4 (nativo de gpt-oss).</p>`,
  nokycIntro:
    'Hemos revisado nokyc.com y <strong class="text-slate-200">no es un directorio de privacidad</strong>: es una web de afiliados de casinos y apuestas sin verificación. Por eso no la usamos. El directorio de referencia de verdad es <a href="https://kycnot.me" target="_blank" rel="noopener noreferrer nofollow">kycnot.me</a> (open source, también disponible como .onion). "Sin KYC" casi nunca significa "nunca": muchos servicios piden identificación si superas ciertos límites o si te marcan. Lo indicamos en cada caso.',
  vpnIntro:
    'Una VPN <strong class="text-slate-200">no te hace anónimo</strong>: traslada la confianza de tu operadora a la empresa de VPN. Por eso aquí lo que cuenta es quién es esa empresa y cuánto sabe de ti: cuenta sin email, pago en efectivo o Monero, auditorías, clientes open source y nada de trucos comerciales (descuentos con cuenta atrás, renovaciones al triple o webs de reseñas propias). Para el anonimato de verdad, Tor. Esta web no tiene enlaces de afiliado: no cobramos de ninguna VPN.',
  abliteration: `
    <p><strong class="text-slate-200">Qué es:</strong> en un LLM, la negativa a responder depende de una sola "dirección" en sus activaciones internas (Arditi et al., 2024). La <em>abliteration</em> calcula esa dirección y la elimina de los pesos, sin reentrenar el modelo. <a href="https://huggingface.co/blog/mlabonne/abliteration" target="_blank" rel="noopener noreferrer nofollow">Guía de mlabonne</a>.</p>
    <p><strong class="text-slate-200">Fine-tune neutral</strong> (Hermes, Dolphin): en vez de quitar esa dirección, reentrenan el modelo para que no rechace. Suele conservar mejor el razonamiento y el uso de herramientas.</p>
    <p><strong class="text-slate-200">Coste:</strong> se pierde algo de calidad, normalmente de 1 a 3 puntos en benchmarks; matemáticas, uso de herramientas y otros idiomas suelen salir peor parados. Además, el modelo también deja de decir "no lo sé" y alucina más. Mira la divergencia KL en la ficha del modelo.</p>
    <p class="text-amber-300/80"><strong>Legal:</strong> la licencia del modelo base sigue aplicando. La licencia de NVIDIA (Nemotron) deja de valer si le quitas las salvaguardas. Generar contenido ilegal sigue siendo delito, lo genere el modelo que lo genere. Y si publicas un modelo modificado, pasas a ser tú quien lo distribuye.</p>`,
  rag: `
    <div class="grid gap-6 md:grid-cols-2">
      <div>
        <div class="kicker">RAG local en 5 piezas</div>
        <ol class="mt-3 list-decimal space-y-2 pl-5">
          <li><strong class="text-slate-200">Ingesta:</strong> PDFs, notas o correo → texto (Paperless-ngx, Docling, unstructured).</li>
          <li><strong class="text-slate-200">Chunking:</strong> trozos de 500–1.000 tokens que se solapen un 10–15 %.</li>
          <li><strong class="text-slate-200">Embeddings:</strong> Qwen3-Embedding 0.6B o bge-m3 (ambos multilingües y bien en español).</li>
          <li><strong class="text-slate-200">Vector DB:</strong> Qdrant, Chroma o pgvector. Recupera de 20 a 50 trozos y pásalos por un <em>reranker</em> para quedarte con 5–8.</li>
          <li><strong class="text-slate-200">LLM:</strong> uno con contexto largo y que siga bien las instrucciones (Qwen3.8 27B, Gemma 4, gpt-oss).</li>
        </ol>
      </div>
      <div>
        <div class="kicker">Stack recomendado sin cuentas</div>
        <ul class="mt-3 space-y-2">
          <li><strong class="text-slate-200">Fácil:</strong> Ollama + Open WebUI (trae RAG integrado) + SearXNG para búsqueda web.</li>
          <li><strong class="text-slate-200">Escritorio:</strong> Jan o AnythingLLM (con la telemetría desactivada).</li>
          <li><strong class="text-slate-200">Avanzado:</strong> llama-server + Qdrant + reranker + tu propio pipeline (LlamaIndex/Haystack).</li>
          <li><strong class="text-slate-200">Memoria:</strong> el RAG pide poca. Un modelo de embeddings de 0,6B ocupa menos de 1,5 GB y puede ir en CPU, así dejas la GPU libre para el LLM.</li>
        </ul>
      </div>
    </div>`,
  anon: [
    {
      t: '1 · Compra el hardware sin dejar rastro',
      b: 'Segunda mano en mano (Wallapop/foros) pagando en efectivo, o tienda física en efectivo. Evita registrarte en marketplaces con tu nombre si no hace falta. Una GPU no lleva tu identidad, pero la factura online y la cuenta de la tienda sí.',
    },
    {
      t: '2 · Descarga modelos sin cuenta',
      b: 'La mayoría de repos de Hugging Face (bartowski, unsloth, etc.) se descargan sin login. Sólo los modelos "gated" (algunos Llama/Gemma) piden cuenta: busca re-subidas GGUF de la comunidad o usa la alternativa de otra familia. Descarga a través de Tor o VPN si no quieres que HF vea tu IP. Verifica el SHA256 del fichero.',
    },
    {
      t: '3 · Corta la telemetría',
      b: 'Ollama, llama.cpp, KoboldCpp y Open WebUI funcionan 100 % offline. LM Studio es gratuito pero de código cerrado. Para máxima garantía, bloquea la salida a internet del equipo de IA en el firewall (OPNsense / nftables) una vez descargados los modelos.',
    },
    {
      t: '4 · Acceso remoto sin abrir puertos',
      b: 'WireGuard en tu router o Headscale (servidor Tailscale self-hosted) para entrar a tu homelab desde el móvil. No expongas Open WebUI ni Ollama (puerto 11434) directamente a internet: hay miles de instancias abiertas indexadas por Shodan.',
    },
    {
      t: '5 · Sistema operativo y disco',
      b: 'Linux (Debian, Fedora, NixOS) o Proxmox como hipervisor. Cifrado completo del disco con LUKS. Si usas Windows, desactiva telemetría y Recall; mejor aún, no uses Windows para el servidor.',
    },
    {
      t: '6 · Pagos y compartimentación',
      b: 'Para servicios de pago: Monero > efectivo por correo > BTC con buena higiene (coinjoin / Lightning) > tarjeta prepago. Un alias de correo distinto por servicio. Nunca reutilices el número de teléfono personal.',
    },
  ],
  method: [
    'Precios: consultados en tiendas españolas/UE y mercados de segunda mano en la fecha indicada. Las tiendas cambian precios a diario y el mercado de RAM/GPU está muy tensionado por la demanda de centros de datos de IA, así que tómalos como rango, no como precio exacto.',
    'Velocidades (tok/s): proceden de benchmarks públicos de llama.cpp / comunidad cuando existen (enlazados en cada build). La calculadora usa la fórmula teórica basada en ancho de banda con una eficiencia del 55–75 %; sirve para comparar, no para prometer.',
    'Memoria de modelos: tamaño de pesos = parámetros × bits por peso ÷ 8, contrastado con tamaños reales de ficheros GGUF publicados. El KV cache depende de la arquitectura (capas, cabezas KV, atención híbrida) y se estima por modelo cuando hay datos.',
    'Servicios sin KYC y VPNs: verificados contra sus webs oficiales y kycnot.me. Las políticas cambian sin avisar: revisa siempre los términos antes de pagar.',
    'Sin afiliados ni patrocinios: ningún enlace de esta web genera comisiones, y los enlaces "Comparar precio" van a un comparador neutro (geizhals.eu). El código y los datos son abiertos: si ves un error, abre un issue o una pull request.',
  ],
};
